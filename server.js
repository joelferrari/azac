const fs = require('fs');
const path = require('path');
const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

// Coordonnées communes à toutes les langues
const site = {
  name: 'Association Zeng Art & Culture',
  city: 'La Tour-de-Peilz',
  email: 'info@azac.ch',
  // Coordonnées bancaires (page Soutenir) — QR-code : public/img/qr-don.svg
  bank: {
    holder: 'Association Zeng Art & Culture',
    address: ['Route de Chailly 108', '1814 La Tour-de-Peilz'],
    iban: 'CH67 8080 8003 0921 6043 6',
    bic: 'RAIFCH22',
    iid: '80808',
  },
};

// Langues du site : l'ordre est celui du sélecteur ; la première est la langue par défaut
const LANGS = ['fr', 'en', 'de', 'zh'];
const DEFAULT_LANG = LANGS[0];
const artists = require('./data/artistes');
const books = require('./data/livres');
const amis = require('./lib/amis');
const nomsChinois = require('./data/noms-chinois');
const locales = Object.fromEntries(LANGS.map((l) => [l, require(`./locales/${l}`)]));

// Pages du site (les adresses traduites sont dans locales/*.js → slugs)
const PAGES = ['home', 'association', 'artistes', 'espace', 'edition', 'soutenir', 'amis', 'contact', 'confidentialite'];

const urlFor = (lang, page) => {
  const slug = locales[lang].slugs[page];
  return `/${lang}/${slug ? slug + '/' : ''}`;
};

// Le logo est injecté directement dans le HTML pour hériter de la couleur du texte
const svg = (file) =>
  fs.readFileSync(path.join(__dirname, 'public/img', file), 'utf8').replace(/<\?xml[^>]*>\s*/, '');
const logos = { full: svg('logo.svg'), mark: svg('logo-mark.svg') };

// Numéro de version des fichiers CSS/JS : force le rechargement après chaque modification
const assetVersion = (file) => Math.floor(fs.statSync(path.join(__dirname, 'public', file)).mtimeMs).toString(36);

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.set('strict routing', false);
app.disable('x-powered-by');
app.set('trust proxy', true); // Infomaniak : l'adresse du visiteur arrive par le proxy (limite anti-abus)

// www.azac.ch → azac.ch (une seule adresse principale, en gardant la page demandée)
app.use((req, res, next) => {
  const host = req.headers.host || '';
  if (host.startsWith('www.')) return res.redirect(301, `https://${host.slice(4)}${req.originalUrl}`);
  next();
});

app.use(express.static(path.join(__dirname, 'public'), { maxAge: '1d' }));

const render = (res, lang, page, view, status = 200, extra = {}) => {
  const t = locales[lang];
  res.status(status).render(view, {
    t,
    lang,
    page,
    site,
    logos,
    artists,
    books,
    langs: LANGS.map((l) => ({ code: l, label: locales[l].label, name: locales[l].name })),
    url: (p, l = lang) => urlFor(l, p),
    alternates: page === '404' ? [] : LANGS.map((l) => ({ lang: locales[l].htmlLang, href: urlFor(l, page) })),
    title: page === '404' ? t.ui.notFoundTitle : t.titles[page],
    year: new Date().getFullYear(),
    v: assetVersion,
    // Nom d'une personne : en chinois, suivi de son nom chinois (« MA Jin 麻进 »)
    nom: (name) => (lang === 'zh' && nomsChinois[name] ? `${name} ${nomsChinois[name]}` : name),
    amisCategories: amis.categories,
    form: { enabled: amis.enabled, values: {}, errors: {}, sent: false, failed: false },
    ...extra,
  });
};

// Accueil sans langue : on choisit d'après le navigateur du visiteur
app.get('/', (req, res) => {
  const lang = req.acceptsLanguages(...LANGS) || DEFAULT_LANG;
  res.redirect(302, `/${lang}/`);
});

LANGS.forEach((lang) => {
  PAGES.forEach((page) => {
    app.get(urlFor(lang, page).replace(/\/$/, '') || '/', (req, res) => render(res, lang, page, page === 'home' ? 'index' : page));
  });
});

// Inscription aux Amis d'AZAC (formulaire de la page Amis)
app.use(express.urlencoded({ extended: false, limit: '20kb' }));
LANGS.forEach((lang) => {
  app.post(urlFor(lang, 'amis').replace(/\/$/, ''), async (req, res) => {
    // Champ piège invisible : rempli uniquement par les robots
    if (req.body.website) return res.redirect(303, urlFor(lang, 'amis'));
    const { values, errors } = amis.parse(req.body);
    const form = { enabled: amis.enabled, values, errors, sent: false, failed: false };
    if (Object.keys(errors).length || !amis.enabled) return render(res, lang, 'amis', 'amis', 400, { form });
    if (amis.tooMany(req.ip)) return render(res, lang, 'amis', 'amis', 429, { form: { ...form, failed: true } });
    try {
      const pageUrl = `${req.protocol}://${req.get('host')}${urlFor(lang, 'amis')}`;
      await amis.send({ values, lang, t: locales[lang], site, pageUrl });
      render(res, lang, 'amis', 'amis', 200, { form: { ...form, sent: true } });
    } catch (err) {
      console.error('Envoi des e-mails des Amis impossible :', err.message);
      render(res, lang, 'amis', 'amis', 502, { form: { ...form, failed: true } });
    }
  });
});

// Anciennes adresses sans langue (/association, /contact…) → version française
PAGES.slice(1).forEach((page) => {
  app.get(`/${locales.fr.slugs[page]}`, (req, res) => res.redirect(301, urlFor('fr', page)));
});

app.use((req, res) => {
  const lang = LANGS.find((l) => req.path.startsWith(`/${l}/`) || req.path === `/${l}`) || DEFAULT_LANG;
  render(res, lang, '404', '404', 404);
});

// Erreur inattendue : on la note dans la console du serveur, sans montrer de détails techniques au visiteur
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).type('text/plain; charset=utf-8').send('Une erreur est survenue. Merci de réessayer plus tard. — An error occurred, please try again later.');
});

app.listen(PORT, () => console.log(`AZAC en ligne sur http://localhost:${PORT}`));
