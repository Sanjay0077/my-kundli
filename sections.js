/* Turns a kundli into plain blocks (tables, charts, cards, text). The screens and the PDF both draw these. */
{
const J = window.Jyotish, F = window.Feat, D = window.DICT;
const K = window.K = { lang: 'en' };
const T = K.T = k => (K.lang === 'en' ? D[k]?.en : D[k]?.[K.lang]) ?? D[k]?.en ?? k;
const two = x => String(x).padStart(2, '0');
const AB = { Lagna: 'Lg', Sun: 'Su', Moon: 'Mo', Mars: 'Ma', Mercury: 'Me', Jupiter: 'Ju', Venus: 'Ve', Saturn: 'Sa', Rahu: 'Ra', Ketu: 'Ke', Uranus: 'Ur', Neptune: 'Ne', Pluto: 'Pl' };
const M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], WD = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const sg = i => T(J.SIGNS[i]), nk = i => T(J.NAK[i]), words = s => T(s) !== s ? T(s) : s.split(' ').map(T).join(' ');
const local = (ms, tz) => new Date(ms + J.offsetMin(tz, ms) * 6e4);
const ymd = (y, m, d) => `${d} ${T(M[m - 1])} ${y}`;
const day = (ms, tz) => { const d = local(ms, tz); return ymd(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate()); };
const h12 = (h, m, s) => `${h % 12 || 12}:${two(m)}${s ? ':' + two(s) : ''} ${h < 12 ? 'am' : 'pm'}`;
const clock = (ms, tz) => { const d = local(Math.round(ms / 6e4) * 6e4, tz); return h12(d.getUTCHours(), d.getUTCMinutes()); };
const dateText = s => { const [y, m, d] = s.split('-').map(Number); return ymd(y, m, d); };
const dms = (x, sec) => { const t = Math.floor(x * 3600 + .5), d = Math.floor(t / 3600), m = Math.floor(t / 60) % 60; return `${d}°${two(m)}′${sec ? two(t % 60) + '″' : ''}`; };
Object.assign(K, { AB, M, WD, sg, nk, words, local, day, clock, h12, dateText, dms, two, ymd });

const P9 = J.PLANETS, OUT = ['Uranus', 'Neptune', 'Pluto'];
const f1 = x => x.toFixed(1), f2 = x => x.toFixed(2);
const DNAME = { 1: 'Lagna', 2: 'Hora', 3: 'Drekkana', 4: 'Chaturthamsa', 7: 'Saptamsa', 9: 'Navamsa', 10: 'Dasamsa', 12: 'Dwadasamsa', 16: 'Shodasamsa', 20: 'Vimsamsa', 24: 'Chaturvimsamsa', 27: 'Saptavimsamsa', 30: 'Trimsamsa', 40: 'Khavedamsa', 45: 'Akshavedamsa', 60: 'Shashtiamsa' };
const dn = v => `D${v} ${T(DNAME[v])}`;
/* labels for a chart: signOf(body) for each body, first = sign of house one */
const fill = (names, signOf, retro) => { const at = Array.from({ length: 12 }, () => []); names.forEach(n => at[signOf(n)].push({ n, s: T(AB[n]) + (retro?.(n) ? '*' : '') })); return at; };
const body = (c, n) => n === 'Lagna' ? c.asc : c.planets[n] || c.outer[n];
const chartOf = K.chartOf = (c, kind) => {
  const all = [...P9, ...OUT], re = n => !['Rahu', 'Ketu'].includes(n) && body(c, n).retro;
  if (kind === 'moon') return { title: T('Moon sign'), first: c.planets.Moon.sign, at: fill(all, n => body(c, n).sign, re) };
  const v = typeof kind === 'number' ? kind : 1;
  return { title: dn(v), first: F.varga(v, c.asc.lon), at: fill(all, n => F.varga(v, body(c, n).lon), re) };
};
const table = (head, rows, title) => ({ t: 'table', title, head, rows }), kv = (rows, title) => ({ t: 'kv', rows, title }), charts = items => ({ t: 'charts', items }), h = s => ({ t: 'h', s }), p = s => ({ t: 'p', s }), cards = (items, open) => ({ t: 'cards', items, open });

K.sections = ({ p: P, c, o, age }) => {
  const q = c.planets, tz = P.tz, now = Date.now(), d = ms => day(ms, tz), on = x => x.start <= now && now < x.end, mo = q.Moon;
  const av = () => F.ashtaka(c), yd = a => ymd(a[0], a[1], a[2]), nowY = (a, b) => { const g = x => Date.UTC(x[0], x[1] - 1, x[2]); return g(a) <= now && now < g(b); };
  const bal = c.dasha[0], left = (bal.end - c.ms) / 365.25 / 864e5, by = Math.floor(left), bm = Math.floor((left - by) * 12), bb = bal && c.dasha.balance || [by, bm, Math.floor((left * 12 - by * 12 - bm) * 30)];
  const head7 = ['', ...F.P7.map(T)], signHead = J.SIGNS.map(s => T(s));
  const dashaCards = list => list.map(x => ({ title: `${T(x.name)} · ${x.years} ${T('years')}`, sub: `${d(Math.max(x.start, c.ms))} – ${d(x.end)}`, now: on(x), rows: J.sub(x.lord, x.start, x.years).map(a => [T(a.name), a.end < c.ms ? '–' : d(a.end), on(a)]) }));
  return {
    details: () => {
      const loc = local(c.ms + (+P.dst || 0) * 36e5, tz), off = J.offsetMin(tz, c.ms), lmt = new Date(c.ms + P.lon * 240000);
      return [kv([['Name', P.name], ['Birth date', dateText(P.date)], ['Birth time', h12(loc.getUTCHours(), loc.getUTCMinutes(), loc.getUTCSeconds())], ['Day', T(WD[c.wd])], ['Birth place', P.place || '–'], ['Latitude', dms(Math.abs(P.lat)) + (P.lat < 0 ? ' S' : ' N')], ['Longitude', dms(Math.abs(P.lon)) + (P.lon < 0 ? ' W' : ' E')], ['Time zone', `UTC${off < 0 ? '−' : '+'}${two(Math.floor(Math.abs(off) / 60))}:${two(Math.round(Math.abs(off) % 60))}`], ['LMT', `${two(lmt.getUTCHours())}:${two(lmt.getUTCMinutes())}:${two(lmt.getUTCSeconds())}`], ['Sunrise', clock(c.day.rise, tz)], ['Sunset', clock(c.day.set, tz)], ['Tithi', words(c.birth.tithi)], ['Yoga', T(c.birth.yoga)], ['Karana', T(c.birth.karana)], ['Julian day', f2(c.ms / 864e5 + 2440587.5)]].map(([a, b]) => [T(a), b])),
      kv([['Lagna', sg(c.asc.sign)], ['Lagna lord', T(J.SIGN_LORD[c.asc.sign])], ['Moon sign', sg(mo.sign)], ['Rashi lord', T(J.SIGN_LORD[mo.sign])], ['Nakshatra', `${nk(mo.nak)}, ${T('Pada')} ${mo.pada}`], ['Nakshatra lord', T(J.LORDS[mo.nak % 9])], ['Varna', T(J.VARNA_N[J.VARNA[mo.sign]])], ['Vashya', T(['Quadruped', 'Human', 'Water', 'Wild', 'Insect'][J.vashya(mo)])], ['Yoni', T(J.YONI_N[J.YONI_OF[mo.nak]])], ['Gana', T(J.GANA_N[J.GANA_OF[mo.nak]])], ['Nadi', T(J.NADI_N[J.NADI[mo.nak % 6]])], ['Dasha balance', `${T(bal.name)} ${bb[0]} ${T('years')}, ${bb[1]} ${T('months')}, ${bb[2]} ${T('days')}`], ['Western sun sign', sg(Math.floor(J.r360(q.Sun.lon + J.ayanamsa('lahiri', J.A.MakeTime(new Date(c.ms))) * (o.ayan === 'sayan' ? 0 : 1)) / 30))], ['Ayanamsa', o.ayan === 'sayan' ? '–' : dms(c.ayan, true)]].map(([a, b]) => [T(a), b]), T('Avakahada chakra'))];
    },
    charts: () => { const b = F.sripati(c, P, o); return [charts([chartOf(c, 1), chartOf(c, 9), chartOf(c, 'moon'), { title: T('Chalit'), first: 0, houses: true, at: fill([...P9, ...OUT], n => b.of(body(c, n).lon) - 1) }])]; },
    planets: () => [table(['Planets', 'Sign', 'Degree', 'Nakshatra', 'Pada', 'House', 'Motion', 'Status'].map(T), [['Lagna', c.asc], ...P9.map(n => [n, q[n]]), ...OUT.map(n => [n, c.outer[n]])].map(([n, x]) => [T(n), sg(x.sign), dms(x.deg, true), nk(x.nak), x.pada, x.house || 1, n === 'Lagna' ? '–' : T(x.retro ? 'Retrograde' : 'Direct'), F.P7.includes(n) ? T(F.dignity(n, x.sign)) + (F.combust(c, n) ? ', ' + T('Combust') : '') : '–'])),
      table(['Upagrahas', 'Sign', 'Degree', 'Nakshatra'].map(T), F.upagraha(c).map(x => [T(x.k), sg(x.sign), dms(x.deg), nk(x.nak)]), T('Upagrahas'))],
    bhava: () => { const b = F.sripati(c, P, o); return [table([T('House'), T('Starts'), '', T('Middle'), ''], b.mid.map((m, i) => [i + 1, sg(Math.floor(b.start[i] / 30)), dms(b.start[i] % 30, true), sg(Math.floor(m / 30)), dms(m % 30, true)]))]; },
    friends: () => [['Permanent friendship', (a, b) => ['enemy', 'neutral', 'friend'][F.nat(a, b) + 1]], ['Temporary friendship', (a, b) => F.tmp(q[a].sign, q[b].sign) > 0 ? 'friend' : 'enemy'], ['Fivefold friendship', (a, b) => ['great enemy', 'enemy', 'neutral', 'friend', 'great friend'][F.comp(c, a, b) + 2]]].map(([t, f]) => table(head7, F.P7.map(a => [T(a), ...F.P7.map(b => a === b ? '–' : T(f(a, b)))]), T(t))),
    shodash: () => [table([T('Shodashvarga'), ...['Lagna', ...P9].map(n => T(AB[n]))], F.VARGAS.map(v => [dn(v), ...['Lagna', ...P9].map(n => F.varga(v, body(c, n).lon) + 1)])), charts(F.VARGAS.map(v => chartOf(c, v)))],
    shadbala: () => { const s = F.shadbala(c, P, o), R = s.planets; return [table(head7, ['uchcha', 'sapta', 'oja', 'kendra', 'drek', 'sthana', 'dig', 'natho', 'paksha', 'tri', 'abda', 'masa', 'vara', 'hora', 'ayana', 'kala', 'chesta', 'nais', 'drik', 'total', 'rupa', 'min', 'ratio', 'rank', 'ishta', 'kashta'].map(k => [T(k === 'total' ? 'Total' : k), ...F.P7.map(n => k === 'rank' ? R[n].show : k === 'rupa' || k === 'ratio' ? f2(R[n][k]) : f1(R[n][k]))])), table(['House', 'lord', 'dig', 'drik', 'Total', 'rank'].map(T), s.bhava.map((b, i) => [i + 1, f1(b.lord), b.dig, f1(b.drishti), f1(b.total), b.rank]), T('Bhavabala')), ...(F.P7.some(n => String(R[n].show).includes('(')) ? [p(T('TIENOTE'))] : [])]; },
    ashtaka: () => { const a = av(); return [table(['', ...signHead, T('Total')], [...F.P7.map(n => [T(n), ...a.by[n].total, a.by[n].total.reduce((x, y) => x + y)]), [T('Total'), ...a.sarva, a.sarva.reduce((x, y) => x + y)]]), charts([{ title: T('Ashtakavarga'), first: c.asc.sign, at: a.sarva.map(n => [{ s: String(n), n: n >= 30 ? 'good' : n < 25 ? 'bad' : '' }]) }])]; },
    prastara: () => { const a = av(); return F.P7.map(n => table(['', ...signHead, T('Total')], [...a.by[n].rows.map((r, i) => [T([...F.P7, 'Lagna'][i]), ...r, r.reduce((x, y) => x + y)]), [T('Total'), ...a.by[n].total, a.by[n].total.reduce((x, y) => x + y)]], T(n))); },
    jaimini: () => { const k = F.karakas(c), ak = k[0].planet, nav = F.varga(9, q[ak].lon), ar = F.arudha(c), at = Array.from({ length: 12 }, () => []); ar.forEach((s, i) => at[s].push({ s: i === 0 ? 'AL' : i === 11 ? 'UL' : 'A' + (i + 1), n: '' })); return [table(['Karakas', 'Planets', 'Degree'].map(T), k.map(x => [T(x.k), T(x.planet), dms(q[x.planet].deg, true)])), charts([{ ...chartOf(c, 1), title: T('Karakamsa'), first: nav }, { ...chartOf(c, 9), title: T('Swamsa'), first: nav }, { title: T('Arudha'), first: c.asc.sign, at }])]; },
    vim: () => [cards(dashaCards(c.dasha))],
    vimsub: () => [cards(c.dasha.flatMap(x => J.sub(x.lord, x.start, x.years).filter(a => a.end > c.ms).map(a => ({ title: `${T(x.name)} – ${T(a.name)}`, sub: `${d(Math.max(a.start, c.ms))} – ${d(a.end)}`, now: on(a), rows: J.sub(a.lord, a.start, a.years).map(b => [T(b.name), b.end < c.ms ? '–' : d(b.end), on(b)]) }))))],
    yogini: () => [cards(F.yogini(c).slice(0, 18).map(x => ({ title: `${T(F.YG[x.k])} (${T(F.YGL[x.k])}) · ${x.years} ${T('years')}`, sub: `${d(Math.max(x.start, c.ms))} – ${d(x.end)}`, now: on(x), rows: x.sub.map(a => [T(F.YG[a.k]), a.end < c.ms ? '–' : d(a.end), on(a)]) })))],
    chara: () => [cards(F.chara(c, P.date).map(x => ({ title: `${sg(x.k)} · ${x.years} ${T('years')}`, sub: `${yd(x.start)} – ${yd(x.end)}`, now: nowY(x.start, x.end), rows: x.sub.map(a => [sg(a.k), yd(a.end), nowY(a.start, a.end)]) })))],
    nature: () => [h(`${T('Lagna')}: ${sg(c.asc.sign)}`), p(T('N' + c.asc.sign)), h(`${T('Moon sign')}: ${sg(mo.sign)}`), p(T('N' + mo.sign)), h(`${T('Sun sign')}: ${sg(q.Sun.sign)}`), p(T('N' + q.Sun.sign)), table(['Planets', 'House', 'Status'].map(T), P9.map(n => [T(n), `${q[n].house}: ${T('H' + q[n].house)}`, F.P7.includes(n) ? T(F.dignity(n, q[n].sign)) : '–']))],
    yogas: () => { const y = F.yogas(c).filter(x => x.k !== 'kalasarpa').sort((a, b) => b.ok - a.ok); return [table(['Yogas', 'Status', 'Planets'].map(T), y.map(x => [T(x.k), x.ok ? '✓ ' + T('Present') : T('Not present'), x.pl.map(T).join(', ') || '–']))]; },
    dosha: () => { const m = J.mangal(c), ks = F.yogas(c).find(x => x.k === 'kalasarpa').ok; return [kv([[T('Mangal dosha'), T(m.byLagna || m.byMoon ? 'Present' : 'Not present')], [`${T('Mars')} ${T('from Lagna')}`, `${T('House')} ${m.lagna}${m.byLagna ? ' ✓' : ''}`], [`${T('Mars')} ${T('from Moon')}`, `${T('House')} ${m.moon}${m.byMoon ? ' ✓' : ''}`], [T('Kalasarpa dosha'), T(ks ? 'Present' : 'Not present')]]), p(T('Mars in house 1, 2, 4, 7, 8 or 12 counts. Cancelling exceptions are not applied.'))]; },
    sade: () => [table(['Period', 'Sign', 'Starts', 'Ends'].map(T), F.sadeSati(c, o).map(x => Object.assign([T(x.type), sg(x.sign), d(x.start), d(x.end)], { now: on(x) })))],
    transit: () => { const t = F.transit(now, o, mo.sign); return [p(`${d(now)}, ${clock(now, tz)}`), charts([{ title: T('Transit today'), first: c.asc.sign, at: fill(P9, n => t.find(x => x.name === n).sign) }]), table(['Planets', 'Sign', 'Degree', 'from Moon', 'Status'].map(T), t.map(x => [T(x.name), sg(x.sign), dms(x.deg), `${x.house}: ${T('H' + x.house)}`, T(x.good ? 'Favourable' : 'Take care')]))]; },
    kp: () => { const k = F.kp(c, P, o), ld = x => x.lords.slice(1).map(T); return [p(`${T('Ayanamsa')} KP ${dms(k.ayan, true)}${P.kpn ? `. ${T('Horary cusps')}: ${P.kpn}` : ''}`), table(['Planets', 'Sign', 'Degree', 'Star lord', 'Sub lord', 'Sub-sub lord'].map(T), P9.map(n => [T(n), sg(Math.floor(k.planets[n].lon / 30)), dms(k.planets[n].lon % 30, true), ...ld(k.planets[n])]), T('Planets')), table(['House', 'Sign', 'Degree', 'Star lord', 'Sub lord', 'Sub-sub lord'].map(T), k.cusps.map((x, i) => [i + 1, sg(Math.floor(x.lon / 30)), dms(x.lon % 30, true), ...ld(x)]), T('Cusps')), table(['Planets', 'Houses'].map(T), P9.map(n => [T(n), k.planets[n].all.join(', ')]), T('Significators')), table(['House', 'Planets'].map(T), Array.from({ length: 12 }, (_, i) => [i + 1, P9.filter(n => k.planets[n].all.includes(i + 1)).map(T).join(', ')]), T('Significators')), kv(k.ruling.map(([a, b]) => [T(a), T(b)]), T('Ruling planets'))]; },
    lal: () => [charts([{ title: T('Lal Kitab'), first: 0, at: fill(P9, n => q[n].house - 1) }]), cards(F.lalDasha(P.date).map(x => ({ title: `${T(x.name)} · ${x.years} ${T('years')}`, sub: `${yd(x.start)} – ${yd(x.end)}`, now: nowY(x.start, x.end), rows: x.sub.map(a => [T(a.name), yd(a.end), nowY(a.start, a.end)]) })))],
    varsh: () => { const a = age ?? Math.max(0, new Date(now).getFullYear() - +P.date.slice(0, 4)), v = F.varsh(c, P, o, a), vc = v.chart; return [kv([[T('Age'), a], [T('Solar return'), `${d(v.ms)}, ${clock(v.ms, tz)}`], [T('Lagna'), sg(vc.asc.sign)], [T('Muntha'), `${sg(v.muntha)}, ${T('House')} ${J.mod(v.muntha - vc.asc.sign, 12) + 1}`]]), charts([{ ...chartOf(vc, 1), title: T('Varshphal') }]), table(['Planets', 'Sign', 'Degree', 'House'].map(T), P9.map(n => [T(n), sg(vc.planets[n].sign), dms(vc.planets[n].deg, true), vc.planets[n].house])), table(['Planets', 'Starts', 'Ends'].map(T), v.mudda.map(x => Object.assign([T(x.name), d(x.start), d(x.end)], { now: on(x) })), T('Mudda dasha'))]; }
  };
};
K.GROUPS = [['Basics', [['details', 'Basic details'], ['charts', 'Charts'], ['planets', 'Planets'], ['bhava', 'Bhava table'], ['friends', 'Friendship table'], ['shodash', 'Shodashvarga']]], ['Strength', [['shadbala', 'Shadbala and Bhavabala'], ['ashtaka', 'Ashtakavarga'], ['prastara', 'Prastarashtakavarga']]], ['Dasha', [['vim', 'Vimshottari dasha'], ['vimsub', 'Vimshottari sub-periods'], ['yogini', 'Yogini dasha'], ['chara', 'Chara dasha']]], ['Yogas and doshas', [['nature', 'Lagna and Moon sign'], ['yogas', 'Yogas'], ['dosha', 'Mangal and Kalasarpa dosha'], ['sade', 'Sade Sati'], ['transit', 'Transit today']]], ['Other systems', [['jaimini', 'Jaimini: Karakamsa and Arudha'], ['kp', 'KP system'], ['lal', 'Lal Kitab'], ['varsh', 'Varshphal']]]];

/* chart geometry on a 400 square, shared by SVG and canvas */
const NV = ['200,0 300,100 200,200 100,100', '0,0 200,0 100,100', '0,0 100,100 0,200', '0,200 100,100 200,200 100,300', '0,200 100,300 0,400', '0,400 100,300 200,400', '200,400 100,300 200,200 300,300', '200,400 300,300 400,400', '400,400 300,300 400,200', '400,200 300,300 200,200 300,100', '400,200 300,100 400,0', '400,0 300,100 200,0'];
const NC = [[200, 92, 3, 200, 184], [100, 32, 4, 100, 90], [36, 100, 2, 86, 106], [96, 200, 3, 180, 206], [36, 300, 2, 86, 306], [100, 370, 4, 100, 322], [200, 308, 3, 200, 228], [300, 370, 4, 300, 322], [364, 300, 2, 314, 306], [304, 200, 3, 220, 206], [364, 100, 2, 314, 106], [300, 32, 4, 300, 90]];
const SG = [[1, 0], [2, 0], [3, 0], [3, 1], [3, 2], [3, 3], [2, 3], [1, 3], [0, 3], [0, 2], [0, 1], [0, 0]];
K.geometry = (ch, style) => {
  const cells = [], texts = [], put = (x, y, a, per) => { const z = a.length > 6 ? 13 : a.length > 3 ? 15 : 17, rows = []; for (let i = 0; i < a.length; i += per) rows.push(a.slice(i, i + per)); rows.forEach((r, i) => texts.push({ x, y: y + (i - (rows.length - 1) / 2) * (z + 4) + 5, size: z, parts: r })); };
  const north = style === 'north' && !ch.houses;
  for (let z = 0; z < 12; z++) {
    const house = J.mod(z - ch.first, 12) + 1;
    if (north) { const i = house - 1, [x, y, n, sx, sy] = NC[i]; cells.push({ pts: NV[i], house, sign: z }); texts.push({ x: sx, y: sy, size: 14, label: String(z + 1) }); put(x, y, ch.at[z], n); }
    else { const [x, y] = SG[z].map(v => v * 100); cells.push({ pts: `${x},${y} ${x + 100},${y} ${x + 100},${y + 100} ${x},${y + 100}`, house, sign: z }); texts.push({ x: x + 50, y: y + 19, size: K.lang === 'en' ? 13 : 12, label: ch.houses ? `${T('House')} ${z + 1}` : T(J.SIGNS[z]) }); put(x + 50, y + 60, house === 1 && !ch.houses ? [{ s: T('Lg'), n: 'Lagna' }, ...ch.at[z]] : ch.at[z], 3); }
  }
  return { cells, texts, center: north ? '' : ch.title };
};
}
