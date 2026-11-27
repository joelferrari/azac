// Inscriptions aux « Amis d'AZAC » : vérification du formulaire et envoi des e-mails.
//
// Envoi par la messagerie Infomaniak de l'association. Réglages par variables d'environnement
// (à définir dans le Manager Infomaniak, jamais dans le code) :
//   SMTP_PASS  mot de passe d'application de la boîte info@azac.ch   (obligatoire pour envoyer)
//   SMTP_USER  adresse d'envoi                                       (défaut : info@azac.ch)
//   SMTP_HOST  serveur SMTP                                          (défaut : mail.infomaniak.com)
//   SMTP_PORT  port SMTP (SSL)                                       (défaut : 465)
// Sans SMTP_PASS, le formulaire reste affiché mais invite à écrire directement à info@azac.ch.
const nodemailer = require('nodemailer');
const categories = require('../data/amis');

const smtp = {
  host: process.env.SMTP_HOST || 'mail.infomaniak.com',
  port: Number(process.env.SMTP_PORT || 465),
  user: process.env.SMTP_USER || 'info@azac.ch',
  pass: process.env.SMTP_PASS,
};
const enabled = Boolean(smtp.pass);
const transport = enabled
  ? nodemailer.createTransport({ host: smtp.host, port: smtp.port, secure: smtp.port === 465, auth: { user: smtp.user, pass: smtp.pass } })
  : null;

// Anti-abus simple : 5 envois par heure et par adresse IP
const attempts = new Map();
function tooMany(ip) {
  const now = Date.now();
  const recent = (attempts.get(ip) || []).filter((t) => now - t < 3600e3);
  recent.push(now);
  attempts.set(ip, recent);
  return recent.length > 5;
}

const clean = (v, max) => String(v || '').replace(/[\r\n]+/g, ' ').trim().slice(0, max);
const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

// Lit et vérifie le formulaire. Renvoie { values, errors } ; errors vide = tout est en ordre.
function parse(body) {
  const values = {
    category: clean(body.category, 30),
    name: clean(body.name, 120),
    email: clean(body.email, 160),
    address: String(body.address || '').trim().slice(0, 300),
    message: String(body.message || '').trim().slice(0, 1500),
    consent: body.consent === 'on',
  };
  const errors = {};
  if (!categories.some((c) => c.id === values.category)) errors.category = true;
  if (values.name.length < 2) errors.name = true;
  if (!isEmail(values.email)) errors.email = true;
  if (!values.consent) errors.consent = true;
  return { values, errors };
}

function amountText(cat) {
  return `${cat.from ? '≥ ' : ''}CHF\u00a0${cat.amount}.–`; // « ≥ » : lisible dans toutes les langues
}

// Envoie l'avis à l'association et la confirmation à la personne inscrite (dans sa langue).
async function send({ values, lang, t, site, pageUrl }) {
  const cat = categories.find((c) => c.id === values.category);
  const m = t.amis.mail;
  await transport.sendMail({
    from: `"${site.name}" <${smtp.user}>`,
    to: site.email,
    replyTo: values.email,
    subject: `Nouvel·le ami·e d'AZAC : ${values.name} (${cat.name.fr})`,
    text: [
      `Nouvelle inscription aux Amis d'AZAC`,
      ``,
      `Catégorie : ${cat.name.fr} — ${amountText(cat)}`,
      `Nom : ${values.name}`,
      `E-mail : ${values.email}`,
      `Adresse : ${values.address || '—'}`,
      `Langue : ${lang}`,
      ``,
      `Message :`,
      values.message || '—',
    ].join('\n'),
  });
  await transport.sendMail({
    from: `"${site.name}" <${smtp.user}>`,
    to: values.email,
    replyTo: site.email,
    subject: m.subject,
    text: [
      m.hello.replace('{name}', values.name),
      ``,
      m.thanks.replace('{category}', cat.name[lang]).replace('{amount}', amountText(cat)),
      ``,
      `${m.payment}`,
      `  ${t.soutenir.donate.holder} : ${site.bank.holder}, ${site.bank.address.join(', ')}`,
      `  IBAN : ${site.bank.iban}`,
      `  ${t.soutenir.donate.bic} : ${site.bank.bic}`,
      `  ${m.reference} : ${cat.qr}`,
      ``,
      `${m.qr} ${pageUrl}#qr-${cat.id}`,
      ``,
      m.bye,
      site.name,
      site.email,
    ].join('\n'),
  });
}

module.exports = { categories, enabled, tooMany, parse, send };
