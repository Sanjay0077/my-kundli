/* Long readings, planet icons, and the report's section order. */
{
const J = window.Jyotish, F = window.Feat, K = window.K, T = k => K.T(k), LORD = J.SIGN_LORD, P9 = J.PLANETS, mod = J.mod;
const C = K.COLORS = { Sun: '#d9851e', Moon: '#6f7f96', Mars: '#c2412d', Mercury: '#3f8a4f', Jupiter: '#b8860b', Venus: '#c4508e', Saturn: '#3d56a6', Rahu: '#75489a', Ketu: '#8a5a33', Uranus: '#178a86', Neptune: '#2f6fb5', Pluto: '#8a5b52', Lagna: '#c4375e' };
const fillIn = (k, o) => T(k).replace(/\{(\w)\}/g, (_, x) => o[x]);
const panel = (title, text, icon, color) => ({ t: 'panel', title, text, icon, color: color || C[icon] }), info = (items, title) => ({ t: 'info', items, title });

/* ---------- planet pictures, drawn once and shared by the screens and the PDF ---------- */
const cache = {};
K.icon = n => {
  if (cache[n]) return cache[n]; const S = 160, v = document.createElement('canvas'); v.width = v.height = S; const x = v.getContext('2d'), c = S / 2, r = n === 'Saturn' ? 42 : n === 'Sun' ? 46 : 62;
  const base = { Sun: ['#ffe38a', '#f08a1d'], Moon: ['#ffffff', '#a8b2c1'], Mars: ['#ff9b76', '#b5301c'], Mercury: ['#cfe8cf', '#5c8a68'], Jupiter: ['#ffe9bd', '#c98f3c'], Venus: ['#fff0f6', '#dc86b0'], Saturn: ['#ffe6ae', '#bf8b3e'], Uranus: ['#dffbfa', '#58b9b9'], Neptune: ['#b9d9ff', '#2f63c4'], Pluto: ['#f0d9cc', '#98675a'] }[n];
  const dot = (a, b, q, f) => { x.fillStyle = f; x.beginPath(); x.ellipse(c + a, c + b, q, q * .8, 0, 0, 7); x.fill(); };
  if (!base) {                                                     // the nodes and the rising point
    x.fillStyle = C[n]; x.beginPath(); x.arc(c, c, 66, 0, 7); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 11; x.lineCap = 'round'; x.beginPath();
    if (n === 'Lagna') { x.moveTo(c - 42, c + 22); x.lineTo(c + 42, c + 22); x.moveTo(c, c + 4); x.lineTo(c, c - 38); x.moveTo(c - 18, c - 20); x.lineTo(c, c - 38); x.lineTo(c + 18, c - 20); }
    else { const s = n === 'Rahu' ? 1 : -1; x.arc(c, c - 6 * s, 26, s > 0 ? Math.PI * .8 : -Math.PI * .8, s > 0 ? Math.PI * .2 : -Math.PI * .2, s < 0); x.stroke(); for (const d of [-1, 1]) { x.beginPath(); x.arc(c + d * 30, c + 20 * s, 9, 0, 7); x.stroke(); } x.beginPath(); }
    x.stroke(); return cache[n] = v;
  }
  if (n === 'Sun') { x.fillStyle = '#f5a623'; for (let i = 0; i < 16; i++) { x.save(); x.translate(c, c); x.rotate(i * Math.PI / 8); x.beginPath(); x.moveTo(-9, -46); x.lineTo(0, i % 2 ? -66 : -76); x.lineTo(9, -46); x.fill(); x.restore(); } }
  const ring = half => { x.save(); x.translate(c, c); x.rotate(-.35); x.strokeStyle = half ? '#e9cf95' : '#9c7434'; x.lineWidth = 9; x.beginPath(); x.ellipse(0, 0, 70, 20, 0, half ? 0 : Math.PI, half ? Math.PI : 2 * Math.PI); x.stroke(); x.restore(); };
  if (n === 'Saturn') ring(false);
  const g = x.createRadialGradient(c - r * .35, c - r * .4, r * .1, c, c, r); g.addColorStop(0, base[0]); g.addColorStop(1, base[1]); x.save(); x.beginPath(); x.arc(c, c, r, 0, 7); x.fillStyle = g; x.fill(); x.clip();
  if (n === 'Jupiter' || n === 'Saturn') for (const [y, h, a] of [[-34, 9, .35], [-14, 12, .45], [12, 9, .35], [32, 12, .3]]) { x.fillStyle = `rgba(140,80,30,${a})`; x.fillRect(0, c + y * r / 62, S, h * r / 62); }
  if (n === 'Jupiter') dot(20, 20, 13, '#c2412d'); if (n === 'Moon' || n === 'Mercury' || n === 'Pluto') for (const [a, b, q] of [[-20, -10, 13], [18, 16, 16], [10, -32, 8], [-26, 26, 9], [36, -8, 7]]) dot(a, b, q, 'rgba(40,40,60,.16)');
  if (n === 'Mars') for (const [a, b, q] of [[-14, 8, 24], [26, -20, 16], [14, 40, 13]]) dot(a, b, q, 'rgba(110,20,10,.28)'); if (n === 'Venus' || n === 'Neptune' || n === 'Uranus') { x.strokeStyle = 'rgba(255,255,255,.5)'; x.lineWidth = 7; for (const y of [-26, 0, 26]) { x.beginPath(); x.moveTo(0, c + y + 10); x.quadraticCurveTo(c, c + y - 16, S, c + y + 10); x.stroke(); } }
  x.restore(); if (n === 'Saturn') ring(true); return cache[n] = v;
};

/* ---------- sections ---------- */
const base = K.sections;
K.sections = x => {
  const S = base(x), { p: P, c, o } = x, q = c.planets, L = c.asc.sign, mo = q.Moon.sign, now = Date.now(), day = ms => K.day(ms, P.tz), sgAt = i => (L + i - 1) % 12, inH = i => P9.filter(n => q[n].house === i), dig = n => F.P7.includes(n) ? F.dignity(n, q[n].sign) : 'neutral';
  const tone = n => T(['exalted', 'own'].includes(dig(n)) ? 'Strong here; results come more easily.' : ['enemy', 'debilitated'].includes(dig(n)) ? 'Needs extra care and patience here.' : 'Average strength; steady effort brings results.');
  const lord = i => { const l = LORD[sgAt(i)]; return `${fillIn('LORDIN', { a: T(l), b: q[l].house, c: T('H' + q[l].house) })} ${tone(l)}`; };
  const sign4 = (s, icon) => [panel(T('Personality'), T('P' + s), icon, '#3d56a6'), panel(T('Health'), `${T('Q' + s)} ${T('DOCTOR')}`, icon, '#178a86'), panel(T('Work and career'), T('W' + s), icon, '#b8660f'), panel(T('Love and marriage'), T('V' + s), icon, '#c4375e')];
  const bodies = { t: 'bodies', items: [['Lagna', c.asc], ...P9.map(n => [n, q[n]]), ...['Uranus', 'Neptune', 'Pluto'].map(n => [n, c.outer[n]])].map(([n, b]) => ({ n, a: K.sg(b.sign), b: K.nk(b.nak) })) };
  return { ...S,
    details: () => [...S.details(), info([['Moon sign', K.sg(mo)], ['Lagna', K.sg(L)], ['Nakshatra', `${K.nk(q.Moon.nak)} ${q.Moon.pada}`], ['Rashi lord', T(LORD[mo])], ['Lagna lord', T(LORD[L])], ['Nakshatra lord', T(J.LORDS[q.Moon.nak % 9])]].map(([a, b]) => [T(a), b]))],
    lucky: () => S.lucky().map(b => info(b.rows, b.title)),
    planets: () => { const [t, u] = S.planets(); return [bodies, t, { t: 'charts', items: [K.chartOf(c, 1), K.chartOf(c, 9)] }, u]; },
    bhava: () => [...S.bhava(), { t: 'charts', items: [S.charts()[0].items[3]] }],
    nature: () => [panel(`${T('Your Lagna')}: ${K.sg(L)}`, T('I1'), L), ...sign4(L, L), { t: 'break' }, panel(`${T('Your Moon sign')}: ${K.sg(mo)}`, T('I2'), mo), ...sign4(mo, mo)],
    star: () => [panel(`${T('Your birth star')}: ${K.nk(q.Moon.nak)}`, T('I3'), 'Moon'), panel(T('Birth star nature'), `${T('K' + q.Moon.nak)} ${T('P' + q.Moon.nav)}`, 'Moon', '#75489a'),
      (l => panel(`${T('Nakshatra lord')}: ${T(l)}`, `${T('T_' + l)}. ${T('G' + q[l].house)} ${T('Topics in focus')}: ${T('H' + q[l].house)}. ${tone(l)}`, l))(J.LORDS[q.Moon.nak % 9]),
      panel(T('Work and career'), `${T('Pada')} ${q.Moon.pada}, ${T('Navamsa')} ${K.sg(q.Moon.nav)}: ${T('W' + q.Moon.nav)}`, q.Moon.nav, '#b8660f'), panel(T('Love and marriage'), `${T('Pada')} ${q.Moon.pada}, ${T('Navamsa')} ${K.sg(q.Moon.nav)}: ${T('V' + q.Moon.nav)}`, q.Moon.nav, '#c4375e'), info([['Nakshatra lord', T(J.LORDS[q.Moon.nak % 9])], ['Pada', q.Moon.pada], ['Gana', T(J.GANA_N[J.GANA_OF[q.Moon.nak]])], ['Yoni', T(J.YONI_N[J.YONI_OF[q.Moon.nak]])], ['Nadi', T(J.NADI_N[J.NADI[q.Moon.nak % 6]])], ['Varna', T(J.VARNA_N[J.VARNA[mo]])]].map(([a, b]) => [T(a), b]))],
    predict: () => [
      panel(T('Personality'), `${T('P' + L)} ${lord(1)}`, 'Lagna', '#3d56a6'),
      panel(T('Work and career'), [T('W' + sgAt(10)), ...inH(10).map(n => T('C_' + n)), lord(10)].join(' '), 'Saturn', '#b8660f'),
      panel(T('Money'), [T('H2'), T('H11')].join('; ') + '. ' + `${lord(2)} ${lord(11)}`, 'Jupiter', '#4d8a36'),
      panel(T('Love and marriage'), [T('V' + sgAt(7)), ...inH(7).map(n => T('M_' + n)), lord(7)].join(' '), 'Venus', '#c4375e'),
      panel(T('Family and children'), `${lord(4)} ${lord(5)}`, 'Moon', '#75489a'),
      panel(T('Health'), `${T('Q' + L)} ${lord(6)} ${T('DOCTOR')}`, 'Sun', '#178a86'),
      { t: 'h', s: T('Planet results') }, ...P9.map(n => panel(`${T(n)}: ${K.sg(q[n].sign)}, ${T('House')} ${q[n].house}`, `${T('T_' + n)}. ${T('G' + q[n].house)} ${tone(n)}`, n))],
    dashar: () => c.dasha.filter(d => d.end > now || c.ms > now).slice(0, 9).map(d => { const own = LORD.map((l, s) => l === d.name ? mod(s - L, 12) + 1 : 0).filter(Boolean), hs = [...new Set([q[d.name].house, ...own])]; return panel(`${T(d.name)}: ${day(Math.max(d.start, c.ms))} – ${day(d.end)}`, `${T('D_' + d.name)} ${T('Topics in focus')}: ${hs.map(i => T('H' + i)).join('; ')}. ${tone(d.name)}`, d.name); }),
    transit: () => { const b = S.transit(), t = F.transit(now, o, mo); return [...b, ...t.map(a => panel(`${T(a.name)}: ${K.sg(a.sign)}, ${a.house} (${T('from Moon')})`, `${T('G' + a.house)} ${T(a.good ? 'Favourable' : 'Take care')}.`, a.name))]; },
    dosha: () => { const m = J.mangal(c), y = b => T(b ? 'Present' : 'Not present'); return [panel(T('Mangal dosha'), T('I4'), 'Mars'), info([[T('Mangal dosha'), y(m.byLagna || m.byMoon)], [`${T('from Lagna')}: ${T('House')} ${m.lagna}`, y(m.byLagna)], [`${T('from Moon')}: ${T('House')} ${m.moon}`, y(m.byMoon)]]), { t: 'p', s: T('Mars in house 1, 2, 4, 7, 8 or 12 counts. Cancelling exceptions are not applied.') }]; },
    sade: () => [panel(T('Sade Sati'), T('I5'), 'Saturn'), ...S.sade()],
    kala: () => [panel(T('Kalasarpa dosha'), T('I6'), 'Rahu'), info([[T('Kalasarpa dosha'), T(F.yogas(c).find(a => a.k === 'kalasarpa').ok ? 'Present' : 'Not present')], [T('Rahu'), `${K.sg(q.Rahu.sign)}, ${q.Rahu.house}`], [T('Ketu'), `${K.sg(q.Ketu.sign)}, ${q.Ketu.house}`]])]
  };
};
K.GROUPS = [['Basics', [['details', 'Basic details'], ['lucky', 'Ghatak and lucky points'], ['planets', 'Planets'], ['charts', 'Charts'], ['bhava', 'Bhava table']]],
  ['Detailed predictions', [['nature', 'Lagna and Moon sign'], ['star', 'Your birth star'], ['predict', 'Life predictions'], ['dashar', 'Dasha predictions'], ['transit', 'Transit today']]],
  ['Yogas and doshas', [['yogas', 'Yogas'], ['dosha', 'Mangal dosha'], ['sade', 'Sade Sati'], ['kala', 'Kalasarpa dosha']]],
  ['Strength', [['friends', 'Friendship table'], ['shodash', 'Shodashvarga'], ['shadbala', 'Shadbala and Bhavabala'], ['ashtaka', 'Ashtakavarga'], ['prastara', 'Prastarashtakavarga'], ['avastha', 'Avasthas']]],
  ['Dasha', [['vim', 'Vimshottari dasha'], ['vimsub', 'Vimshottari sub-periods'], ['yogini', 'Yogini dasha'], ['chara', 'Chara dasha']]],
  ['Other systems', [['kp', 'KP system'], ['western', 'Western chart and aspects'], ['lal', 'Lal Kitab'], ['jaimini', 'Jaimini: Karakamsa and Arudha'], ['varsh', 'Varshphal']]]];
K.ORDER = 'details lucky planets charts bhava nature star predict dosha sade kala yogas dashar transit lal friends shodash shadbala ashtaka prastara kp western vim vimsub yogini chara jaimini avastha varsh'.split(' ');
}
