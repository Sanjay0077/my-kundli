/* Puts the sections in the page order people know from printed kundli reports. Extra sections follow at the end. */
{
const K = window.K, J = window.Jyotish, F = window.Feat, T = k => K.T(k);
for (const r of `More charts|மேலும் கட்டங்கள்|अन्य चक्र|మరిన్ని చక్రాలు
Shodashvarga charts|ஷோடசவர்க்க கட்டங்கள்|षोडशवर्ग कुंडलियाँ|షోడశవర్గ చక్రాలు
Lal Kitab dasha|லால் கிதாப் தசை|लाल किताब दशा|లాల్ కితాబ్ దశ
Arudha chart|ஆரூட கட்டம்|आरूढ़ चक्र|ఆరూఢ చక్రం
No.|எண்|क्रम|సంఖ్య
Status of the dosha|தோஷ நிலை|दोष की स्थिति|దోష స్థితి
These dates are the ending dates.|கொடுக்கப்பட்ட தேதிகள் முடியும் தேதிகள்.|दी गई तिथियाँ समाप्ति की तिथियाँ हैं।|ఇచ్చిన తేదీలు ముగింపు తేదీలు.
Colours|வண்ணக் குறிப்பு|रंग संकेत|రంగుల సూచన
Mixed|கலவை|मिश्रित|మిశ్రమం
Unfavourable|பாதகம்|अशुभ|ప్రతికూలం`.split('\n')) { const [en, ta, hi, te] = r.split('|'); window.DICT[en] = { en, ta, hi, te }; }
/* English sentences that start with a stored phrase get their capital letter */
Object.assign(window.DICT, {
  APP: { en: 'Aathiraikani', ta: 'ஆதிரைக்கணி', hi: 'आदिरैकणि', te: 'ఆదిరైకణి' },
  BRAND: { en: 'Om Namasivaya Jothida Sasthira Padasalai', ta: 'ஓம் நமசிவாய ஜோதிட சாஸ்திர பாடசாலை', hi: 'ॐ नमः शिवाय ज्योतिष शास्त्र पाठशाला', te: 'ఓం నమఃశివాయ జ్యోతిష శాస్త్ర పాఠశాల' },
  MOTTO: { en: 'Live well and prosper. May the sastra grow.', ta: 'வாழ்க வளமுடன், வளர்க சாஸ்திரம்', hi: 'सुखी रहें, समृद्ध रहें। शास्त्र की वृद्धि हो।', te: 'సుఖసంతోషాలతో వర్ధిల్లండి. శాస్త్రం వృద్ధి చెందాలి.' },
  'Create a kundli': { en: 'Create a kundli', ta: 'ஜாதகம் கணிக்க', hi: 'कुंडली बनाएँ', te: 'జాతకం చూడండి' },
  'Continue with': { en: 'Continue with', ta: 'தொடர்க', hi: 'आगे बढ़ें', te: 'కొనసాగించండి' },
  FRONT: { en: 'Birth chart, dasha, marriage matching, panchang and a full PDF report.', ta: 'ஜாதக கட்டங்கள், தசா புக்தி, திருமணப் பொருத்தம், பஞ்சாங்கம், முழு PDF அறிக்கை.', hi: 'कुंडली चक्र, दशा, विवाह मिलान, पंचांग और पूरी PDF रिपोर्ट।', te: 'జాతక చక్రాలు, దశలు, వివాహ పొంతన, పంచాంగం, పూర్తి PDF నివేదిక.' }
});
K.caps = s => String(s).replace(/(^|[.!?]\s)([a-z])/g, (_, a, b) => a + b.toUpperCase());
K.pdfPlan = (S, { p: P, c }, keys) => {
  const has = k => keys.includes(k), all = K.GROUPS.flatMap(g => g[1]), name = k => T(all.find(a => a[0] === k)[1]), out = [], q = c.planets, br = { t: 'break' };
  const add = (title, blocks) => blocks.length && out.push([title, blocks]), grey = b => b.map(a => a.t === 'panel' ? { ...a, grey: true } : a), only = (b, t) => b.filter(a => a.t === t), per = (b, n) => b.map(a => a.t === 'cards' ? { ...a, per: n } : a), note = { t: 'p', s: T('These dates are the ending dates.') };
  const legend = (b, n) => { const i = b.findIndex(a => a.t === 'charts'); return b.flatMap((a, k) => k === i ? [{ t: 'legend', chart: a.items[0], lists: [[T('Colours'), [['good', T('Favourable')], ['bad', T('Unfavourable')], ['mix', T('Mixed')]]], ...(n ? [[`${T(n)} – ${T('Stands for')}`, T('T_' + n).split(/, | और | and /).map(s => [n, s])]] : [])] }] : k === i + 1 && a.t === 'p' ? [] : [a]); };
  const sign = (b, s, title) => [{ t: 'banner', title, value: K.sg(s), sign: s, text: b[0].text }, ...grey(b.slice(1))];
  if (has('details')) { const b = S.details(); add(name('details'), [{ t: 'pair', a: { title: T('Basic details'), rows: b[0].rows }, b: { title: b[1].title, rows: b[1].rows } }, b[2]]); }
  if (has('lucky')) add(name('lucky'), S.lucky().map(a => ({ ...a, n: 4 })));
  if (has('planets')) { const b = S.planets(); add(name('planets'), [b[0], br, b[1], b[2]]); }
  if (has('bhava')) { const b = S.bhava(); add(name('bhava'), [b[0], { t: 'charts', items: [b[1].items.at(-1)] }]); }
  if (has('keys')) add(name('keys'), [{ t: 'keys', items: S.keys().flatMap((b, i) => b.items.map(a => [`${a[0]} (${T(i ? 'Moon sign' : 'Lagna')})`, a[1]])) }]);
  if (has('nature')) { const b = S.nature(), i = b.findIndex(a => a.t === 'break'); add(T('Your Lagna'), sign(b.slice(0, i), c.asc.sign, T('Your Lagna'))); add(T('Your Moon sign'), sign(b.slice(i + 1), q.Moon.sign, T('Your Moon sign'))); }
  if (has('star')) { const b = S.star(); add(name('star'), [{ t: 'two', items: [[T('Your birth star'), K.nk(q.Moon.nak)], [T('Pada'), q.Moon.pada]] }, ...b]); }
  if (has('predict')) { const b = S.predict(), i = b.findIndex(a => a.t === 'h'); add(name('predict'), b.slice(0, i)); add(T('Planet results'), b.slice(i + 1)); }
  if (has('dosha')) { const b = S.dosha(), m = J.mangal(c), y = m.byLagna || m.byMoon; add(name('dosha'), [...grey(b.slice(0, 1)), { t: 'status', bad: y, title: T('Status of the dosha'), text: `${T('Mangal dosha')}: ${T(y ? 'Present' : 'Not present')}`, side: [[T('Lagna'), `${T('House')} ${m.lagna}`, m.byLagna], [T('Moon'), `${T('House')} ${m.moon}`, m.byMoon]] }, ...grey(b.slice(2))]); }
  if (has('sade')) { const b = S.sade(); add(name('sade'), [b[1], { ...b[2], head: [T('No.'), ...b[2].head], rows: b[2].rows.map((r, i) => Object.assign([i + 1, ...r], { now: r.now })) }, ...grey([b[0], ...b.slice(3)])]); }
  if (has('kala')) { const b = S.kala(), y = F.yogas(c).find(a => a.k === 'kalasarpa').ok; add(name('kala'), [...grey(b.slice(0, 1)), { t: 'status', bad: y, title: T('Status of the dosha'), text: `${T('Kalasarpa dosha')}: ${T(y ? 'Present' : 'Not present')}`, side: ['Rahu', 'Ketu'].map(n => [T(n), `${K.sg(q[n].sign)}, ${T('House')} ${q[n].house}`, y]) }]); }
  if (has('dashar')) add(name('dashar'), S.dashar());
  if (has('transit')) { const b = S.transit(); add(name('transit'), [b[0], ...grey(only(b, 'panel')), ...only(b, 'charts'), ...only(b, 'table')]); }
  if (has('lal')) { const b = S.lal(); add(name('lal'), [...only(b, 'table'), ...only(b, 'charts')]); add(T('Lal Kitab dasha'), per(only(b, 'cards'), 9)); add(T('Lal Kitab readings'), [...only(b, 'panel'), ...only(b, 'kv')]); }
  if (has('friends')) add(name('friends'), S.friends());
  if (has('shodash')) { const b = S.shodash(); add(name('shodash'), only(b, 'table').flatMap((a, i) => i ? [br, a] : [a])); add(T('Shodashvarga charts'), only(b, 'charts')); }
  if (has('shadbala')) add(name('shadbala'), S.shadbala());
  if (has('ashtaka')) add(name('ashtaka'), legend(S.ashtaka()));
  if (has('prastara')) { const b = S.prastara(), parts = []; let a = []; for (const x of b) if (x.t === 'break') { parts.push(a); a = []; } else a.push(x); parts.push(a); add(name('prastara'), parts.flatMap((x, i) => [...(i ? [br] : []), ...legend(x, F.P7[i])])); }
  if (has('kp')) add(name('kp'), S.kp());
  if (has('western')) add(name('western'), S.western());
  if (has('vim')) add(name('vim'), [note, ...per(S.vim(), 6)]);
  if (has('vimsub')) { const d = S.details()[1].rows, f = k => d.find(r => r[0] === T(k))?.[1] || '–'; add(name('vimsub'), [note, { t: 'two', items: [[T('Dasha balance'), f('Dasha balance')], [T('Ayanamsa'), f('Ayanamsa name')]] }, ...per(S.vimsub(), 6)]); }
  if (has('yogini')) add(name('yogini'), [note, ...per(S.yogini(), 6)]);
  if (has('chara')) add(name('chara'), per(S.chara(), 6).map(a => a.t === 'cards' ? { ...a, first: 3 } : a));
  if (has('jaimini')) { const b = S.jaimini(), ch = only(b, 'charts'); add(name('jaimini'), [ch[0], ...only(b, 'table'), ...(has('avastha') ? S.avastha() : [])]); add(T('Arudha chart'), [...only(b, 'p'), ch[1]]); } else if (has('avastha')) add(name('avastha'), S.avastha());
  if (has('varsh')) { const b = S.varsh(), i = b.findIndex(a => a.t === 'h'), k = b.findIndex(a => a.t === 'charts'); add(name('varsh'), [...b.slice(0, k), br, b[k], b[k + 1]]); add(T('Year predictions'), [...grey(b.slice(i + 1, i + 2)), ...b.slice(i + 2), ...b.slice(k + 2, i)]); }
  if (has('charts')) { const b = S.charts(); add(T('More charts'), [{ t: 'charts', items: b[0].items.slice(2, 4) }, S.planets().at(-1)]); }
  for (const k of ['houses', 'antar', 'yogas', 'numero', 'names', 'remedy', 'kpx', 'debts']) if (has(k)) add(name(k), S[k]());
  return { titles: out.map(a => a[0]), sections: out.map(a => a[1]) };
};
}
