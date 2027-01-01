/* The detailed kundli and panchang calculations. Builds on engine.js.
   Signs are 0-11 (Aries first), houses 1-12, times are epoch milliseconds. */
(function (root) {
  const J = root.Jyotish || require('./engine.js'), A = J.A, { mod, r360 } = J;
  const D = Math.PI / 180, DAY = 86400000, P7 = J.PLANETS.slice(0, 7), LORD = J.SIGN_LORD;
  const at = ms => A.MakeTime(new Date(ms)), sum = a => a.reduce((x, y) => x + y, 0);
  const odd = s => s % 2 === 0, diff = (a, b) => { const x = mod(a - b, 360); return x > 180 ? 360 - x : x; };
  const sid = (b, ms, o) => { const t = at(ms); return r360((b === 'Rahu' ? J.node(t, o.node) : b === 'Ketu' ? J.node(t, o.node) + 180 : J.tropical(b, t)) - J.ayanamsa(o.ayan, t)); };

  /* ---------- divisional charts ---------- */
  const VARGAS = [1, 2, 3, 4, 7, 9, 10, 12, 16, 20, 24, 27, 30, 40, 45, 60];
  /* every divisional chart shown: the sixteen plus D5, D6, D8, D11, D81, D108 and D144 */
  const ALLV = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 16, 20, 24, 27, 30, 40, 45, 60, 81, 108, 144];
  function varga(n, lon) {
    const l = r360(lon + 1e-9), s = Math.floor(l / 30), d = l - s * 30, k = Math.floor(d * n / 30), m = s % 3;
    switch (n) {
      case 1: return s;
      case 2: return odd(s) === d < 15 ? 4 : 3;
      case 3: return (s + 4 * k) % 12;
      case 4: return (s + 3 * k) % 12;
      case 5: return (odd(s) ? [0, 10, 8, 2, 6] : [1, 5, 11, 9, 7])[k];
      case 6: return ((odd(s) ? 0 : 6) + k) % 12;
      case 8: return ([0, 8, 4][m] + k) % 12;
      case 11: return (12 - s + k) % 12;
      case 81: return Math.floor(l * 81 / 30) % 12;
      case 108: return (s * 9 + Math.floor(k / 12) + k % 12) % 12;     // dwadasamsa of the navamsa
      case 144: return (s + Math.floor(k / 12) + k % 12) % 12;         // dwadasamsa of the dwadasamsa
      case 7: return (s + (odd(s) ? 0 : 6) + k) % 12;
      case 9: return Math.floor(l * 9 / 30) % 12;
      case 10: return (s + (odd(s) ? 0 : 8) + k) % 12;
      case 12: return (s + k) % 12;
      case 16: case 45: return ([0, 4, 8][m] + k) % 12;
      case 20: return ([0, 8, 4][m] + k) % 12;
      case 24: return ((odd(s) ? 4 : 3) + k) % 12;
      case 27: return Math.floor(l * 27 / 30) % 12;
      case 30: return odd(s) ? (d < 5 ? 0 : d < 10 ? 10 : d < 18 ? 8 : d < 25 ? 2 : 6) : (d < 5 ? 1 : d < 12 ? 5 : d < 20 ? 11 : d < 25 ? 9 : 7);
      case 40: return ((odd(s) ? 0 : 6) + k) % 12;
      case 60: return (s + k) % 12;
    }
  }

  /* ---------- houses ---------- */
  function midheaven(t, lon) { const e = A.e_tilt(t), th = (A.SiderealTime(t) * 15 + lon) * D; return r360(Math.atan2(Math.sin(th), Math.cos(th) * Math.cos(e.tobl * D)) / D - e.dpsi / 3600); }
  function sripati(c, p, o) {                                      // bhava madhya and start
    const t = at(c.ms), asc = c.asc.lon, mc = r360(midheaven(t, p.lon) - J.ayanamsa(o.ayan, t)), m = [];
    const q = mod(asc - mc, 360) / 3, r = (180 - 3 * q) / 3;
    for (let i = 0; i < 3; i++) { m[9 + i] = r360(mc + q * i); m[i] = r360(asc + r * i); }
    for (let i = 0; i < 3; i++) { m[3 + i] = r360(m[9 + i] + 180); m[6 + i] = r360(m[i] + 180); }
    const st = m.map((x, i) => { const y = m[(i + 11) % 12]; return r360(y + mod(x - y, 360) / 2); });
    return { mid: m, start: st, of: l => inHouse(l, st) };
  }
  const inHouse = (l, st) => { for (let i = 0; i < 12; i++) if (mod(l - st[i], 360) < mod(st[(i + 1) % 12] - st[i], 360)) return i + 1; return 1; };
  function placidus(ms, lat, lon, ay) {
    const t = at(ms), e = A.e_tilt(t), ob = e.tobl * D, th = r360(A.SiderealTime(t) * 15 + lon), f = Math.tan(Math.max(-66, Math.min(66, lat)) * D);
    const out = [], nut = e.dpsi / 3600;
    const cusp = (off, frac, night) => {                            // iterate on the semi-arc
      let ra = r360(th + off);
      for (let i = 0; i < 30; i++) {
        const lam = Math.atan2(Math.sin(ra * D), Math.cos(ra * D) * Math.cos(ob)), dec = Math.asin(Math.sin(ob) * Math.sin(lam));
        const ad = Math.asin(Math.max(-1, Math.min(1, f * Math.tan(dec)))) / D;
        ra = night ? r360(th + 180 - (90 - ad) * frac) : r360(th + (90 + ad) * frac);
      }
      return Math.atan2(Math.sin(ra * D), Math.cos(ra * D) * Math.cos(ob)) / D;
    };
    out[9] = midheaven(t, lon) + nut; out[10] = cusp(30, 1 / 3, false); out[11] = cusp(60, 2 / 3, false);
    out[0] = J.ascendant(t, lat, lon) + nut; out[1] = cusp(120, 2 / 3, true); out[2] = cusp(150, 1 / 3, true);
    for (const [a, b] of [[3, 9], [4, 10], [5, 11], [6, 0], [7, 1], [8, 2]]) out[a] = out[b] + 180;
    return out.map(x => r360(x - nut - ay));
  }

  /* ---------- KP ---------- */
  function subs(l) {                                                // sign, star, sub and sub-sub lords
    const w = 40 / 3, n = Math.floor(l / w) % 27, go = (L, x, width) => { let k = L; for (let i = 0; i < 9; i++) { const y = width * J.YEARS[k] / 120; if (x < y || i === 8) return [k, x, y]; x -= y; k = (k + 1) % 9; } };
    const a = go(n % 9, l % w, w), b = go(...a);
    return [LORD[Math.floor(l / 30) % 12], J.LORDS[n % 9], J.LORDS[a[0]], J.LORDS[b[0]]];
  }
  /* the 249 horary divisions: each sub, split again where a sign ends */
  const HORARY = (() => { const out = [], w = 40 / 3; for (let n = 0; n < 27; n++) { let x = n * w; for (let i = 0; i < 9; i++) { const e = x + w * J.YEARS[(n % 9 + i) % 9] / 120, edge = Math.ceil((x + 1e-9) / 30) * 30; out.push(x); if (edge < e - 1e-9) out.push(edge); x = e; } } return out; })();
  function horaryCusps(ms, lat, goal, ay) {                         // turn the Earth until the wanted degree rises
    const t = at(ms), asc = x => r360(J.ascendant(t, lat, x) - ay), a0 = asc(0), want = mod(goal - a0, 360); let lo = 0, hi = 360;
    for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2; mod(asc(m) - a0, 360) < want ? lo = m : hi = m; } return placidus(ms, lat, hi, ay);
  }
  function kp(c, p, o) {
    const t = at(c.ms), soft = o.calc !== 'classic', lon0 = J.ayanamsa('kp', t), ay = lon0 + (soft ? 22 / 3600 : 0), lag = J.ayanamsa(o.ayan, t), cay = lon0 + (soft ? 46 / 3600 : 0), real = placidus(c.ms, p.lat, p.lon, cay), cu = HORARY[p.kpn - 1] !== undefined ? horaryCusps(c.ms, p.lat, HORARY[p.kpn - 1] + 1e-7, cay) : real, pl = {};
    for (const n of J.PLANETS) { const l = r360(c.planets[n].lon + lag - ay - (soft && (n === 'Rahu' || n === 'Ketu') ? 5 / 3600 : 0)); pl[n] = { lon: l, lords: subs(l), house: inHouse(l, cu) }; }
    const outer = {}; for (const n in c.outer) { const l = r360(c.outer[n].lon + lag - ay); outer[n] = { lon: l, lords: subs(l) }; }
    const own = n => cu.map((x, i) => LORD[Math.floor(x / 30)] === n ? i + 1 : 0).filter(Boolean);
    for (const n in pl) { const s = pl[n].lords[1]; pl[n].sig = [[pl[s].house], [pl[n].house], own(s), own(n)]; pl[n].all = [...new Set(pl[n].sig.flat())].sort((a, b) => a - b); }
    const dayLord = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn'][c.wd];
    const a = subs(real[0]), m = pl.Moon.lords;
    return { ayan: ay, cusps: cu.map(x => ({ lon: x, lords: subs(x) })), planets: pl, outer, ruling: [['lagnaStar', a[1]], ['lagnaSign', a[0]], ['moonStar', m[1]], ['moonSign', m[0]], ['dayLord', dayLord], ['lagnaSub', a[2]], ['moonSub', m[2]]] };
  }

  /* ---------- friendship ---------- */
  const nat = (a, b) => J.REL[a][0].includes(b) ? 1 : J.REL[a][1].includes(b) ? -1 : 0;
  const tmp = (a, b) => [1, 2, 3, 9, 10, 11].includes(mod(b - a, 12)) ? 1 : -1;
  const comp = (c, a, b) => nat(a, b) + tmp(c.planets[a].sign, c.planets[b].sign);   // -2 to 2
  const EX = { Sun: 10, Moon: 33, Mars: 298, Mercury: 165, Jupiter: 95, Venus: 357, Saturn: 200 };
  function dignity(n, sign) { return Math.floor(EX[n] / 30) === sign ? 'exalted' : (Math.floor(EX[n] / 30) + 6) % 12 === sign ? 'debilitated' : LORD[sign] === n ? 'own' : ['enemy', 'neutral', 'friend'][nat(n, LORD[sign]) + 1]; }
  function combust(c, n) { const q = c.planets[n], lim = { Moon: 12, Mars: 17, Mercury: q.retro ? 12 : 14, Jupiter: 11, Venus: q.retro ? 8 : 10, Saturn: 15 }[n]; return !!lim && diff(q.lon, c.planets.Sun.lon) < lim; }

  /* ---------- ashtakavarga ---------- */
  const AV = {
    Sun: ['1 2 4 7 8 9 10 11', '3 6 10 11', '1 2 4 7 8 9 10 11', '3 5 6 9 10 11 12', '5 6 9 11', '6 7 12', '1 2 4 7 8 9 10 11', '3 4 6 10 11 12'],
    Moon: ['3 6 7 8 10 11', '1 3 6 7 10 11', '2 3 5 6 9 10 11', '1 3 4 5 7 8 10 11', '1 4 7 8 10 11 12', '3 4 5 7 9 10 11', '3 5 6 11', '3 6 10 11'],
    Mars: ['3 5 6 10 11', '3 6 11', '1 2 4 7 8 10 11', '3 5 6 11', '6 10 11 12', '6 8 11 12', '1 4 7 8 9 10 11', '1 3 6 10 11'],
    Mercury: ['5 6 9 11 12', '2 4 6 8 10 11', '1 2 4 7 8 9 10 11', '1 3 5 6 9 10 11 12', '6 8 11 12', '1 2 3 4 5 8 9 11', '1 2 4 7 8 9 10 11', '1 2 4 6 8 10 11'],
    Jupiter: ['1 2 3 4 7 8 9 10 11', '2 5 7 9 11', '1 2 4 7 8 10 11', '1 2 4 5 6 9 10 11', '1 2 3 4 7 8 10 11', '2 5 6 9 10 11', '3 5 6 12', '1 2 4 5 6 7 9 10 11'],
    Venus: ['8 11 12', '1 2 3 4 5 8 9 11 12', '3 5 6 9 11 12', '3 5 6 9 11', '5 8 9 10 11', '1 2 3 4 5 8 9 10 11', '3 4 5 8 9 10 11', '1 2 3 4 5 8 9 11'],
    Saturn: ['1 2 4 7 8 10 11', '3 6 11', '3 5 6 10 11 12', '6 8 9 10 11 12', '5 6 11 12', '6 11 12', '3 5 6 11', '1 3 4 6 10 11']
  };
  function ashtaka(c) {
    const from = [...P7.map(n => c.planets[n].sign), c.asc.sign], out = {};
    for (const n of P7) { const rows = AV[n].map((h, i) => { const r = Array(12).fill(0); h.split(' ').forEach(x => r[(from[i] + +x - 1) % 12] = 1); return r; }); out[n] = { rows, total: rows[0].map((_, s) => sum(rows.map(r => r[s]))) }; }
    return { by: out, sarva: Array.from({ length: 12 }, (_, s) => sum(P7.map(n => out[n].total[s]))) };
  }

  /* ---------- shadbala ---------- */
  function drishti(n, from, to) {
    const a = mod(to - from, 360); let v = 0;
    if (a >= 30 && a < 60) v = (a - 30) / 2; else if (a >= 60 && a < 90) v = a - 45; else if (a >= 90 && a < 120) v = 30 + (120 - a) / 2;
    else if (a >= 120 && a < 150) v = 150 - a; else if (a >= 150 && a < 180) v = 2 * (a - 150); else if (a >= 180 && a <= 300) v = (300 - a) / 2;
    if (n === 'Mars' && (a >= 90 && a < 120 || a >= 210 && a < 240)) v += 15;
    if (n === 'Jupiter' && (a >= 120 && a < 150 || a >= 240 && a < 270)) v += 30;
    if (n === 'Saturn' && (a >= 60 && a < 90 || a >= 270 && a < 300)) v += 45;
    return v;
  }
  const KR = [0, 362, 703, 1002, 1238, 1388, 1440];
  function kranti(trop) { const l = r360(trop), b = l < 90 ? l : l < 180 ? 180 - l : l < 270 ? l - 180 : 360 - l, i = Math.min(5, Math.floor(b / 15)), v = (KR[i] + (KR[i + 1] - KR[i]) * (b - i * 15) / 15) / 60; return l < 180 ? v : -v; }
  const MEAN = { Mercury: [252.2509, 149474.0722], Venus: [181.9798, 58519.2130], Sun: [280.4665, 36000.7698], Mars: [355.4333, 19141.6964], Jupiter: [34.3515, 3036.3027], Saturn: [50.0774, 1223.5110] };
  function shadbala(c, p, o) {
    const q = c.planets, t = at(c.ms), ay = c.ayan, bh = sripati(c, p, o), R = {}, d = c.day, half = { rise: d.rise, set: d.set };
    const cen = t.tt / 36525, mean = n => r360(MEAN[n][0] + MEAN[n][1] * cen - ay);
    const el = mod(q.Moon.lon - q.Sun.lon, 360), ph = (el > 180 ? 360 - el : el) / 3;
    const isDay = c.ms >= d.rise && c.ms < d.set, noon = (d.rise + d.set) / 2, hrs = Math.abs(c.ms - noon) / 3600000, na = Math.max(0, 60 - 5 * Math.min(12, hrs > 12 ? 24 - hrs : hrs));
    /* o.calc 'classic' follows the texts. The default reproduces the values common software prints; its rules were fitted to twelve sample charts. */
    const soft = o.calc !== 'classic', ti = Math.floor(el / 12) + 1;
    const bad = new Set(['Sun', 'Mars', 'Saturn']); if (soft ? ti < 7 || ti > 22 : el > 180) bad.add('Moon');
    const mates = l => l.filter(x => q[x].sign === q.Mercury.sign).length;
    if (soft ? mates(['Sun', 'Mars', 'Saturn', ...(bad.has('Moon') ? ['Moon'] : [])]) > mates(['Jupiter', 'Venus', ...(bad.has('Moon') ? [] : ['Moon'])]) : ['Sun', 'Mars', 'Saturn', 'Rahu', 'Ketu'].some(x => q[x].sign === q.Mercury.sign) && !['Jupiter', 'Venus'].some(x => q[x].sign === q.Mercury.sign)) bad.add('Mercury');
    const third = isDay ? Math.min(2, Math.floor((c.ms - d.rise) / (d.set - d.rise) * 3)) : Math.min(2, Math.floor((c.ms - d.set) / (d.next - d.set) * 3)), tri = (isDay ? ['Mercury', 'Sun', 'Saturn'] : ['Moon', 'Venus', 'Mars'])[third];
    const WL = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn'], HORA = ['Sun', 'Venus', 'Mercury', 'Moon', 'Saturn', 'Jupiter', 'Mars'];
    const K = Math.floor(d.rise / DAY + 2440587.5 + p.lon / 360 + .5) - 588466;
    const k0 = soft ? K - 12 : K, w0 = soft ? 4 : 5, abda = WL[mod(Math.floor(k0 / 360) * 3 + w0, 7)], masa = WL[mod(Math.floor(k0 / 30) * 2 + w0, 7)], vara = WL[c.wd];
    const hi = !soft ? Math.floor((c.ms - d.rise) / 3600000) : isDay ? Math.floor((c.ms - d.rise) / (d.set - d.rise) * 12) - 1 : 12 + Math.floor((c.ms - d.set) / (d.next - d.set) * 12);
    const hora = HORA[mod(HORA.indexOf(vara) + Math.max(0, hi), 7)];
    /* Standard software counts days with 30-day months from 1900 and adds these mean places; classic mode uses modern mean elements. */
    const [Y, M] = (p.date || new Date(c.ms).toISOString().slice(0, 10)).split('-').map(Number), lp = Y % 4 === 0 && M < 3 ? 1 : 0, dn = c.ms / DAY + 25567 + 76 / 360 + 30 * (M - 1) - [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334][M - 1] + lp, dy = dn / 365.25;
    const SM = { Sun: [257.4568, .98560265, 0, 0], Mars: [270.22, .524020776, .08, 0], Jupiter: [220.04, .0830853, -3.37, .0015], Saturn: [236.74, .0334597, 5.14, -.0055], Mercury: [164, 4.09233886, 6.67, -.016], Venus: [328.51, 1.60213, -5.02, .033] }, sm = n => r360(SM[n][0] + SM[n][1] * dn + SM[n][2] + SM[n][3] * dy);
    const MT = { Sun: [4, 0, 20], Moon: [1, 4, 30], Mars: [0, 0, 12], Mercury: [5, 16, 20], Jupiter: [8, 0, 10], Venus: [6, 0, 15], Saturn: [10, 0, 20] };
    const NAI = { Sun: 60, Moon: 51.42, Mars: 17.16, Mercury: 25.74, Jupiter: 34.26, Venus: 42.84, Saturn: 8.58 }, MIN = { Sun: 5, Moon: 6, Mars: 5, Mercury: 7, Jupiter: 6.5, Venus: 5.5, Saturn: 5 };
    const weak = { Sun: 3, Mars: 3, Jupiter: 6, Mercury: 6, Saturn: 0, Moon: 9, Venus: 9 };
    const asp = (to, full) => sum(P7.map(n => { const v = drishti(n, q[n].lon, to) * (bad.has(n) ? -1 : 1); return full && (n === 'Jupiter' || n === 'Mercury') ? v : v / 4; }));
    for (const n of P7) {
      const x = q[n], r = {};
      r.uchcha = diff(x.lon, r360(EX[n] + 180)) / 3;
      r.sapta = sum([1, 2, 3, 7, 9, 12, 30].map(v => { const s = varga(v, x.lon), m = MT[n]; if (v === 1 && (soft ? LORD[s] === n && !(n === 'Mercury' && s === 5) : s === m[0] && x.deg >= m[1] && x.deg < m[2])) return 45; if (soft && n === 'Mercury' && s === 5) return 15; return LORD[s] === n ? 30 : [1.875, 3.75, 7.5, 15, 22.5][comp(c, n, LORD[s]) + 2]; }));
      const fem = n === 'Moon' || n === 'Venus'; r.oja = (odd(x.sign) !== fem ? 15 : 0) + (odd(x.nav) !== fem ? 15 : 0);
      r.kendra = [60, 30, 15][(x.house - 1) % 3];
      r.drek = Math.floor(x.deg / 10) === ({ Sun: 0, Mars: 0, Jupiter: 0, Mercury: 1, Saturn: 1, Moon: 2, Venus: 2 })[n] ? 15 : 0;
      r.sthana = r.uchcha + r.sapta + r.oja + r.kendra + r.drek;
      r.dig = diff(x.lon, bh.mid[weak[n]]) / 3;
      r.natho = n === 'Mercury' ? 60 : ['Sun', 'Jupiter', 'Venus'].includes(n) ? na : 60 - na;
      r.paksha = n === 'Moon' ? 2 * ph : bad.has(n) ? 60 - ph : ph; if (soft && n === 'Moon') r.paksha = el < 180 ? bad.has(n) ? 60 - ph : ph : bad.has(n) ? 2 * ph : 60 - ph;
      r.tri = n === 'Jupiter' || n === tri ? 60 : 0;
      r.abda = n === abda ? 15 : 0; r.masa = n === masa ? 30 : 0; r.vara = n === vara ? 45 : 0; r.hora = n === hora ? 60 : 0;
      const kr = kranti(x.lon + ay), k2 = n === 'Mercury' ? Math.abs(kr) : n === 'Moon' || n === 'Saturn' ? -kr : kr;
      r.ayana = (24 + k2) / 48 * 60 * (n === 'Sun' ? 2 : 1);
      r.kala = r.natho + r.paksha + r.tri + r.abda + r.masa + r.vara + r.hora + r.ayana;
      if (n === 'Sun') r.chesta = diff(x.lon + ay, 270) / 3; else if (n === 'Moon') r.chesta = ph;
      else if (soft) { const inner = n === 'Mercury' || n === 'Venus'; r.chesta = diff(sm(inner ? n : 'Sun'), (sm(inner ? 'Sun' : n) + x.lon) / 2) / 3; }
      else { const inner = n === 'Mercury' || n === 'Venus', m = mean(inner ? 'Sun' : n), sh = mean(inner ? n : 'Sun'), av = r360(m + (mod(x.lon - m + 180, 360) - 180) / 2); r.chesta = diff(sh, av) / 3; }
      r.nais = NAI[n]; r.drik = asp(x.lon, false);
      r.total = r.sthana + r.dig + r.kala + r.chesta + r.nais + r.drik; r.rupa = r.total / 60; r.min = MIN[n]; r.ratio = r.rupa / r.min;
      r.ishta = Math.sqrt(r.uchcha * r.chesta); r.kashta = Math.sqrt((60 - r.uchcha) * (60 - r.chesta)); R[n] = r;
    }
    const rk = a => a.map((x, i) => 1 + a.filter((y, j) => y > x || y === x && j < i).length); rk(P7.map(n => soft ? +R[n].ratio.toFixed(2) : R[n].ratio)).forEach((x, i) => R[P7[i]].rank = x);
    /* when two ratios print the same, standard software gives the first planet rank 1; keep the real rank beside it */
    P7.forEach((n, i) => { const g = a => R[a].ratio.toFixed(2); R[n].show = soft && R[n].rank > 1 && P7.slice(i + 1).some(m => g(m) === g(n)) ? `1 (${R[n].rank})` : R[n].rank; });
    const bhava = bh.mid.map((m, i) => {
      const s = Math.floor(m / 30), g = m % 30, w = s === 7 ? 1 : [2, 5, 6, 10].includes(s) || s === 8 && g < 15 ? 7 : [3, 11].includes(s) || s === 9 && g >= 15 ? 10 : 4;
      const e = mod(i + 1 - w, 12), b = { lord: R[LORD[soft ? (c.asc.sign + i) % 12 : s]].total, dig: 10 * (e > 6 ? 12 - e : e), drishti: asp(m, true) }; b.total = b.lord + b.dig + b.drishti; return b;
    });
    rk(bhava.map(b => b.total)).forEach((x, i) => bhava[i].rank = x);
    return { planets: R, bhava };
  }

  /* ---------- Yogini and Chara dasha ---------- */
  const YG = ['Mangala', 'Pingala', 'Dhanya', 'Bhramari', 'Bhadrika', 'Ulka', 'Siddha', 'Sankata'], YGL = ['Moon', 'Sun', 'Jupiter', 'Mars', 'Mercury', 'Saturn', 'Venus', 'Rahu'], YR = 365.25 * DAY;
  function yogini(c) {
    const m = c.planets.Moon, w = 40 / 3; let k = mod(m.nak + 1 + 3 - 1, 8), s = c.ms - (m.lon % w) / w * (k + 1) * YR; const out = [];
    for (let i = 0; i < 24; i++) { const y = k + 1, e = s + y * YR, sub = []; let a = s; for (let j = 0; j < 8; j++) { const z = (k + j) % 8, b = a + y * (z + 1) / 36 * YR; sub.push({ k: z, start: a, end: b }); a = b; } out.push({ k, years: y, start: s, end: e, sub }); s = e; k = (k + 1) % 8; }
    return out;
  }
  const DIRECT = [0, 1, 2, 6, 7, 8], addM = (p, n) => { const [y, m, d] = p; const t = y * 12 + m - 1 + n; return [Math.floor(t / 12), t % 12 + 1, d]; };
  function chara(c, date) {
    const q = c.planets, all = J.PLANETS, mates = n => all.filter(x => x !== n && q[x].sign === q[n].sign).length;
    const yrs = s => {
      const cnt = l => { const n = DIRECT.includes(s) ? mod(q[l].sign - s, 12) : mod(s - q[l].sign, 12); return n || 12; };
      const pair = s === 7 ? ['Mars', 'Ketu'] : s === 10 ? ['Saturn', 'Rahu'] : null; if (!pair) return cnt(LORD[s]);
      const [a, b] = pair, ia = q[a].sign === s, ib = q[b].sign === s;
      if (ia && ib) return 12; if (ia) return cnt(b); if (ib) return cnt(a);
      return cnt(mates(a) !== mates(b) ? (mates(a) > mates(b) ? a : b) : s === 7 ? a : b);
    };
    const fwd = s => DIRECT.includes((s + 8) % 12), L = c.asc.sign, g = fwd(L) ? 1 : -1; let s = date.split('-').map(Number); const out = [];
    for (let i = 0; i < 12; i++) { const k = mod(L + g * i, 12), y = yrs(k), sub = []; let a = s; const h = fwd(k) ? 1 : -1; for (let j = 1; j <= 12; j++) { const b = addM(a, y); sub.push({ k: mod(k + h * j, 12), start: a, end: b }); a = b; } out.push({ k, years: y, start: s, end: a, sub }); s = a; }
    return out;
  }

  /* ---------- Saturn: sade sati and small panoti ---------- */
  function sadeSati(c, o, years = o.calc === 'classic' ? 120 : 120 * 360 / 365.25) {
    const end = c.ms + years * YR, M = c.planets.Moon.sign, f = ms => Math.floor(sid('Saturn', ms, o) / 30), out = []; let s = c.ms, cur = f(s), from = s;
    const push = (a, b, g) => { const k = mod(g - M, 12), type = { 11: 'rising', 0: 'peak', 1: 'setting', 3: 'small', 7: 'small' }[k]; if (type) out.push({ sign: g, type, start: a, end: b }); };
    for (let x = s + 8 * DAY; x < end; x += 8 * DAY) { const g = f(x); if (g !== cur) { let lo = x - 8 * DAY, hi = x; while (hi - lo > 60000) { const m = (lo + hi) / 2; f(m) === cur ? lo = m : hi = m; } push(from, hi, cur); cur = g; from = hi; } }
    push(from, end, cur); return out;
  }

  /* ---------- Jaimini ---------- */
  const KARAKA = ['atma', 'amatya', 'bhratru', 'matru', 'putra', 'gnati', 'dara'];
  const karakas = c => [...P7].sort((a, b) => c.planets[b].deg - c.planets[a].deg).map((n, i) => ({ k: KARAKA[i], planet: n }));
  const arudha = c => Array.from({ length: 12 }, (_, i) => { const s = (c.asc.sign + i) % 12, l = c.planets[LORD[s]].sign, a = mod(2 * l - s, 12); return a === s || a === (s + 6) % 12 ? (a + 9) % 12 : a; });

  /* ---------- Lal Kitab ---------- */
  const LK = [['Saturn', 6, 'Rahu Mercury Saturn'], ['Rahu', 6, 'Mars Ketu Rahu'], ['Ketu', 3, 'Saturn Rahu Ketu'], ['Jupiter', 6, 'Ketu Jupiter Sun'], ['Sun', 2, 'Sun Moon Mars'], ['Moon', 1, 'Jupiter Sun Moon'], ['Venus', 3, 'Mars Sun Moon'], ['Mars', 6, 'Mars Saturn Venus'], ['Mercury', 2, 'Moon Mars Jupiter']];
  function lalDasha(date) { let s = date.split('-').map(Number); const out = []; for (let c = 0; c < 3; c++) for (const [n, y, u] of LK) { let a = s; const sub = u.split(' ').map(x => { const b = addM(a, y * 4), r = { name: x, start: a, end: b }; a = b; return r; }); out.push({ name: n, years: y, start: s, end: a, sub }); s = a; } return out; }

  /* ---------- Varshphal ---------- */
  function varsh(c, p, o, age) {
    const goal = c.planets.Sun.lon, guess = c.ms + age * 365.25636 * DAY; let x = guess;
    if (o.calc !== 'classic') x = c.ms + age * 365.256366 * DAY; else for (let i = 0; i < 8; i++) x -= (mod(sid('Sun', x, o) - goal + 180, 360) - 180) / 0.98565 * DAY;
    if (!age) x = c.ms;
    const v = J.chartAt(x, p, o), ord = ['Sun', 'Moon', 'Mars', 'Rahu', 'Jupiter', 'Saturn', 'Mercury', 'Ketu', 'Venus'], dy = { Sun: 18, Moon: 30, Mars: 21, Rahu: 54, Jupiter: 48, Saturn: 57, Mercury: 51, Ketu: 21, Venus: 60 };
    let k = mod(c.planets.Moon.nak + 1 + age - 2 - 1, 9), s = x; const mudda = [];
    for (let i = 0; i < 9; i++) { const n = ord[(k + i) % 9], e = s + dy[n] * 365.25 / 360 * DAY; mudda.push({ name: n, start: s, end: e }); s = e; }
    return { ms: x, chart: v, muntha: (c.asc.sign + age) % 12, mudda };
  }

  /* ---------- yogas and doshas ---------- */
  function yogas(c) {
    const q = c.planets, h = n => q[n].house, H = (a, b) => mod(q[b].sign - q[a].sign, 12) + 1, ken = x => [1, 4, 7, 10].includes(x), L = i => LORD[(c.asc.sign + i - 1) % 12], out = [];
    const add = (k, ok, pl) => out.push({ k, ok: !!ok, pl: ok ? pl : [] });
    add('gajakesari', ken(H('Moon', 'Jupiter')), ['Moon', 'Jupiter']); add('budhaditya', q.Sun.sign === q.Mercury.sign, ['Sun', 'Mercury']);
    add('chandramangal', q.Moon.sign === q.Mars.sign || H('Moon', 'Mars') === 7, ['Moon', 'Mars']);
    for (const [k, n] of [['ruchaka', 'Mars'], ['bhadra', 'Mercury'], ['hamsa', 'Jupiter'], ['malavya', 'Venus'], ['shasha', 'Saturn']]) add(k, ken(h(n)) && ['own', 'exalted'].includes(dignity(n, q[n].sign)), [n]);
    const five = ['Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn'], s2 = five.filter(n => H('Moon', n) === 2), s12 = five.filter(n => H('Moon', n) === 12);
    add('sunapha', s2.length && !s12.length, s2); add('anapha', s12.length && !s2.length, s12); add('durudhara', s2.length && s12.length, [...s2, ...s12]);
    add('kemadruma', !s2.length && !s12.length && !five.some(n => ken(H('Moon', n)) || ken(h(n))), ['Moon']);
    const ok68 = ['Mercury', 'Jupiter', 'Venus'].filter(n => [6, 7, 8].includes(H('Moon', n))); add('adhi', ok68.length === 3, ok68);
    const am = ['Mercury', 'Jupiter', 'Venus'].filter(n => h(n) === 10 || H('Moon', n) === 10); add('amala', am.length, am);
    const K = [1, 4, 7, 10].map(L), T = [1, 5, 9].map(L); let rj = null; for (const a of K) for (const b of T) if (a !== b && (q[a].sign === q[b].sign || H(a, b) === 7)) rj = rj || [a, b]; add('raja', rj, rj);
    const w = [2, 5, 9, 11].map(L); let dh = null; for (const a of w) for (const b of w) if (a < b && q[a].sign === q[b].sign) dh = dh || [a, b]; add('dhana', dh, dh);
    const vp = [6, 8, 12].map(L).filter(n => [6, 8, 12].includes(h(n))); add('viparita', vp.length, [...new Set(vp)]);
    const side = P7.map(n => mod(q[n].lon - q.Rahu.lon, 360) < 180), ks = side.every(Boolean) || side.every(x => !x);
    add('kalasarpa', ks, ['Rahu', 'Ketu']); return out;
  }

  /* ---------- transits ---------- */
  const GOOD = { Sun: [3, 6, 10, 11], Moon: [1, 3, 6, 7, 10, 11], Mars: [3, 6, 11], Mercury: [2, 4, 6, 8, 10, 11], Jupiter: [2, 5, 7, 9, 11], Venus: [1, 2, 3, 4, 5, 8, 9, 11, 12], Saturn: [3, 6, 11], Rahu: [3, 6, 10, 11], Ketu: [3, 6, 10, 11] };
  const transit = (ms, o, moon) => J.PLANETS.map(n => { const l = sid(n, ms, o), x = J.place(l), house = mod(x.sign - moon, 12) + 1; return { name: n, ...x, house, good: GOOD[n].includes(house) }; });
  const UPA = s => { const dh = r360(s + 133 + 1 / 3), vy = r360(360 - dh), pa = r360(vy + 180), ch = r360(360 - pa); return [['dhuma', dh], ['vyatipata', vy], ['parivesha', pa], ['indrachapa', ch], ['upaketu', r360(ch + 16 + 2 / 3)]].map(([k, l]) => ({ k, ...J.place(l) })); };

  /* ---------- panchang tools ---------- */
  const HO = ['Sun', 'Venus', 'Mercury', 'Moon', 'Saturn', 'Jupiter', 'Mars'], WL = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn'];
  const split = (a, b, n) => Array.from({ length: n }, (_, i) => [a + (b - a) * i / n, a + (b - a) * (i + 1) / n]);
  const hora = (r, wd) => [...split(r.rise, r.set, 12), ...split(r.set, r.next, 12)].map((x, i) => ({ name: HO[(HO.indexOf(WL[wd]) + i) % 7], start: x[0], end: x[1] }));
  const CH = ['udveg', 'char', 'labh', 'amrit', 'kaal', 'shubh', 'rog'], CD = [0, 3, 6, 2, 5, 1, 4], NC = ['shubh', 'amrit', 'char', 'rog', 'kaal', 'labh', 'udveg'], CN = [0, 2, 4, 6, 1, 3, 5];
  const choghadiya = (r, wd) => [...split(r.rise, r.set, 8).map((x, i) => ({ k: CH[(CD[wd] + i) % 7], start: x[0], end: x[1] })), ...split(r.set, r.next, 8).map((x, i) => ({ k: NC[(CN[wd] + i) % 7], start: x[0], end: x[1] }))];
  const MU = ['Rudra', 'Ahi', 'Mitra', 'Pitri', 'Vasu', 'Varaha', 'Vishvedeva', 'Vidhi', 'Satamukhi', 'Puruhuta', 'Vahini', 'Naktanakara', 'Varuna', 'Aryaman', 'Bhaga', 'Girisha', 'Ajapada', 'Ahirbudhnya', 'Pushya', 'Ashvini', 'Yama', 'Agni', 'Vidhatri', 'Kanda', 'Aditi', 'Jiva', 'Vishnu', 'Dyumadgadyuti', 'Brahma', 'Samudram'], BADMU = [0, 1, 3, 8, 9, 10, 11, 14, 15, 16, 20, 21];
  const muhurta = r => [...split(r.rise, r.set, 15), ...split(r.set, r.next, 15)].map((x, i) => ({ name: MU[i], good: !BADMU.includes(i), start: x[0], end: x[1] }));
  function lagnas(a, b, p, o) {
    const f = ms => { const t = at(ms); return Math.floor(r360(J.ascendant(t, p.lat, p.lon) - J.ayanamsa(o.ayan, t)) / 30); }, out = []; let s = a, cur = f(a);
    for (let x = a + 600000; s < b; x += 600000) { const e = Math.min(x, b), g = f(e); if (g !== cur) { let lo = e - 600000, hi = e; while (hi - lo > 1000) { const m = (lo + hi) / 2; f(m) === cur ? lo = m : hi = m; } out.push({ sign: cur, start: s, end: hi }); s = hi; cur = g; } if (e >= b) { out.push({ sign: cur, start: s, end: b }); break; } }
    return out;
  }
  const iso = d => new Date(d).toISOString().slice(0, 10);
  /* one row per day: sunrise, tithi at the hours the calendar rules need, lunar month */
  function days(from, n, p, o) {
    const d0 = Date.UTC(...from.split('-').map((x, i) => i === 1 ? x - 1 : +x)), nm = []; let t = A.SearchMoonPhase(0, at(d0 - 65 * DAY), 40);
    while (t.date.getTime() < d0 + (n + 35) * DAY) { nm.push([t.date.getTime(), Math.floor(sid('Sun', t.date.getTime(), o) / 30)]); t = A.SearchMoonPhase(0, t.AddDays(20), 40); }
    const obs = new A.Observer(p.lat, p.lon, 0), out = [], ev = (dir, x) => { const r = A.SearchRiseSet('Sun', obs, dir, at(x), 1.1); return r ? r.date.getTime() : x + 6 * 3600000; };
    for (let i = 0; i < n; i++) {
      const date = iso(d0 + i * DAY), z = J.toUTC(date, '00:00', p.tz), rise = ev(1, z), set = ev(-1, rise), nx = rise + DAY;
      const tt = ms => Math.floor(mod(J.tropical('Moon', at(ms)) - J.tropical('Sun', at(ms)), 360) / 12) + 1;
      const mon = ms => { let k = 0; while (k < nm.length - 2 && nm[k + 1][0] <= ms) k++; return { m: (nm[k][1] + 1) % 12, adhika: nm[k][1] === nm[k + 1][1] }; };
      const k = { sunrise: rise + 60000, midday: (rise + set) / 2, after: rise + (set - rise) * .7, pradosh: set + 1.2 * 3600000, night: set + 3 * 3600000, nishita: (set + nx) / 2 }, ti = {}; for (const a in k) ti[a] = tt(k[a]);
      out.push({ date, rise, set, tithi: ti, month: mon(k.sunrise), monthAt: a => mon(k[a]), nak: Math.floor(sid('Moon', k.sunrise, o) / (40 / 3)), nakEve: Math.floor(sid('Moon', k.pradosh, o) / (40 / 3)), sunRise: Math.floor(sid('Sun', rise, o) / 30), sun: Math.floor(sid('Sun', set, o) / 30), wd: new Date(d0 + i * DAY).getUTCDay() });
    }
    return out;
  }
  const FEST = [['vasant', 10, 5, 'midday'], ['shivaratri', 10, 29, 'nishita'], ['holika', 11, 15, 'after'], ['ugadi', 0, 1, 'sunrise'], ['ramnavami', 0, 9, 'midday'], ['hanuman', 0, 15, 'sunrise'], ['akshaya', 1, 3, 'midday'], ['buddha', 1, 15, 'sunrise'], ['gurupurnima', 3, 15, 'sunrise'], ['nagpanchami', 4, 5, 'sunrise'], ['raksha', 4, 15, 'sunrise'], ['janmashtami', 4, 23, 'nishita'], ['ganesh', 5, 4, 'midday'], ['navaratri', 6, 1, 'sunrise'], ['durgashtami', 6, 8, 'sunrise'], ['mahanavami', 6, 9, 'sunrise'], ['dussehra', 6, 10, 'after'], ['karwa', 6, 19, 'night'], ['dhanteras', 6, 28, 'pradosh'], ['diwali', 6, 30, 'pradosh'], ['govardhan', 7, 1, 'sunrise'], ['bhaidooj', 7, 2, 'midday'], ['chhath', 7, 6, 'sunrise']];
  function festivals(ds) {                                          // ds: a run of days
    const out = []; for (const [k, m, ti, w] of FEST) { const hit = a => { let last = -99; ds.forEach((d, i) => { const g = d.monthAt(a); if (d.tithi[a] === ti && g.m === m && !g.adhika && i - last > 40) { out.push({ k, date: d.date }); last = i; } }); return last > -99; }; hit(w) || hit('sunrise') || hit('midday'); }
    for (let i = 1; i < ds.length; i++) for (const [s, k] of [[9, 'pongal'], [0, 'tamilny']]) if (ds[i].sun === s && ds[i - 1].sun !== s) out.push({ k, date: ds[i].date });
    let a = 0, b = 0, v = 0; for (const d of ds) { if (d.sun === 7 && d.nakEve === 2 && d.tithi.pradosh > 11 && d.tithi.pradosh < 19 && !a) { out.push({ k: 'karthigai', date: d.date }); a = 1; } if (d.sun === 9 && d.nak === 7 && d.tithi.sunrise > 10 && d.tithi.sunrise < 19 && !b) { out.push({ k: 'thaipusam', date: d.date }); b = 1; } if (d.sunRise === 8 && d.tithi.sunrise === 11) out.push({ k: 'vaikunta', date: d.date }); }
    return out.sort((x, y) => x.date < y.date ? -1 : 1);
  }
  function fasts(d) { const r = [], t = d.tithi; if (t.sunrise === 11 || t.sunrise === 26) r.push('ekadashi'); if (t.pradosh === 13 || t.pradosh === 28) r.push('pradosh'); if (t.sunrise === 15) r.push('purnima'); if (t.sunrise === 30) r.push('amavasya'); if (t.night === 19) r.push('sankashti'); if (t.sunrise === 6) r.push('shashti'); if (t.nishita === 29) r.push('masikshiv'); return r; }
  function periods(from, n, o, test) {                              // spans when test(ms) holds
    const out = [], a = J.toUTC(from, '00:00', '+00:00'); let on = test(a), s = on ? a : 0;
    for (let x = a + 3600000 * 3; x <= a + n * DAY; x += 3600000 * 3) { const g = test(x); if (g !== on) { let lo = x - 3600000 * 3, hi = x; while (hi - lo > 1000) { const m = (lo + hi) / 2; test(m) === on ? lo = m : hi = m; } if (g) s = hi; else out.push({ start: s, end: hi }); on = g; } }
    if (on) out.push({ start: s, end: a + n * DAY }); return out;
  }
  const panchak = (from, n, o) => periods(from, n, o, ms => sid('Moon', ms, o) >= 300 - 20 / 3);
  const bhadra = (from, n, o) => periods(from, n, o, ms => { const k = Math.floor(mod(J.tropical('Moon', at(ms)) - J.tropical('Sun', at(ms)), 360) / 6); return k > 0 && k < 57 && k % 7 === 0; });

  const api = { VARGAS, ALLV, varga, sripati, placidus, kp, nat, tmp, comp, dignity, combust, ashtaka, shadbala, yogini, YG, YGL, chara, sadeSati, karakas, arudha, lalDasha, varsh, yogas, transit, upagraha: c => UPA(c.planets.Sun.lon), hora, choghadiya, muhurta, lagnas, days, festivals, fasts, panchak, bhadra, sid, P7, inHouse };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Feat = api;
})(typeof window !== 'undefined' ? window : globalThis);
