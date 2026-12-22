/* ================================================================
   RÉGLAGES DU SITE : tout ce qui change souvent est ici.
   ================================================================ */
window.SITE = {
  // 1. Le nom : il se met à jour partout (en-tête, pied de page, onglets).
  nom: "LevelUP",
  nomProvisoire: false,             // true pour afficher l'étiquette « Nom provisoire »
  slogan: "Actualité, guides, tests et événements : le jeu vidéo raconté clairement.",
  email: "",                        // adresse affichée sur la page Contact

  // 2. Les articles d'exemple : false pour n'afficher que vos vrais articles.
  exemples: true,

  // 3. Les rubriques. Gardez le mot de gauche une fois le site en ligne : il est enregistré dans chaque article.
  rubriques: {
    actualite:    { nom: "Actualité", un: "Actualité", texte: "Les annonces, les sorties et ce qui bouge dans le jeu vidéo." },
    guides:       { nom: "Guides", un: "Guide", texte: "Des explications courtes pour débuter ou progresser." },
    avis:         { nom: "Tests & Avis", un: "Test & avis", texte: "Nos tests, avec une note et un point sur l'accessibilité de chaque jeu." },
    evenements:   { nom: "Événements", un: "Événement", texte: "Salons, saisons en jeu et rendez-vous de communauté." },
    decouvertes:  { nom: "Découvertes", un: "Découverte", texte: "Des jeux moins connus qui méritent un détour." },
    societe:      { nom: "Jeu & Société", un: "Jeu & société", texte: "L'actualité du monde vue à travers les jeux : écologie, travail, mémoire, santé…" },
    dossiers:     { nom: "Dossiers", un: "Dossier", texte: "Un sujet exploré en profondeur, à lire tranquillement." }
  },

  // 4. Les types de jeu. Même règle pour le mot de gauche.
  types: {
    "action":        { nom: "Action", texte: "Jeux axés sur l'action" },
    "aventure":      { nom: "Aventure", texte: "Exploration et narration" },
    "rpg":           { nom: "RPG", texte: "Jeux de rôle" },
    "mmo":           { nom: "MMORPG", texte: "RPG massivement multijoueur" },
    "action-rpg":    { nom: "Action-RPG", texte: "Mélange action et RPG" },
    "hack-n-slash":  { nom: "Hack & Slash", texte: "Combats contre de nombreux ennemis" },
    "soulslike":     { nom: "Soulslike", texte: "Jeux inspirés de Dark Souls" },
    "fps":           { nom: "FPS", texte: "Tir à la première personne" },
    "tps":           { nom: "TPS", texte: "Tir à la troisième personne" },
    "battle-royale": { nom: "Battle Royale", texte: "Survivre face aux autres joueurs" },
    "moba":          { nom: "MOBA", texte: "Arènes de combat en équipe" },
    "strategie":     { nom: "Stratégie", texte: "Gestion et tactique" },
    "rts":           { nom: "RTS", texte: "Stratégie en temps réel" },
    "simulation":    { nom: "Simulation", texte: "Reproduction d'activités réelles" },
    "gestion":       { nom: "Gestion", texte: "Construction et gestion" },
    "survie":        { nom: "Survie", texte: "Collecte, exploration et survie" },
    "horreur":       { nom: "Horreur", texte: "Jeux horrifiques" },
    "plateforme":    { nom: "Plateforme", texte: "Sauts et parcours" },
    "course":        { nom: "Course", texte: "Jeux de vitesse et conduite" },
    "combat":        { nom: "Combat", texte: "Affrontements en duel" }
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
