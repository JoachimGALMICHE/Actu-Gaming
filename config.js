/* ================================================================
   RÉGLAGES DU SITE : tout ce qui change souvent est ici.
   ================================================================ */
window.SITE = {
  // 1. Le nom : il se met à jour partout (en-tête, pied de page, onglets).
  nom: "Observatoire des mondes",
  nomProvisoire: true,              // false pour retirer l'étiquette « Nom provisoire »
  slogan: "Sorties, avis, guides et événements : le jeu vidéo raconté clairement.",
  email: "",                        // adresse affichée sur la page Contact

  // 2. Les articles d'exemple : false pour n'afficher que vos vrais articles.
  exemples: true,

  // 3. Les rubriques. Gardez le mot de gauche une fois le site en ligne : il est enregistré dans chaque article.
  rubriques: {
    sorties:    { nom: "Sorties à venir", un: "Sortie à venir", texte: "Les jeux annoncés, avec leur date et ce que l'on sait déjà." },
    avis:       { nom: "Avis",            un: "Avis",           texte: "Nos tests, avec une note et un point sur l'accessibilité de chaque jeu." },
    guides:     { nom: "Guides",          un: "Guide",          texte: "Des explications courtes pour débuter ou progresser." },
    evenements: { nom: "Événements",      un: "Événement",      texte: "Salons, saisons en jeu et rendez-vous de communauté." }
  },

  // 4. Les types de jeu. Même règle pour le mot de gauche.
  types: {
    "hack-n-slash": { nom: "Hack'n'slash", texte: "Des combats rapides, des hordes et du butin." },
    mmo:            { nom: "MMO",          texte: "Des mondes en ligne partagés par des milliers de joueurs." },
    rpg:            { nom: "RPG",          texte: "Des histoires, des choix et des personnages qui évoluent." },
    strategie:      { nom: "Stratégie",    texte: "Prévoir, construire et prendre la bonne décision." },
    plateforme:     { nom: "Plateforme",   texte: "Sauter, courir et explorer avec précision." },
    survie:         { nom: "Survie",       texte: "Récolter, s'abriter et tenir un jour de plus." }
  },

  // 5. La base Firebase : reliée au projet site-gaming-89770.
  firebase: {
    apiKey: "AIzaSyCn60-s7_bBeG8j30BoOYH1QKkvHCeGyJs",
    authDomain: "site-gaming-89770.firebaseapp.com",
    projectId: "site-gaming-89770",
    storageBucket: "site-gaming-89770.firebasestorage.app",
    messagingSenderId: "855256137615",
    appId: "1:855256137615:web:9b1894f94963e7702c95fa"
  }
};
