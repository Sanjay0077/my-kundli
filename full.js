/* Fills the report out: key points, appearance, study, phase texts, extra tables and chips. */
{
const J = window.Jyotish, F = window.Feat, K = window.K, A = J.A, T = k => K.T(k), P9 = J.PLANETS, LORD = J.SIGN_LORD, mod = J.mod, OUT = ['Uranus', 'Neptune', 'Pluto'];
const fx = (k, o) => T(k).replace(/\{(\w)\}/g, (_, x) => o[x]), table = (head, rows, title) => ({ t: 'table', title, head, rows }), info = (items, title) => ({ t: 'info', items, title }), panel = (title, text, icon, color, chips) => ({ t: 'panel', title, text, icon, color: color || K.COLORS[icon], chips });
const hms = s => { s = Math.round(s); return [s / 3600, s / 60 % 60, s % 60].map(v => K.two(Math.floor(v))).join(':'); };
const METAL = { Sun: 'Gold', Moon: 'Silver', Mars: 'Copper', Mercury: 'Bronze', Jupiter: 'Gold', Venus: 'Silver', Saturn: 'Iron' }, NUM = [0, 'Sun', 'Moon', 'Jupiter', 'Rahu', 'Mercury', 'Venus', 'Ketu', 'Saturn', 'Mars'];
const NF = { Rahu: [['Mercury', 'Venus', 'Saturn'], ['Sun', 'Moon', 'Mars']], Ketu: [['Mars', 'Venus', 'Saturn'], ['Sun', 'Moon']] };
const nrel = (a, b) => a === b ? 1 : NF[a] ? (NF[a][0].includes(b) ? 1 : NF[a][1].includes(b) ? -1 : 0) : NF[b] ? (NF[b][0].includes(a) ? 1 : NF[b][1].includes(a) ? -1 : 0) : F.nat(a, b);
/* Lal Kitab: houses where a planet is counted as harmful, and a planet is asleep when the opposite house is empty */
const LKBAD = { Sun: [6, 7, 10], Moon: [6, 8, 10, 11, 12], Mars: [4, 8], Mercury: [3, 8, 9, 10, 11, 12], Jupiter: [6, 7, 10, 11], Venus: [1, 6, 9], Saturn: [1, 4, 5, 6], Rahu: [1, 2, 5, 7, 8, 9, 10, 11, 12], Ketu: [3, 4, 5, 6, 8] };
const LKPERM = ['Sun', 'Jupiter', 'Mars', 'Moon', 'Jupiter', 'Mercury Ketu', 'Venus Mercury', 'Mars Saturn', 'Jupiter', 'Saturn', 'Saturn', 'Jupiter Rahu'], LKLUCK = ['Mars', 'Moon', 'Mercury', 'Moon', 'Sun', 'Ketu', 'Venus', 'Moon', 'Saturn', 'Saturn', 'Jupiter', 'Rahu'];
const STH = { atma: 'Sun', amatya: 'Mercury', bhratru: 'Mars', matru: 'Moon', putra: 'Jupiter', gnati: 'Saturn', dara: 'Venus' };
const ASPECT = { Mars: [4, 7, 8], Jupiter: [5, 7, 9], Saturn: [3, 7, 10], Rahu: [5, 7, 9], Ketu: [5, 7, 9] };
const base = K.sections;
K.sections = x => {
  const S = base(x), { p: P, c, o, age } = x, q = c.planets, L = c.asc.sign, mo = q.Moon.sign, now = Date.now(), tz = P.tz;
  const dig = n => F.P7.includes(n) ? T(F.dignity(n, q[n].sign)) : '–', chips = (n, b, house) => [[house, T('House')], [K.sg(b.sign), T('Sign')], [dig(n), T('Status')], [K.nk(b.nak), T('Nakshatra')]], own = (n, l = L) => LORD.map((v, s) => v === n ? mod(s - l, 12) + 1 : 0).filter(Boolean).sort((a, b) => a - b);
  const look = n => (ASPECT[n] || [7]).map(a => (q[n].house + a - 2) % 12 + 1), cols = ['Lagna', ...P9, ...OUT], bd = (d, n) => n === 'Lagna' ? d.asc : d.planets[n] || d.outer[n];
  const put = (list, names) => { let i = 0; return list.map(b => b.t === 'panel' && names[i] ? { ...b, chips: names[i++] } : b); };
  return { ...S,
    details: () => {
      const b = S.details(), t = A.MakeTime(new Date(c.ms)), e = A.e_tilt(t), g = (c.ms - c.day.rise) / 1440000, gh = Math.floor(g), pa = Math.floor(g % 1 * 60), vi = Math.round(g % 1 * 3600 % 60), off = J.offsetMin(tz, c.ms) * 60, cor = P.lon * 240 - off;
      b[0].rows.push(...[['Ishta kaal', `${K.two(gh)}-${K.two(pa)}-${K.two(vi)}`], ['LMT correction', (cor < 0 ? '−' : '+') + hms(Math.abs(cor))], ['GMT at birth', new Date(c.ms).toISOString().slice(11, 19)], ['Sidereal time', hms(mod(A.SiderealTime(t) + P.lon / 15, 24) * 3600)], ['Obliquity', K.dms(e.tobl, true)]].map(([a, v]) => [T(a), v])); return b;
    },
    keys: () => [info([['Motto', T('KM' + L)], ['Aim of life', T('KA' + L)], ['Strength of character', T('KS' + L)], ['Weak point', T('KW' + L)]].map(([a, b]) => [T(a), b]), `${T('Lagna')}: ${K.sg(L)}`), info([['Motto', T('KM' + mo)], ['Aim of life', T('KA' + mo)], ['Strength of character', T('KS' + mo)], ['Weak point', T('KW' + mo)]].map(([a, b]) => [T(a), b]), `${T('Moon sign')}: ${K.sg(mo)}`)],
    lucky: () => { const b = S.lucky(); let n = +P.date.slice(8); while (n > 9) n = [...String(n)].reduce((a, v) => a + +v, 0); const r = NUM[n], f = v => [1, 2, 3, 4, 5, 6, 7, 8, 9].filter(i => nrel(r, NUM[i]) === v).join(', ') || '–'; const u = o.calc !== 'classic' && F.LU[mo]; b[1].items.push([T('Good numbers'), u ? u[1] : f(1)], [T('Numbers to avoid'), u ? u[2] : f(-1)], [T('Good years'), [0, 1, 2, 3, 4].map(i => (u ? +u[3] : n + 9) + 9 * i).join(', ')], [T('Lucky metal'), T(u ? u[8] : METAL[LORD[mo]])]); return b; },
    nature: () => { const b = S.nature(), i = b.findIndex(a => a.t === 'break'), ap = s => panel(T('Appearance'), T('AP' + s), s, '#4d8a36'); return [...b.slice(0, 2), ap(L), ...b.slice(2, i + 3), ap(mo), ...b.slice(i + 3)]; },
    predict: () => {
      const b = S.predict(), i = b.findIndex(a => a.t === 'h'), five = (L + 4) % 12, l5 = LORD[five];
      const more = [panel(T('Education'), `${T('ED' + five)} ${fx('LORDIN', { a: T(l5), b: q[l5].house, c: T('H' + q[l5].house) })}`, 'Mercury', '#178a86'), panel(T('Hobbies'), T('HB' + mo), 'Venus', '#75489a'), panel(T('Happiness'), T('HP' + mo), 'Moon', '#4d8a36')];
      const pl = b.slice(i + 1).map((a, k) => { const n = P9[k], w = own(n); return { ...a, chips: chips(n, q[n], q[n].house), text: `${w.length ? fx('RULES', { a: w.join(', ') }) + ' ' : ''}${fx('ASPECTS', { a: look(n).join(', ') })} ${a.text}` }; }); return [...b.slice(0, i), ...more, b[i], ...pl];
    },
    dashar: () => put(S.dashar(), c.dasha.filter(d => d.end > now || c.ms > now).slice(0, 9).map(d => chips(d.name, q[d.name], q[d.name].house))),
    transit: () => { const t = F.transit(now, o, mo); return put(S.transit(), t.map(a => [[a.house, T('House')], [K.sg(a.sign), T('Sign')], [T(a.good ? 'Favourable' : 'Take care'), T('Status')], [K.nk(a.nak), T('Nakshatra')]])); },
    dosha: () => [...S.dosha(), panel(T('Remedies before'), T('MR1'), 'Mars', '#3d56a6'), panel(T('Remedies after'), T('MR2'), 'Mars', '#b8660f')],
    sade: () => [...S.sade(), ...[['rising', 'SS1', '#b8660f'], ['peak', 'SS2', '#3d56a6'], ['setting', 'SS3', '#178a86'], ['small', 'SS4', '#75489a']].map(([a, k, h]) => panel(T(a), T(k), 'Saturn', h))],
    shodash: () => { const b = S.shodash(), nm = a => b[0].rows[a][0], head = [T('Shodashvarga'), ...cols.map(n => T(K.AB[n]))], v = F.VARGAS.map(d => cols.map(n => F.varga(d, bd(c, n).lon))); return [table(head, v.map((r, i) => [nm(i), ...r.map(a => a + 1)]), T('Sign numbers')), table(head, v.map((r, i) => [nm(i), ...r.map(a => mod(a - r[0], 12) + 1)]), T('House numbers')), ...b.slice(1)]; },
    kp: () => { const b = S.kp(), k = F.kp(c, P, o).planets, j = a => a.join(', ') || '–', hs = n => [k[n].house, ...k[n].sig[3], ...(n === 'Rahu' || n === 'Ketu' ? hs(k[n].lords[0]) : [])], sg = n => `${T(n)}: ${[...new Set(hs(n))].sort((a, d) => a - d).join(', ')}`; return [...b.slice(0, 4), table(['Planets', 'NL occupies', 'Occupies', 'NL owns', 'Owns'].map(T), P9.map(n => [T(n), ...k[n].sig.map(j)]), T('Four levels')), table(['Planets', 'Star lord', 'Sub lord'].map(T), P9.map(n => [sg(n), sg(k[n].lords[1]), sg(k[n].lords[2])]), T('Star and sub')), ...b.slice(4)]; },
    lal: () => {
      const b = S.lal(), i = b.findIndex(a => a.title === T('Planet position')), occ = h => P9.some(n => q[n].house === h), bad = n => LKBAD[n].includes(q[n].house), sleep = n => F.P7.includes(n) && !occ((q[n].house + 5) % 12 + 1), luck = n => n === 'Saturn' && o.calc !== 'classic' ? q.Saturn.house === 10 || q.Rahu.house === 9 : LKLUCK[q[n].house - 1] === n, yn = v => T(v ? 'Yes' : 'No');
      b[i] = table([...b[i].head, ...['Sleeping', 'Luck planet', 'Good or bad'].map(T)], b[i].rows.map((r, k) => { const n = P9[k]; return [...r, yn(sleep(n)), yn(luck(n)), T(bad(n) ? 'Harmful' : 'Beneficial')]; }), b[i].title);
      return [...b, { t: 'h', s: T('Lal Kitab readings') }, ...P9.map(n => panel(`${T(n)}: ${T('House')} ${q[n].house}`, `${fx(bad(n) ? 'LKB' : 'LKG', { a: T('T_' + n), b: T('H' + q[n].house) })}${bad(n) ? ' ' + T('R_' + n) : ''}`, n))];
    },
    jaimini: () => { const b = S.jaimini(), k = F.karakas(c); return [table(['Karakas', 'Sthira karaka', 'Chara karaka', 'Degree'].map(T), k.map(a => [T(a.k), T(STH[a.k]), T(a.planet), K.dms(q[a.planet].deg, true)])), ...b.slice(1)]; },
    varsh: () => {
      const b = S.varsh(), a = age ?? Math.max(0, new Date(now).getFullYear() - +P.date.slice(0, 4)), v = F.varsh(c, P, o, a), d = v.chart, on = (r, f) => [r, f(c), f(d)], m = e => e.planets.Moon, mh = mod(v.muntha - d.asc.sign, 12) + 1;
      const cmp = table(['Detail', 'Birth', 'Year'].map(T), [on(T('Date'), e => K.day(e.ms, tz)), on(T('Birth time'), e => K.clock(e.ms, tz)), on(T('Day'), e => T(K.WD[e.wd])), on(T('Sunrise'), e => K.clock(e.day.rise, tz)), on(T('Sunset'), e => K.clock(e.day.set, tz)), on(T('Lagna'), e => K.sg(e.asc.sign)), on(T('Lagna lord'), e => T(LORD[e.asc.sign])), on(T('Moon sign'), e => K.sg(m(e).sign)), on(T('Rashi lord'), e => T(LORD[m(e).sign])), on(T('Nakshatra'), e => K.nk(m(e).nak)), on(T('Nakshatra lord'), e => T(J.LORDS[m(e).nak % 9])), on(T('Tithi'), e => K.words(e.birth.tithi)), on(T('Yoga'), e => T(e.birth.yoga)), on(T('Karana'), e => T(e.birth.karana)), on(T('Ayanamsa'), e => o.ayan === 'sayan' ? '–' : K.dms(e.ayan, true))], T('Comparison'));
      return [b[0], cmp, ...b.slice(1), { t: 'h', s: T('Year predictions') }, panel(`${T('Muntha')}: ${K.sg(v.muntha)}, ${T('House')} ${mh}`, `${T('G' + mh)} ${T('Topics in focus')}: ${T('H' + mh)}.`, v.muntha, '#75489a'), ...v.mudda.map(z => { const e = d.planets[z.name], w = own(z.name, d.asc.sign); return panel(`${T(z.name)}: ${K.day(z.start, tz)} – ${K.day(z.end, tz)}`, `${T('T_' + z.name)}. ${T('G' + e.house)}${w.length ? ` ${T('Topics in focus')}: ${w.map(h => T('H' + h)).join('; ')}.` : ''}`, z.name); })];
    }
  };
};
K.GROUPS[0][1].splice(2, 0, ['keys', 'Key points']); K.ORDER.splice(K.ORDER.indexOf('nature'), 0, 'keys');
}
