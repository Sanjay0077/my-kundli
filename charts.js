/* The full set of charts and the rows that complete the report: degree charts, points per planet, aspect grids, and the chart wall. */
{
const J = window.Jyotish, F = window.Feat, K = window.K, A = J.A, T = k => K.T(k), P9 = J.PLANETS, OUT = ['Uranus', 'Neptune', 'Pluto'], ALL = [...P9, ...OUT], mod = J.mod;
Object.assign(K.COLORS, { good: '#2f7a42', bad: '#c2412d', mix: '#2f6fb5', cusp: '#6b5d70' });
for (const r of `Bhava chart|பாவ வரைபடம் (பாகையுடன்)|भाव चक्र (अंश सहित)|భావ చక్రం (డిగ్రీలతో)
KP cusp chart|கே.பி. பாவ முனை கட்டம்|के.पी. कस्प कुंडली|కె.పి. కస్ప్ చక్రం
Western chart|மேற்கத்திய கட்டம்|पाश्चात्य कुंडली|పాశ్చాత్య చక్రం
All charts|அனைத்து கட்டங்கள்|सभी कुंडली चक्र|అన్ని చక్రాలు
Main charts|முக்கிய கட்டங்கள்|मुख्य चक्र|ముఖ్య చక్రాలు
Divisional charts|வர்க்க கட்டங்கள்|वर्ग कुंडलियाँ|వర్గ చక్రాలు
Tap a chart to see it large.|பெரிதாகப் பார்க்க கட்டத்தைத் தொடவும்.|बड़ा देखने के लिए चक्र पर टैप करें।|పెద్దగా చూడటానికి చక్రాన్ని తాకండి.
Previous|முந்தையது|पिछला|మునుపటిది
Next|அடுத்தது|अगला|తదుపరి
Green: favourable. Red: unfavourable. Blue: mixed.|பச்சை: சாதகம். சிவப்பு: பாதகம். நீலம்: கலவை.|हरा: शुभ। लाल: अशुभ। नीला: मिश्रित।|ఆకుపచ్చ: అనుకూలం. ఎరుపు: ప్రతికూలం. నీలం: మిశ్రమం.
Stands for|குறிப்பவை|किसका कारक|దేనికి కారకం
Paya (by nakshatra)|பாயா (நட்சத்திர முறை)|पाया (नक्षत्र से)|పాయ (నక్షత్రం ప్రకారం)
Sun sign (Indian)|சூரிய ராசி (இந்திய முறை)|सूर्य राशि (भारतीय)|సూర్య రాశి (భారతీయ)
Ayanamsa name|அயனாம்சத்தின் பெயர்|अयनांश का नाम|అయనాంశ పేరు
War time correction|போர்க்கால நேரத் திருத்தம்|युद्धकालीन समय संशोधन|యుద్ధకాల సమయ సవరణ
Lahiri|லாஹிரி|लाहिरी|లాహిరి
Raman|ராமன்|रमन|రామన్
Sayan (tropical)|சாயன|सायन|సాయన
Short form|சுருக்கம்|संक्षेप|సంక్షిప్తం
Angle|கோணம்|कोण|కోణం
Aspects we count|கணக்கிடும் பார்வைகள்|गिनी जाने वाली दृष्टियाँ|లెక్కించే దృష్టులు
An aspect is the angle between two points. A larger number is a stronger aspect.|பார்வை என்பது இரு புள்ளிகளுக்கு இடையிலான கோணம். எண் பெரிதானால் பார்வை வலிமையானது.|दृष्टि दो बिंदुओं के बीच का कोण है। संख्या जितनी बड़ी, दृष्टि उतनी बलवान।|దృష్టి అంటే రెండు బిందువుల మధ్య కోణం. సంఖ్య పెద్దదైతే దృష్టి బలమైనది.
Roman numbers are the house points.|ரோமன் எண்கள் பாவ முனைகள்.|रोमन अंक भाव बिंदु हैं।|రోమన్ అంకెలు భావ బిందువులు.
ARUDHATEXT|ஆரூடம் ஒருவரை உலகம் எப்படிப் பார்க்கிறது என்பதைக் காட்டுகிறது. AL லக்ன ஆரூடம், UL உபபதம், A2 முதல் A11 மற்ற வீடுகளின் ஆரூடம்.|आरूढ़ बताता है कि संसार व्यक्ति को कैसे देखता है। AL लग्न का आरूढ़ है, UL उपपद, और A2 से A11 बाकी भावों के आरूढ़।|ఆరూఢం లోకం వ్యక్తిని ఎలా చూస్తుందో చూపుతుంది. AL లగ్న ఆరూఢం, UL ఉపపదం, A2 నుంచి A11 ఇతర భావాల ఆరూఢాలు.`.split('\n')) { const [en, ta, hi, te] = r.split('|'); window.DICT[en] = { en, ta, hi, te }; }
window.DICT.ARUDHATEXT.en = 'Arudha shows how the world sees a person. AL is the Arudha of the Lagna, UL is the Upapada, and A2 to A11 belong to the other houses.';

const ROM = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'], CODE = { Conjunction: 'CONJ', Opposition: 'OPPN', Trine: 'TRIN', Square: 'SQUR', Sextile: 'SEXT', 'Semi-square': 'SSQU', Novile: 'NONL', Quintile: 'QUIN', Sesquiquadrate: 'SQQD', Quincunx: 'QCUN' };
const PAYA = n => T(n < 2 || n === 26 ? 'Gold' : n < 5 ? 'Iron' : n < 15 ? 'Silver' : 'Copper');
const table = (head, rows, title) => ({ t: 'table', title, head, rows }), p = s => ({ t: 'p', s }), charts = items => ({ t: 'charts', items }), same = (a, b) => a.title === b.title;
/* planets and house points placed by sign, each with its degree */
const degree = (title, lon, cusps) => { const at = Array.from({ length: 12 }, () => []), put = (n, s, l) => at[Math.floor(l / 30) % 12].push({ n, s: `${s} ${K.dms(l % 30)}`, l }); cusps.forEach((l, i) => put('cusp', ROM[i], l)); ALL.forEach(n => put(n, T(K.AB[n]), lon(n))); at.forEach(a => a.sort((x, y) => x.l - y.l)); return { title, first: Math.floor(cusps[0] / 30), at, deg: true }; };
/* points in each sign, coloured by strength */
const points = (title, nums, first, hi, lo) => ({ title, first, num: true, at: nums.map(n => [{ s: String(n), n: n >= hi ? 'good' : n <= lo ? 'bad' : 'mix' }]) });

const base = K.sections;
K.sections = x => {
  const S = base(x), { p: P, c, o } = x, q = c.planets, L = c.asc.sign, body = n => q[n] || c.outer[n], lon = n => body(n).lon, tz = P.tz;
  const [hh, mm, ss] = P.time.split(':').map(Number), mid = [P.name, K.dateText(P.date), K.h12(hh, mm, ss), P.place].filter(Boolean).map(s => s.length > 26 ? s.slice(0, 25) + '…' : s), card = i => ({ ...i, mid });
  const bhava = () => degree(T('Bhava chart'), lon, F.sripati(c, P, o).mid);
  const kpc = () => { const k = F.kp(c, P, o); return degree(T('KP cusp chart'), n => (k.planets[n] || k.outer[n]).lon, k.cusps.map(a => a.lon)); };
  const west = () => { const t = A.MakeTime(new Date(c.ms)), nut = A.e_tilt(t).dpsi / 3600, add = c.ayan + (o.ayan === 'sayan' ? 0 : nut); return degree(T('Western chart'), n => J.r360(lon(n) + add), F.placidus(c.ms, P.lat, P.lon, -nut)); };
  const av = () => F.ashtaka(c), sarva = a => points(T('Ashtakavarga'), a.sarva, L, 30, 28), one = (a, n) => points(`${T('Ashtakavarga')}: ${T(n)}`, a.by[n].total, L, 5, 3);
  const grid = (rows, cols, pos, title) => table(['', ...cols.map(a => a[0])], rows.map(n => [T(n), ...cols.map(([, l, m]) => { const a = m === n ? null : F.aspect(pos(n), l); return a ? `${CODE[a.name]} ${a.weight.toFixed(2)}` : '–'; })]), title);
  const R = { ...S,
    details: () => { const b = S.details(), w = +P.dst || 0, nm = { lahiri: 'Lahiri', raman: 'Raman', kp: 'KP', sayan: 'Sayan (tropical)' }[o.ayan]; b[0].rows.push([T('War time correction'), `${K.two(Math.floor(w))}:${K.two(Math.round(w % 1 * 60))}:00`]); const v = b.find(a => a.title === T('Avakahada chakra')); v.rows.unshift([T('Paya (by nakshatra)'), PAYA(q.Moon.nak)]); v.rows.push([T('Sun sign (Indian)'), K.sg(q.Sun.sign)], [T('Ayanamsa name'), T(nm)]); return b; },
    planets: () => S.planets().map(b => b.t === 'charts' ? { ...b, items: b.items.map(card) } : b),
    charts: () => S.charts().map(b => ({ ...b, items: [...b.items.slice(0, 2).map(card), ...b.items.slice(2), bhava()] })),
    bhava: () => S.bhava().map(b => b.t === 'charts' ? { ...b, items: [...b.items, bhava()] } : b),
    ashtaka: () => [S.ashtaka()[0], charts([sarva(av())]), p(T('Green: favourable. Red: unfavourable. Blue: mixed.'))],
    prastara: () => { const a = av(), t = S.prastara(); return F.P7.flatMap((n, i) => [...(i ? [{ t: 'break' }] : []), t[i], charts([one(a, n)]), p(`${T('Green: favourable. Red: unfavourable. Blue: mixed.')} ${T(n)} – ${T('Stands for')}: ${T('T_' + n)}.`)]); },
    shadbala: () => S.shadbala().map(b => b.title === T('Bhavabala') ? { ...b, head: [...b.head.slice(0, 5), T('rupa'), ...b.head.slice(5)], rows: b.rows.map(r => [...r.slice(0, 5), (+r[4] / 60).toFixed(2), ...r.slice(5)]) } : b),
    kp: () => { const k = F.kp(c, P, o), b = S.kp(), ld = a => a.lords.slice(1).map(T), i = b.findIndex(a => a.title === T('Planets')), j = b.findIndex(a => a.title === T('Cusps')); b[i] = table([...b[i].head, T('Motion')], ALL.map(n => { const a = k.planets[n] || k.outer[n]; return [T(n), K.sg(Math.floor(a.lon / 30)), K.dms(a.lon % 30, true), ...ld(a), T(body(n).retro ? 'Retrograde' : 'Direct')]; }), b[i].title); return [...b.slice(0, j + 1), charts([kpc()]), p(T('Roman numbers are the house points.')), ...b.slice(j + 1)]; },
    western: () => {
      const b = S.western(), k = F.kp(c, P, o), kl = n => (k.planets[n] || k.outer[n]).lon, bm = F.sripati(c, P, o).mid, H = a => a.map((l, i) => [String(i + 1), l]);
      return [...b.slice(0, 2), charts([west()]), p(T('Roman numbers are the house points.')), p(T('An aspect is the angle between two points. A larger number is a stronger aspect.')), table(['Aspect', 'Short form', 'Angle', 'Orb', 'Weight'].map(T), F.ASP.map(a => [T(a[0]), CODE[a[0]], a[1] + '°', a[2] + '°', a[3]]), T('Aspects we count')),
        grid(ALL, H(bm), lon, b[4].title), grid(ALL, ALL.map(n => [T(K.AB[n]), lon(n), n]), lon, b[2].title), grid(ALL, H(k.cusps.map(a => a.lon)), kl, b[3].title)];
    },
    lal: () => S.lal().map(b => b.t === 'charts' ? charts(b.items.map(i => ({ ...i, at: i.at.map((a, z) => [...a, ...OUT.filter(n => c.outer[n].house - 1 === z).map(n => ({ n, s: T(K.AB[n]) }))]) }))) : b),
    jaimini: () => S.jaimini().flatMap(b => { if (b.t !== 'charts') return [b]; const [k, s, a] = b.items, at = a.at.map((v, z) => [...v, ...P9.filter(n => q[n].sign === z).map(n => ({ n, s: T(K.AB[n]) }))]); return [charts([card(k), card(s)]), charts([{ ...a, at }]), p(T('ARUDHATEXT'))]; }),
    varsh: () => { const b = S.varsh(), v = F.varsh(c, P, o, x.age ?? Math.max(0, new Date().getFullYear() - +P.date.slice(0, 4))).chart, i = b.findIndex(a => a.t === 'table' && a.head[0] === T('Planets') && a.head[2] === T('Degree')); b[i] = { ...b[i], rows: [[T('Lagna'), K.sg(v.asc.sign), K.dms(v.asc.deg, true), 1], ...b[i].rows, ...OUT.map(n => [T(n), K.sg(v.outer[n].sign), K.dms(v.outer[n].deg, true), v.outer[n].house])] }; return b; }
  };
  /* every chart, in groups, for the first page */
  R.wall = () => { const first = k => R[k]().filter(b => b.t === 'charts').flatMap(b => b.items), a = av(); return [['Main charts', first('charts')], ['Divisional charts', first('shodash').filter(i => ![1, 9].some(v => same(i, K.chartOf(c, v))))], ['Other systems', [kpc(), west(), ...first('jaimini'), ...first('lal'), ...first('varsh'), ...first('transit')]], ['Ashtakavarga', [sarva(a), ...F.P7.map(n => one(a, n))]]]; };
  return R;
};
}
