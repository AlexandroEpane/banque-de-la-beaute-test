const TEST = (() => {
const a = (l, v) => (l || []).includes(v), est = (v, l) => l.split(' ').includes(v);
const prive = 'Ta réponse reste sur ton téléphone, on ne l’enregistre pas.';
const Q = {
 prenom:{q:'Comment t’appelles-tu\u00a0?', s:'Juste pour personnaliser ta routine.', champ:'Ton prénom'},
 genre:{q:'Tu es…', r:[['femme','Une femme'],['homme','Un homme'],['autre','Autre']]},
 age:{q:'Quel âge as-tu\u00a0?', r:[['m15','Moins de 15 ans'],['15','15 à 20 ans'],['21','21 à 35 ans'],['36','36 à 45 ans'],['46','46 ans et plus']]},
 niveau:{q:'Où en es-tu avec les soins\u00a0?', r:[['debut','Je débute','Un ou deux produits, pas plus'],['bases','Je connais les bases','Nettoyant, crème, parfois un sérum'],['avance','Je m’y connais bien','Acides, vitamine C, rétinol']]},
 actifs:{q:'Quels actifs as-tu déjà essayés\u00a0?', s:'Choisis tous ceux que tu connais.', n:1, seul:'aucun', r:[['kojique','Acide kojique'],['niacinamide','Niacinamide'],['vitc','Vitamine C'],['aha','Acide glycolique ou lactique (AHA)'],['bha','Acide salicylique (BHA)'],['retinol','Rétinol'],['azelaique','Acide azélaïque'],['benzoyle','Peroxyde de benzoyle'],['aucun','Aucun, ou je ne sais pas']]},
 enceinte:{q:'Es-tu enceinte, ou allaites-tu\u00a0?', s:prive, r:[['oui','Oui'],['non','Non'],['nsp','Je ne sais pas'],['projet','C’est en projet']]},
 pays:{q:'Où vis-tu\u00a0?', s:'Le soleil et le climat changent la routine.', r:[['france','France métropolitaine'],['outremer','Outre-mer'],['afrique','Afrique'],['belgique','Belgique ou Suisse'],['canada','Canada'],['autre','Ailleurs']]},
 tiraille:{q:'Ta peau tiraille-t-elle dans la journée\u00a0?', r:[['tout','Oui, sur tout le visage'],['zones','Oui, par endroits'],['peu','Parfois, sans me gêner'],['non','Jamais']]},
 riche:{q:'Quelle crème lui suffit\u00a0?', r:[['aucune','Aucune, même riche, ça tire encore'],['riche','Une crème riche'],['legere','Une crème légère']]},
 brille:{q:'Ta peau brille-t-elle\u00a0?', s:'Regarde-la en fin de journée.', r:[['tout','Oui, partout'],['zones','Oui, sur le front, le nez et le menton'],['non','Non']]},
 sebum:{q:'Arrives-tu à limiter la brillance\u00a0?', r:[['oui','Oui, avec une crème matifiante'],['non','Non, rien ne suffit'],['egal','Elle ne me dérange pas']]},
 irrite:{q:'Les cosmétiques irritent-ils ta peau\u00a0?', s:'Rougeurs, picotements, démangeaisons.', r:[['toujours','Oui, presque à chaque fois'],['souvent','Oui, souvent'],['forts','Seulement les produits forts'],['non','Non, jamais']]},
 fragile:{q:'Juste après le nettoyage, ta peau tire-t-elle\u00a0?', s:'C’est souvent le signe d’une peau fragilisée.', r:[['recent','Oui, depuis quelque temps'],['toujours','Oui, depuis toujours'],['non','Non']]},
 carnation:{q:'Quelle est ta carnation\u00a0?', couleurs:1, r:[['claire','Claire','#f0cdb4'],['doree','Dorée','#d9a679'],['metisse','Métissée','#b97f52'],['brune','Brune','#8f5a38'],['foncee','Foncée','#633a25'],['tres','Très foncée','#3b2219']]},
 pb:{q:'Qu’est-ce qui te gêne le plus\u00a0?', s:'Touche tes préoccupations par ordre d’importance.', n:1, ordre:1, photos:1, seul:'aucun', r:[['taches','Taches brunes'],['marques','Marques de boutons'],['boutons','Boutons'],['points','Points noirs'],['pores','Pores visibles'],['brille','Brillance'],['seche','Peau sèche'],['rugueuse','Peau rugueuse'],['terne','Teint terne'],['masque','Masque, mélasma'],['cernes','Cernes'],['rides','Rides'],['aucun','Rien de tout ça']]},
 cycle:{q:'Tes boutons suivent-ils ton cycle\u00a0?', r:[['oui','Oui, chaque mois'],['continu','Non, j’en ai tout le temps'],['nsp','Je ne sais pas'],['non','Non']]},
 douleur:{q:'Sont-ils gonflés ou douloureux\u00a0?', r:[['oui','Oui, douloureux'],['peu','Un peu'],['non','Non']]},
 souvent:{q:'En as-tu souvent de nouveaux\u00a0?', r:[['jour','Tous les jours'],['semaine','Toutes les semaines'],['mois','Tous les mois'],['rare','Rarement']]},
 perce:{q:'Est-ce que tu les touches\u00a0?', s:'Percer, gratter, appuyer.', r:[['oui','Oui, toujours'],['parfois','Parfois'],['non','Jamais']]},
 cerne:{q:'À quoi ressemblent tes cernes\u00a0?', r:[['bruns','Bruns','La peau est plus foncée'],['bleus','Bleus ou violets','On devine les vaisseaux'],['creux','Creux','Une ombre sous l’œil'],['poches','Gonflés','Des poches, surtout le matin'],['nsp','Je ne sais pas']]},
 gratte:{q:'As-tu du mal à t’empêcher de gratter ta peau\u00a0?', r:[['oui','Oui, souvent'],['parfois','De temps en temps'],['non','Non']]},
 maladie:{q:'As-tu une maladie de peau\u00a0?', s:prive, n:1, seul:'aucun', r:[['eczema','Eczéma'],['psoriasis','Psoriasis'],['seborrheique','Dermite séborrhéique'],['rosacee','Rosacée'],['autre','Une autre'],['aucun','Aucune']]},
 allergie:{q:'As-tu déjà fait une allergie à un cosmétique\u00a0?', r:[['oui','Oui'],['non','Non']]},
 eviter:{q:'Que veux-tu éviter\u00a0?', s:'On écarte les soins où on sait qu’il y en a.', n:1, r:[['he','Huiles essentielles'],['parfum','Parfum'],['alcool','Alcool'],['ha','Acide hyaluronique'],['aloe','Aloe vera'],['nia','Niacinamide'],['kojique','Acide kojique'],['coque','Fruits à coque'],['autre','Autre chose, ou je ne sais pas']]},
 traitement:{q:'Suis-tu un traitement pour la peau\u00a0?', s:prive, n:1, seul:'aucun', r:[['creme','Une crème sur ordonnance'],['iso','Isotrétinoïne en gélules'],['antibio','Des antibiotiques'],['suivi','Un suivi chez un dermatologue'],['aucun','Aucun']]},
 etapes:{q:'Quelles étapes veux-tu dans ta routine\u00a0?', s:'L’étoile marque celles qu’on te conseille.', n:1, seul:'toutes', r:[['toutes','Celles que vous me conseillez'],['net','Nettoyant','*'],['lotion','Lotion'],['soin','Sérum ou soin ciblé','*'],['yeux','Contour des yeux'],['creme','Crème','*'],['spf','Protection solaire','*'],['masque','Masque']]},
 budget:{q:'Quel est ton budget\u00a0?', s:q => q.zone ? 'Pour toute la routine.' : 'Pour la routine du visage.', r:[['90','Moins de 90\u00a0€'],['130','90 à 130\u00a0€'],['180','130 à 180\u00a0€'],['libre','Le meilleur pour ma peau, sans limite']]},
 perso:{q:'Veux-tu choisir les détails\u00a0?', r:[['oui','Oui, je choisis mes textures'],['non','Non, je vous fais confiance']]},
 lave:{q:'Avec quoi aimes-tu te laver le visage\u00a0?', r:[['savon','Un savon'],['tube','Un nettoyant en tube'],['nsp','Peu importe']]},
 texture:{q:'Quelle crème aimes-tu\u00a0?', r:[['lait','Fluide, comme un lait'],['creme','Une vraie crème, sans film gras'],['nsp','Peu importe']]},
 huiles:{q:'Les huiles et les baumes te donnent-ils des boutons\u00a0?', r:[['non','Non, je n’ai rien remarqué'],['oui','Oui, ça peut arriver'],['nsp','Je ne sais pas']]},
 origine:{q:'As-tu une préférence pour l’origine\u00a0?', r:[['nsp','Peu importe'],['japon','Les soins japonais'],['afrique','Les rituels d’Afrique'],['kojie','La gamme Kojie San']]},
 autres:{q:'Veux-tu ajouter une autre routine\u00a0?', n:1, seul:'aucun', r:[['corps','Le corps'],['levres','Les lèvres'],['aucun','Non, seulement le visage']]}
};

const arret = q => q.age === 'm15' ? 'jeune' : q.genre !== 'homme' && est(q.enceinte, 'oui nsp') ? 'enceinte' : (q.maladie || []).some(x => x !== 'aucun') ? 'maladie' : (q.traitement || []).some(x => x !== 'aucun') ? 'traitement' : '';
function suite(q) {
  const l = ['prenom','genre','age'], z = q.zone, et = (...k) => l.push(...k), grossesse = q.genre !== 'homme';
  const finir = k => { const n = l.indexOf(k); return n >= 0 && l.slice(0, n + 1); };
  if (z !== 'levres') et('niveau','actifs');
  if (grossesse) et('enceinte');
  if (z !== 'levres') et('pays');
  if (!z) {
    et('tiraille'); if (est(q.tiraille, 'tout zones')) et('riche');
    et('brille'); if (est(q.brille, 'tout zones')) et('sebum');
    et('irrite','fragile','carnation','pb');
    if (a(q.pb, 'boutons')) et(...(grossesse ? ['cycle'] : []), 'douleur','souvent','perce');
    if (a(q.pb, 'cernes')) et('cerne');
  } else if (z === 'corps') et('irrite');
  if (z !== 'levres') et('gratte');
  et('maladie','allergie'); if (q.allergie === 'oui') et('eviter');
  et('traitement');
  if (!z) { et('etapes','budget','perso'); if (q.perso === 'oui') et('lave','texture','huiles','origine'); et('autres'); }
  if (z === 'corps') et('budget');
  return {jeune:finir('age'), enceinte:finir('enceinte'), maladie:finir('maladie'), traitement:finir('traitement')}[arret(q)] || l;
}
const propre = q => ({zone:q.zone, ...Object.fromEntries(suite(q).filter(k => q[k] !== undefined).map(k => [k, q[k]]))});
const vaDoucement = q => est(q.irrite, 'toujours souvent') || est(q.fragile, 'recent toujours') || q.gratte === 'oui' || q.douleur === 'oui';
const typePeau = q => q.brille === 'tout' ? 'Peau grasse' : q.brille === 'zones' ? 'Peau mixte' : est(q.tiraille, 'tout zones') ? 'Peau sèche' : q.tiraille ? 'Peau normale' : '';

const LAVE = {taches:'nia wash vitc', marques:'nia wash', masque:'nia wash', boutons:'sali wash nia', points:'sali wash nia', pores:'sali nia wash', brille:'sali wash nia', seche:'wash nia', rugueuse:'glyco nia wash', terne:'vitc glyco nia', rides:'wash nia', cernes:'wash nia'};
const SOIN = {taches:'serum melano faded', marques:'faded serum melano', masque:'serum faded melano', boutons:'toner serum', points:'toner serum', pores:'toner serum', brille:'toner serum', seche:'hada', rugueuse:'serum melano', terne:'melano serum', rides:'hada toner'};
const BESOIN = {taches:'taches', marques:'taches', masque:'taches', boutons:'imperfections', points:'pores', pores:'pores', brille:'pores', seche:'hydratation', rugueuse:'eclat', terne:'eclat', rides:'rides', cernes:'cernes'};
const POUR = {taches:'Pour tes taches brunes', marques:'Pour tes marques de boutons', masque:'Pour les taches du masque', boutons:'Pour tes boutons', points:'Pour tes points noirs', pores:'Pour tes pores visibles', brille:'Pour la brillance', seche:'Pour ta peau sèche', rugueuse:'Pour lisser ta peau', terne:'Pour ton teint terne', rides:'Pour tes rides', cernes:'Pour tes cernes bruns'};
const FORTS = 'sali glyco mamie goldie huile scrub', JAPON = 'hada melano hadalait', AFRIQUE = 'qasil';
const QUAND = {sali:'1 fois par jour au début', glyco:'1 fois par jour au début', ks135:'1 fois par jour au début', hada:'matin et soir', nomarks:'le soir, 1 à 3 fois par semaine', masque:'1 à 3 fois par semaine', scrub:'1 à 2 fois par semaine', pinky:'dans la journée', liplite:'le soir'};
const GESTE = {Nettoyer:'matin et soir', Masquer:'1 à 3 fois par semaine', Préparer:'matin et soir', Traiter:'le soir', Hydrater:'matin et soir', Nourrir:'après la douche', Protéger:'le matin'};
const ORDRE = ['Nettoyer','Gommer','Masquer','Préparer','Traiter','Contour des yeux','Hydrater','Nourrir','Réparer','Protéger'];
const MOTS = {parfum:/parfum|fragrance|limon[eè]ne|linalol|huile essentielle/i, alcool:/(^|[,;]\s*)alcoo?h?ol( denat\.?)?\s*([,.;]|$)/i, he:/huile essentielle|arbre à thé|essential oil/i, ha:/hyaluron/i, aloe:/aloe/i, nia:/niacinamide/i, kojique:/koji[cq]/i, coque:/amande|almond|noisette/i};

function composer(brut, o, court) {
  const q = propre(brut), doux = vaDoucement(q), pb = (q.pb || []).filter(x => x !== 'aucun'), L = [], gras = est(q.brille, 'tout zones');
  if (q.sebum === 'non' && !a(pb, 'brille')) pb.push('brille'); // rien ne limite sa brillance : on en tient compte, même sans l'avoir choisie
  const contient = i => (q.eviter || []).some(m => MOTS[m]?.test([o.p(i).nom, o.p(i).txt, ...(o.fiche[i].a || []).map(x => x[0]), o.fiche[i].n].join(', ')) || MOTS[m]?.test((o.fiche[i].plus || '').replace(/Formule sans[^.]*\./, '')) || MOTS[m]?.test(o.inci[i] || ''));
  const sec = est(q.tiraille, 'tout') || est(q.riche, 'aucune riche') || a(pb, 'seche');
  const bon = i => o.dispo(i) && !contient(i) && !(doux && est(i, FORTS)) && !(sec && est(i, 'sali glyco')), vont = i => !L.some(x => x.id === i) && !est(o.verdict([...L.map(x => x.id), i]).pire, 'non avis');
  const points = i => (q.origine === 'japon' && est(i, JAPON)) || (q.origine === 'afrique' && est(i, AFRIQUE)) || (q.origine === 'kojie' && /^Kojie/.test(o.p(i).marque)) ? 1 : 0;
  const flou = i => q.allergie === 'oui' && !o.inci[i];
  const tri = l => [...new Set(l.filter(bon))].map((i, n) => [i, n - points(i) * 10 + (flou(i) ? 100 : 0)]).sort((x, y) => x[1] - y[1]).map(x => x[0]);
  const raison = (i, c) => { const m = c && [c, ...pb].find(x => o.p(i).b.includes(BESOIN[x])); return m ? POUR[m] : o.fiche[i].l; };
  const pose = (g, l, rang, zone = 'visage', c) => { const i = l.find(vont); if (i) L.push({g, id:i, quand:QUAND[i] || GESTE[g], pour:raison(i, c), zone, rang, l, c, flou:flou(i)}); return i; };
  const E = q.etapes || ['toutes'], toutes = a(E, 'toutes'), veut = k => a(E, k);

  if (!q.zone) {
    const visees = pb.filter(x => x !== 'cernes'), sous = a(pb, 'cernes') && est(q.cerne, 'bruns nsp'), soins = c => tri(SOIN[c].split(' '));
    const yeux = rang => (toutes ? sous : veut('yeux')) && pose('Contour des yeux', tri(['nomarks']), rang, 'visage', sous && 'cernes');
    if (pb[0] === 'cernes') yeux(1);
    if (toutes || veut('soin')) {
      if (visees[0]) pose('Traiter', soins(visees[0]), L.length ? 5 : 1, 'visage', visees[0]);
      else if (est(q.tiraille, 'tout zones')) pose('Traiter', tri(['hada']), L.length ? 5 : 1);
      const deux = !doux && q.niveau !== 'debut' && q.age !== '15' && visees.slice(1).find(c => { const i = soins(c).find(vont); return i && !L.some(x => a(soins(c), x.id)); });
      if (deux) pose('Traiter', soins(deux), 7, 'visage', deux);
    }
    if (pb[0] !== 'cernes') yeux(visees[0] ? 5 : 1);
    if (toutes || veut('net')) {
      const lave = [...(gras || pb.some(x => est(x, 'boutons points pores terne')) ? (q.origine === 'afrique' ? ['qasil'] : []) : []), ...pb.flatMap(c => LAVE[c].split(' ')), ...(gras ? ['sali'] : []), 'nia','wash','vitc','sali','glyco'];
      const l = tri(lave); pose('Nettoyer', q.lave === 'tube' ? [...l.filter(i => i === 'wash'), ...l] : q.lave === 'savon' ? [...l.filter(i => i !== 'wash'), ...l] : l, 2);
    }
    if (toutes || veut('spf')) pose('Protéger', tri(['spf']), 3);
    if (toutes || veut('creme')) { const lait = q.texture === 'lait' || (q.texture !== 'creme' && !est(q.riche, 'aucune riche') && (gras || q.riche === 'legere' || q.huiles === 'oui' || a(pb, 'boutons'))); pose('Hydrater', tri(lait ? ['hadalait','creme'] : ['creme','hadalait']), 4); }
    if (toutes ? est(q.tiraille, 'tout zones') || a(pb, 'seche') : veut('lotion')) pose('Préparer', tri(['hada']), 6);
    if (veut('masque')) pose('Masquer', tri(q.origine === 'afrique' ? ['qasil','masque'] : ['masque','qasil']), 8);

    const prix = () => o.tarif(L.map(x => x.id))[1], max = {90:90, 130:130, 180:180}[q.budget] || 1e9, retire = () => { const x = L.filter(x => x.rang > 3).sort((x, y) => y.rang - x.rang)[0]; return x && L.splice(L.indexOf(x), 1); };
    if (court) while (L.length > 3 && retire());
    if (toutes && q.niveau === 'debut') while (L.length > 4 && retire());
    while (prix() > max && retire());
    if (prix() > max) { // encore trop cher : un soin voisin, moins cher
      const s = L.find(x => x.rang === 1 && x.g === 'Traiter'), moins = s ? s.l.filter(i => o.p(i).prix < o.p(s.id).prix && vont(i)) : [];
      const met = i => Object.assign(s, {id:i, quand:QUAND[i] || GESTE.Traiter, pour:raison(i, s.c), flou:flou(i)});
      if (moins.length && !moins.some(i => { met(i); return prix() <= max; })) met(moins.sort((x, y) => o.p(x).prix - o.p(y).prix)[0]);
    }
    L.cher = prix() > max;
    const T = L.filter(x => x.g === 'Traiter' && x.id !== 'hada').sort((x, y) => ['melano','toner','serum','faded'].indexOf(x.id) - ['melano','toner','serum','faded'].indexOf(y.id));
    if (T.length > 1) { T[0].quand = 'le matin'; T[1].quand = 'le soir'; }
  }
  if (q.zone === 'corps' || a(q.autres, 'corps')) {
    if (!L.some(x => est(x.id, 'nia vitc sali glyco'))) pose('Nettoyer', tri(doux ? ['nia','vitc'] : ['ks135','nia','vitc']), 2, 'corps'); // le savon du visage sert aussi pour le corps
    if (!(court || q.budget === '90' && q.zone)) pose('Gommer', tri(['scrub']), 8, 'corps');
    pose('Nourrir', tri(['jennie']), 4, 'corps');
    if (q.zone) pose('Protéger', tri(['spf']), 3, 'corps');
  }
  if (q.zone === 'levres' || a(q.autres, 'levres')) { pose('Réparer', tri(['pinky']), 1, 'levres'); pose('Protéger', tri(['liplite']), 2, 'levres'); }
  const zones = ['visage','corps','levres'], cher = L.cher;
  L.sort((x, y) => zones.indexOf(x.zone) - zones.indexOf(y.zone) || ORDRE.indexOf(x.g) - ORDRE.indexOf(y.g));
  return Object.assign(L, {cher});
}

const etiquettes = brut => { const q = propre(brut), n = Object.fromEntries(Q.pb.r); return [typePeau(q), ...(q.pb || []).filter(x => x !== 'aucun').slice(0, 3).map(x => n[x]), vaDoucement(q) ? 'Peau sensible' : '', q.zone === 'corps' ? 'Corps' : q.zone === 'levres' ? 'Lèvres' : ''].filter(Boolean); };
function conseils(brut, L) {
  const q = propre(brut), c = [], soleil = est(q.pays, 'outremer afrique'), ids = L.map(x => x.id), soin = L.some(x => x.g === 'Traiter');
  if (q.allergie === 'oui') c.push('Avec ton allergie, écris-nous avant de commander : on n’a pas encore la liste complète des ingrédients de chaque soin.');
  if (q.douleur === 'oui' || (a(q.pb, 'boutons') && (q.souvent === 'jour' || q.cycle === 'oui'))) c.push('Des boutons douloureux, quotidiens ou liés au cycle méritent l’avis d’un médecin.');
  if (q.enceinte === 'projet') c.push('Le jour où tu es enceinte, montre ta routine à ton médecin avant de continuer.');
  if (L.cher) c.push('Cette routine dépasse un peu ton budget\u00a0: commence par le nettoyant et le soin, le reste peut attendre.');
  if (a(q.pb, 'cernes') && !est(q.cerne, 'bruns nsp')) c.push('Notre contour des yeux vise les cernes bruns. Pour les tiens, demande d’abord à la dermo-conseillère.');
  c.push(vaDoucement(q) ? 'Ta peau réagit\u00a0: essaie un seul nouveau soin à la fois, d’abord au pli du coude.' : 'Ajoute un seul nouveau soin à la fois.');
  if (!q.zone || q.zone === 'corps') c.push(!ids.includes('spf') ? 'Garde une protection solaire chaque matin\u00a0: sans elle, les taches reviennent.' : soleil ? 'Là où tu vis, le soleil tape toute l’année\u00a0: dehors, remets ta protection toutes les deux heures.' : '');
  if (est(q.perce, 'oui parfois')) c.push('Laisse tes boutons tranquilles\u00a0: les percer laisse souvent une marque foncée.');
  if (soin && ['retinol','aha','bha','azelaique','benzoyle'].some(x => a(q.actifs, x))) c.push('Tu utilises encore un acide ou du rétinol\u00a0? Pas le même soir que ton nouveau soin.');
  if (soin && q.niveau === 'debut') c.push('Les deux premières semaines, pose ton soin ciblé un soir sur deux.');
  if (q.riche === 'aucune') c.push('Pose ta crème sur une peau encore humide, elle retient mieux l’eau.');
  if (est(q.carnation, 'brune foncee tres') && soin) c.push('Sur une peau foncée, une irritation peut laisser une tache. Si ça pique, arrête.');
  return c.filter(Boolean).slice(0, 5);
}
const ARRETS = {
 jeune:['À ton âge, on fait simple','Un nettoyant doux, une crème et une protection solaire suffisent. Montre cette page à un parent, et demandez conseil ensemble à la dermo-conseillère.'],
 enceinte:['Parlons-en avant de choisir','Certains actifs sont déconseillés pendant la grossesse et l’allaitement. La dermo-conseillère te prépare une routine adaptée, à faire valider par ton médecin ou ta sage-femme.'],
 maladie:['Parlons-en avant de choisir','Avec une maladie de peau, un soin mal choisi peut déclencher une poussée. Demande d’abord l’avis du médecin qui te suit, puis la dermo-conseillère t’aide à choisir.'],
 vide:['Parlons-en avant de choisir','Aucun de nos soins en stock ne correspond à toutes tes réponses. Écris-nous, ou demande conseil à la dermo-conseillère.'],
 traitement:['Parlons-en avant de choisir','Un soin peut gêner ton traitement ou irriter ta peau. Montre d’abord ta routine à la dermo-conseillère, et demande l’avis du médecin qui te suit.']};
const DEPART = {taches:'taches', imperfections:'boutons', pores:'pores', hydratation:'seche', eclat:'terne', rides:'rides', cernes:'cernes'};
const depart = v => !v ? {} : est(v, 'corps levres') ? {zone:v} : DEPART[v] ? {pb:[DEPART[v]]} : {};
return {Q, suite, arret, composer, conseils, etiquettes, depart, ARRETS};
})();
