const ACCORDS = (() => {
const D = {
 wash:['le nettoyant visage','v','net',''], nia:['le savon niacinamide','t','net',''], qasil:['la poudre de qasil','t','net',''],
 sali:['le savon salicylique','t','net','a'], glyco:['le savon glycolique','t','net','a'], vitc:['le savon vitamine\u00a0C','t','net','c'],
 ks135:['le savon classique','t','net','k'], ks2:['le duo de savons','t','net','k'], mamie:['le savon de mamie','t','net','ka'],
 goldie:['le savon Goldie','t','net','ka'], noir:['le savon noir','t','net',''],
 scrub:['le gommage corps','c','exf',''], huile:['l’huile peeling','c','exf','a'], masque:['le masque aux plantes','t','masque',''],
 hada:['la lotion hyaluronique','v','lotion',''], toner:['le toner pores','v','soin','k'], serum:['le super sérum','v','soin','k'],
 melano:['l’essence vitamine\u00a0C','v','soin','c'], faded:['Faded','t','soin','z'], nomarks:['Nomarks','y','yeux','c'],
 creme:['la crème visage','v','hyd','k'], hadalait:['le lait hydratant','v','hyd',''], jennie:['le baume corps','c','hyd','k'],
 spf:['l’écran solaire','t','sol',''], pinky:['le kit lèvres','l','lev',''], liplite:['le baume fraise','l','lev','']};
const ordre = ['net','exf','masque','lotion','soin','yeux','hyd','sol','lev'], tot = ['melano','toner','serum','faded'];
const M = t => t[0].toUpperCase() + t.slice(1), force = f => (f.includes('a') ? 4 : 0) + (f.includes('k') ? 2 : 0) + (f.includes('c') ? 1 : 0);
const nu = i => D[i][0].replace(/^(le |la |l’)/, ''), court = i => M(nu(i));

function paire(i, j) {
  const [a, b] = [i, j].sort((m, n) => ordre.indexOf(D[m][2]) - ordre.indexOf(D[n][2]) || (m < n ? 1 : -1));
  const [A, za, ra, fa] = D[a], [X, zb, rb, fb] = D[b];
  const deux = (m, n) => (a === m && b === n) || (a === n && b === m), actif = f => /[akcz]/.test(f);
  if (a === 'noir' || b === 'noir') return ['avis', 'Le savon noir se prend sur avis de la dermo-conseillère. Montre-lui tes autres soins.'];
  if (deux('ks135', 'ks2')) return ['ok', 'C’est le même savon, en lot de deux.'];
  if (za === 'l' && zb === 'l') return ['ok', 'Le kit dans la journée, le baume fraise en couche épaisse le soir.'];
  if (zb === 'l') return ['ok', 'L’un va sur la peau, l’autre sur les lèvres. Aucun souci.'];
  if (rb === 'sol') return ['ok', actif(fa) ? `Le matin, termine par l’écran solaire. Il est indispensable avec ${A}.` : 'Le matin, termine par l’écran solaire.'];
  if ((za === 'c') !== (zb === 'c') && za !== 't' && zb !== 't') return ['ok', 'L’un va sur le visage, l’autre sur le corps. Aucun souci.'];
  if (ra === 'net' && rb === 'net') {
    if (fa.includes('a') && fb.includes('a')) return ['non', 'C’est trop fort pour ta peau. Garde un seul des deux.'];
    if (fa.includes('k') && fb.includes('k')) return ['non', 'Les deux contiennent de l’acide kojique. Garde un seul des deux.'];
    const [m, s] = force(fa) <= force(fb) ? [A, X] : [X, A];
    return ['att', `Un seul nettoyant à la fois\u00a0: ${m} le matin, ${s} le soir.`];
  }
  if (a === 'huile' || b === 'huile') {
    const autre = a === 'huile' ? b : a, [O, , r, f] = D[autre];
    if (r === 'exf' || (r === 'net' && f.includes('a'))) return ['non', 'C’est trop fort pour ta peau. Garde un seul des deux.'];
    if (r === 'hyd') return ['att', `Après la cure d’huile peeling, attends que ta peau soit calme, puis hydrate avec ${O}.`];
    if (actif(f) || r === 'masque') return ['att', `Arrête ${O} pendant la cure d’huile peeling. Reprends quand ta peau est calme.`];
    return ['ok', `Pendant la cure d’huile peeling, lave-toi avec un produit doux. ${M(O)} convient.`];
  }
  if (a === 'scrub' || b === 'scrub') {
    const [O, , r, f] = D[a === 'scrub' ? b : a];
    if (r === 'net' && f.includes('a')) return ['non', 'C’est trop fort pour ta peau. Garde un seul des deux.'];
    if (r === 'hyd') return ['ok', `Gomme, rince, puis hydrate avec ${O}. Une à deux fois par semaine suffit.`];
    if (actif(f) || r === 'masque') return ['att', `Pas le même jour. Laisse ${O} de côté quand tu gommes.`];
    return ['ok', `Lave-toi avec ${O}, puis gomme une à deux fois par semaine.`];
  }
  if (ra === 'masque' || rb === 'masque') {
    const [O, , r, f] = D[ra === 'masque' ? b : a];
    if (actif(f) && r !== 'hyd') return ['att', `Pas le même jour. Laisse ${O} de côté quand tu fais ton masque.`];
    return ['ok', r === 'net' ? `${M(O)} d’abord, puis le masque, une à trois fois par semaine.` : `Rince le masque, puis passe à la suite avec ${O}.`];
  }
  if (ra === 'net' && fa.includes('a')) {
    if (b === 'faded') return ['att', `Un soir sur deux\u00a0: ${A} un soir, Faded le lendemain.`];
    if (rb === 'yeux') return ['att', `Pas le même soir. ${M(A)} le matin, Nomarks le soir.`];
    if (rb === 'soin') return ['att', `Sépare-les\u00a0: ${X} le matin, ${A} le soir.`];
    if (fb.includes('k')) return ['att', `${M(A)} une seule fois par jour, puis ${X}. Si ta peau pique, espace le savon.`];
  }
  if (rb === 'yeux') return ['ok', `${M(A)} d’abord, puis une petite touche de Nomarks sous l’œil, le soir.`];
  if (ra === 'yeux') return ['ok', `Nomarks sous l’œil le soir, puis ${X} sur le reste du visage.`];
  if (ra === 'soin' && rb === 'soin') { const [m, s] = tot.indexOf(a) < tot.indexOf(b) ? [A, X] : [X, A]; return ['att', `Un seul à la fois\u00a0: ${m} le matin, ${s} le soir.`]; }
  if (ra === 'hyd' && rb === 'hyd') return ['att', 'Une seule suffit\u00a0: le lait hydratant le matin, la crème visage le soir.'];
  if (fa.includes('k') && fb.includes('k')) return ['att', 'Les deux contiennent de l’acide kojique. Commence par un seul, puis ajoute l’autre si ta peau le supporte bien.'];
  return ['ok', `${M(A)} d’abord, puis ${X}.`];
}
const rang = ['ok','att','non','avis'];
const verdict = l => { const t = l.flatMap((x, n) => l.slice(n + 1).map(y => [x, y, ...paire(x, y)])).sort((x, y) => rang.indexOf(y[2]) - rang.indexOf(x[2])); return {pire:t[0]?.[2] || 'ok', paires:t}; };
return {verdict, court, nu};
})();
