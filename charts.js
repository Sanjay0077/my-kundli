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
Yuddha bala|யுத்த பலம்|युद्ध बल|యుద్ధ బలం
Lifestyle|வாழ்க்கை முறை|जीवनशैली|జీవనశైలి
LS0|நீங்கள் சுறுசுறுப்பான வாழ்க்கையை விரும்புகிறீர்கள். தெளிவான இலக்கு இருந்தால் உற்சாகம் கூடும். ஓய்வுக்கும் தூக்கத்துக்கும் நேரம் ஒதுக்குங்கள்; அவசர முடிவுகளைத் தவிர்க்கவும்.|आपको सक्रिय जीवन पसंद है। साफ़ लक्ष्य होने पर उत्साह बढ़ता है। आराम और नींद के लिए समय रखें और जल्दबाज़ी के फैसलों से बचें।|మీకు చురుకైన జీవితం ఇష్టం. స్పష్టమైన లక్ష్యం ఉంటే ఉత్సాహం పెరుగుతుంది. విశ్రాంతికి, నిద్రకు సమయం కేటాయించండి; తొందరపాటు నిర్ణయాలు వద్దు.
LS1|ஒழுங்கான, நிலையான வாழ்க்கை உங்களுக்குப் பொருந்தும். நல்ல உணவும் வசதியான வீடும் மகிழ்ச்சி தரும். சில நேரம் புதிய இடங்களுக்கும் புதிய பழக்கங்களுக்கும் இடம் கொடுங்கள்.|नियमित और स्थिर जीवन आपको भाता है। अच्छा भोजन और आरामदायक घर खुशी देते हैं। कभी-कभी नई जगहों और नई आदतों को भी मौका दें।|క్రమబద్ధమైన, స్థిరమైన జీవితం మీకు సరిపోతుంది. మంచి భోజనం, సౌకర్యమైన ఇల్లు ఆనందాన్నిస్తాయి. అప్పుడప్పుడు కొత్త ప్రదేశాలకు, కొత్త అలవాట్లకు అవకాశం ఇవ్వండి.
LS2|மக்களுடன் பேசுவதும் புதியதைக் கற்பதும் உங்களுக்குப் பிடிக்கும். பல வேலைகளை ஒரே நேரத்தில் தொடங்குவீர்கள். ஒரு எளிய தினசரி அட்டவணை மன அமைதியைத் தரும்.|लोगों से बातचीत और नई बातें सीखना आपको पसंद है। आप एक साथ कई काम शुरू करते हैं। एक सरल दिनचर्या मन को शांत रखती है।|మనుషులతో మాట్లాడటం, కొత్త విషయాలు నేర్చుకోవడం మీకు ఇష్టం. ఒకేసారి చాలా పనులు మొదలుపెడతారు. సరళమైన దినచర్య మనశ్శాంతిని ఇస్తుంది.
LS3|அமைதியான வீடும் நெருங்கிய உறவுகளும் உங்களுக்கு முக்கியம். சுற்றியிருப்பவர்களின் மனநிலை உங்களை எளிதில் பாதிக்கும். தனிமையான சிறு நேரமும் நீர் அருகே நடையும் புத்துணர்ச்சி தரும்.|शांत घर और करीबी रिश्ते आपके लिए महत्वपूर्ण हैं। आसपास के लोगों का मूड आप पर जल्दी असर करता है। थोड़ा एकांत और पानी के पास टहलना ताज़गी देता है।|ప్రశాంతమైన ఇల్లు, దగ్గరి బంధాలు మీకు ముఖ్యం. చుట్టూ ఉన్నవారి మానసిక స్థితి మిమ్మల్ని త్వరగా ప్రభావితం చేస్తుంది. కొంత ఏకాంతం, నీటి దగ్గర నడక తాజాదనాన్ని ఇస్తాయి.
ARUDHATEXT|ஆரூடம் ஒருவரை உலகம் எப்படிப் பார்க்கிறது என்பதைக் காட்டுகிறது. AL லக்ன ஆரூடம், UL உபபதம், A2 முதல் A11 மற்ற வீடுகளின் ஆரூடம்.|आरूढ़ बताता है कि संसार व्यक्ति को कैसे देखता है। AL लग्न का आरूढ़ है, UL उपपद, और A2 से A11 बाकी भावों के आरूढ़।|ఆరూఢం లోకం వ్యక్తిని ఎలా చూస్తుందో చూపుతుంది. AL లగ్న ఆరూఢం, UL ఉపపదం, A2 నుంచి A11 ఇతర భావాల ఆరూఢాలు.`.split('\n')) { const [en, ta, hi, te] = r.split('|'); window.DICT[en] = { en, ta, hi, te }; }
Object.assign(window.DICT.LS0, { en: 'You like an active life, and a clear goal lifts your energy. Keep time for rest and sleep, and avoid rushed decisions.' });
Object.assign(window.DICT.LS1, { en: 'A steady, orderly life suits you. Good food and a comfortable home make you happy. Leave some room for new places and new habits.' });
Object.assign(window.DICT.LS2, { en: 'You enjoy talking with people and learning new things, and you often start several jobs at once. A simple daily routine keeps your mind calm.' });
Object.assign(window.DICT.LS3, { en: 'A peaceful home and close relationships matter to you, and the mood of people around you affects you easily. A little quiet time or a walk near water refreshes you.' });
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
    predict: () => { const b = S.predict(), i = b.findIndex(a => a.t === 'h'); return [...b.slice(0, i), { t: 'panel', title: T('Lifestyle'), text: T('LS' + L % 4), icon: 'Lagna', color: '#b8660f' }, ...b.slice(i)]; },
    sade: () => [...S.sade().slice(0, 1), { t: 'info', items: [[T('Birth date'), K.dateText(P.date)], [T('Moon sign'), K.sg(q.Moon.sign)], [T('Nakshatra'), `${K.nk(q.Moon.nak)} ${q.Moon.pada}`], [T('Tithi'), K.words(c.birth.tithi)], [T('Birth time'), K.h12(hh, mm, ss)], [T('Birth place'), P.place || '–']] }, ...S.sade().slice(1)],
    chara: () => { const a = F.chara(c, P.date), y = v => K.ymd(v[0], v[1], v[2]); return [table(['Sign', 'years', 'Starts', 'Ends'].map(T), a.map(v => [K.sg(v.k), v.years, y(v.start), y(v.end)])), ...S.chara()]; },
    shadbala: () => S.shadbala().map((b, i) => i === 0 ? { ...b, rows: b.rows.flatMap(r => r[0] === T('kala') ? [[T('Yuddha bala'), ...F.P7.map(n => { const W = ['Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn']; return W.includes(n) && W.some(m => m !== n && Math.abs(mod(lon(n) - lon(m) + 180, 360) - 180) < 1) ? T('Yes') : '0.0'; })], r] : [r]) } : b).map(b => b.title === T('Bhavabala') ? { ...b, head: [...b.head.slice(0, 5), T('rupa'), ...b.head.slice(5)], rows: b.rows.map(r => [...r.slice(0, 5), (+r[4] / 60).toFixed(2), ...r.slice(5)]) } : b),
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
  /* detailed predictions: written sentences chosen by this chart's own positions */
  const fx = (k, v) => T(k).replace(/\{(\w)\}/g, (_, m) => v[m]), SEE = { Mars: [4, 7, 8], Jupiter: [5, 7, 9], Saturn: [3, 7, 10], Rahu: [5, 7, 9], Ketu: [5, 7, 9] }, reach = n => (SEE[n] || [7]).map(a => (q[n].house + a - 2) % 12 + 1), dg = (n, sign) => F.P7.includes(n) ? F.dignity(n, sign) : '';
  const HARD = ['Sun', 'Mars', 'Saturn', 'Rahu', 'Ketu'], mark = (n, house, sign) => { const d = dg(n, sign); return (['exalted', 'own', 'friend'].includes(d) ? 1 : ['enemy', 'debilitated'].includes(d) ? -1 : 0) + ([8, 12].includes(house) || house === 6 && !HARD.includes(n) ? -1 : house === 3 && !HARD.includes(n) ? 0 : 1); }, verdict = m => T(m >= 2 ? 'VD_good' : m >= 0 ? 'VD_mid' : 'VD_care'), todo = n => K.caps(T('PP_' + n).replace(/^.*?[.।]\s*/, '')), parts = a => a.filter(v => v[1]).map(([k, v]) => `\u2060${T(k)}\n${K.caps(v)}`).join('\n');
  /* one period: short result, what it can bring (by house), more about it, what to do */
  const period = (text, n, house, m) => parts([['LB_sum', verdict(m)], ['LB_time', m >= 2 ? T('UP' + house) : m < 0 ? T('CR' + house) : `${T('UP' + house)} ${T('CR' + house)}`], ['LB_more', text], ['LB_do', todo(n)]]);
  const long = n => { const b = q[n], own = J.SIGN_LORD.map((v, z) => v === n ? mod(z - L, 12) + 1 : 0).filter(Boolean), d = dg(n, b.sign), l = J.LORDS[b.nak % 9], mates = P9.filter(m => m !== n && q[m].house === b.house), eyes = P9.filter(m => m !== n && q[m].house !== b.house && reach(m).includes(b.house)), theme = m => `${T(m)} – ${T('T_' + m)}`;
    const up = mark(n, b.house, b.sign), why = [own.length ? fx('RULES', { a: own.join(', ') }) : '', d ? fx('DL_' + d, { a: T(n), b: K.sg(b.sign) }) : '', l !== n ? fx('DX_star', { a: K.nk(b.nak), b: T(l), c: T('T_' + l) }) : '', mates.length ? fx('DX_with', { a: mates.map(T).join(', '), b: mates.map(theme).join('; ') }) : '', eyes.length ? fx('DX_seen', { a: eyes.map(T).join(', '), b: eyes.map(theme).join('; ') }) : '', fx('DX_look', { a: reach(n).map(h => `${T('House')} ${h} (${T('H' + h)})`).join('; ') }), b.retro && F.P7.includes(n) ? T('DX_retro') : '', F.P7.includes(n) && F.combust(c, n) ? T('DX_combust') : ''];
    return parts([['LB_sum', `${verdict(up)} ${T('T_' + n)} → ${T('H' + b.house)}.`], ['LB_mean', T('PH_' + n + b.house)], ['LB_why', why.filter(Boolean).join(' ')], ['LB_do', todo(n)]]); };
  const more = (b, f) => b.map(a => a.t === 'panel' && P9.includes(a.icon) ? { ...a, text: f(a.icon, a.text) } : a), now = Date.now();
  Object.assign(R, (({ predict, dashar, antar, transit, varsh }) => ({
    predict: () => { const b = predict(), i = b.findIndex(a => a.t === 'h'); return b.map((a, k) => k > i ? { ...a, text: long(P9[k - i - 1]) } : a); },
    dashar: () => more(dashar(), (n, t) => period(t, n, q[n].house, mark(n, q[n].house, q[n].sign))),
    antar: () => { let m = c.dasha[Math.max(0, c.dasha.findIndex(a => a.end > now))].name, seen = 0; return antar().map(a => { if (a.t === 'h') { if (seen++) m = c.dasha[c.dasha.findIndex(z => z.end > now) + 1]?.name || m; return a; } const n = a.icon, far = mod(q[n].sign - q[m].sign, 12) + 1; return { ...a, text: period(a.text, n, q[n].house, mark(n, q[n].house, q[n].sign) + ([6, 8, 12].includes(far) ? -1 : 0)) }; }); },
    transit: () => { const t = F.transit(now, o, q.Moon.sign); return more(transit(), (n, s) => { const a = t.find(a => a.name === n); return period(s, n, a.house, a.good ? 2 : -1); }); },
    varsh: () => { const v = F.varsh(c, P, o, x.age ?? Math.max(0, new Date().getFullYear() - +P.date.slice(0, 4))).chart; return more(varsh(), (n, s) => period(s, n, v.planets[n].house, mark(n, v.planets[n].house, v.planets[n].sign))); }
  }))({ ...S, ...R }));
  /* every chart, in groups, for the first page */
  R.wall = () => { const first = k => R[k]().filter(b => b.t === 'charts').flatMap(b => b.items), a = av(); return [['Main charts', first('charts')], ['Divisional charts', first('shodash').filter(i => ![1, 9].some(v => same(i, K.chartOf(c, v))))], ['Other systems', [kpc(), west(), ...first('jaimini'), ...first('lal'), ...first('varsh'), ...first('transit')]], ['Ashtakavarga', [sarva(a), ...F.P7.map(n => one(a, n))]]]; };
  return R;
};
}
