# Site de l’Association Zeng Art & Culture (AZAC)

Site Node.js (Express + EJS) de l’association, basée à La Tour-de-Peilz.

## Lancer le site en local

```bash
npm install
npm run dev
```

Puis ouvrir http://localhost:3000.

## Organisation

| Dossier / fichier      | Contenu                                                 |
|------------------------|---------------------------------------------------------|
| `server.js`            | Serveur, langues, coordonnées (e-mail, ville)           |
| `locales/*.js`         | **Tous les textes**, un fichier par langue              |
| `views/*.ejs`          | Mise en page de chaque page                             |
| `views/partials/`      | En-tête et pied de page communs                         |
| `public/css/style.css` | Couleurs, polices et mise en page                       |
| `public/img/`          | Logos, images, QR-codes de paiement                     |
| `data/*.js`            | Artistes, livres, formules des Amis d'AZAC              |
| `lib/amis.js`          | Formulaire des Amis d'AZAC et envoi des e-mails         |
| `tools/qr.py`          | Régénère les QR-codes de paiement (`python3 tools/qr.py`)|

## Langues

Le site existe en français (`/fr/`), anglais (`/en/`), allemand (`/de/`) et chinois (`/zh/`).
L’adresse `/` redirige vers la langue du navigateur du visiteur (français par défaut).

Pour modifier un texte, changer la même clé dans chacun des fichiers `locales/fr.js`,
`en.js`, `de.js` et `zh.js`.

## Hébergement Infomaniak (Node.js)

- Commande de démarrage : `npm start`
- Le serveur écoute le port fourni par la variable `PORT`.
- Version de Node : 18 ou plus récente.

## E-mails du formulaire « Amis d'AZAC »

Le formulaire envoie deux e-mails (à info@azac.ch et à la personne inscrite) via la
messagerie Infomaniak. Tant que `SMTP_PASS` n'est pas défini, la page invite simplement
à écrire à info@azac.ch.

Variables d'environnement à définir sur l'hébergement (jamais dans le code) :

| Variable    | Valeur                                                        |
|-------------|---------------------------------------------------------------|
| `SMTP_PASS` | mot de passe d'application de la boîte info@azac.ch (requis)  |
| `SMTP_USER` | facultatif, défaut `info@azac.ch`                             |
| `SMTP_HOST` | facultatif, défaut `mail.infomaniak.com`                      |
| `SMTP_PORT` | facultatif, défaut `465`                                      |

Si les variables d'environnement ne sont pas disponibles, on peut les placer devant la
commande de démarrage : `SMTP_PASS=… npm start`.
