// Catégories des « Amis d'AZAC » (page Amis)
// - amount : cotisation annuelle en CHF ; from: true = « dès CHF … » (montant minimum)
// - qr : message inscrit dans le QR-code de paiement (sans accents, lu par la banque)
// Les QR-codes sont dans public/img/qr-amis-<id>.svg — à régénérer si un montant change
// (script : tools/qr-amis.py, voir README).
module.exports = [
  {
    id: 'artiste',
    amount: 40,
    qr: 'Amis AZAC - Artiste-etudiant',
    name: { fr: 'Artiste · étudiant·e', en: 'Artist · student', de: 'Kunstschaffende · Studierende', zh: '艺术家 · 学生' },
    note: { fr: 'Sur présentation d’un justificatif', en: 'With proof of status', de: 'Mit Nachweis', zh: '需提供相关证明' },
  },
  {
    id: 'individuel',
    amount: 80,
    qr: 'Amis AZAC - Individuel',
    name: { fr: 'Ami·e individuel·le', en: 'Individual friend', de: 'Einzelperson', zh: '个人' },
  },
  {
    id: 'duo',
    amount: 140,
    qr: 'Amis AZAC - Duo-famille',
    name: { fr: 'Duo · famille', en: 'Duo · family', de: 'Duo · Familie', zh: '双人 · 家庭' },
    note: { fr: 'Deux adultes et leurs enfants', en: 'Two adults and their children', de: 'Zwei Erwachsene und ihre Kinder', zh: '两位成人及其子女' },
  },
  {
    id: 'bienfaiteur',
    amount: 300,
    from: true,
    qr: 'Amis AZAC - Bienfaiteur',
    name: { fr: 'Bienfaiteur·rice', en: 'Patron', de: 'Gönnerin · Gönner', zh: '赞助人' },
  },
  {
    id: 'entreprise',
    amount: 500,
    from: true,
    qr: 'Amis AZAC - Entreprise-institution',
    name: { fr: 'Entreprise · institution', en: 'Company · institution', de: 'Unternehmen · Institution', zh: '企业 · 机构' },
  },
];
