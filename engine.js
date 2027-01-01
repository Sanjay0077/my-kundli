/* Vedic astrology calculations. Needs the Astronomy Engine library (MIT) as global `Astronomy`.
   Planet positions come from that library; everything else is computed here. */
(function (root) {
  const A = root.Astronomy || require('astronomy-engine');
  const D = Math.PI / 180, DAY = 86400000;
  const mod = (x, n) => ((x % n) + n) % n;
  const r360 = x => mod(x, 360);

  const SIGNS = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'];
  const RASHI = ['Mesha', 'Vrishabha', 'Mithuna', 'Karka', 'Simha', 'Kanya', 'Tula', 'Vrishchika', 'Dhanu', 'Makara', 'Kumbha', 'Meena'];
  const NAK = ['Ashwini', 'Bharani', 'Krittika', 'Rohini', 'Mrigashira', 'Ardra', 'Punarvasu', 'Pushya', 'Ashlesha', 'Magha', 'Purva Phalguni', 'Uttara Phalguni', 'Hasta', 'Chitra', 'Swati', 'Vishakha', 'Anuradha', 'Jyeshtha', 'Mula', 'Purva Ashadha', 'Uttara Ashadha', 'Shravana', 'Dhanishta', 'Shatabhisha', 'Purva Bhadrapada', 'Uttara Bhadrapada', 'Revati'];
  const LORDS = ['Ketu', 'Venus', 'Sun', 'Moon', 'Mars', 'Rahu', 'Jupiter', 'Saturn', 'Mercury'];
  const YEARS = [7, 20, 6, 10, 7, 18, 16, 19, 17];
  const SIGN_LORD = ['Mars', 'Venus', 'Mercury', 'Moon', 'Sun', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Saturn', 'Jupiter'];
  const PLANETS = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn', 'Rahu', 'Ketu'];
  const TITHI = ['Pratipada', 'Dwitiya', 'Tritiya', 'Chaturthi', 'Panchami', 'Shashthi', 'Saptami', 'Ashtami', 'Navami', 'Dashami', 'Ekadashi', 'Dwadashi', 'Trayodashi', 'Chaturdashi'];
  const YOGA = ['Vishkambha', 'Priti', 'Ayushman', 'Saubhagya', 'Shobhana', 'Atiganda', 'Sukarma', 'Dhriti', 'Shula', 'Ganda', 'Vriddhi', 'Dhruva', 'Vyaghata', 'Harshana', 'Vajra', 'Siddhi', 'Vyatipata', 'Variyana', 'Parigha', 'Shiva', 'Siddha', 'Sadhya', 'Shubha', 'Shukla yoga', 'Brahma', 'Indra', 'Vaidhriti'];
  const KARANA = ['Bava', 'Balava', 'Kaulava', 'Taitila', 'Garaja', 'Vanija', 'Vishti (Bhadra)'];
  const VARA = ['Ravivara (Sunday)', 'Somavara (Monday)', 'Mangalavara (Tuesday)', 'Budhavara (Wednesday)', 'Guruvara (Thursday)', 'Shukravara (Friday)', 'Shanivara (Saturday)'];

  /* ---------- time zones ---------- */
  const fmts = {};
  function offsetMin(tz, ms) {
    const m = /^([+-])(\d{1,2})(?::?(\d{2}))?$/.exec(tz.trim());
    if (m) return (m[1] === '-' ? -1 : 1) * (+m[2] * 60 + +(m[3] || 0));
    const f = fmts[tz] || (fmts[tz] = new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', era: 'short', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' }));
    const p = {};
    for (const x of f.formatToParts(new Date(ms))) p[x.type] = x.value;
    return (Date.UTC(+p.year, p.month - 1, +p.day, +p.hour, +p.minute, +p.second) - Math.floor(ms / 1000) * 1000) / 60000;
  }
  function toUTC(date, time, tz) {
    const [y, mo, d] = date.split('-').map(Number), [h, mi, s] = time.split(':').map(Number);
    const local = Date.UTC(y, mo - 1, d, h, mi, s || 0);
    let u = local - offsetMin(tz, local) * 60000;
    u = local - offsetMin(tz, u) * 60000;
    return u;
  }

  /* ---------- positions ---------- */
  const T = t => (t.tt) / 36525;                                   // centuries from J2000
  const prec = c => (5028.796195 * c + 1.1054348 * c * c) / 3600;  // general precession, degrees
  const AYAN = {                                                   // [value, epoch JD]
    lahiri: [23.245524743, 2435553.5], raman: [21.01444, 2415020], kp: [22.363889, 2415020]
  };
  function ayanamsa(kind, t) {
    if (!AYAN[kind]) return -A.e_tilt(t).dpsi / 3600;      // Sayan: plain tropical, true equinox
    const [v, jd] = AYAN[kind];
    return v + prec(T(t)) - prec((jd - 2451545) / 36525);
  }
  function tropical(body, t) {                                     // mean equinox of date
    const nut = A.e_tilt(t).dpsi / 3600;
    const v = A.RotateVector(A.Rotation_EQJ_ECT(t), body === 'Moon' ? A.GeoMoon(t) : A.GeoVector(body, t, true));
    return r360(Math.atan2(v.y, v.x) / D - nut);
  }
  function node(t, kind) {
    const c = T(t);
    if (kind !== 'true') return r360(125.0445479 - 1934.1362891 * c + 0.0020754 * c * c + c ** 3 / 467441);
    const s = A.RotateState(A.Rotation_EQJ_ECT(t), A.GeoMoonState(t));
    const hx = s.y * s.vz - s.z * s.vy, hy = s.z * s.vx - s.x * s.vz;
    return r360(Math.atan2(hx, -hy) / D - A.e_tilt(t).dpsi / 3600);
  }
  function ascendant(t, lat, lon) {
    const e = A.e_tilt(t), th = (A.SiderealTime(t) * 15 + lon) * D, ob = e.tobl * D;
    return r360(Math.atan2(Math.cos(th), -(Math.sin(th) * Math.cos(ob) + Math.tan(lat * D) * Math.sin(ob))) / D - e.dpsi / 3600);
  }
  const navamsa = l => Math.floor(r360(l) * 9 / 30 + 1e-10) % 12;
  function place(l) {
    const n = Math.floor(l / (360 / 27)) % 27;
    return { lon: l, sign: Math.floor(l / 30) % 12, deg: l % 30, nak: n, pada: Math.floor((l % (360 / 27)) / (10 / 3)) + 1, nav: navamsa(l) };
  }

  /* p = {date, time, tz, lat, lon}; o = {ayan, node} */
  function chart(p, o) { return chartAt(toUTC(p.date, p.time, p.tz) - (+p.dst || 0) * 3600000, p, o); }
  /* Standard software uses shorter planet formulas. These are its known gaps, in arcseconds, measured on 80 sample charts
     and checked on 14 others: small lunar terms and the time correction are left out, and the Sun is an unperturbed orbit. */
  const LT = [[3, 0, -1, 0, -3.21], [2, 1, 1, 0, -2.92], [4, -1, -2, 0, 2.73], [0, 2, -1, 0, -2.57], [2, 2, -1, 0, -2.52], [2, 1, -2, 0, 2.49], [2, -1, 0, -2, 2.15], [4, 0, 1, 0, 1.98], [0, 0, 4, 0, 1.93], [4, -1, 0, 0, 1.87], [1, 0, -2, 0, -1.75], [2, 1, 0, -2, -1.44], [0, 0, 2, -2, -1.37], [1, 1, 1, 0, 1.26], [3, 0, -2, 0, -1.22], [4, 0, -3, 0, 1.19], [2, -1, 2, 0, 1.18], [0, 2, 1, 0, -1.16], [1, 1, -1, 0, 1.08], [2, 0, 3, 0, 1.06]];
  const HC = { Mercury: [-26.9, -9.8, -13.5, 6.8], Venus: [-2.4, -14.1, 4.9, 3.5], Mars: [9.6, 37.5, -44.4, -27.1], Jupiter: [6.4, -11.6, -100, 43.5] };
  /* the outer planets: a smooth gap fitted to 39 charts from 1925 to 2045, as [factor for the longitude terms, factor for the distance terms] */
  const OG = {Uranus: [143.32, 155.81, -386.48, -1064.52, -98.19, 243.59, 8.77, 15.5, -4.5, 30.3, -49.02, -1.93, 192.16, 384.43, 1078.51, 328.64, -252.47], Neptune: [-11.05, 269.69, -66.7, 78.92, -250.53, -16.78, 0.86, -31.71, -3.8, 290.2, -179.85, -61.5], Pluto: [-508.26, -426.11, 40.16, -152.9, -360.19, -15.77, -1.11, -28.35, -1.49]};
  function outerGap(b, t, e, ecl) {
    const T = t.tt / 36525, D = Math.PI / 180; if (T < -.76 || T > (b === 'Neptune' ? .32 : .462)) return 0;
    const h = ecl(A.HelioVector(b, t)), g = h.map((v, i) => v - e[i]), L = Math.atan2(h[1], h[0]), G = Math.atan2(g[1], g[0]), r = Math.hypot(h[0], h[1]) / Math.hypot(g[0], g[1]), k = r * Math.cos(G - L), s = r * Math.sin(L - G), a = (50.08 + 1222.114 * T) * D - L, j = (34.35 + 3034.906 * T) * D - L, { sin, cos } = Math;
    const P = [1, T, T * T], l = [sin(L), cos(L)], sl = [sin(a), cos(a)], jl = [sin(j), cos(j)], [x, y] = { Uranus: [[...P, T ** 3, ...l, sin(2 * L), cos(2 * L), ...sl, ...jl], [...P, ...l]], Neptune: [[...P, ...l, ...sl, ...jl], P], Pluto: [[...P, ...l, ...sl, ...jl], []] }[b];
    return [...x.map(v => v * k), ...y.map(v => v * s)].reduce((m, v, i) => m + v * OG[b][i], 0);
  }
  function softGap(t) {
    const T = t.tt / 36525, q = x => x * Math.PI / 180, sin = Math.sin, cos = Math.cos, D = q(297.8501921 + 445267.1114034 * T), M = q(357.5291092 + 35999.0502909 * T), m = q(134.9633964 + 477198.8675055 * T), F = q(93.272095 + 483202.0175233 * T), V = q(181.98 + 58517.816 * T), Ju = q(34.35 + 3034.906 * T), E = q(100.466 + 35999.373 * T);
    const lag = (t.tt - t.ut) * 86400 * .549, g = { Asc: -24, Rahu: -13, Ketu: -13, Saturn: -6 };
    g.Moon = 23.2 + 6.31 * T - lag - LT.reduce((a, [d, s, l, f, c]) => a + c * sin(d * D + s * M + l * m + f * F), 0) - 14.25 * sin(q(119.75 + 131.849 * T)) + 6.35 * sin(2 * F) - 3.25 * sin(2 * D - 2 * F) - 2.1 * sin(2 * m) - 1.97 * sin(2 * D + M) - 1.49 * sin(2 * M);
    const dS = 10.2 - 6.2 * sin(D) + 7.3 * sin(E - Ju) - .6 * cos(E - Ju) + 4.5 * sin(E - V) - 5.3 * sin(2 * (E - V)) - 2.5 * sin(2 * (E - Ju)) - 1.5 * sin(3 * (E - V)) + .8 * sin(E - 2 * Ju) - .6 * cos(E - 2 * Ju) - 1.8 * cos(3 * E - 2 * V) - .8 * sin(3 * E - 2 * V);
    const ecl = v => { const k = q(23.4392911), y = v.y * cos(k) + v.z * sin(k); return [Math.atan2(y, v.x) / Math.PI * 180, Math.hypot(v.x, v.y, v.z)]; }, dif = (a, b) => (mod(a - b + 180, 360) - 180) * 3600, e = A.HelioVector('Earth', t), sun = ecl({ x: -e.x, y: -e.y, z: -e.z });
    g.Sun = dif(sun[0], ecl(A.GeoVector('Sun', t, true))[0]) + dS + 2;
    for (const b in HC) { const h = A.HelioVector(b, t), pl = ecl(h), ge = ecl({ x: h.x - e.x, y: h.y - e.y, z: h.z - e.z }), w = sun[1] / ge[1] * cos(q(ge[0] - sun[0])), k = pl[1] / ge[1] * cos(q(ge[0] - pl[0])), c = HC[b]; g[b] = dif(ge[0], ecl(A.GeoVector(b, t, true))[0]) + w * dS + k * (c[0] + c[1] * T + c[2] * sin(q(pl[0])) + c[3] * cos(q(pl[0]))) + 2; }
    const flat = v => [v.x, v.y * cos(q(23.4392911)) + v.z * sin(q(23.4392911))], E0 = flat(e); for (const b of ['Uranus', 'Neptune', 'Pluto']) g[b] = outerGap(b, t, E0, flat);
    return g;
  }
  function chartAt(ms, p, o) {
    const t = A.MakeTime(new Date(ms)), t2 = t.AddDays(0.02);
    const ay = ayanamsa(o.ayan, t), out = {}, gap = o.calc !== 'classic' ? softGap(t) : {}, G = b => (gap[b] || 0) / 3600;
    for (const b of PLANETS.slice(0, 7)) {
      const a = tropical(b, t), z = tropical(b, t2);
      out[b] = place(r360(a - ay + G(b)));
      out[b].retro = mod(z - a + 180, 360) - 180 < 0;
    }
    const nd = r360(node(t, o.node) - ay + G('Rahu'));
    out.Rahu = place(nd); out.Ketu = place(r360(nd + 180));
    out.Rahu.retro = out.Ketu.retro = true;
    const asc = place(r360(ascendant(t, p.lat, p.lon) - ay + G('Asc')));
    for (const b of PLANETS) out[b].house = mod(out[b].sign - asc.sign, 12) + 1;
    const outer = {};
    for (const b of ['Uranus', 'Neptune', 'Pluto']) { const a = tropical(b, t); outer[b] = place(r360(a - ay + G(b))); outer[b].retro = mod(tropical(b, t2) - a + 180, 360) < 180; outer[b].house = mod(outer[b].sign - asc.sign, 12) + 1; }
    /* the Vedic day runs from sunrise to sunrise */
    const obs = new A.Observer(p.lat, p.lon, 0), ev = (dir, from) => { const r = A.SearchRiseSet('Sun', obs, dir, A.MakeTime(new Date(from)), 1.1); return r ? r.date.getTime() : from + DAY / 2; };
    let rise = ev(1, ms - 1.02 * DAY); for (let x = ev(1, rise + 60000); x <= ms; x = ev(1, x + 60000)) rise = x;
    const set = ev(-1, rise), next = ev(1, set), day = { rise, set, next }, wd = new Date(rise + offsetMin(p.tz, rise) * 60000).getUTCDay();
    return { ms, ayan: ay, outer, day, wd, asc, planets: out, dasha: o.calc !== 'classic' ? softDasha(dasha(out.Moon.lon, ms), ms, p.tz) : dasha(out.Moon.lon, ms), birth: limbs(t, o) };
  }

  /* ---------- Vimshottari ---------- */
  const YR = 365.25 * DAY;
  function sub(lord, start, years) {                               // nine sub-periods of a period
    let s = start;
    return LORDS.map((_, i) => {
      const k = (lord + i) % 9, y = years * YEARS[k] / 120, x = { lord: k, name: LORDS[k], start: s, end: s + y * YR, years: y };
      s = x.end; return x;
    });
  }
  /* Standard software adds the balance to the birth date in years, 30-day months and days, then counts whole calendar years. */
  function softDasha(list, ms, tz) {
    const off = offsetMin(tz, ms) * 60000, b = new Date(ms + off), bal = (list[0].end - ms) / YR * 360, k = Math.floor(bal + .7); let d = b.getUTCDate() + k % 30, m = b.getUTCMonth() + Math.floor(k / 30); if (d > 30) { d -= 30; m++; }
    let y = b.getUTCFullYear() + Math.floor(m / 12); m = mod(m, 12); const at = y => Date.UTC(y, m, Math.min(d, new Date(Date.UTC(y, m + 1, 0)).getUTCDate()), 12) - off;
    list.forEach((x, i) => { if (i) { x.start = list[i - 1].end; y += x.years; } x.end = at(y); if (!i) x.start = x.end - x.years * YR; }); list.balance = [Math.floor(bal / 360), Math.floor(bal % 360 / 30), Math.floor(bal % 30)]; return list;
  }
  function dasha(moon, ms) {
    const w = 360 / 27, n = Math.floor(moon / w) % 27, done = (moon % w) / w, L = n % 9;
    let s = ms - done * YEARS[L] * YR;
    return LORDS.map((_, i) => {
      const k = (L + i) % 9, x = { lord: k, name: LORDS[k], start: s, end: s + YEARS[k] * YR, years: YEARS[k] };
      s = x.end; return x;
    });
  }

  /* ---------- Panchang ---------- */
  const tithiName = i => (i < 15 ? 'Shukla ' : 'Krishna ') + (i % 15 === 14 ? (i < 15 ? 'Purnima' : 'Amavasya') : TITHI[i % 15]);
  const karanaName = i => i === 0 ? 'Kimstughna' : i > 56 ? ['Shakuni', 'Chatushpada', 'Naga'][i - 57] : KARANA[(i - 1) % 7];
  const ANGLE = {
    tithi: [(t) => tropical('Moon', t) - tropical('Sun', t), 12, tithiName],
    karana: [(t) => tropical('Moon', t) - tropical('Sun', t), 6, karanaName],
    nakshatra: [(t, o) => tropical('Moon', t) - ayanamsa(o.ayan, t), 360 / 27, i => NAK[i]],
    yoga: [(t, o) => tropical('Moon', t) + tropical('Sun', t) - 2 * ayanamsa(o.ayan, t), 360 / 27, i => YOGA[i]]
  };
  function limbs(t, o) {
    const r = {};
    for (const k in ANGLE) { const [f, w, n] = ANGLE[k]; r[k] = n(Math.floor(r360(f(t, o)) / w)); }
    return r;
  }
  function spans(k, a, b, o) {                                     // every limb between two instants
    const [f, w, name] = ANGLE[k], at = ms => r360(f(A.MakeTime(new Date(ms)), o)), res = [];
    let s = a;
    for (let g = 0; g < 6 && s < b; g++) {
      const i = Math.floor(at(s) / w), goal = (i + 1) * w, left = ms => mod(goal - at(ms) + 180, 360) - 180;
      let lo = s, hi = s + 2 * 3600000;
      while (left(hi) > 0) { lo = hi; hi += 2 * 3600000; }
      while (hi - lo > 500) { const m = (lo + hi) / 2; left(m) > 0 ? lo = m : hi = m; }
      res.push({ name: name(i), end: hi }); s = hi + 1000;
    }
    return res;
  }
  function panchang(date, p, o) {
    const obs = new A.Observer(p.lat, p.lon, 0), day0 = toUTC(date, '00:00', p.tz);
    const ev = (b, dir, from) => { const r = A.SearchRiseSet(b, obs, dir, A.MakeTime(new Date(from)), 1.1); return r && r.date.getTime(); };
    const rise = ev('Sun', 1, day0), set = rise && ev('Sun', -1, rise), next = set && ev('Sun', 1, set);
    if (!next) return null;
    const [y, m, d] = date.split('-').map(Number), wd = new Date(Date.UTC(y, m - 1, d)).getUTCDay(), e = (set - rise) / 8;
    const part = a => [rise + (a[wd] - 1) * e, rise + a[wd] * e], mid = (rise + set) / 2, mu = (set - rise) / 30;
    const r = { vara: VARA[wd], rise, set, next, moonrise: ev('Moon', 1, day0), moonset: ev('Moon', -1, day0),
      rahu: part([8, 2, 7, 5, 6, 4, 3]), yama: part([5, 4, 3, 2, 1, 7, 6]), gulika: part([7, 6, 5, 4, 3, 2, 1]), abhijit: [mid - mu, mid + mu] };
    for (const k in ANGLE) r[k] = spans(k, rise, next, o);
    const t = A.MakeTime(new Date(rise));
    r.sunSign = Math.floor(r360(tropical('Sun', t) - ayanamsa(o.ayan, t)) / 30);
    r.moonSign = Math.floor(r360(tropical('Moon', t) - ayanamsa(o.ayan, t)) / 30);
    return r;
  }

  /* ---------- Guna Milan (36 points) ---------- */
  const VARNA = [2, 1, 0, 3, 2, 1, 0, 3, 2, 1, 0, 3], VARNA_N = ['Shudra', 'Vaishya', 'Kshatriya', 'Brahmin'];
  const VASHYA_N = ['Chatushpada', 'Manava', 'Jalachara', 'Vanachara', 'Keeta'];
  const VASHYA = [[2, 1, 1, 0, 1], [1, 2, .5, 0, 0], [1, .5, 2, 1, 1], [.5, 0, 1, 2, 0], [1, 1, 1, 0, 2]];
  const YONI_N = ['Horse', 'Elephant', 'Sheep', 'Serpent', 'Dog', 'Cat', 'Rat', 'Cow', 'Buffalo', 'Tiger', 'Deer', 'Monkey', 'Mongoose', 'Lion'];
  const YONI_OF = [0, 1, 2, 3, 3, 4, 5, 2, 5, 6, 6, 7, 8, 9, 8, 9, 10, 10, 4, 11, 12, 11, 13, 0, 13, 7, 1];
  const YONI = ['42322333013221', '24322333313220', '33422333313021', '22242112222102', '22224122220222', '33311403323222', '33312043322212', '33322334313221', '03322333413221', '11122220141222', '33320333114221', '22012222222422', '22202212222242', '10122211113224'];
  const GANA_N = ['Deva', 'Manushya', 'Rakshasa'], GANA_OF = [0, 1, 2, 1, 0, 1, 0, 0, 2, 2, 1, 1, 0, 2, 0, 2, 0, 2, 2, 1, 1, 0, 2, 2, 1, 1, 0];
  const GANA = [[6, 6, 0], [5, 6, 0], [1, 0, 6]];                   // [groom][bride]
  const NADI_N = ['Adi', 'Madhya', 'Antya'], NADI = [0, 1, 2, 2, 1, 0];
  const REL = { Sun: ['Moon Mars Jupiter', 'Venus Saturn'], Moon: ['Sun Mercury', ''], Mars: ['Sun Moon Jupiter', 'Mercury'], Mercury: ['Sun Venus', 'Moon'], Jupiter: ['Sun Moon Mars', 'Mercury Venus'], Venus: ['Mercury Saturn', 'Sun Moon'], Saturn: ['Mercury Venus', 'Sun Moon Mars'] };
  const rel = (a, b) => a === b || REL[a][0].includes(b) ? 2 : REL[a][1].includes(b) ? 0 : 1;
  const vashya = m => [0, 0, 1, 2, 3, 1, 1, 4, m.deg < 15 ? 1 : 0, m.deg < 15 ? 0 : 2, 1, 2][m.sign];
  function match(boy, girl) {
    const b = boy.planets.Moon, g = girl.planets.Moon, rows = [];
    const add = (name, max, got, x, y, about) => rows.push({ name, max, got, boy: x, girl: y, about });
    add('Varna', 1, VARNA[b.sign] >= VARNA[g.sign] ? 1 : 0, VARNA_N[VARNA[b.sign]], VARNA_N[VARNA[g.sign]], 'Outlook');
    add('Vashya', 2, VASHYA[vashya(b)][vashya(g)], VASHYA_N[vashya(b)], VASHYA_N[vashya(g)], 'Mutual influence');
    const tara = (x, y) => [3, 5, 7].includes((mod(y - x, 27) + 1) % 9) ? 0 : 1.5;
    add('Tara', 3, tara(g.nak, b.nak) + tara(b.nak, g.nak), NAK[b.nak], NAK[g.nak], 'Wellbeing');
    add('Yoni', 4, +YONI[YONI_OF[b.nak]][YONI_OF[g.nak]], YONI_N[YONI_OF[b.nak]], YONI_N[YONI_OF[g.nak]], 'Physical affinity');
    const lb = SIGN_LORD[b.sign], lg = SIGN_LORD[g.sign], s = [rel(lb, lg), rel(lg, lb)].sort().join('');
    add('Graha Maitri', 5, { '22': 5, '12': 4, '11': 3, '02': 1, '01': .5, '00': 0 }[s], lb, lg, 'Friendship');
    add('Gana', 6, GANA[GANA_OF[b.nak]][GANA_OF[g.nak]], GANA_N[GANA_OF[b.nak]], GANA_N[GANA_OF[g.nak]], 'Temperament');
    const dist = mod(g.sign - b.sign, 12);
    add('Bhakoot', 7, [1, 11, 4, 8, 5, 7].includes(dist) ? 0 : 7, RASHI[b.sign], RASHI[g.sign], 'Family life');
    add('Nadi', 8, NADI[b.nak % 6] === NADI[g.nak % 6] ? 0 : 8, NADI_N[NADI[b.nak % 6]], NADI_N[NADI[g.nak % 6]], 'Health and children');
    return { rows, total: rows.reduce((a, r) => a + r.got, 0) };
  }
  function mangal(c) {
    const bad = [1, 2, 4, 7, 8, 12], m = c.planets.Mars, fromMoon = mod(m.sign - c.planets.Moon.sign, 12) + 1;
    return { lagna: m.house, moon: fromMoon, byLagna: bad.includes(m.house), byMoon: bad.includes(fromMoon) };
  }

  const api = { A, r360, ayanamsa, tropical, node, ascendant, spans, tithiName, karanaName, place, offsetAt: offsetMin, VARNA, VARNA_N, YONI_N, YONI_OF, GANA_N, GANA_OF, NADI_N, NADI, VASHYA_N, vashya, REL, TITHI, YOGA, KARANA, VARA, YEARS, SIGNS, RASHI, NAK, LORDS, PLANETS, SIGN_LORD, YONI, chart, chartAt, sub, panchang, match, mangal, offsetMin, toUTC, mod };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Jyotish = api;
})(typeof window !== 'undefined' ? window : globalThis);
