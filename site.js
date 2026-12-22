/* En-tête, pied de page, compte, confort de lecture et lecture des articles : commun à toutes les pages. */
(function () {
  var S = window.SITE, FB = 'https://www.gstatic.com/firebasejs/10.12.0/firebase-', R = document.documentElement.style;
  var $ = function (i) { return document.getElementById(i); };
  var esc = S.esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); };
  S.fr = function (s) { return esc(s).replace(/ ([?!:;»])/g, '\u00a0$1'); };
  S.relie = !/A_REMPLIR/.test(S.firebase.apiKey);
  S.nomRubrique = function (k) { return S.rubriques[k] ? S.rubriques[k].un : (k || ''); };
  S.nomType = function (k) { return S.types[k] ? S.types[k].nom : (k || ''); };
  S.etiquette = function (a) { return [S.nomRubrique(a.rubrique), S.nomType(a.genre)].filter(Boolean).join(', '); };
  S.dateFr = function (d) {
    if (!d) return '';
    if (d.seconds != null) d = new Date(d.seconds * 1000);
    else if (!(d instanceof Date)) { var p = String(d).split('-'); d = new Date(p[0], p[1] - 1, p[2]); }
    return isNaN(d) ? '' : d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
  };
  var iso = function (d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };

  /* ---------- En-tête et pied de page ---------- */
  var LOGO = '<svg viewBox="0 0 14 14" aria-hidden="true"><path fill="var(--orange)" d="M7.2 0L10.6 3.1L14 6.9L10.2 6.3L10.5 9.3L7.1 8.7L3.8 9.4L4 6.4L0 7.2L3.3 3.4z"/><path fill="#F5EFE6" d="M3.9 10.4L10.4 10L10.2 11.6L4.1 11.9zM4.4 12.9L9.9 12.6L9.6 13.8L4.8 14z"/></svg>';
  var liens = function (o, p, f) { return Object.keys(o).map(function (k) { return f('categorie.html?' + p + '=' + k, o[k].nom); }).join(''); };
  S.titre = function (t) { document.title = t ? t + ' | ' + S.nom : S.nom; };
  S.entete = function () {
    var ic = document.createElement('link'); ic.rel = 'icon'; ic.href = 'logo.svg'; document.head.appendChild(ic);
    var ici = location.pathname.split('/').pop() || 'index.html', p = new URLSearchParams(location.search), a = function (h, n) {
      var q = h.split('?')[1], on = q ? ici === 'categorie.html' && p.get(q.split('=')[0]) === q.split('=')[1] : ici === h;
      return '<a href="' + h + '"' + (on ? ' aria-current="page"' : '') + '>' + esc(n) + '</a>';
    };
    var sel = function (id, l, o) { return '<label>' + l + '<select id="' + id + '">' + o.map(function (x) { return '<option value="' + x[0] + '">' + x[1] + '</option>'; }).join('') + '</select></label>'; };
    document.write('<a class="saut" href="#contenu">Aller au contenu</a>'
      + '<div id="topbar"><span id="topbar-date"></span><span class="tb"><button type="button" id="bc" aria-expanded="false" aria-controls="confort">Confort de lecture</button><span id="topbar-right"><a href="connexion.html">Connexion</a></span></span></div>'
      + '<div id="confort" hidden>' + sel('p-police', 'Police du texte', [['', 'Inter (par défaut)'], ['lex', 'Lexend'], ['atk', 'Atkinson Hyperlegible'], ['od', 'OpenDyslexic']])
      + sel('p-taille', 'Taille du texte', [['', 'Normale'], ['1.15', 'Grande'], ['1.3', 'Très grande']]) + sel('p-esp', 'Espacement', [['', 'Normal'], ['1', 'Aéré'], ['2', 'Très aéré']])
      + '<button type="button" id="p-zero">Réinitialiser</button></div>'
      + '<header id="tete"><div class="ht"><div><div class="marque"><a class="marque" href="index.html">' + LOGO + '<span class="nom-site">' + esc(S.nom) + '</span></a>' + (S.nomProvisoire ? '<span class="prov">Nom provisoire</span>' : '') + '</div>'
      + '<p class="sous">' + S.fr(S.slogan) + '</p><p class="sous">Vous souhaitez contribuer\u00a0? <a href="devenir-auteur.html">Devenir auteur</a></p></div>'
      + '<form class="chercher" action="categorie.html" role="search"><input id="q" name="q" type="search" placeholder="Rechercher un article" aria-label="Rechercher un article"><button>Chercher</button></form></div>'
      + '<nav id="cats" aria-label="Rubriques">' + a('index.html', 'Accueil') + liens(S.rubriques, 'cat', a) + '<i></i><details id="genres"' + (S.types[p.get('type')] ? ' class="ici"' : '') + '><summary>Types de jeu</summary><div>' + Object.keys(S.types).map(function (k) { return a('categorie.html?type=' + k, S.types[k].nom).replace('</a>', '<span>' + S.fr(S.types[k].texte) + '</span></a>'); }).join('') + '</div></details></nav></header><span id="contenu" tabindex="-1"></span>');
    $('topbar-date').textContent = new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).replace(/^./, function (c) { return c.toUpperCase(); });
    var g = $('genres');
    document.addEventListener('click', function (e) { if (!g.contains(e.target)) g.open = false; });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && g.open) { g.open = false; g.querySelector('summary').focus(); } });
    confort();
  };
  S.pied = function () {
    var li = function (h, n) { return '<li><a href="' + h + '">' + esc(n) + '</a></li>'; };
    document.write('<footer id="pied"><div class="fg"><div><p class="n">' + esc(S.nom) + '</p><p>' + S.fr(S.slogan) + '</p></div><div><h2>Rubriques</h2><ul>' + liens(S.rubriques, 'cat', li) + '</ul></div><div><h2>Types de jeu</h2><ul class="deux">' + liens(S.types, 'type', li)
      + '</ul></div><div><h2>Le site</h2><ul>' + li('apropos.html', 'À propos') + li('charte.html', 'Charte éditoriale') + li('devenir-auteur.html', 'Devenir auteur') + li('contact.html', 'Contact') + li('connexion.html', 'Connexion') + '</ul></div></div>'
      + '<small>© ' + new Date().getFullYear() + ' ' + esc(S.nom) + (S.exemples ? '. Les articles d\'exemple (jeux, dates, notes, événements, images) sont inventés.' : '') + '</small></footer>');
  };

  /* ---------- Confort de lecture ---------- */
  var F = { lex: 'Lexend,Verdana,sans-serif', atk: '"Atkinson Hyperlegible",Verdana,sans-serif', od: 'OpenDyslexic,Verdana,sans-serif' }, E = { 1: ['.04em', '.14em', '1.85'], 2: ['.08em', '.24em', '2.05'] };
  function applique(v) {
    var m = function (k, x) { x ? R.setProperty(k, x) : R.removeProperty(k); };
    m('--corps', F[v[0]]); m('--titre', F[v[0]]); m('--k', v[0] === 'od' ? '.68' : ''); m('font-size', v[1] ? v[1] * 100 + '%' : '');
    ['--ls', '--ws', '--lh'].forEach(function (k, i) { m(k, E[v[2]] && E[v[2]][i]); });
  }
  var lu = []; try { lu = JSON.parse(localStorage.confort || '[]'); } catch (e) {} applique(lu);
  function confort() {
    var ids = ['p-police', 'p-taille', 'p-esp'], fait = function () { var v = ids.map(function (i) { return $(i).value; }); applique(v); try { localStorage.confort = JSON.stringify(v); } catch (e) {} };
    ids.forEach(function (i, n) { $(i).value = lu[n] || ''; $(i).onchange = fait; });
    $('p-zero').onclick = function () { ids.forEach(function (i) { $(i).value = ''; }); fait(); };
    $('bc').onclick = function () { var c = $('confort'); c.hidden = !c.hidden; this.setAttribute('aria-expanded', !c.hidden); };
  }

  /* ---------- Menu du compte connecté ---------- */
  S.roles = { 'super-admin': 'Super-administrateur', 'moderateur-redaction': 'Modérateur de rédaction', 'redacteur': 'Rédacteur', 'moderateur-comments': 'Modérateur de commentaires', 'lecteur-commentateur': 'Lecteur-commentateur', 'lecteur': 'Lecteur' };
  S.peut = { ecrire: ['super-admin', 'moderateur-redaction', 'redacteur'], moderer: ['super-admin', 'moderateur-redaction'], commenter: ['super-admin', 'moderateur-redaction', 'redacteur', 'moderateur-comments', 'lecteur-commentateur'], supprimerCom: ['super-admin', 'moderateur-redaction', 'moderateur-comments'] };
  S.menu = window.buildBurger = function (p, auth, signOut) {
    var el = $('topbar-right'); if (!el) return;
    var l = function (h, t) { return '<a href="' + h + '">' + t + '</a>'; }, m = l('profil.html', 'Mon profil');
    if (S.peut.ecrire.includes(p.role)) m += l('creer-article.html', 'Créer un article') + l('auteurs.html', 'Base auteurs');
    if (S.peut.moderer.includes(p.role)) m += l('moderation.html', 'Modération') + l('disposition.html', 'Disposition') + l('pubs.html', 'Publicités');
    if (p.role === 'super-admin') m += l('gestion-comptes.html', 'Comptes') + l('permissions.html', 'Permissions') + l('sauvegarde.html', 'Sauvegarde');
    el.innerHTML = '<button type="button" id="bm" aria-expanded="false" aria-controls="menu-compte">' + esc(p.prenom + ' ' + p.nom) + ' <span aria-hidden="true">▾</span></button><div id="menu-compte" hidden><p>' + esc(S.roles[p.role] || p.role) + '</p>' + m + '<button type="button" id="deco">Déconnexion</button></div>';
    var b = $('bm'), d = $('menu-compte'), ouvre = function (o) { d.hidden = !o; b.setAttribute('aria-expanded', o); };
    b.onclick = function () { ouvre(d.hidden); };
    document.addEventListener('click', function (e) { if (!el.contains(e.target)) ouvre(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !d.hidden) { ouvre(false); b.focus(); } });
    $('deco').onclick = function () { signOut(auth).then(function () { location.href = 'connexion.html'; }); };
  };

  /* ---------- Base de données (pages publiques) ---------- */
  var base;
  S.base = function () { // renvoie null si Firebase n'est pas encore relié
    if (!S.relie) return Promise.resolve(null);
    return base = base || Promise.all([import(FB + 'app.js'), import(FB + 'auth.js'), import(FB + 'firestore.js')]).then(function (m) {
      var app = m[0].getApps().length ? m[0].getApps()[0] : m[0].initializeApp(S.firebase);
      return { auth: m[1].getAuth(app), db: m[2].getFirestore(app), a: m[1], f: m[2] };
    }).catch(function (e) { console.warn('Firebase :', e); return null; });
  };
  S.session = function () { // le profil connecté, ou null ; met aussi le menu à jour
    return S.base().then(function (b) {
      return b && new Promise(function (ok) {
        b.a.onAuthStateChanged(b.auth, function (u) {
          if (!u) return ok(null);
          b.f.getDoc(b.f.doc(b.db, 'users', u.uid)).then(function (s) {
            if (!s.exists()) return ok(null);
            var p = Object.assign({}, s.data(), { uid: u.uid }); S.menu(p, b.auth, b.a.signOut); ok(p);
          }).catch(function (e) { console.warn(e); ok(null); });
        });
      });
    });
  };

  /* ---------- Articles ---------- */
  S.depuisBase = function (id, d) { // un document Firestore, mis au même format que les exemples
    var j = d.datePublication || (d.publieLe && d.publieLe.seconds ? iso(new Date(d.publieLe.seconds * 1000)) : d.soumisLe && d.soumisLe.seconds ? iso(new Date(d.soumisLe.seconds * 1000)) : '');
    return { id: id, rubrique: d.rubrique === 'sorties' ? 'actualite' : d.rubrique, genre: d.genre, jeu: d.jeu || '', titre: d.titre || '', chapeau: d.chapeau || '', auteur: [d.auteurNom].concat(d.coauteurs || []).filter(Boolean).join(', '), date: j, duree: d.duree || '', note: d.note || '', sortie: d.dateSortie || '', evenement: d.dateEvenement || '', lieu: d.lieu || '', image: d.imageTitre || '', legende: d.imageLegende || '', tags: d.tags || [], blocs: d.blocks || [], conflit: d.conflit || '', soumisPar: d.soumisPar || '' };
  };
  S.estExemple = function (id) { return (window.EXEMPLES || []).some(function (a) { return a.id === id; }); };
  S.exemplesActifs = function () { return S.exemples ? (window.EXEMPLES || []).slice() : []; };
  S.articles = function () { // exemples + articles publiés, du plus récent au plus ancien
    return S.base().then(function (b) {
      if (!b) return [];
      return b.f.getDocs(b.f.query(b.f.collection(b.db, 'articles'), b.f.where('statut', '==', 'publie'))).then(function (s) { return s.docs.map(function (d) { return S.depuisBase(d.id, d.data()); }); }).catch(function (e) { console.warn('Articles :', e); return []; });
    }).then(function (r) { return r.concat(S.exemplesActifs()).sort(function (x, y) { return x.date < y.date ? 1 : x.date > y.date ? -1 : 0; }); });
  };

  /* ---------- Morceaux d'affichage ---------- */
  var url = function (a) { return 'article.html?id=' + encodeURIComponent(a.id); };
  S.imageSure = function (u) { return /^(data:image\/|https?:\/\/)/i.test(u || '') ? u : ''; };
  S.lienSur = function (u) { return /^https?:\/\//i.test(u || '') ? u : ''; };
  S.visuel = function (a) { var u = S.imageSure(a.image); return u ? '<img src="' + esc(u) + '" alt="" loading="lazy">' : window.paysage(a); };
  S.info = function (a) { return a.sortie ? 'Sortie le ' + S.dateFr(a.sortie) : a.evenement ? S.dateFr(a.evenement) + (a.lieu ? ', ' + esc(a.lieu) : '') : a.note ? 'Note\u00a0: ' + esc(a.note) + ' sur 10' : a.date ? 'Publié le ' + S.dateFr(a.date) : ''; };
  var img = S.img = function (a, r) { return '<a class="img ' + r + '" href="' + url(a) + '" tabindex="-1" aria-hidden="true">' + S.visuel(a) + '</a>'; };
  var tit = S.tit = function (a, h) { return '<' + h + '><a href="' + url(a) + '">' + S.fr(a.titre) + '</a></' + h + '>'; };
  var et = function (a) { return esc(S.etiquette(a)); }, meta = function (a) { return '<p class="meta">' + S.info(a) + '</p>'; };
  S.ligne = function (a) { return '<div class="li"><p class="rub">' + et(a) + '</p>' + tit(a, 'h3') + meta(a) + '</div>'; };
  S.une = function (a) { return '<section class="hero"><div><p class="rub cat">' + et(a) + '</p>' + tit(a, 'h2') + '<p class="excr">' + S.fr(a.chapeau) + '</p><p class="meta"><b>' + S.info(a) + '</b>' + (a.auteur ? ', par ' + esc(a.auteur) : '') + '</p></div>' + img(a, 'r32') + '</section>'; };
  S.trio = function (l) {
    var g = function (a) { return a ? '<div>' + img(a, 'r32') + '<span class="pill">' + et(a) + '</span>' + tit(a, 'h3') + '<p class="excr">' + S.fr(a.chapeau) + '</p>' + meta(a) + '</div>' : '<div></div>'; };
    return '<section class="tiers">' + g(l[0]) + g(l[1]) + '<div><h2 class="lt">À lire aussi</h2>' + l.slice(2).filter(Boolean).map(S.ligne).join('') + '</div></section>';
  };
  S.grille = function (l) { return '<div class="grille">' + l.filter(Boolean).map(function (a) { return '<div>' + img(a, 'r32') + '<p class="rub">' + et(a) + '</p>' + tit(a, 'h3') + meta(a) + '</div>'; }).join('') + '</div>'; };
  S.rang = function (a) { return '<div class="rang">' + img(a, 'r32') + '<div><span class="pill">' + et(a) + '</span>' + tit(a, 'h2') + '<p class="excr">' + S.fr(a.chapeau) + '</p>' + meta(a) + '</div></div>'; };
  S.lettre = function () { return '<section class="lettre"><div><h2>La lettre de la rédaction</h2><p class="excr">Chaque semaine, les sorties et les guides à ne pas manquer.</p></div><span class="pill">En cours de mise en œuvre</span></section>'; };
  S.pub = function (p) { var u = S.imageSure(p.img); return '<a class="pub" href="' + esc(S.lienSur(p.lien) || '#') + '" target="_blank" rel="noopener sponsored">' + (u ? '<img src="' + esc(u) + '" alt="">' : '') + '<span><span class="rub">Publicité</span><b>' + esc(p.titre) + '</b>' + esc(p.texte) + '</span></a>'; };
})();
