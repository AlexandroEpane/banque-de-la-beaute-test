{
const $ = (s, o = document) => o.querySelector(s), $$ = (s, o = document) => [...o.querySelectorAll(s)];
const eur = n => n.toLocaleString('fr-FR', {minimumFractionDigits: n % 1 ? 2 : 0}) + '\u00a0€';
const ic = (n, c = '') => `<svg class="${c}" aria-hidden="true"><use href="#i-${n}"/></svg>`;

const P = [
 ['serum','Kojie San','Super sérum niacinamide et acide kojique',45,50,'taches eclat pores hydratation','Sérum visage à la niacinamide et à l’acide kojique, en flacon pompe.'],
 ['melano','Melano CC','Essence à la vitamine C',30,0,'taches eclat','Essence japonaise concentrée en vitamine C, à poser après le nettoyage.'],
 ['faded','Topicals','Faded, sérum sans odeur',55,0,'taches corps','Pour les taches et les marques après boutons, visage et corps.'],
 ['ks135','Kojie San','Savon classique 135 g',20,0,'corps eclat','Le pain orange emblématique de Kojie San, pour le visage et le corps.'],
 ['toner','Kojie San','Toner pores dilatés',30,0,'pores rides','Lotion tonique pour les peaux grasses et les pores visibles.'],
 ['hada','Hada Labo','Lotion premium 7 acides hyaluroniques',30,0,'hydratation rides','Lotion japonaise aux sept types d’acide hyaluronique, pour les peaux qui tiraillent.'],
 ['pinky','Banque de la Beauté','Kit Pinky Lips',35,40,'levres','Le duo maison, baume de soin et gloss hydratant. Chacun existe aussi seul.'],
 ['sali','Kojie San','Savon à l’acide salicylique 100 g',20,0,'imperfections pores taches corps','Nettoie les peaux grasses et à imperfections.'],
 ['creme','Kojie San','Crème visage',35,0,'hydratation eclat rides taches','Crème légère, non grasse, à la vitamine E et à l’huile de rose musquée.'],
 ['spf','Skin Doctor','Écran solaire SPF 60',35,0,'solaire','Protection visage et corps. Le geste indispensable quand on traite des taches.'],
 ['glyco','Kojie San','Savon à l’acide glycolique 100 g',20,0,'eclat taches corps','Pour lisser le grain de peau et réveiller l’éclat.'],
 ['huile','Banque de la Beauté','Huile peeling jaune',35,0,'corps','Huile exfoliante pour le corps, contre les taches et les vergetures.'],
 ['wash','Kojie San','Nettoyant visage 100 g',30,0,'imperfections pores eclat','Nettoyant quotidien du visage, matin et soir.'],
 ['nia','Kojie San','Savon au niacinamide 100 g',20,0,'pores eclat taches corps','Savon doux pour lisser et affiner le grain de peau.'],
 ['vitc','Kojie San','Savon à la vitamine C 100 g',20,0,'eclat taches corps','Savon à la vitamine C pour les teints ternes.'],
 ['liplite','Lip Lite','Baume réparateur fraise SPF 15',25,30,'levres solaire','Huile de jojoba, huile d’amande et beurre de karité, avec SPF 15.'],
 ['jennie','Jennie Moon','Baume corps 40x Pro Derma Plus 500 g',38,40,'corps hydratation','Grand pot pour le corps.'],
 ['hadalait','Hada Labo','Lait hydratant anti-taches',25,30,'hydratation taches','Lait japonais léger, en dernière étape de la routine.'],
 ['nomarks','Parley','Nomarks, contour de l’œil',35,0,'cernes','Crème ciblée pour la pigmentation autour des yeux.'],
 ['noir','Banque de la Beauté','Savon noir nigérian 500 g',100,0,'eclat taches corps','Savon noir africain, curcuma, bois de santal, beurre d’avocat et miel.'],
 ['mamie','Banque de la Beauté','Savon de mamie',40,0,'taches','Savon artisanal dans sa pochette, pour les taches et le mélasma.'],
 ['ks2','Kojie San','Duo de savons 2 × 135 g',25,0,'corps eclat','Deux pains orange Kojie San.'],
 ['scrub','Parley','Gommage crème corps',25,0,'corps','Gommage crémeux pour le corps.'],
 ['goldie','Parley','Savon Goldie',18,0,'eclat','Savon parfumé, pour le visage et le corps.'],
 ['qasil','Banque de la Beauté','Poudre de qasil somali',18,0,'eclat imperfections pores','Feuilles séchées finement moulues, en masque ou en nettoyant.',1],
 ['masque','Banque de la Beauté','Masque aux plantes',35,0,'eclat taches corps','Masque en poudre à base de plantes, à mélanger avec de l’eau ou du lait.',1]
].map(([id,marque,nom,prix,avant,b,txt,photo]) => ({id,marque,nom,prix,avant,b:b.split(' '),txt,photo}));
const p = id => P.find(x => x.id === id), dispo = id => !!p(id);
const src = (n, l, s) => `src="img/${n}.webp" srcset="${l.map((w, k) => `img/${n}${k < l.length - 1 ? '-' + w : ''}.webp ${w}w`).join(', ')}" sizes="${s}"`;
const SRC = {
  vignette: n => src(n, [260,540,900], '84px'),
  carte: n => src(n, [260,540,900], '(min-width:1000px) 370px, (min-width:640px) 200px, 41vw'),
  pleine: n => src(n, [260,540,900], '(min-width:640px) 480px, 80vw'),
  fiche: n => src('s-' + n, [1080,1350], '(min-width:640px) 620px, 80vw'),
  besoin: (n, grand) => src('b-' + n, [360,600], grand ? '(min-width:640px) 480px, 90vw' : '120px'),
  test: n => src('q-' + n, [440], '(min-width:640px) 236px, 44vw')
};
const img = (x, s = 'carte') => `<img ${SRC[s](x.id)} alt="" loading="lazy" decoding="async">`;
const cle = (i, n = 0) => FICHES[i].v ? `${i}~${n}` : i;
function art(k) { const [i, n] = k.split('~'), x = p(i), v = n && FICHES[i].v[n]; return v ? {...x, k, format:v[0], prix:v[1], avant:v[2] || 0} : {...x, k}; }
const OFFRE = {lot:10, des:3, club:15};
const pct = n => `−${n}\u00a0%`, rond = n => Math.round(n * 100) / 100;
const lotOk = l => new Set(l.map(k => k.split('~')[0])).size >= OFFRE.des;
const tarif = l => { const plein = rond(l.reduce((t,k) => t + art(k).prix, 0)); return [plein, lotOk(l) ? rond(plein * (1 - OFFRE.lot / 100)) : plein]; };
const prixLot = l => { const [plein, net] = tarif(l); return net < plein ? `<s>${eur(plein)}</s> ${eur(net)}` : eur(plein); };
const wa = t => `https://wa.me/33753874956?text=${encodeURIComponent(t)}`;
const boutonWa = (texte, nom, c = '') => `<a class="wa ${c}" href="${wa(texte)}" target="_blank" rel="noopener">${ic('wa')}<span>${nom}</span></a>`;
const mailer = (id, b) => `<div class="mailer"><label class="cache" for="${id}">Adresse e-mail</label><input id="${id}" type="email" autocomplete="email" placeholder="Ton adresse e-mail" required><button class="btn">${b}</button></div>`;
const remetMail = z => $$('input[type=email]', z).forEach(i => i.value = S.champs.mail || '');
const mini = (x, s = 'vignette') => `<span class="mini ${x.photo ? 'photo' : ''}">${img(x, s)}</span>`;

const B = {
 taches:['Taches et hyperpigmentation','Taches'], imperfections:['Boutons et imperfections','Boutons'],
 eclat:['Teint terne, éclat','Éclat'], hydratation:['Peau sèche, hydratation','Hydratation'],
 corps:['Soins du corps','Corps'], levres:['Lèvres sèches ou pigmentées','Lèvres'],
 cernes:['Contour des yeux','Cernes'], rides:['Rides et fermeté','Rides'],
 pores:['Pores visibles, brillance','Pores'], solaire:['Protection solaire','Solaire']};

const S = {vue:'accueil', filtre:'tous', onglet:0, panier:{}, quiz:{}, pas:0, court:false, comp:{zone:'visage', pas:0, visage:{}, corps:{}}, mes:[], club:false, garde:false, recue:false, rdv:{formule:'coaching', zone:'visage', jour:0, heure:'10:00'}, champs:{}};
const compte = k => P.filter(x => x.b.includes(k)).length;
const doux = matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth';

const prix = x => `<span class="prix">${eur(x.prix)}${x.avant ? `<s>${eur(x.avant)}</s>` : ''}</span>`;
const etoiles = n => `<span class="etoiles" role="img" aria-label="${String(n).replace('.', ',')} sur 5"><span>${ic('etoile').repeat(5)}</span><span style="width:${n * 20}%">${ic('etoile').repeat(5)}</span></span>`;
const moyenne = l => Math.round(l.reduce((t,a) => t + a[0], 0) / l.length * 10) / 10;
const tousAvis = Object.entries(AVIS).flatMap(([id,l]) => l.map(a => [id, ...a]));
const elance = x => !x.photo && TAILLE[x.id][1] / TAILLE[x.id][0] > 1.3; // tube ou flacon : il dépasse en haut de sa colonne
const sansFond = x => `<span class="sans-fond${x.photo ? ' photo' : elance(x) ? ' elance' : ''}">${img(x)}</span>`;
const unAvis = ([id,n,qui,date,t], lien) => `<li>${etoiles(n)}<p class="dit"${/^This/.test(t) ? ' lang="en"' : ''}>${t || '<em>Note laissée sans commentaire</em>'}</p><small><b>${qui}</b>, ${date}</small>${lien ? `<button class="sur" data-fiche="${id}" data-avis-direct>${mini(p(id))}<span>${p(id).nom}</span></button>` : ''}</li>`;
const carte = x => `<article class="soin"><div class="boite"><button class="vue ${x.photo ? 'photo' : ''}" data-fiche="${x.id}" aria-label="Voir ${x.nom}">${img(x)}</button>${x.avant ? `<span class="remise">−${Math.round(100 - x.prix / x.avant * 100)}\u00a0%</span>` : ''}<button class="plus" data-ajout="${x.id}" aria-label="Ajouter ${x.nom} au panier">${ic('sac')}</button></div><small>${x.marque}</small><h3>${x.nom}</h3>${AVIS[x.id] ? `<span class="mini-note">${etoiles(moyenne(AVIS[x.id]))}<span>${AVIS[x.id].length} avis</span></span>` : ''}${prix(x)}</article>`;

const annonces = [`<a href="#club">${pct(OFFRE.club)} sur ta première commande</a>`, `<a href="#routine">${pct(OFFRE.lot)} dès ${OFFRE.des} soins différents</a>`, '<button data-page="expedition">Expédié en 24 à 72\u00a0h, avec suivi</button>'];
let an = 0, minuteur;
function annonce(d = 0) { an = (an + d + annonces.length) % annonces.length; $('#annonce').innerHTML = annonces[an]; }
const tourne = () => { clearInterval(minuteur); if (doux === 'smooth') minuteur = setInterval(() => annonce(1), 5000); };

const hero = $('#hero'), clairs = [0, 1, 0];
$('#hero-points').innerHTML = $$('.slide').map((_, i) => `<button data-slide="${i}" aria-label="Image ${i + 1}"><i></i></button>`).join('');
function points() {
  const n = Math.round(hero.scrollLeft / hero.clientWidth) || 0;
  $$('#hero-points button').forEach((b, i) => b.setAttribute('aria-current', i === n));
  $('#hero-points').classList.toggle('fonce', !!clairs[n]);
  $('#tete').classList.toggle('sombre', S.vue === 'accueil' && n === 0);
}
hero.addEventListener('scroll', points, {passive:true});
const pose = () => $('#tete').classList.toggle('pose', scrollY > 60);
addEventListener('scroll', pose, {passive:true});

$('#l-besoins').innerHTML = ['taches','imperfections','eclat','hydratation','corps','levres','cernes','rides'].map(k => `<button data-besoin="${k}"><span><img ${SRC.besoin(k === 'imperfections' ? 'boutons' : k)} alt="" loading="lazy"></span><b>${B[k][1]}</b><small>${compte(k)} soins</small></button>`).join('').replace(/>1 soins/g, '>1 soin');
function fleche(l) {
  if (l.parentElement.className === 'glisse') return;
  const g = document.createElement('div'); g.className = 'glisse'; l.replaceWith(g); g.append(l);
  g.insertAdjacentHTML('beforeend', `<button class="suite fin" aria-label="Voir la suite">${ic('d')}</button>`);
  const f = g.lastElementChild; let x0 = 0;
  const etat = () => {
    f.classList.toggle('fin', l.scrollLeft + l.clientWidth > l.scrollWidth - 12);
    const v = l.matches('.cartes-avis,#l-actifs') ? l.firstElementChild : l.querySelector('.vue,.mini,span'); if (!v) return;
    const r = v.getBoundingClientRect(); if (r.height) f.style.top = r.top - g.getBoundingClientRect().top + r.height / 2 + 'px';
  };
  const va = s => l.scrollBy({left:s * l.clientWidth * .78, behavior:'smooth'});
  f.onclick = () => va(1);
  f.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, {passive:true});
  f.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 14) { e.preventDefault(); va(d < 0 ? 1 : -1); } });
  l.addEventListener('scroll', etat, {passive:true}); new ResizeObserver(etat).observe(l); new MutationObserver(etat).observe(l, {childList:true});
}

const onglets = [['Visage','serum toner creme melano hada wash spf'],['Corps','faded ks135 jennie huile ks2 scrub'],['Savons','nia vitc glyco sali goldie'],['Lèvres','pinky liplite']];
function soins() {
  $('#onglets').innerHTML = onglets.map(([n], i) => `<button data-onglet="${i}" aria-pressed="${S.onglet === i}">${n}</button>`).join('');
  $('#l-soins').innerHTML = onglets[S.onglet][1].split(' ').map(i => carte(p(i))).join('');
  $('#l-soins').scrollLeft = 0;
}
$('#l-rituels').innerHTML = ['noir','huile','masque','mamie','qasil'].map(i => carte(p(i))).join('');
$('#l-actifs').innerHTML = [
 ['Niacinamide','La vitamine B3. Elle aide à unifier le teint et à affiner le grain de peau. Elle s’entend bien avec presque tout.','serum'],
 ['Acide kojique','Un actif japonais, pour les taches visibles. Il demande une protection solaire tous les matins.','ks135'],
 ['Vitamine C','Elle réveille les teints ternes. À poser sur peau propre, avant la crème.','melano'],
 ['Acide hyaluronique','Il retient l’eau dans la peau. Parfait si ton visage tiraille après la douche.','hada'],
 ['Beurre de karité','Il vient d’Afrique de l’Ouest. Il nourrit et protège les zones sèches, comme les lèvres.','liplite']
].map(([n,t,i]) => `<article class="actif"><h3>${n}</h3><p>${t}</p><button data-fiche="${i}">${mini(p(i))}<span>${p(i).nom}</span></button></article>`).join('');
$('#t-depart').innerHTML = [['taches','Taches'],['imperfections','Boutons'],['pores','Pores, brillance'],['hydratation','Peau sèche'],['eclat','Teint terne'],['rides','Rides'],['corps','Corps'],['cernes','Cernes'],['levres','Lèvres']].map(([v,t]) => `<button data-depart="${v}">${t}</button>`).join('');
$('#faq').innerHTML = [
 ['Quand ma commande part-elle\u00a0?','Les articles en stock partent sous 24 à 72\u00a0h ouvrables. La livraison prend ensuite 3 à 5 jours ouvrables, avec un numéro de suivi envoyé par e-mail. <button class="lien" data-page="expedition">Tout sur l’expédition</button>'],
 ['Livrez-vous à l’international\u00a0?','Oui. Les frais sont calculés au moment du paiement. Des frais de douane peuvent s’ajouter hors de l’Union européenne.'],
 ['Puis-je annuler ma commande\u00a0?','Oui, tant que le colis n’est pas parti, et au plus tard 24\u00a0h après l’achat. Écris-nous sur WhatsApp.'],
 ['Comment retourner un produit\u00a0?','Tu as 14 jours après réception. L’article doit être non ouvert, dans son emballage d’origine. Écris-nous avant de le renvoyer. <button class="lien" data-page="retours">Tout sur les retours</button>'],
 ['Quels paiements acceptez-vous\u00a0?','Visa, Mastercard, Maestro et PayPal.']
].map(([q,r]) => `<details><summary>${q}</summary><p>${r}</p></details>`).join('') + boutonWa('Bonjour, j’ai une question.', 'Poser une autre question', 'plein');
$$('[data-wa]').forEach(a => { a.href = wa('Bonjour, j’ai une question sur vos soins.'); a.target = '_blank'; a.rel = 'noopener'; });

{
  const c = $('#compare'), r = $('input', c); let tenu = false, touche = false;
  const place = n => { n = Math.max(0, Math.min(100, n)); r.value = n; c.style.setProperty('--x', n + '%'); c.classList.toggle('peu', n < 24); c.classList.toggle('tout', n > 76); };
  const suis = e => { const b = c.getBoundingClientRect(); place((e.clientX - b.left) / b.width * 100); };
  c.addEventListener('pointerdown', e => { if (e.button) return; tenu = touche = true; c.setPointerCapture(e.pointerId); if (e.pointerType === 'mouse') { e.preventDefault(); suis(e); } });
  c.addEventListener('pointermove', e => { if (tenu) suis(e); });
  c.addEventListener('pointerup', e => { if (tenu) suis(e); tenu = false; });
  c.addEventListener('pointercancel', () => tenu = false);
  r.addEventListener('input', () => { touche = true; place(+r.value); });
  if (doux === 'smooth') new IntersectionObserver((l, o) => { if (!l[0].isIntersecting) return; o.disconnect(); const t0 = performance.now(); const pas = t => { if (touche) return; const k = Math.min(1, (t - t0) / 1900); place(50 + Math.sin(k * Math.PI * 2) * 17 * (1 - k * .35)); if (k < 1) requestAnimationFrame(pas); else place(50); }; requestAnimationFrame(pas); }, {threshold:.6}).observe(c);
}

const note = moyenne(tousAvis.map(a => [a[1]]));
$('#l-avis').innerHTML = `<div class="note-avis"><b>${String(note).replace('.', ',')}</b><div>${etoiles(note)}<p>${tousAvis.length} avis laissés sur la boutique</p></div></div><ul class="rang cartes-avis" tabindex="0" aria-label="Avis laissés sur la boutique">${['Raïna f. M. f.','Aubrey','Djibril A.','Anne','Pretty k.','Ryann','Kounda F.','Cycy','Corine m. K.'].map(q => unAvis(tousAvis.find(a => a[2] === q), true)).join('')}</ul>`;

const marques = [['Kojie San','m-a'],['Hada Labo','m-b'],['Topicals','m-c'],['Banque de la Beauté','m-d'],['Melano CC','m-e'],['Jennie Moon','m-f'],['Parley','m-g'],['Lip Lite','m-h'],['Skin Doctor','m-i']];
const defile = k => `<ul ${k ? 'aria-hidden="true"' : ''}>${marques.map(([n,c]) => `<li><button class="${c}" data-va="boutique" data-mot="${n}" ${k ? 'tabindex="-1"' : ''}>${n}</button></li>`).join('')}</ul>`;
$('#bande').innerHTML = `<div class="defile">${[0,1,2,3].map(defile).join('')}</div><button class="pause" data-pause aria-pressed="false" aria-label="Arrêter le défilement des marques"></button>`;

const plat = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
function boutique() {
  $('#filtres').innerHTML = [['tous','Tout'], ...Object.entries(B).map(([k,v]) => [k,v[1]])].map(([k,n]) => `<button data-filtre="${k}" aria-pressed="${S.filtre === k}">${n}</button>`).join('');
  const q = plat($('#q').value.trim());
  const l = P.filter(x => (S.filtre === 'tous' || x.b.includes(S.filtre)) && (!q || plat([x.marque, x.nom, x.txt, ...x.b.map(b => B[b][0])].join(' ')).includes(q)));
  $('#compte').textContent = `${l.length} soin${l.length > 1 ? 's' : ''}`;
  const m = marques.find(([n]) => plat(n) === q);
  $('#vue-boutique h1').textContent = S.filtre === 'tous' ? (m ? m[0] : 'Tous les soins') : B[S.filtre][0];
  $('#grille').innerHTML = l.map(carte).join('') || `<div class="vide"><p>Aucun soin ne correspond. Essaie un autre mot, ou laisse le test choisir pour toi.</p><button class="btn" data-test style="margin-top:18px">Faire mon test de peau</button></div>`;
}
function va(v, ancre) {
  S.vue = v; document.body.dataset.vue = v;
  $('#vue-accueil').hidden = v !== 'accueil'; $('#vue-boutique').hidden = v !== 'boutique';
  $$('.barre [data-va]').forEach(b => b.toggleAttribute('aria-current', b.dataset.va === v));
  points(); if (v === 'boutique') boutique();
  const a = ancre && $(ancre);
  a ? a.scrollIntoView({behavior:doux}) : scrollTo({top:0, behavior:'instant'});
  pose();
}

const etapes = () => TEST.suite(S.quiz);
const routine = court => TEST.composer(S.quiz, {p, dispo, fiche:FICHES, inci:INCI, verdict:ACCORDS.verdict, tarif:l => tarif(l.map(i => cle(i)))}, court);
const sur = t => t.replace(/[&<>"']/g, c => `&#${c.charCodeAt()};`);
function reponses(v) { try { if (!v) return JSON.parse(sessionStorage.getItem('bb-test')); sessionStorage.setItem('bb-test', JSON.stringify(v)); } catch {} }
const avance = (n, total) => `<span class="tour" style="--p:${n / total}" role="img" aria-label="Question ${n} sur ${total}"><svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21"/><circle cx="24" cy="24" r="21" pathLength="1"/></svg><b>${n}/${total}</b></span>`;
function quiz() {
  const z = $('#quiz'), E = etapes(), n = S.pas = Math.min(S.pas, E.length), fini = n >= E.length;
  const tete = `<div class="haut">${n ? `<button class="ico" data-retour aria-label="Question précédente">${ic('g')}</button>` : '<span></span>'}${fini ? '<span>Ta routine</span>' : avance(n + 1, E.length)}<button class="ico" data-ferme aria-label="Fermer le test">${ic('x')}</button></div>`;
  reponses({quiz:S.quiz, pas:n});
  if (!fini) {
    const k = E[n], x = TEST.Q[k], s = typeof x.s === 'function' ? x.s(S.quiz) : x.s;
    const liste = x.champ ? `<input class="champ" id="q-prenom" value="${sur(S.quiz[k] || '')}" placeholder="${x.champ}" aria-labelledby="q-titre" autocomplete="given-name" autocapitalize="words" enterkeyhint="next" maxlength="24">`
      : `<div class="choix ${x.photos ? 'photos' : x.couleurs ? 'teintes' : ''}">${x.r.map(([v,t,d]) => `<button data-rep="${v}" class="${x.photos && v === x.seul ? 'entier' : ''}">${x.photos && v !== x.seul ? `<img ${SRC.test(v)} alt="">` : ''}${x.couleurs ? `<em style="background:${d}"></em>` : ''}<span>${t}${d === '*' ? ic('etoile', 'mieux') : d && !x.couleurs ? `<small>${d}</small>` : ''}</span><i>${x.n && !x.ordre || v === x.seul ? ic('ok') : ''}</i></button>`).join('')}</div>`;
    z.innerHTML = `${tete}<div class="corps"><h2 tabindex="-1" id="q-titre">${x.q.replace(/\S+-\S+/g, '<span class="colle">$&</span>')}</h2>${s ? `<p class="chapo">${s}</p>` : ''}${liste}</div>${x.n || x.champ ? '<div class="pied"><button class="btn plein" data-suivant>Suivant</button></div>' : ''}`;
    coche();
    if (k === 'fragile') document.createElement('div').innerHTML = TEST.Q.pb.r.slice(0, 6).map(([v]) => `<img ${SRC.test(v)}>`).join(''); // les photos arrivent un peu avant leur question
    return;
  }
  const stop = TEST.arret(S.quiz), r = stop ? [] : routine(S.court);
  if (!r.length) {
    const [t, m] = TEST.ARRETS[stop || 'vide'];
    z.innerHTML = `${tete}<div class="corps"><h2 tabindex="-1">${t}</h2><p class="chapo">${m}</p><p>${boutonWa('Bonjour, j’ai fait le test de peau et j’aimerais un conseil avant de choisir mes soins.', 'Poser ma question sur WhatsApp')}</p><p><button class="lien" data-recommence>Refaire le test</button></p></div><div class="pied"><button class="btn plein" data-rdv-ouvre>Prendre rendez-vous</button></div>`;
    return;
  }
  const ids = r.map(x => cle(x.id)), deux = routine(true).length < routine(false).length, nom = (S.quiz.prenom || '').trim(), zones = [...new Set(r.map(x => x.zone))];
  z.innerHTML = `${tete}<div class="corps"><h2 tabindex="-1">${nom ? `${sur(nom)}, voilà ta routine` : 'Voilà ta routine'}</h2><ul class="etiquettes">${TEST.etiquettes(S.quiz).map(x => `<li>${x}</li>`).join('')}</ul>
    ${deux ? `<div class="segments"><button data-court="0" aria-pressed="${!S.court}">Complète</button><button data-court="1" aria-pressed="${S.court}">L’essentiel</button></div>` : '<div style="height:14px"></div>'}
    ${zones.map(o => `${zones.length > 1 ? `<h3>${{visage:'Visage', corps:'Corps', levres:'Lèvres'}[o]}</h3>` : ''}<ol class="gestes">${r.filter(x => x.zone === o).map(x => `<li><button data-fiche="${x.id}">${mini(p(x.id))}<span><small>${x.g}, ${x.quand}</small><b>${p(x.id).nom}</b><small>${x.flou ? 'Ingrédients à vérifier avec nous' : x.pour}</small></span><span class="prix">${eur(p(x.id).prix)}</span></button></li>`).join('')}</ol>`).join('')}
    <div class="sousbloc"><h3>À retenir</h3><ul class="retenir">${TEST.conseils(S.quiz, r).map(x => `<li>${x}</li>`).join('')}</ul>${S.quiz.allergie === 'oui' ? `<p>${boutonWa('Bonjour, j’ai une allergie et j’aimerais vérifier les ingrédients de ma routine.', 'Vérifier ma routine sur WhatsApp')}</p>` : ''}<p class="note">Conseil cosmétique, il ne remplace pas un avis médical.</p>
    ${S.recue ? `<p class="fait" role="status">${ic('ok')}<span>C’est noté${S.club ? `, et tu es au Club\u00a0: ${pct(OFFRE.club)} dans ton panier` : ''}. Maquette\u00a0: l’e-mail partira sur le vrai site.</span></p>` : `<form class="garder" id="f-routine"><b>Garde ta routine</b><p>Reçois-la par e-mail, avec l’ordre des gestes.</p>${mailer('q-mail', 'Recevoir')}<label class="coche"><input type="checkbox" id="q-club"><span>Rejoindre aussi le Club Skincare, ${pct(OFFRE.club)} sur ta première commande</span></label></form>`}
    <p><button class="lien" data-rdv-ouvre>Faire vérifier par la dermo-conseillère</button></p><p><button class="lien" data-recommence>Refaire le test</button></p></div></div>
    <div class="pied">${lotOk(ids) ? `<p class="gain">Toute la routine, ${pct(OFFRE.lot)}</p>` : ''}<button class="btn plein" data-lot="${ids.join(' ')}">${r.length > 1 ? `Ajouter les ${r.length} soins` : 'Ajouter au panier'}, ${prixLot(ids)}</button></div>`;
  remetMail(z);
}
function coche() {
  const E = etapes(), k = E[S.pas], x = TEST.Q[k], l = [S.quiz[k] ?? []].flat();
  $$('#quiz [data-rep]').forEach(b => { const n = l.indexOf(b.dataset.rep); b.setAttribute('aria-pressed', n >= 0); if (x.ordre && b.dataset.rep !== x.seul) $('i', b).textContent = n >= 0 ? n + 1 : ''; });
  if (x.n) $('#quiz [data-suivant]').disabled = !l.length;
  $('#quiz .tour').outerHTML = avance(S.pas + 1, E.length);
}
const tourneQuiz = () => { quiz(); $('#quiz h2')?.focus({preventScroll:true}); };
let passe; // une seule réponse par écran, même si elle touche deux fois
function repond(v) {
  const k = etapes()[S.pas], x = TEST.Q[k], l = S.quiz[k] || [];
  if (passe) return;
  if (x.n) S.quiz[k] = l.includes(v) ? l.filter(y => y !== v) : v === x.seul ? [v] : [...l.filter(y => y !== x.seul), v];
  else S.quiz[k] = v;
  coche(); reponses({quiz:S.quiz, pas:S.pas});
  if (!x.n) passe = setTimeout(() => { passe = 0; S.pas++; tourneQuiz(); }, doux === 'auto' ? 0 : 190);
}
function suivant() { const i = $('#q-prenom'); if (i) S.quiz.prenom = i.value.trim(); S.pas++; tourneQuiz(); }
function ouvreQuiz(v) {
  const g = !v && reponses(); clearTimeout(passe); passe = 0; S.recue = false; S.court = false;
  S.quiz = g?.quiz || TEST.depart(v); S.pas = g?.pas || 0; quiz(); ouvre('quiz');
}

const {verdict, court:nomCourt, nu} = ACCORDS;
const ETAPES = {
 visage:[['Nettoyer','wash nia sali glyco vitc goldie mamie qasil'],['Traiter','serum melano faded toner hada nomarks'],['Hydrater','creme hadalait'],['Protéger','spf']],
 corps:[['Nettoyer','nia ks135 sali glyco vitc mamie'],['Traiter','scrub huile faded'],['Nourrir','jennie'],['Protéger','spf']]};
const MODELES = {visage:['anti-taches','nia serum creme spf'], corps:['corps','nia scrub jennie spf']};
const NIV = {ok:['ok','Oui, ils vont ensemble'], att:['','Oui, avec une précaution'], non:['x','Non, pas ensemble'], avis:['bulle','Demande d’abord']};
const niv = n => `<i class="niv ${n}" aria-hidden="true">${NIV[n][0] ? ic(NIV[n][0]) : '!'}</i>`;
const lot = (l, ces = 'les') => `<button class="btn plein" data-lot="${l.join(' ')}">${l.length > 1 ? `Ajouter ${ces} ${l.length} soins` : 'Ajouter ce soin'}, ${prixLot(l.map(i => cle(i)))}</button>`;
const vide = '<span class="mini vide" aria-hidden="true"></span>';
let tPas;
function compose() {
  const c = S.comp, E = ETAPES[c.zone], q = c[c.zone], l = E.map((_, i) => q[i]).filter(Boolean), v = verdict(l), a = v.paires.filter(x => x[2] !== 'ok');
  $('#c-zone').innerHTML = [['visage','Visage'],['corps','Corps']].map(([k,t]) => `<button data-c-zone="${k}" aria-pressed="${c.zone === k}">${t}</button>`).join('');
  $('#c-cases').innerHTML = E.map(([n], i) => `<li><button data-etape="${i}" aria-pressed="${c.pas === i}" aria-label="${n}\u00a0: ${q[i] ? nomCourt(q[i]) : 'à choisir'}">${q[i] ? mini(p(q[i])) : vide}<b>${n}</b></button></li>`).join('');
  $('#c-choix').innerHTML = E[c.pas][1].split(' ').map(i => `<article class="option"><button data-choisir="${i}" aria-pressed="${q[c.pas] === i}">${mini(p(i), 'carte')}<b>${nomCourt(i)}</b><small>${FICHES[i].l}</small></button><div><span class="prix">${eur(p(i).prix)}</span><button class="lien" data-fiche="${i}" aria-label="Voir la fiche, ${nomCourt(i)}">La fiche</button></div></article>`).join('');
  const avis = l.length < 2 ? '<p class="note">Dès deux soins, on vérifie s’ils vont ensemble.</p>'
    : !a.length ? `<p class="bilan">${niv('ok')}Ces soins vont bien ensemble.</p>`
    : `<details class="bilan" ${v.pire === 'non' ? 'open' : ''}><summary>${niv(v.pire)}${v.pire === 'non' ? 'Deux soins ne vont pas ensemble' : a.length > 1 ? `Oui, avec ${a.length} précautions` : 'Oui, avec une précaution'}</summary><ul>${a.map(([x,y,,t]) => `<li><b>${nomCourt(x)} et ${nu(y)}</b>${t}</li>`).join('')}</ul></details>`;
  $('#c-pied').innerHTML = avis + (!l.length ? `<button class="btn plein clair" data-modele>Partir de la routine ${MODELES[c.zone][0]}</button>` : v.pire === 'non' ? '<button class="btn plein" disabled>Change d’abord un soin</button>' : lot(l));
}
function etape(n) { clearTimeout(tPas); S.comp.pas = n; compose(); $('#c-choix').scrollLeft = 0; }
function choisis(i) {
  const c = S.comp, q = c[c.zone], n = c.pas, retire = q[n] === i;
  if (retire) delete q[n]; else q[n] = i;
  compose(); $(`[data-choisir="${i}"]`).focus({preventScroll:true}); clearTimeout(tPas);
  const suite = ETAPES[c.zone].findIndex((_, k) => k > n && !q[k]);
  if (!retire && suite > 0) tPas = setTimeout(() => { const la = $('#c-choix').contains(document.activeElement); etape(suite); if (la) $(`[data-etape="${suite}"]`).focus({preventScroll:true}); }, 650);
}
function remplis(zone, l) { S.comp.zone = zone; S.comp[zone] = {}; l.forEach(i => { const n = ETAPES[zone].findIndex(([,x]) => x.split(' ').includes(i)); if (n >= 0) S.comp[zone][n] = i; }); etape(0); }

const RAYONS = [['Nettoyer','wash nia sali glyco vitc ks135 goldie mamie qasil noir'],['Traiter le visage','serum melano faded toner hada nomarks'],['Hydrater et protéger','creme hadalait spf'],['Corps','jennie scrub huile'],['Masque et lèvres','masque pinky liplite']];
function accord() {
  const l = S.mes, v = verdict(l), pret = l.length > 1;
  $('#a-res').innerHTML = `<div class="cases trois">${[0,1,2].map(n => `<button data-mes-ouvre aria-label="${l[n] ? 'Changer ' + nomCourt(l[n]) : 'Ajouter un soin'}">${l[n] ? mini(p(l[n])) : vide}<b>${l[n] ? nomCourt(l[n]) : n < 2 ? 'Soin ' + (n + 1) : 'En option'}</b></button>`).join('')}</div>
    ${pret ? `<ul class="reponses">${v.paires.map(([x,y,n,t]) => `<li>${niv(n)}<div><b>${NIV[n][1]}</b>${l.length > 2 ? `<small>${nomCourt(x)} et ${nu(y)}</small>` : ''}<p>${t}</p></div></li>`).join('')}</ul>${['ok','att'].includes(v.pire) ? lot(l, 'ces') : '<button class="btn plein" data-mes-ouvre>Changer un soin</button>'}<button class="lien" data-rdv-ouvre>Demander à la dermo-conseillère</button>` : '<button class="btn plein" data-mes-ouvre>Choisir mes soins</button>'}
    <p class="note">Conseil cosmétique. Si tu es enceinte, si tu allaites ou si tu suis un traitement, demande d’abord un avis médical.</p>`;
}
function mesChoix() {
  const n = S.mes.length;
  $$('[data-mes]').forEach(b => { const la = S.mes.includes(b.dataset.mes); b.setAttribute('aria-pressed', la); b.toggleAttribute('data-plein', !la && n > 2); });
  const b = $('[data-mes-ok]'); b.disabled = n < 2; b.textContent = ['Choisis deux soins','Choisis encore un soin'][n] || 'Voir le résultat';
  $('#m-msg').textContent = n > 2 ? 'Trois soins, c’est le maximum.' : 'Deux ou trois soins.';
}
function ouvreMes() {
  $('#choisir').innerHTML = `<div class="haut"><span></span><span>Mes soins</span><button class="ico" data-ferme aria-label="Fermer">${ic('x')}</button></div><div class="corps"><h2 tabindex="-1">Quels soins veux-tu mettre ensemble\u00a0?</h2>${RAYONS.map(([n,l]) => `<h3>${n}</h3><div class="etal">${l.split(' ').map(i => `<button data-mes="${i}">${mini(p(i), 'carte')}<b>${nomCourt(i)}</b></button>`).join('')}</div>`).join('')}</div><div class="pied"><p class="note" id="m-msg" role="status"></p><button class="btn plein" data-mes-ok></button></div>`;
  mesChoix(); ouvre('choisir');
}

const F = {conseils:['Conseils','Le bon produit pour ta peau',{visage:25,corps:30,deux:45}], coaching:['Diagnostic et coaching','Ta routine sur mesure, puis un suivi',{visage:185,corps:170,deux:215}]};
const Z = {visage:'Visage', corps:'Corps', deux:'Les deux'};
const jours = []; for (let d = new Date(), i = 1; jours.length < 10; i++) { const j = new Date(d.getFullYear(), d.getMonth(), d.getDate() + i); if (j.getDay()) jours.push(j); }
const heures = j => j.getDay() === 6 ? ['09:00','10:00','11:00'] : ['10:00','11:30','14:00','16:30','18:00','19:00'];
const h = x => x.replace(':', '\u00a0h\u00a0').replace('\u00a000', '').replace(/^0/, '');
const formules = () => Object.entries(F).map(([k,[n,t,z]]) => `<button type="button" data-rdv="formule" data-v="${k}" aria-pressed="${S.rdv.formule === k}"><b>${n}</b><span>dès ${eur(Math.min(...Object.values(z)))}</span><small>${t}</small></button>`).join('');
function rdv(fait) {
  const r = S.rdv, b = (k,v,t) => `<button type="button" data-rdv="${k}" data-v="${v}" aria-pressed="${String(r[k]) === String(v)}">${t}</button>`, l = heures(jours[r.jour]);
  if (!l.includes(r.heure)) r.heure = l[0];
  $('#formules').innerHTML = formules();
  const tete = `<div class="haut"><span></span><span>Rendez-vous</span><button class="ico" data-ferme aria-label="Fermer">${ic('x')}</button></div>`;
  const jour = jours[r.jour].toLocaleDateString('fr-FR', {weekday:'long', day:'numeric', month:'long'});
  if (fait) { $('#rdv').innerHTML = `${tete}<div class="corps"><h2 tabindex="-1">C’est noté, <span id="rdv-nom"></span></h2><p class="chapo">${jour[0].toUpperCase() + jour.slice(1)} à ${h(r.heure)}, ${F[r.formule][0].toLowerCase()}, ${r.zone === 'deux' ? 'visage et corps' : r.zone}.</p><p class="chapo">Prépare trois photos de ta peau à la lumière du jour, sans maquillage, et la liste de tes produits.</p><p class="note sousbloc">Maquette\u00a0: rien n’a été envoyé, aucun paiement n’a eu lieu.</p></div><div class="pied"><button class="btn plein" data-ferme>Revenir à la boutique</button></div>`; $('#rdv-nom').textContent = S.champs['r-nom'] || ''; return; }
  const c = $('#rdv .corps'), y = c?.scrollTop || 0, x = $('#rdv .jours')?.scrollLeft || 0;
  $('#rdv').innerHTML = `${tete}<form id="f-rdv" style="display:contents"><div class="corps"><h2 tabindex="-1">Ta routine sur mesure</h2><div class="formules">${formules()}</div>
    <h3>Pour quelle zone\u00a0?</h3><div class="segments" style="margin:0">${Object.entries(Z).map(([v,t]) => b('zone',v,t)).join('')}</div>
    <h3>Quel jour\u00a0?</h3><div class="jours">${jours.map((j,i) => b('jour', i, `${j.toLocaleDateString('fr-FR',{weekday:'short'}).replace('.','')}<b>${j.getDate()}</b>${j.toLocaleDateString('fr-FR',{month:'short'}).replace('.','')}`)).join('')}</div>
    <h3>À quelle heure\u00a0?</h3><div class="heures">${l.map(v => b('heure', v, h(v))).join('')}</div>
    <label>Ton prénom<input id="r-nom" autocomplete="given-name" required></label><label>Ton numéro WhatsApp<input id="r-tel" type="tel" autocomplete="tel" required></label></div>
    <div class="pied"><button class="btn plein">Réserver, ${eur(F[r.formule][2][r.zone])}</button></div></form>`;
  for (const i of ['r-nom','r-tel']) $('#' + i).value = S.champs[i] || '';
  $('#rdv .corps').scrollTop = y; $('#rdv .jours').scrollLeft = x;
}

function pastille() { const n = Object.values(S.panier).reduce((a,q) => a + q, 0); $$('.nb').forEach(b => { b.hidden = !n; b.textContent = n; }); }
function panier() {
  const l = Object.entries(S.panier).map(([k,q]) => [art(k),q]), cles = Object.keys(S.panier), idee = l.length && !S.panier.spf && p('spf');
  const plein = rond(l.reduce((a,[x,q]) => a + x.prix * q, 0)), reste = OFFRE.des - new Set(cles.map(k => k.split('~')[0])).size;
  const r = S.club ? ['Club Skincare', OFFRE.club] : lotOk(cles) && ['Routine', OFFRE.lot], moins = r ? rond(plein * r[1] / 100) : 0;
  const club = S.club ? `<p class="fait" role="status">${ic('ok')}<span>Tu es au Club\u00a0: ${pct(OFFRE.club)} sur ta première commande.${lotOk(cles) ? ` Cette remise remplace les ${pct(OFFRE.lot)}.` : ''}</span></p>`
    : `<form class="garder" id="f-panier"><b>${pct(OFFRE.club)} sur ta première commande</b><p>Rejoins le Club, la remise s’applique ici.</p>${mailer('p-mail', 'Appliquer')}</form>`;
  const garde = S.garde ? `<p class="fait" role="status">${ic('ok')}<span>Ton panier est gardé. Maquette\u00a0: l’e-mail partira sur le vrai site.</span></p>`
    : `<details class="plus-tard"><summary>Pas maintenant\u00a0? Garde ton panier</summary><form class="garder" id="f-garde"><p>Reçois-le par e-mail, avec un seul rappel si tu oublies.</p>${mailer('g-mail', 'Recevoir')}</form></details>`;
  const ouvert = $('#panier .plus-tard')?.open, y = $('#panier .corps')?.scrollTop || 0;
  pastille(); memoire({panier:S.panier, club:S.club});
  $('#panier').innerHTML = `<div class="haut"><span></span><span>Ton panier</span><button class="ico" data-ferme aria-label="Fermer le panier">${ic('x')}</button></div><div class="corps">${l.map(([x,q]) => `<div class="article">${mini(x)}<div><b>${x.nom}</b>${x.format ? `<small class="petit">${x.format}</small>` : ''}<div class="qte"><button data-q="-1" data-id="${x.k}" aria-label="Retirer un ${x.nom}">−</button><span>${q}</span><button data-q="1" data-id="${x.k}" aria-label="Ajouter un ${x.nom}">+</button></div></div><span class="prix">${eur(x.prix * q)}</span></div>`).join('') || '<h2>Il est encore vide</h2><p class="chapo">Le test de peau te compose une routine en quelques minutes.</p>'}
    ${idee ? `<div class="conseil">${mini(idee)}<span><b>Pense au soleil</b><br>${idee.nom}, ${eur(idee.prix)}</span><button data-q="1" data-id="spf">Ajouter</button></div>` : ''}${l.length ? club + garde : ''}</div>
    <div class="pied">${l.length ? `${!r && reste > 0 ? `<p class="gain">Encore ${reste} soin${reste > 1 ? 's' : ''} et tu as ${pct(OFFRE.lot)}</p>` : ''}${r ? `<div class="sous-total"><span>Sous-total</span><span>${eur(plein)}</span></div><div class="sous-total vert"><span>${r[0]} ${pct(r[1])}</span><span>−${eur(moins)}</span></div>` : ''}<div class="total"><span>Total</span><span>${eur(rond(plein - moins))}</span></div><button class="btn plein" id="payer">Commander</button><p class="note" id="p-msg" role="status">Livraison calculée au paiement</p>
      <ul class="surs"><li><button data-page="expedition">${ic('camion')}Expédié en 24 à 72\u00a0h</button></li><li><span>${ic('carte')}Carte ou PayPal</span></li><li><button data-page="retours">${ic('retour')}Retour 14 jours, non ouvert</button></li></ul>` : '<button class="btn plein" data-test>Faire mon test de peau</button>'}</div>`;
  remetMail($('#panier')); $('#panier .corps').scrollTop = y; if (ouvert && $('#panier .plus-tard')) $('#panier .plus-tard').open = true;
}
const TAILLE = {serum:[.78,.62],creme:[.53,.76],toner:[.25,.76],wash:[.33,.76],glyco:[.78,.53],sali:[.78,.53],nia:[.78,.53],vitc:[.78,.54],ks135:[.78,.54],ks2:[.78,.69],hada:[.24,.76],hadalait:[.26,.76],melano:[.46,.76],faded:[.25,.76],liplite:[.2,.76],pinky:[.46,.76],huile:[.27,.76],jennie:[.78,.61],spf:[.37,.76],noir:[.65,.76],mamie:[.78,.73],nomarks:[.52,.76],scrub:[.39,.76],goldie:[.78,.4]};
const large = i => TAILLE[i] && TAILLE[i][0] > .7;
const cadre = (i, lm, hm, x) => { const [l,h] = TAILLE[i], W = Math.min(lm / l, hm / h / 1.111); return `width:${W.toFixed(1)}cqw;height:${(W * 1.111).toFixed(1)}cqw;left:${x}cqw;top:${(58.5 - W * 1.111 * .51).toFixed(1)}cqw`; };
const ATOUT = {taches:'Anti-taches', imperfections:'Anti-imperfections', eclat:'Éclat du teint', hydratation:'Hydratation', corps:'Soin du corps', levres:'Soin des lèvres', cernes:'Contour des yeux', rides:'Fermeté', pores:'Pores visibles', solaire:'Protection solaire'};
const rvb = x => [1,3,5].map(i => parseInt(x.slice(i, i + 2), 16));
const hexa = a => '#' + a.map(v => Math.round(v).toString(16).padStart(2, '0')).join('');
const mele = (a, b, t) => a.map((v,i) => v + (b[i] - v) * t);
const lum = a => a.map(v => (v /= 255) <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4).reduce((t,v,i) => t + v * [.2126,.7152,.0722][i], 0);
const contraste = (a, b) => { const [x,y] = [lum(a), lum(b)].sort((m,n) => n - m); return (x + .05) / (y + .05); };
function teintes(code) {
  const [c1, s1] = code.split(' '), c = rvb(c1), blanc = [255,255,255], noir = c[2] > c[0] ? [8,12,38] : [34,10,6];
  const fonce = min => { let t = 0, x = c; while (contraste(x, blanc) < min && t < 1) x = mele(c, noir, t += .03); return x; };
  const d = fonce(12), clair = contraste(c, blanc) >= 4.4;
  return {c:c1, t:clair ? '#fff' : hexa(d), a:hexa(fonce(5.2)), d:hexa(d), p:hexa(mele(c, blanc, .9)), p2:hexa(mele(c, blanc, .8)), s:s1 || (clair ? hexa(mele(c, blanc, .78)) : hexa(d))};
}
const PHOTO = {taches:'taches', imperfections:'boutons', eclat:'eclat', hydratation:'hydratation', corps:'corps', levres:'levres', cernes:'cernes', rides:'rides'};
const minus = t => t[0].toLowerCase() + t.slice(1);
const joint = l => l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' et ' + l.at(-1);

function arrive(n) {
  const d = new Date(), f = ['1/1','1/5','8/5','14/7','15/8','1/11','11/11','25/12'];
  while (n) { d.setDate(d.getDate() + 1); if (d.getDay() % 6 && !f.includes(`${d.getDate()}/${d.getMonth() + 1}`)) n--; }
  return d.toLocaleDateString('fr-FR', {weekday:'short', day:'numeric', month:'short'});
}

function offres() {
  const {id, v} = S.f, F = FICHES[id], moi = cle(id, v);
  return [['Ce soin', [moi]], ...(F.duo ? [['En duo', [moi, F.duo]]] : []), ...(F.r ? [['La routine', F.r.map(i => i === id ? moi : i)]] : [])];
}
function choix() {
  const {id, v, o} = S.f, F = FICHES[id], O = offres(), l = O[o][1].map(art), x = art(cle(id, v));
  $('#f-prix').innerHTML = prix(x) + (x.avant ? `<span class="remise">−${Math.round(100 - x.prix / x.avant * 100)}\u00a0%</span>` : '');
  if (F.v) $('#f-formats').innerHTML = F.v.map((n,i) => `<button data-format="${i}" aria-pressed="${i === v}">${n[0]}</button>`).join('');
  $('#f-offres').innerHTML = O.map(([n,ids],i) => { const a = ids.map(art); return `<button data-offre="${i}" aria-pressed="${i === o}">${lotOk(ids) ? `<em>${pct(OFFRE.lot)}</em>` : ''}<span class="pile n${a.length}">${a.map(y => `<img ${SRC.vignette(y.id)} alt="" class="${y.photo ? 'photo' : ''}">`).join('')}</span><b>${n}</b><span class="prix">${eur(tarif(ids)[1])}</span><small>${a.length > 1 ? a.length + ' soins' : x.format || F.f || '1 soin'}${lotOk(ids) ? ` <s>${eur(tarif(ids)[0])}</s>` : ''}</small></button>`; }).join('');
  $('#f-plus').innerHTML = o ? `Avec ${joint(l.filter(y => y.id !== id).map(y => `<b>${minus(y.nom)}</b>`))}.` : `Ajoute un duo, ou toute la routine avec ${pct(OFFRE.lot)}.`;
  $('#f-ajout').dataset.lot = O[o][1].join(' ');
  $('#f-ajout').innerHTML = `${l.length > 1 ? `Ajouter les ${l.length} soins` : 'Ajouter au panier'}, ${prixLot(O[o][1])}`;
}
function avisDe(i) {
  const l = AVIS[i];
  if (l) { const m = moyenne(l); return `<div class="note-avis"><b>${String(m).replace('.', ',')}</b><div>${etoiles(m)}<p>${l.length} avis de la boutique</p></div></div><ul class="liste-avis">${l.map(a => unAvis([i, ...a])).join('')}</ul>`; }
  const x = p(i), proche = ([id]) => (p(id).marque === x.marque ? 2 : 0) + p(id).b.filter(b => x.b.includes(b)).length;
  const autres = tousAvis.filter(a => a[4]).sort((a,b) => proche(b) - proche(a)).slice(0, 3);
  return `<p class="sans-avis">Pas encore d’avis sur ce soin. Voici des avis sur d’autres soins de la boutique.</p><ul class="liste-avis">${autres.map(a => unAvis(a, true)).join('')}</ul>`;
}
function compo(i) {
  const F = FICHES[i], L = INCI[i], demande = boutonWa(`Bonjour, pouvez-vous m’envoyer la liste complète des ingrédients de ce soin : ${p(i).marque}, ${p(i).nom} ?`, 'Demander la liste complète');
  return L ? `<span class="inci" lang="en">${L}</span><small>Une formule peut changer. En cas d’allergie, lis toujours l’emballage.</small>`
    : `${F.a.length ? `${F.a.map(a => a[0]).join(', ')}. ${F.plus || ''}` : ''}<small>Il manque encore la liste complète de ce soin. En cas d’allergie, écris-nous avant de commander.</small>${demande}`;
}
function fiche(i) {
  const x = p(i), F = FICHES[i], z = F.z.split(' et ').map(t => t.split(',')[0]), besoin = x.b.map(b => PHOTO[b]).find(Boolean) || 'eclat';
  S.f = {id:i, v:0, o:0};
  for (const [k,v] of Object.entries(teintes(F.c))) $('#fiche').style.setProperty('--f-' + k, v);
  const photo = (lm, hm, px) => `<img class="objet" ${SRC.fiche(i)} alt="${x.marque}, ${x.nom}" style="${cadre(i, lm, hm, px)}">`;
  const [quand, astre] = /^Le soir/.test(F.q) ? ['Le soir','lune'] : /^Le matin/.test(F.q) ? ['Le matin','matin'] : /^Matin et soir/.test(F.q) ? ['Matin et soir','soleil'] : [/par jour/.test(F.q) ? 'Chaque jour' : /par semaine/.test(F.q) ? 'Chaque semaine' : /douche/.test(F.q) ? 'Après la douche' : /^Cure/.test(F.q) ? 'Cure de 3 jours' : /avis/.test(F.q) ? 'Sur conseil' : 'À volonté', 'date'];
  const repere = ([n,t]) => `<li><i>${ic(n)}</i>${t}</li>`, zone = z[0] === 'Lèvres' ? 'levres' : z[0].startsWith('Contour') ? 'oeil' : z[0].startsWith('Corps') ? 'corps' : 'visage';
  const usage = `<ul class="infos">${[[zone, F.z.replace(' uniquement', '')], [astre, quand], ['flacon', F.i || F.f]].map(repere).join('')}</ul>`;
  const atouts = `<ul class="infos">${F.k.map(repere).join('')}</ul>`;
  const vues = [
    ['Les infos', x.photo ? `<div class="v-infos sous"><img class="plein" ${SRC.pleine(i)} alt="${x.marque}, ${x.nom}">${atouts}</div>` : `<div class="v-infos${large(i) ? ' large' : ''}">${large(i) ? photo(84, 58, 50) : photo(47, 98, 50)}${usage}${atouts}</div>`, `<img ${SRC.vignette(i)} alt=""><i></i>`],
    ...(x.photo ? [] : [['Le produit', `<img class="plein" ${SRC.fiche(i)} alt="${x.nom}, en gros plan" loading="lazy">`, `<img class="plein" ${SRC.fiche(i)} alt="">`]]),
    ...(F.a.length > 1 ? [['Les actifs', `<div class="v-actifs"><h3>Ce qu’il contient</h3><ul>${F.a.map(([n,t]) => `<li><b>${n}</b>${t}</li>`).join('')}</ul>${x.photo ? `<img class="plein" ${SRC.pleine(i)} alt="">` : photo(37, 98, 78).replace(/alt="[^"]*"/, 'alt=""')}</div>`, `${ic('flacon')}Actifs`]] : []),
    ['Les gestes', `<div class="v-gestes"><h3>Comment l’utiliser</h3><ol>${F.u.map(([t]) => `<li>${t}</li>`).join('')}</ol><p>${ic(/^Le soir/.test(F.q) ? 'lune' : 'soleil')}${F.q}</p></div>`, `${ic('mousse')}Gestes`],
    ['Le besoin', `<div class="v-peau"><img class="plein" ${SRC.besoin(besoin, 1)} alt="" loading="lazy"><p>${F.l}</p></div>`, `<img class="plein" ${SRC.besoin(besoin)} alt="">`]];
  const autre = F.ou && p(F.ou), A = autre && FICHES[F.ou], ligne = (t,f) => `<tr><th scope="row">${t}</th><td>${f(x,F)}</td><td>${f(autre,A)}</td></tr>`;
  $('#fiche').innerHTML = `<div class="haut"><button class="ico" data-ferme aria-label="Revenir">${ic('g')}</button><span>${x.marque}</span><button class="ico" data-ouvre="panier" aria-label="Ouvrir le panier">${ic('sac')}<b class="nb" hidden></b></button></div>
  <div class="corps" id="f-corps"><div class="deux">
    <div class="galerie"><div class="cadre" id="f-cadre" tabindex="0" role="group" aria-label="Images du produit">${vues.map(v => `<div class="image" role="group" aria-label="${v[0]}">${v[1]}</div>`).join('')}</div><div class="vignettes">${vues.map((v,n) => `<button data-image="${n}" aria-label="${v[0]}" aria-current="${!n}">${v[2]}</button>`).join('')}</div></div>
    <div class="achat">
      <ul class="pilules"><li>${ATOUT[x.b[0]]}</li><li>${F.p || (F.a[0] ? 'Avec ' + minus(F.a[0][0]) : F.z)}</li></ul>
      <h2 tabindex="-1">${x.nom}</h2><p class="benefice">${F.l}</p>${AVIS[i] ? `<button class="vers-avis" data-vers-avis>${etoiles(moyenne(AVIS[i]))}<span>${AVIS[i].length} avis</span></button>` : ''}<div class="tarif" id="f-prix"></div><p class="intro">${x.txt}</p>
      <ul class="coches">${F.k.map(k => `<li>${ic('ok')}<span>${k[2]}</span></li>`).join('')}</ul>
      ${F.v ? '<h3>Ton format</h3><div class="formats" id="f-formats" role="group" aria-label="Choisir un format"></div>' : ''}
      <h3>Compose ton panier</h3><div class="offres" id="f-offres" role="group" aria-label="Choisir une offre"></div><p class="note" id="f-plus" role="status"></p>
      <p class="delai">${ic('camion')}<span>Chez toi entre le <b>${arrive(4)}</b> et le <b>${arrive(8)}</b></span></p>
      <ul class="rassure"><li>${ic('carte')}Visa, Mastercard, PayPal</li><li><button data-page="retours">${ic('retour')}Retour 14 jours, non ouvert</button></li></ul>
      ${boutonWa(`Bonjour, j’ai une question sur ce soin : ${x.marque}, ${x.nom}.`, 'Une question sur ce soin\u00a0?', 'plein')}
    </div></div>
    <section><h3 class="gros">Les bons gestes</h3><ol class="pas">${F.u.map(([t,d]) => `<li><b>${t}</b>${d}</li>`).join('')}</ol><p class="garde">${ic('bouclier')}<span>${F.n}</span></p></section>
    <section class="details">${[['Liste des ingrédients', compo(i)], ['Enceinte, allergique ou sous traitement', 'Demande l’avis de ton médecin ou de ton pharmacien avant de commencer un nouveau soin, surtout avec un acide exfoliant ou de l’acide kojique.'], ['Livraison et retours', 'Ta commande part sous 24 à 72\u00a0h ouvrées, puis il faut 3 à 5 jours ouvrés. Tu as 14 jours après réception pour renvoyer un article non ouvert, dans son emballage. <button class="lien" data-page="expedition">Expédition</button> <button class="lien" data-page="retours">Retours</button>']].map(([q,r]) => `<details><summary>${q}</summary><p>${r}</p></details>`).join('')}</section>
    ${F.r ? `<section><h3 class="gros">Le reste de la routine</h3><div class="rang soins">${F.r.filter(y => y !== i).map(y => carte(p(y))).join('')}</div></section>` : ''}
    ${autre ? `<section><h3 class="gros">Tu hésites avec un autre soin\u00a0?</h3><table${elance(x) ? ' class="depasse"' : ''}><thead><tr><td></td><th scope="col">${sansFond(x)}Ce soin</th><th scope="col"><button data-fiche="${F.ou}">${sansFond(autre)}<span>${autre.nom}</span></button></th></tr></thead><tbody>${ligne('Idéal', (_,f) => f.l)}${ligne('Contient', (_,f) => f.a.slice(0, 3).map(a => a[0]).join(', ') || 'À lire sur l’emballage')}${ligne('Zone', (_,f) => f.z)}${ligne('Quand', (_,f) => f.q)}${ligne('Prix', y => eur(art(cle(y.id)).prix))}</tbody></table></section>` : ''}
    <section id="f-avis"><h3 class="gros" tabindex="-1">Les avis</h3>${avisDe(i)}</section>
    <section class="parle"><img src="img/rdv.webp" srcset="img/rdv-828.webp 828w, img/rdv.webp 1080w" sizes="(min-width:640px) 46vw, 64vw" alt="" loading="lazy"><div><h3 class="gros">Un doute sur ta peau\u00a0?</h3><p>La dermo-conseillère regarde tes photos et te dit si ce soin est pour toi.</p><button class="btn blanc" data-rdv-ouvre>Prendre rendez-vous</button></div></section>
  </div><div class="pied"><button class="btn plein" id="f-ajout" data-lot=""></button></div>`;
  $$('#fiche .rang').forEach(fleche); choix(); pastille(); ouvre('fiche'); $('#f-corps').scrollTop = 0; $('#f-cadre').scrollLeft = 0;
  $('#f-cadre').addEventListener('scroll', e => { const n = Math.round(e.target.scrollLeft / e.target.clientWidth); $$('.vignettes button').forEach((b,k) => b.setAttribute('aria-current', k === n)); }, {passive:true});
}
$('#menu').innerHTML = `<button class="ico" data-ferme aria-label="Fermer le menu" style="margin-left:-10px">${ic('x')}</button><button class="nav" data-va="boutique">Tous les soins</button><button class="nav" data-test>Test de peau</button><button class="nav" data-rdv-ouvre>Rendez-vous</button><a href="#rituels">Les rituels de la maison</a><a href="#club">Le Club Skincare <em>${pct(OFFRE.club)}</em></a><h3>Par besoin</h3>${Object.entries(B).map(([k,v]) => `<button class="sous" data-besoin="${k}">${v[0]}</button>`).join('')}<h3>Nous écrire</h3>${boutonWa('Bonjour, j’ai une question sur vos soins.', 'Écrire sur WhatsApp', 'plein')}`;

const fermeTout = () => $$('dialog[open]').forEach(d => d.close());
function ouvre(i) { const d = document.getElementById(i); if (!d.open) d.showModal(); if (i !== 'menu') requestAnimationFrame(() => setTimeout(() => { if (d.open) $('h2', d)?.focus({preventScroll:true}); }, 50)); }
let tAvis;
function avis(t, duree = 3600) { const a = $('#avis'); a.innerHTML = `<span>${t}</span><button data-ouvre="panier">Voir</button>`; a.classList.add('la'); clearTimeout(tAvis); tAvis = setTimeout(() => a.classList.remove('la'), duree); }
function memoire(v) { try { if (!v) return JSON.parse(localStorage.getItem('bb-panier')) || {}; localStorage.setItem('bb-panier', JSON.stringify(v)); } catch { return {}; } }
function revient() {
  const m = memoire(); S.club = !!m.club;
  for (const [k,q] of Object.entries(m.panier || {})) { const [i,n] = k.split('~'); if (p(i) && q > 0 && (!n || FICHES[i].v?.[n])) S.panier[k] = q; }
  if (Object.keys(S.panier).length) setTimeout(() => { if (!$('dialog[open]')) avis('Ton panier t’attend', 7000); }, 1200);
}
let aide; // pages.js : de longs textes, chargés seulement quand on ouvre une page d'aide
const chargeAide = () => aide ||= new Promise((ok, non) => { const s = document.createElement('script'); s.src = 'pages.js'; s.onload = ok; s.onerror = () => { aide = 0; non(); }; document.head.append(s); });
async function page(k) {
  try { await chargeAide(); } catch { return avis('La page n’a pas pu se charger. Réessaie.'); }
  const [t, l, h] = PAGES[k];
  $('#page').innerHTML = `<div class="haut"><span></span><span>Aide</span><button class="ico" data-ferme aria-label="Fermer">${ic('x')}</button></div><div class="corps texte"><h2 tabindex="-1">${t}</h2>${l.length ? `<ul class="essentiel">${l.map(x => `<li>${ic('ok')}${x}</li>`).join('')}</ul>` : ''}${h}${boutonWa('Bonjour, j’ai une question sur ma commande.', 'Une question\u00a0? Écris-nous', 'plein')}</div>`;
  ouvre('page'); $('#page .corps').scrollTop = 0;
}
function ajoute(ids) { ids.forEach(i => { const k = i.includes('~') ? i : cle(i); S.panier[k] = (S.panier[k] || 0) + 1; }); panier(); }

document.addEventListener('pointerdown', e => {
  const d = e.target.closest('[data-fiche],[data-page]')?.dataset; if (!d) return;
  if (d.page) chargeAide().catch(() => {}); else if (!p(d.fiche).photo) { const b = document.createElement('div'); b.innerHTML = `<img ${SRC.fiche(d.fiche)} alt="">`; }
}, {passive:true});
document.addEventListener('click', e => {
  const t = e.target.closest('button,a');
  if (!t) { if (e.target.matches('dialog')) e.target.close(); return; }
  const d = t.dataset, ancre = t.getAttribute('href');
  if (ancre?.startsWith('#')) { e.preventDefault(); if (!d.va) { fermeTout(); va('accueil', ancre); } }
  if (d.annonce) { annonce(+d.annonce); tourne(); }
  if (d.slide) hero.scrollTo({left:hero.clientWidth * d.slide, behavior:doux});
  if ('ferme' in d) t.closest('dialog').close();
  if (d.va) { fermeTout(); if (d.va === 'boutique') { S.filtre = 'tous'; $('#q').value = d.mot || ''; } va(d.va); if ('cherche' in d) $('#q').focus(); }
  if (d.besoin || d.filtre) { const x = $('#filtres').scrollLeft; S.filtre = d.besoin || d.filtre; if (d.besoin) { $('#q').value = ''; fermeTout(); va('boutique'); } else { boutique(); $('#filtres').scrollLeft = x; } $('#filtres [aria-pressed=true]').scrollIntoView({block:'nearest', inline:'center', behavior:d.besoin ? 'instant' : doux}); }
  if (d.onglet) { S.onglet = +d.onglet; soins(); $(`[data-onglet="${S.onglet}"]`).focus({preventScroll:true}); }
  if (d.ouvre) { $('#avis').classList.remove('la'); fermeTout(); ouvre(d.ouvre); }
  if (d.fiche) { fiche(d.fiche); if ('avisDirect' in d) $('#f-avis').scrollIntoView({behavior:'instant'}); }
  if (d.image) { const c = $('#f-cadre'); c.scrollTo({left:c.clientWidth * d.image, behavior:doux}); }
  if (d.format) { S.f.v = +d.format; choix(); $(`[data-format="${d.format}"]`).focus({preventScroll:true}); }
  if (d.offre) { S.f.o = +d.offre; choix(); $(`[data-offre="${d.offre}"]`).focus({preventScroll:true}); }
  if ('versAvis' in d) { $('#f-avis').scrollIntoView({behavior:'instant'}); $('#f-avis h3').focus({preventScroll:true}); }
  if ('pause' in d) { const a = $('#marques').classList.toggle('arret'); t.setAttribute('aria-pressed', a); }
  if (d.ajout) { ajoute([d.ajout]); if (!$('dialog[open]')) avis('Ajouté au panier'); if (t.classList.contains('plus')) { t.classList.add('fait'); t.innerHTML = ic('ok'); setTimeout(() => { t.classList.remove('fait'); t.innerHTML = ic('sac'); }, 1400); } }
  if (d.lot) { ajoute(d.lot.split(' ')); fermeTout(); ouvre('panier'); }
  if ('test' in d) { fermeTout(); ouvreQuiz(); }
  if (d.depart) ouvreQuiz(d.depart);
  if (d.rep) repond(d.rep);
  if ('suivant' in d) suivant();
  if ('retour' in d && !passe) { S.pas--; tourneQuiz(); }
  if (d.court) { S.court = d.court === '1'; quiz(); $(`[data-court="${d.court}"]`).focus(); }
  if ('recommence' in d) { S.quiz = {}; S.pas = 0; S.court = S.recue = false; tourneQuiz(); }
  if (d.cZone) { S.comp.zone = d.cZone; etape(0); $(`[data-c-zone="${d.cZone}"]`).focus({preventScroll:true}); }
  if (d.etape) { etape(+d.etape); $(`[data-etape="${d.etape}"]`).focus({preventScroll:true}); }
  if (d.choisir) choisis(d.choisir);
  if ('modele' in d) { remplis(S.comp.zone, MODELES[S.comp.zone][1].split(' ')); $('[data-etape="0"]').focus({preventScroll:true}); }
  if ('mesOuvre' in d) ouvreMes();
  if (d.mes) { const n = S.mes.indexOf(d.mes); if (n >= 0) S.mes.splice(n, 1); else if (S.mes.length < 3) S.mes.push(d.mes); mesChoix(); accord(); }
  if ('mesOk' in d) { fermeTout(); $('#accord').scrollIntoView({behavior:doux}); $('#a-titre').focus({preventScroll:true}); }
  if ('rdvOuvre' in d) { fermeTout(); rdv(); ouvre('rdv'); }
  if (d.rdv) { const z = t.closest('#rdv') ? '#rdv ' : '#formules '; S.rdv[d.rdv] = d.rdv === 'jour' ? +d.v : d.v; rdv(); $(`${z}[data-rdv="${d.rdv}"][data-v="${d.v}"]`)?.focus({preventScroll:true}); }
  if (d.q) { const q = (S.panier[d.id] || 0) + +d.q; if (q > 0) S.panier[d.id] = q; else delete S.panier[d.id]; panier(); $(`[data-id="${d.id}"][data-q="${d.q}"]`)?.focus(); }
  if (d.page) page(d.page);
  if (t.id === 'payer') $('#p-msg').textContent = 'Maquette\u00a0: le paiement sera branché sur le vrai site.';
});
$('#q').addEventListener('input', boutique);
$('#quiz').addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'q-prenom') { e.preventDefault(); suivant(); } });
document.addEventListener('submit', e => { e.preventDefault();
  if (e.target.id === 'f-rdv') { rdv(true); $('#rdv h2').focus(); }
  const i = e.target.id;
  if (i === 'f-club') $('#c-msg').textContent = `Bienvenue au Club\u00a0! Tes ${pct(OFFRE.club)} sont dans ton panier. Maquette\u00a0: aucune adresse n’a été enregistrée.`;
  if (i === 'f-club' || i === 'f-panier' || (i === 'f-routine' && $('#q-club').checked)) S.club = true;
  if (i === 'f-garde') S.garde = true;
  if (['f-club','f-panier','f-garde','f-routine'].includes(i)) panier();
  if (i === 'f-routine') { S.recue = true; const y = $('#quiz .corps').scrollTop; quiz(); $('#quiz .corps').scrollTop = y; } });
document.addEventListener('input', e => { if (e.target.id) S.champs[e.target.type === 'email' ? 'mail' : e.target.id] = e.target.value; });
if (matchMedia('(min-width:1000px)').matches) $$('footer details').forEach(x => x.open = true);
$$('.rang').forEach(fleche);

function depart(x) {
  if (x?.S) { Object.assign(S, x.S); if (S.champs.q) $('#q').value = S.champs.q; }
  else revient();
  annonce(); tourne(); soins(); compose(); accord(); rdv(); panier(); va(S.vue);
}
const chaud = self.claude?.hot;
chaud?.snapshot?.(() => ({S}));
chaud?.ready ? chaud.ready(depart) : depart(chaud?.data);
}
