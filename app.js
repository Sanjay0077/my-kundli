/* The screens. */
{
const J = window.Jyotish, Ft = window.Feat, K = window.K, T = K.T, $ = i => document.getElementById(i), esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const load = (k, d) => { try { return JSON.parse(localStorage.getItem('kundli.' + k)) ?? d; } catch { return d; } }, save = (k, v) => { try { localStorage.setItem('kundli.' + k, JSON.stringify(v)); } catch {} };
/* planet colours: for the light theme, for the dark theme */
const HUE = { Lagna: 'var(--c9)', Sun: 'var(--c10)', Moon: 'var(--c11)', Mars: 'var(--c12)', Mercury: 'var(--c13)', Jupiter: 'var(--c14)', Venus: 'var(--c15)', Saturn: 'var(--c16)', Rahu: 'var(--c17)', Ketu: 'var(--c18)', Uranus: 'var(--c19)', Neptune: 'var(--c20)', Pluto: 'var(--c21)', good: 'var(--c13)', bad: 'var(--c12)', mix: 'var(--c20)', cusp: 'var(--ss)' };
const nowD = new Date(), today = `${nowD.getFullYear()}-${K.two(nowD.getMonth() + 1)}-${K.two(nowD.getDate())}`, DEL = { place: 'Delhi, India', lat: 28.65, lon: 77.23, tz: 'Asia/Kolkata' };
const SAMPLE = { '': { name: 'Independent India (sample)', date: '1947-08-15', time: '00:00', ...DEL }, b: { name: 'Sample groom', date: '1994-11-08', time: '06:45', ...DEL }, g: { name: 'Sample bride', date: '1996-02-21', time: '18:20', ...DEL }, p: { date: today, ...DEL } };
const set = { ayan: 'lahiri', node: 'mean', style: 'south', lang: 'ta', calc: 'soft', theme: 'auto', ...load('settings', {}) }, opt = () => ({ ayan: set.ayan, node: set.node, calc: set.calc });
let cities = [], saved = load('saved', []), vals = {}, cur, view = 'D1', sel = 1, tool = 'day', rp = 'Daily', sign = null, age = null, chat = [], busy = false, made = false;
const FK = ['', 'b', 'g', 'p'], id = (k, n) => n + (k && '-' + k), NM = ['name', 'date', 'time', 'place', 'lat', 'lon', 'tz', 'sex', 'wed', 'job', 'kpn', 'dst'];
const WED = ['Single', 'Married', 'Divorced', 'In a relationship', 'Complicated', 'Widowed'], JOB = ['Student', 'Business person', 'Employee', 'Retired', 'Homemaker'];
const geo = p => { const f = (v, a, b) => { const m = Math.round(Math.abs(v) * 60); return `${Math.floor(m / 60)}${v < 0 ? b : a}${K.two(m % 60)}`; }; return `${f(p.lat, 'N', 'S')}, ${f(p.lon, 'E', 'W')}`; };
document.querySelectorAll('[data-t]').forEach(e => e.dataset.t ||= e.textContent);

/* ---------- forms ---------- */
function build(k) {
  const q = n => id(k, n), fo = $(id(k, 'form')), who = k !== 'p', L = (n, t, x) => `<label for="${q(n)}">${T(t)}</label><input id="${q(n)}" ${x}>`;
  fo.innerHTML = (who && k ? `<div class="f" ${saved.length ? '' : 'hidden'}><label for="${q('saved')}">${T('Saved kundlis')}</label><select id="${q('saved')}"><option value="">${T('Choose')}</option>${saved.map((p, i) => `<option value="${i}">${esc(p.name)}</option>`).join('')}</select></div>` : '') + (who ? `<div class="f">${L('name', 'Name', 'maxlength="60"')}</div>` : '')
    + `<div${who ? '' : ' class="f"'}>${L('date', who ? 'Birth date' : 'Date', 'type="date" min="1800-01-01" max="2199-12-31"')}</div>` + (who ? `<div>${L('time', 'Birth time', 'type="time" step="1"')}</div>` : '')
    + `<div class="f pl">${L('place', who ? 'Birth place' : 'Place', `placeholder="${esc(T('Type a city and pick it'))}"`)}<div class="opts" id="${q('opts')}" hidden></div></div><details class="f"><summary>${T('Coordinates and time zone')}</summary><div class="form"><div>${L('lat', 'Latitude', '')}</div><div>${L('lon', 'Longitude', '')}</div><div class="f">${L('tz', 'Time zone', 'placeholder="Asia/Kolkata / +05:30"')}</div></div></details><p class="err" id="${q('err')}" role="alert" hidden></p>`
    + (k === '' ? `<div class="f"><label id="sexl">${T('Gender')}</label><input type="hidden" id="sex"><div class="sg" role="group" aria-labelledby="sexl" id="sexb">${['Male', 'Female', 'Other'].map(x => `<button type="button" data-x="${x}" aria-pressed="${vals[k].sex === x}">${T(x)}</button>`).join('')}</div></div>`
      + [['wed', 'Marital status', WED], ['job', 'Occupation', JOB]].map(([n, t, a]) => `<div><label for="${n}">${T(t)}</label><select id="${n}"><option value="">${T('Not given')}</option>${(vals[k][n] && !a.includes(vals[k][n]) ? [...a, vals[k][n]] : a).map(x => `<option value="${esc(x)}">${esc(T(x))}</option>`).join('')}</select></div>`).join('')
      + `<details class="f"><summary>${T('Type or paste birth details')}</summary><textarea id="paste" rows="2" aria-label="${T('Type or paste birth details')}" placeholder="${esc(T('Example: Kumar, 15-08-1990, 10:30 am, Madurai'))}"></textarea><button type="button" id="parse" style="margin-top:8px">${T('Fill the form')}</button></details>
      <details class="f" ${vals[k].kpn || +vals[k].dst ? 'open' : ''}><summary>${T('Other calculation options')}</summary><div class="form"><div class="f">${L('kpn', 'KP horary number', 'inputmode="numeric" maxlength="3" placeholder="1-249"')}</div><div class="f"><label for="ayan2">${T('Ayanamsa')}</label><select id="ayan2">${$('ayan').innerHTML}</select></div><div class="f"><label for="dst">${T('DST')}</label><select id="dst">${[0, .5, 1, 2].map(x => `<option value="${x}">${x}</option>`).join('')}</select></div></div></details>
      <label class="ck f"><input type="checkbox" id="keep" ${set.keep === false ? '' : 'checked'}>${T('Save')}</label><div class="f row"><button class="go">${T('Make kundli')}</button></div>` : '');
  for (const n of NM) if ($(q(n))) $(q(n)).value = vals[k][n] ?? ''; if (k === '') { $('dst').value = vals[k].dst || '0'; $('ayan2').value = set.ayan; $('sexb').onclick = e => { const b = e.target.closest('button'); if (!b) return; $('sex').value = b.dataset.x; $('sexb').querySelectorAll('button').forEach(a => a.setAttribute('aria-pressed', a === b)); touch(k); }; }
  const place = $(q('place')), opts = $(q('opts')); let hits = [];
  const pick = c => { place.value = c.n; $(q('lat')).value = c.a; $(q('lon')).value = c.o; $(q('tz')).value = c.z; opts.hidden = true; touch(k); };
  place.oninput = () => {
    for (const a of ['lat', 'lon', 'tz']) $(q(a)).value = ''; const s = place.value.trim(); hits = window.Places.find(s);
    opts.innerHTML = hits.map((c, i) => `<button type="button" data-i="${i}">${esc([window.Places.own(c, s), c.n].filter(Boolean).join(' · '))}</button>`).join('') || `<p class="small" style="padding:10px;margin:0">${T('No match. Enter coordinates below.')}</p>`; opts.hidden = !hits.length && s.length < 2;
  };
  place.onkeydown = e => { if (e.key === 'Enter' && !opts.hidden && hits[0]) { e.preventDefault(); pick(hits[0]); } if (e.key === 'Escape') opts.hidden = true; };
  place.onblur = () => setTimeout(() => { if (!place.parentNode.contains(document.activeElement)) opts.hidden = true; }, 250);
  opts.onclick = e => { const b = e.target.closest('button'); if (b) pick(hits[b.dataset.i]); };
  fo.onchange = e => { if (e.target.id === 'keep') { set.keep = e.target.checked; save('settings', set); return; } if (e.target.id === 'ayan2') { $('ayan').value = e.target.value; $('ayan').onchange(); return; } if (e.target.id === 'paste' || e.target === place && !$(q('lat')).value) return; if (e.target.id === q('saved')) { const p = saved[e.target.value]; if (p) for (const n of NM) if ($(q(n))) $(q(n)).value = p[n] ?? ''; } touch(k); };
  fo.onsubmit = e => { e.preventDefault(); if (k) { run(k); return; } if (!run('')) { $('err').scrollIntoView({ block: 'center' }); return; } made = true; save('last', cur.p); remember(cur.p, $('keep').checked); location.hash = 'kundli'; show(); };
}
/* the birth form is the first page: it only keeps what is typed, and calculates on submit */
function touch(k) { if (k) run(k); else for (const n of NM) vals[''][n] = $(n)?.value ?? ''; }
function read(k) {
  const g = n => $(id(k, n))?.value.trim() ?? '', p = { name: g('name') || T('Kundli'), date: g('date'), time: g('time') || '00:00', place: g('place'), lat: parseFloat(g('lat')), lon: parseFloat(g('lon')), tz: g('tz') }, er = $(id(k, 'err')); let m = '';
  for (const n of NM) vals[k][n] = g(n); if (k === '') Object.assign(p, { sex: g('sex'), wed: g('wed'), job: g('job'), kpn: +g('kpn') >= 1 && +g('kpn') <= 249 ? Math.floor(+g('kpn')) : '', dst: +g('dst') || 0 });
  if (!/^\d{4}-\d\d-\d\d$/.test(p.date) || p.date < '1800' || p.date > '2200' || k !== 'p' && !g('time')) m = 'Check the date, time and place.';
  else if (!(Math.abs(p.lat) <= 65) || !(Math.abs(p.lon) <= 180)) m = 'Pick a place from the list, or enter its coordinates.'; else try { J.offsetMin(p.tz, 0); } catch { m = 'Check the date, time and place.'; }
  er.textContent = T(m); er.hidden = !m; return m ? null : p;
}

/* ---------- drawing blocks ---------- */
const svg = (ch, live, big) => { const g = K.geometry(ch, set.style, big); return `<svg viewBox="0 0 400 400" ${big ? 'aria-hidden="true"' : `role="${live ? 'group' : 'img'}" aria-label="${esc(ch.title)}"`}>` + g.cells.map(c => `<polygon class="hs${c.house === 1 && !ch.houses ? ' lg' : ''}${live && c.house === sel ? ' on' : ''}" points="${c.pts}"${live ? ` data-h="${c.house}" tabindex="0" role="button" aria-label="${T('House')} ${c.house}, ${K.sg(c.sign)}"` : ''}/>`).join('') + g.texts.map(t => `<text x="${t.x}" y="${t.y}" font-size="${t.size}" style="fill:var(--c22)">${t.label ? esc(t.label) : t.parts.map(a => `<tspan style="fill:${HUE[a.n] || 'var(--si)'}">${esc(a.s)}</tspan>`).join(' ')}</text>`).join('') + g.mid.map(m => `<text x="200" y="${m.y}" font-size="${m.size}" style="fill:var(--si)">${esc(m.s)}</text>`).join('') + '</svg>'; };
const pics = {}, pic = n => pics[n] ||= K.icon(n).toDataURL();
const row = (r, i) => `<tr class="${r.now ? 'now' : ''}">${r.map((v, j) => j ? `<td>${esc(v)}</td>` : `<th class="name" scope="row">${esc(v)}</th>`).join('')}</tr>`;
const html = b => b.t === 'h' ? `<h3 class="gap">${esc(b.s)}</h3>` : b.t === 'p' ? `<p>${esc(b.s)}</p>`
  : b.t === 'kv' ? `<div class="card">${b.title ? `<h3>${esc(b.title)}</h3>` : ''}<table class="kv"><tbody>${b.rows.map(row).join('')}</tbody></table></div>`
  : b.t === 'table' ? `<div class="card">${b.title ? `<h3>${esc(b.title)}</h3>` : ''}<div class="scroll" tabindex="0"><table class="${b.wide || b.head.length > 4 ? 'wide' : ''}"><thead><tr>${b.head.map((h, i) => `<th${i ? '' : ' class="name"'}>${esc(h)}</th>`).join('')}</tr></thead><tbody>${b.rows.map(row).join('')}</tbody></table></div></div>`
  : b.t === 'break' ? '' : b.t === 'panel' ? `<div class="card panel">${typeof b.icon === 'number' ? `<i aria-hidden="true">${String.fromCodePoint(0x2648 + b.icon)}\uFE0E</i>` : `<img alt="" src="${pic(b.icon)}">`}<h3>${esc(b.title)}</h3><p>${esc(K.caps(b.text)).replace(/\u2060(.*)\n/g, '<b class="lb">$1</b>')}</p>${b.chips ? `<div class="chipr">${b.chips.map(a => `<span>${esc(a[1])}: <b>${esc(a[0])}</b></span>`).join('')}</div>` : ''}</div>`
  : b.t === 'info' ? `<div class="card">${b.title ? `<h3>${esc(b.title)}</h3>` : ''}<div class="info">${b.items.map(a => `<div><b>${esc(a[1])}</b><span>${esc(a[0])}</span></div>`).join('')}</div></div>`
  : b.t === 'bodies' ? `<div class="bod">${b.items.map(a => `<div><img alt="" src="${pic(a.n)}"><b>${T(a.n)}</b><span>${esc(a.a)}</span><span>${esc(a.b)}</span></div>`).join('')}</div>`
  : b.t === 'charts' ? `<div class="charts">${b.items.map(c => `<figure><figcaption>${esc(c.title)}</figcaption>${svg(c)}</figure>`).join('')}</div>`
  : `<div class="cards">${b.items.map(c => `<details ${c.now ? 'open class="now"' : ''}><summary><b>${esc(c.title)}</b><span>${esc(c.sub)}</span></summary>${c.rows.map(r => `<div class="leaf${r[2] ? ' now' : ''}"><span>${esc(r[0])}</span><span>${esc(r[1])}</span></div>`).join('')}</details>`).join('')}</div>`;

/* ---------- kundli ---------- */
const noteKey = () => `${cur.p.name}|${cur.p.date}|${cur.p.time}`;
function parse() {                                                 // free text: name, d-m-y, time, place
  const s = $('paste').value, d = /(\d{1,2})[-\/. ](\d{1,2}|[a-z]{3,9})[-\/. ,]+(\d{4})/i.exec(s), t = /(\d{1,2})[:.](\d{2})(?::(\d{2}))?\s*(am|pm)?/i.exec(d ? s.replace(d[0], ' ') : s), er = $('err');
  const m = d && (/\d/.test(d[2]) ? +d[2] : ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'].indexOf(d[2].slice(0, 3).toLowerCase()) + 1);
  if (!d || !t || m < 1 || m > 12 || +d[1] > 31 || +t[1] > 23) { er.textContent = T('Could not read the date and time. Use day-month-year.'); er.hidden = false; return; }
  let h = +t[1]; if (t[4]) h = h % 12 + (/pm/i.test(t[4]) ? 12 : 0);
  $('date').value = `${d[3]}-${K.two(m)}-${K.two(+d[1])}`; $('time').value = `${K.two(h)}:${t[2]}${t[3] ? ':' + t[3] : ''}`;
  const gx = /(^|[\s,;])(female|male|பெண்|ஆண்|महिला|पुरुष|स्त्री|స్త్రీ|పురుషుడు)(?=$|[\s,;.])/i.exec(s); if (gx) { const f = /female|பெண்|महिला|स्त्री|స్త్రీ/i.test(gx[2]); $('sexb').querySelector(`[data-x=${f ? 'Female' : 'Male'}]`).click(); }
  const rest = (gx ? s.replace(gx[2], ',') : s).replace(d[0], ',').replace(t[0], ',').split(/[,\n;]+/).map(x => x.replace(/^\s*(name|dob|date of birth|time|tob|place|pob|born( in| at)?)\s*[:\-]?\s*/i, '').trim()).filter(Boolean); let c;
  for (const w of [...rest].reverse()) { c = cities.find(c => c.n.toLowerCase().startsWith(w.toLowerCase() + ',') || c.k?.toLowerCase() === w.toLowerCase()) || (/[^\x00-\u024f]/.test(w) ? window.Places.sure(w) : null); if (c) { rest.splice(rest.indexOf(w), 1); break; } }
  if (rest[0]) $('name').value = rest[0].slice(0, 60); $('place').value = c ? c.n : ''; for (const [a, v] of [['lat', c?.a], ['lon', c?.o], ['tz', c?.z]]) $(a).value = v ?? ''; touch(''); er.textContent = c ? '' : T('Pick a place from the list, or enter its coordinates.'); er.hidden = !!c;
}
const secs = () => K.sections({ ...cur, o: opt(), age });
function home() {
  const { p, c } = cur, P = c.planets, t = Date.now(), ma = c.dasha.find(d => d.start <= t && t < d.end), an = ma && J.sub(ma.lord, ma.start, ma.years).find(d => d.start <= t && t < d.end);
  const ch = K.chartOf(c, view === 'MO' ? 'moon' : view === 'D9' ? 9 : 1), z = (ch.first + sel - 1) % 12, in9 = ch.at[z].map(a => a.n), [h, m, s] = p.time.split(':').map(Number);
  $('who').textContent = p.name; $('born').textContent = `${K.dateText(p.date)}, ${K.h12(h, m, s)}, ${p.place} (${geo(p)})`;
  $('key').innerHTML = [['Lagna', K.sg(c.asc.sign)], ['Moon sign', K.sg(P.Moon.sign)], ['Nakshatra', `${K.nk(P.Moon.nak)} ${P.Moon.pada}`]].map(([a, b]) => `<div><dt>${T(a)}</dt><dd>${b}</dd></div>`).join('');
  $('run').innerHTML = ma ? `<span class="small">${T('Running dasha')}</span><b>${T(ma.name)} › ${T(an.name)}</b><div class="pg"><i style="width:${(t - ma.start) / (ma.end - ma.start) * 100}%"></i></div><span class="small">${K.day(ma.start, p.tz)} – ${K.day(ma.end, p.tz)}</span>` : T('Vimshottari dasha');
  $('which').innerHTML = [['D1', 'Lagna'], ['MO', 'Moon'], ['D9', 'Navamsa']].map(([k, n]) => `<button type="button" data-k="${k}" aria-pressed="${k === view}">${T(n)}</button>`).join('');
  $('chart').innerHTML = svg(ch, true);
  $('house').innerHTML = `<b>${T('House')} ${sel}: ${K.sg(z)}</b> (${T('lord')}: ${T(J.SIGN_LORD[z])})<br>${in9.length ? in9.map(T).join(', ') : T('No planets')}<br><span class="small">${T('H' + sel)}. ${T('Tap any house.')}</span>`;
  if (document.activeElement !== $('note')) $('note').value = load('notes', {})[noteKey()] || '';
}
/* every chart of the kundli, small; a tap shows it large */
let all = [], at = 0;
function wall() {
  const g = secs().wall(); all = g.flatMap(a => a[1]); let i = 0;
  $('wall').innerHTML = `<h3 style="font-size:22px;margin-bottom:4px">${T('All charts')} (${all.length})</h3><p class="small">${T('Tap a chart to see it large.')}</p>` + g.map(([n, a]) => `<h3 class="gap">${T(n)}</h3><div class="thumbs">${a.map(c => `<button type="button" data-i="${i++}">${svg(c, false, true)}<span>${esc(c.title)}</span></button>`).join('')}</div>`).join('');
}
function zoom(i) { at = (i + all.length) % all.length; $('sh4').textContent = all[at].title; $('zc').innerHTML = svg(all[at]); $('zi').textContent = `${at + 1} / ${all.length}`; }
/* One row of tabs on the kundli page. A tab with several sections shows them as headings; one opens at a time. */
const grp = g => K.GROUPS.find(x => x[0] === g)[1].map(a => a[0]), KT = [['Kundli', []], ['Basics', grp('Basics')], ['Dasha', grp('Dasha')], ['Predictions', grp('Detailed predictions')], ['Yogas', grp('Yogas and doshas')], ['KP', ['kp', 'kpx']], ['Lal Kitab', ['lal', 'debts']], ['Varshphal', ['varsh']], ['Strength', grp('Strength')], ['Others', grp('Other systems').filter(k => !['kp', 'kpx', 'lal', 'debts', 'varsh'].includes(k))]];
let shut = true;
const tabOf = k => k ? KT.findIndex(t => t[1].includes(k)) : 0;
function tabs(k) {
  const e = $('kt1'); e.innerHTML = KT.map(([t], i) => `<a href="#${i ? 't-' + i : 'kundli'}"${i === tabOf(k) ? ' aria-current="page"' : ''}>${T(t)}</a>`).join('');
  const a = e.querySelector('[aria-current]'); e.scrollLeft = a.offsetLeft - e.offsetLeft - (e.clientWidth - a.offsetWidth) / 2;
}
function fill(k, box) {
  const y0 = +cur.p.date.slice(0, 4), a0 = age ?? Math.max(0, new Date().getFullYear() - y0);
  box.innerHTML = (k === 'varsh' ? `<div style="max-width:360px"><label for="yr">${T('Year')}</label><select id="yr">${Array.from({ length: 101 }, (_, i) => `<option value="${i}" ${i === a0 ? 'selected' : ''}>${y0 + i} – ${y0 + i + 1} (${T('Age')} ${i})</option>`).join('')}</select></div>` : '') + secs()[k]().map(html).join('');
  if (k === 'varsh') $('yr').onchange = e => { age = +e.target.value; fill(k, box); $('yr').focus(); };
}
function section(k) {
  const all = Object.fromEntries(K.GROUPS.flatMap(g => g[1])), ks = KT[tabOf(k)][1], one = ks.length === 1, B = $('blocks');
  $('stitle').hidden = !one; $('stitle').textContent = T(all[k]);
  if (one) { fill(k, B); return; }
  B.innerHTML = ks.map(s => `<details class="sec" data-s="${s}"${s === k && !shut ? ' open' : ''}><summary>${T(all[s])}</summary><div class="in"></div></details>`).join('');
  B.querySelectorAll('.sec').forEach(d => { const s = d.dataset.s, go = () => { if (d.open && !d.lastChild.firstChild) fill(s, d.lastChild); }; go(); d.ontoggle = go;
    d.firstChild.onclick = () => { if (d.open) return; B.querySelectorAll('.sec[open]').forEach(x => { x.open = false; }); setTimeout(() => { const y = d.getBoundingClientRect().top; if (y < 60 || y > innerHeight * .7) d.firstChild.scrollIntoView(); }, 30); }; });
}

/* ---------- matching ---------- */
function matching() {
  const b = read('b'), g = read('g'); if (!b || !g) return; const B = J.chart(b, opt()), G = J.chart(g, opt()), r = J.match(B, G), V = { Chatushpada: 'Quadruped', Manava: 'Human', Jalachara: 'Water', Vanachara: 'Wild', Keeta: 'Insect' };
  const tv = x => { const i = J.RASHI.indexOf(x); return i >= 0 ? K.sg(i) : T(V[x] || x); };
  $('score').innerHTML = `<svg viewBox="0 0 120 120" role="img" aria-label="${r.total} / 36"><circle cx="60" cy="60" r="50" fill="none" style="stroke:var(--sl)" stroke-width="12"/><circle cx="60" cy="60" r="50" fill="none" stroke="#ff5a3c" stroke-width="12" stroke-linecap="round" pathLength="36" stroke-dasharray="${r.total} 36" transform="rotate(-90 60 60)"/><text x="60" y="70" font-size="31" style="fill:var(--si)">${r.total}</text></svg><p>${esc(b.name)} + ${esc(g.name)}<br><span class="sub">${r.total} ${T('out of 36')}. ${T(r.total < 18 ? 'Below 18, the traditional minimum' : 'Above 18, the traditional minimum')}</span></p>`;
  const po = Ft.porutham(B, G), ck = Ft.pairChecks(B, G, Date.now()), yn = v => T(v ? 'Present' : 'Not present'), en = c => { const d = c.dasha.find(x => x.end > Date.now()); return d ? K.day(d.end, b.tz) : '–'; }, sc = po.reduce((a, x) => a + x.v, 0);
  $('por').innerHTML = `<p><b>${sc} / 10</b></p><div class="por">${po.map(x => `<div class="${x.ok ? 'ok' : ''}"><b>${T(x.k)}</b>${T(x.ok ? 'Matches' : x.v ? 'Average match' : 'Does not match')}</div>`).join('')}</div>` + html({ t: 'table', head: ['', T('Groom'), T('Bride'), T('Status')], rows: [[T('Kuja Dosham'), yn(ck.kuja[0]), yn(ck.kuja[1])], [`${T('Papa Samya')} (${T('Papa points')})`, ...ck.papa], [`${T('Dasa Sandhi')} (${T('Running dasha ends')})`, en(B), en(G)]].map((a, i) => [...a, T(ck.ok[i] ? 'Satisfactory' : 'Not satisfactory')]) });
  $('koota').innerHTML = r.rows.map(x => `<div class="ko"><div><b>${T(x.name)}</b><b>${x.got} / ${x.max}</b></div><span class="m"><i style="width:${x.got / x.max * 100}%"></i></span><div class="small"><span>${tv(x.boy)}</span><span>${tv(x.girl)}</span></div></div>`).join('');
  $('mangal').innerHTML = [[b, B], [g, G]].map(([p, c]) => { const m = J.mangal(c); return `<p><b>${esc(p.name)}: ${T(m.byLagna || m.byMoon ? 'Present' : 'Not present')}</b><br>${T('Mars')}: ${T('House')} ${m.lagna} (${T('from Lagna')}), ${m.moon} (${T('from Moon')})</p>`; }).join('') + `<p class="small">${T('Mars in house 1, 2, 4, 7, 8 or 12 counts. Cancelling exceptions are not applied.')}</p>`;
}

/* ---------- panchang ---------- */
const TOOLS = [['day', 'Today'], ['cal', 'Month calendar'], ['year', 'Year calendar'], ['rahu', 'Rahu Kaal month'], ['fest', 'Festivals'], ['fast', 'Fasting days'], ['hora', 'Hora'], ['chog', 'Choghadiya'], ['ghati', 'Do Ghati'], ['panchak', 'Panchak'], ['bhadra', 'Bhadra'], ['lagna', 'Lagna table'], ['muh', 'Muhurta']];
let mk = 'Marriage';
function sky(r) {
  const pt = f => [300 - 260 * Math.cos(Math.PI * f), 150 - 120 * Math.sin(Math.PI * f)], fr = ms => (ms - r.rise) / (r.set - r.rise), arc = (a, b) => 'M' + Array.from({ length: 41 }, (_, i) => pt(a + (b - a) * i / 40).map(v => v.toFixed(1)).join(' ')).join('L');
  const a = fr(r.rahu[0]), b = fr(r.rahu[1]), [lx, ly] = pt((a + b) / 2), f = fr(Date.now()), [sx, sy] = pt(f);
  return `<svg viewBox="0 0 600 170" role="img" aria-label="${T('Rahu Kaal')}"><path d="M10 150H590" stroke="#8d6795" stroke-width="2"/><path d="${arc(0, 1)}" fill="none" style="stroke:var(--c23)" stroke-width="5"/><path d="${arc(a, b)}" fill="none" stroke="#ff5a3c" stroke-width="10" stroke-linecap="round"/><text x="${300 + (lx - 300) * .62}" y="${ly + 44}" font-size="22" style="fill:var(--si)">${T('Rahu Kaal')}</text>${f >= 0 && f <= 1 ? `<circle cx="${sx}" cy="${sy}" r="14" fill="#ffb84d" style="stroke:var(--fig)" stroke-width="4"/>` : ''}</svg>`;
}
function panchang() {
  const p = read('p'); $('tools').innerHTML = TOOLS.map(([k, n]) => `<button type="button" data-k="${k}" aria-pressed="${k === tool}">${T(n)}</button>`).join(''); if (!p) return;
  const o = opt(), z = p.tz, [y, m, d] = p.date.split('-').map(Number), wd = new Date(Date.UTC(y, m - 1, d)).getUTCDay(), when = ms => K.clock(ms, z) + (K.day(ms, z) !== K.dateText(p.date) ? `, ${K.day(ms, z).replace(/ \d+$/, '')}` : ''), now = Date.now(), on = x => x.start <= now && now < x.end, out = $('pan');
  $('ptitle').textContent = `${T('Panchang')}: ${K.dateText(p.date)}`;
  const r = ['day', 'hora', 'chog', 'ghati', 'lagna'].includes(tool) ? J.panchang(p.date, p, o) : 1; if (!r) { out.textContent = '–'; return; }
  const list = (a, label, cls) => html({ t: 'table', head: [T('Name'), T('Starts'), T('Ends')], rows: a.map(x => Object.assign([label(x), when(x.start), when(x.end)], { now: on(x) })) });
  if (tool === 'day') {
    const l = Ft.days(p.date, 1, p, o)[0], sp = a => a.map(x => `${K.words(x.name)} (${when(x.end)} ${T('until')})`).join('; '), pr = a => `${K.clock(a[0], z)} – ${K.clock(a[1], z)}`;
    out.innerHTML = `<div class="times">${sky(r)}<dl>${[['Sunrise', r.rise], ['Sunset', r.set], ['Moonrise', r.moonrise], ['Moonset', r.moonset]].map(([a, b]) => `<div><dt>${T(a)}</dt><dd>${b ? when(b) : '–'}</dd></div>`).join('')}</dl></div><div class="two">` + html({ t: 'kv', rows: [[T('Day'), T(K.WD[wd])], [T('Tithi'), sp(r.tithi)], [T('Nakshatra'), sp(r.nakshatra)], [T('Yoga'), sp(r.yoga)], [T('Karana'), sp(r.karana)]] }) + html({ t: 'kv', rows: [[T('Rahu Kaal'), pr(r.rahu)], [T('Yamaganda'), pr(r.yama)], [T('Gulika Kaal'), pr(r.gulika)], [T('Abhijit Muhurta'), pr(r.abhijit)], [T('Lunar month'), T('LM' + l.month.m) + (l.month.adhika ? `, ${T('extra month')}` : '')], [T('Sun sign'), K.sg(r.sunSign)], [T('Moon sign'), K.sg(r.moonSign)]] }) + '</div>';
  } else if (tool === 'year') {
    const ds = Ft.days(`${y}-01-01`, 365 + (y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0)), p, o), fs = new Map(); Ft.festivals(ds).forEach(f => fs.set(f.date, [...(fs.get(f.date) || []), T(f.k)]));
    out.innerHTML = `<h3 class="gap">${T('Year calendar')} ${y}</h3>` + Array.from({ length: 12 }, (_, i) => { const a = ds.filter(x => +x.date.slice(5, 7) === i + 1); return `<div class="card"><h3>${T(K.M[i])} ${y}</h3><div class="cal">${[0, 1, 2, 3, 4, 5, 6].map(j => `<b>${T('S' + j)}</b>`).join('')}${'<i></i>'.repeat(a[0].wd)}${a.map(x => `<button type="button" data-d="${x.date}" class="${fs.has(x.date) ? 'ev' : ''}${x.date === today ? ' td' : ''}" aria-label="${K.dateText(x.date)}${fs.has(x.date) ? ', ' + esc(fs.get(x.date).join(', ')) : ''}"><b>${+x.date.slice(8)}</b></button>`).join('')}</div><p class="small">${a.filter(x => fs.has(x.date)).map(x => `${+x.date.slice(8)}: ${esc(fs.get(x.date).join(', '))}`).join(' · ')}</p></div>`; }).join('');
  } else if (tool === 'rahu') {
    const n = new Date(Date.UTC(y, m, 0)).getUTCDate(), pr = a => `${K.clock(a[0], z)} – ${K.clock(a[1], z)}`;
    out.innerHTML = `<h3 class="gap">${T('Rahu Kaal')}: ${T(K.M[m - 1])} ${y}</h3>` + html({ t: 'table', wide: 1, head: ['Date', 'Rahu Kaal', 'Yamaganda', 'Gulika Kaal'].map(T), rows: Array.from({ length: n }, (_, i) => { const dt = `${y}-${K.two(m)}-${K.two(i + 1)}`, r = J.panchang(dt, p, o); return Object.assign([`${i + 1} ${T(K.M[m - 1])}, ${T('S' + new Date(dt + 'T00:00:00Z').getUTCDay())}`, ...(r ? [pr(r.rahu), pr(r.yama), pr(r.gulika)] : ['–', '–', '–'])], { now: dt === today }); }) });
  } else if (tool === 'cal') {
    const first = `${y}-${K.two(m)}-01`, n = new Date(Date.UTC(y, m, 0)).getUTCDate(), ds = Ft.days(first, n, p, o), fs = Ft.festivals(Ft.days(`${y}-01-01`, 366, p, o));
    out.innerHTML = `<div class="card"><div class="mon"><button type="button" data-m="-1" aria-label="−1">‹</button><h3>${T(K.M[m - 1])} ${y}<br><span class="small">${[...new Set(ds.map(x => T('LM' + x.month.m)))].join(' – ')}</span></h3><button type="button" data-m="1" aria-label="+1">›</button></div><div class="cal">${[0, 1, 2, 3, 4, 5, 6].map(i => `<b>${T('S' + i)}</b>`).join('')}${'<i></i>'.repeat(ds[0].wd)}${ds.map(x => { const t = x.tithi.sunrise, ev = [...fs.filter(f => f.date === x.date).map(f => f.k), ...Ft.fasts(x)]; return `<button type="button" data-d="${x.date}" class="${ev.length ? 'ev' : ''}${x.date === p.date ? ' at' : ''}${x.date === today ? ' td' : ''}" aria-label="${esc([K.dateText(x.date), ...ev.map(T)].join(', '))}"><b>${+x.date.slice(8)}</b><span>${T(t === 15 ? 'Purnima' : t === 30 ? 'Amavasya' : J.TITHI[(t - 1) % 15])}</span></button>`; }).join('')}</div></div>` + html({ t: 'kv', rows: ds.flatMap(x => { const ev = [...new Set([...fs.filter(f => f.date === x.date).map(f => f.k), ...Ft.fasts(x)])]; return ev.length ? [[`${K.dateText(x.date)}`, ev.map(T).join(', ')]] : []; }) });
  } else if (tool === 'fest' || tool === 'fast') {
    const ds = Ft.days(`${y}-01-01`, 365 + (y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0)), p, o), w = s => T(K.WD[new Date(s + 'T00:00:00Z').getUTCDay()]);
    const a = tool === 'fest' ? Ft.festivals(ds).filter(f => f.date.startsWith(y)).map(f => [T(f.k), K.dateText(f.date), w(f.date)]) : ds.flatMap(x => Ft.fasts(x).map(k => [T(k), K.dateText(x.date), w(x.date)]));
    out.innerHTML = `<h3 class="gap">${T(tool === 'fest' ? 'Festivals' : 'Fasting days')} ${y}</h3>` + html({ t: 'table', head: [T('Name'), T('Date'), T('Day')], rows: a }) + `<p class="small">${T('Festival rules differ by region. Check your local panchang for important dates.')}</p>`;
  } else if (tool === 'hora') out.innerHTML = list(Ft.hora(r, wd), x => T(x.name));
  else if (tool === 'chog') out.innerHTML = list(Ft.choghadiya(r, wd), x => `${T(x.k)} (${T(['amrit', 'shubh', 'labh', 'char'].includes(x.k) ? 'Favourable' : 'Take care')})`);
  else if (tool === 'ghati') out.innerHTML = list(Ft.muhurta(r), x => `${x.name} (${T(x.good ? 'Favourable' : 'Take care')})`);
  else if (tool === 'muh') { const a = Ft.goodDays(mk, y, p, o); out.innerHTML = `<div class="chips">${Object.keys(Ft.MUHURTA).map(k => `<button type="button" data-mk="${k}" aria-pressed="${k === mk}">${T(k)}</button>`).join('')}</div><h3 class="gap">${T(mk)} ${y}</h3>` + (a.length ? html({ t: 'table', head: [T('Date'), T('Starts'), T('Ends'), T('Nakshatra')], rows: a.map(x => [`${K.dateText(x.date)}, ${T(K.WD[x.wd])}`, ...[x.start, x.end].map(v => K.clock(v, z) + (K.day(v, z) !== K.dateText(x.date) ? ' +1' : '')), K.nk(x.nak)]) }) : `<p>${T('No suitable days in this year.')}</p>`) + `<p class="small">${T('General days only. Confirm with both birth charts and your priest.')}</p>`; }
  else if (tool === 'lagna') out.innerHTML = list(Ft.lagnas(r.rise, r.next, p, o), x => K.sg(x.sign));
  else { const a = Ft[tool](`${y}-${K.two(m)}-01`, 62, o); out.innerHTML = html({ t: 'table', head: [T('Starts'), T('Ends')], rows: a.map(x => Object.assign([x.start, x.end].map(t => `${K.day(t, z)}, ${K.clock(t, z)}`), { now: on(x) })) }); }
}

/* ---------- horoscope ---------- */
function horo() {
  if (sign === null) sign = cur.c.planets.Moon.sign; const o = opt(), t = Date.now(), G = ['♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓'];
  $('signs').innerHTML = J.SIGNS.map((s, i) => `<button type="button" data-i="${i}" aria-pressed="${i === sign}"><span aria-hidden="true">${G[i]}\uFE0E</span>${T(s)}</button>`).join('');
  $('spans').innerHTML = ['Daily', 'Weekly', 'Weekly love', 'Monthly', 'Yearly'].map(k => `<button type="button" data-k="${k}" aria-pressed="${k === rp}">${T(k)}</button>`).join('');
  const line = (x, lab) => `<div class="tr ${x.good ? 'ok' : ''}"><b>${lab}</b><span>${T('H' + x.house)}</span><em>${T(x.good ? 'Favourable' : 'Take care')}</em></div>`; let a;
  if (rp === 'Daily' || rp === 'Weekly') a = Array.from({ length: rp === 'Daily' ? 2 : 7 }, (_, i) => { const ms = t + i * 864e5, x = Ft.transit(ms, o, sign)[1]; return line(x, `${T(K.WD[new Date(ms).getDay()])}, ${K.ymd(new Date(ms).getFullYear(), new Date(ms).getMonth() + 1, new Date(ms).getDate())}`); });
  else if (rp === 'Weekly love') a = Array.from({ length: 7 }, (_, i) => { const d = new Date(t + i * 864e5), x = Ft.transit(+d, o, sign), m = x[1].house, v = x[5], n = [5, 7, 11, 1].includes(m) ? 1 : [6, 8, 12].includes(m) || !v.good && m % 2 === 0 ? 3 : 2; return `<div class="tr ${n === 1 ? 'ok' : ''}"><b>${T(K.WD[d.getDay()])}, ${K.ymd(d.getFullYear(), d.getMonth() + 1, d.getDate())}</b><span>${T('L' + n)}</span><em>${T(n === 1 ? 'Favourable' : n === 2 ? 'neutral' : 'Take care')}</em></div>`; });
  else { const tr = Ft.transit(t, o, sign); a = (rp === 'Monthly' ? ['Sun', 'Mars', 'Mercury', 'Venus'] : ['Jupiter', 'Saturn', 'Rahu', 'Ketu']).map(n => { const x = tr.find(y => y.name === n); return line(x, `${T(n)}: ${K.sg(x.sign)}, ${T('House')} ${x.house}`); }); }
  $('hout').innerHTML = `<h3>${K.sg(sign)}</h3><p>${T('N' + sign)}</p>${a.join('')}<p class="small" style="margin-top:14px">${T('Astrology is a traditional belief system, not a scientific prediction.')}</p>`;
}

/* ---------- ask ---------- */
const facts = () => { const { p, c } = cur, o = opt(), t = Date.now(), ma = c.dasha.find(d => d.start <= t && t < d.end), an = ma && J.sub(ma.lord, ma.start, ma.years).find(d => d.start <= t && t < d.end), sb = Ft.shadbala(c, p, o).planets, iso = x => new Date(x).toISOString().slice(0, 10);
  return JSON.stringify({ born: p.date, gender: p.sex, maritalStatus: p.wed, occupation: p.job, lagna: J.SIGNS[c.asc.sign], planets: Object.fromEntries(J.PLANETS.map(n => { const q = c.planets[n]; return [n, `${J.SIGNS[q.sign]} ${q.deg.toFixed(1)}, house ${q.house}, ${J.NAK[q.nak]} ${q.pada}${q.retro ? ', retrograde' : ''}${sb[n] ? `, ${Ft.dignity(n, q.sign)}, shadbala ratio ${sb[n].ratio.toFixed(2)}` : ''}`]; })), mahadasha: ma && `${ma.name} until ${iso(ma.end)}`, antardasha: an && `${an.name} until ${iso(an.end)}`, yogas: Ft.yogas(c).filter(y => y.ok).map(y => y.k), transitsFromMoon: Ft.transit(t, o, c.planets.Moon.sign).map(x => `${x.name} in house ${x.house}`), today: today }); };
function drawChat() { $('log').innerHTML = chat.map(m => `<div class="msg ${m.role}">${esc(m.content)}</div>`).join(''); $('quick').innerHTML = chat.length ? '' : ['What does my running dasha mean?', 'Which planets are strong in my chart?'].map(q => `<button type="button">${T(q)}</button>`).join(''); }
async function ask(q) {
  if (busy || !q.trim()) return; busy = true; chat.push({ role: 'user', content: q.trim() }, { role: 'assistant', content: T('Thinking') + '…' }); drawChat(); const last = chat[chat.length - 1], lang = { en: 'English', ta: 'Tamil', hi: 'Hindi', te: 'Telugu' }[K.lang];
  try {
    const s = await window.claude?.use?.('sample'); if (!s) throw 0; const hist = chat.slice(0, -1).slice(-8);
    hist[0] = { role: 'user', content: hist[0].content }; while (hist[0].role !== 'user') hist.shift();
    hist[0] = { role: 'user', content: `You explain Vedic astrology charts inside a kundli app. Use only this computed chart; do not recalculate it: ${facts()}\nAnswer in ${lang}, in plain text without markdown, under 150 words, warm and practical. Say what tradition associates with the placements, not what will certainly happen. Never predict death, illness, divorce or disaster. For health, money or legal decisions, suggest a qualified professional.\n\nQuestion: ${hist[0].content}` };
    const r = await s(hist, { cache: false, onText: ({ text }) => { last.content = text; drawChat(); } }); last.content = r.text;
  } catch { last.content = T('AI answers are not available here right now.'); }
  busy = false; drawChat();
}

/* ---------- report ---------- */
function picker() { const keep = load('report4', null); $('plist').innerHTML = K.GROUPS.map(([g, a]) => `<fieldset><legend>${T(g)}</legend>${a.map(([k, n]) => `<label><input type="checkbox" value="${k}" ${!keep || keep.includes(k) ? 'checked' : ''}>${T(n)}</label>`).join('')}</fieldset>`).join(''); tick(); $('pmsg').textContent = ''; $('psave').hidden = true; }
const boxes = () => [...$('plist').querySelectorAll('input')], tick = () => { const b = boxes(), n = b.filter(x => x.checked).length; $('pall').checked = n === b.length; $('pall').indeterminate = n > 0 && n < b.length; $('pmake').disabled = !n; };
let pdf;
async function makePdf() {
  const on = boxes().filter(b => b.checked).map(b => b.value), keys = K.ORDER.filter(k => on.includes(k)); save('report4', keys); $('pmake').disabled = true; $('psave').hidden = true; K.style = set.style;
  try { const s = secs(), { p, c } = cur, [h, m, x] = p.time.split(':').map(Number);
    const plan = K.pdfPlan(s, cur, keys); pdf = await K.report(plan.sections, plan.titles, { name: p.name, moon: c.planets.Moon.sign, foot: `${K.dateText(p.date)}, ${K.h12(h, m, x)}, ${p.place}`, lines: [K.dateText(p.date) + ', ' + K.h12(h, m, x), p.place, `${T('Lagna')}: ${K.sg(c.asc.sign)}   ${T('Moon sign')}: ${K.sg(c.planets.Moon.sign)}`] }, n => $('pmsg').textContent = `${T('Making page')}: ${n}`);
    $('pmsg').textContent = `PDF: ${pdf.pages} / ${(pdf.blob.size / 1048576).toFixed(1)} MB`; $('psave').hidden = false;
  } catch (e) { console.error(e); $('pmsg').textContent = T('The PDF could not be saved. Try again.'); } $('pmake').disabled = false;
}
function savePdf() { const name = 'kundli-' + (cur.p.name.replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'report') + '.pdf';
  if (window.AndroidApp) { const r = new FileReader(); r.onload = () => { const d = r.result.slice(r.result.indexOf(',') + 1); AndroidApp.begin(name); for (let i = 0; i < d.length; i += 1048576) AndroidApp.chunk(d.slice(i, i + 1048576)); AndroidApp.end(); }; r.readAsDataURL(pdf.blob); return; }
  const a = document.createElement('a'), u = URL.createObjectURL(pdf.blob); a.href = u; a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000); $('pmsg').textContent = T('Saved'); }
window.androidSaved = ok => { $('pmsg').textContent = T(ok ? 'Saved' : 'The PDF could not be saved. Try again.'); };
/* installing the website as an app */
{ for (const row of `INST|Install as an app|செயலியாக நிறுவுக|ऐप के रूप में लगाएँ|యాప్‌గా ఇన్‌స్టాల్ చేయండి
INSTI|On iPhone: open this page in Safari, tap the Share button, then "Add to Home Screen".|iPhone: இந்தப் பக்கத்தை Safari-இல் திறந்து, Share பொத்தானைத் தட்டி, "Add to Home Screen" என்பதைத் தேர்ந்தெடுங்கள்.|iPhone: यह पेज Safari में खोलें, Share बटन दबाएँ, फिर "Add to Home Screen" चुनें।|iPhone: ఈ పేజీని Safariలో తెరిచి, Share బటన్ నొక్కి, "Add to Home Screen" ఎంచుకోండి.
INSTA|Open the browser menu (⋮) and choose "Install app" or "Add to Home screen".|உலாவியின் மெனுவை (⋮) திறந்து "Install app" அல்லது "Add to Home screen" என்பதைத் தேர்ந்தெடுங்கள்.|ब्राउज़र का मेनू (⋮) खोलें और "Install app" या "Add to Home screen" चुनें।|బ్రౌజర్ మెనూ (⋮) తెరిచి "Install app" లేదా "Add to Home screen" ఎంచుకోండి.`.split('\n')) { const [k, en, ta, hi, te] = row.split('|'); window.DICT[k] = { en, ta, hi, te }; }
  let ask = null; const b = $('inst'), web = !window.AndroidApp && !matchMedia('(display-mode: standalone)').matches && !navigator.standalone;
  b.hidden = !web; addEventListener('beforeinstallprompt', e => { e.preventDefault(); ask = e; }); addEventListener('appinstalled', () => { b.hidden = true; $('insth').hidden = true; });
  b.onclick = () => { if (ask) { ask.prompt(); ask = null; return; } const h = $('insth'); h.dataset.k = /iPhone|iPad|Macintosh/.test(navigator.userAgent) ? 'INSTI' : 'INSTA'; h.textContent = T(h.dataset.k); h.hidden = false; };
  if (!window.AndroidApp && 'serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {}); }

/* ---------- open kundli: recent, on this device, cloud ---------- */
const key = p => [p.name, p.date, p.time, p.place].join('|'), docId = p => { let a = 5381, b = 52711; for (const ch of key(p)) { const c = ch.codePointAt(0); a = (a * 33 ^ c) >>> 0; b = (b * 31 + c) >>> 0; } return 'k' + a.toString(36) + b.toString(36); };
let recent = load('recent', []), where = 'dev', query = '', cloud = null, cloudState = '', shown = [];
function remember(p, keep) { recent = [p, ...recent.filter(x => key(x) !== key(p))].slice(0, 6); save('recent', recent); if (keep) { saved = [p, ...saved.filter(x => key(x) !== key(p))]; save('saved', saved); build('b'); build('g'); } }
const cloudCol = async () => { const wait = new Promise(r => setTimeout(() => r(null), 10000)), [db, user] = await Promise.all(['db', 'user'].map(n => Promise.race([window.claude?.use?.(n) ?? null, wait]))); const uid = db && user && await user.id(); return uid ? db.collection('data/users/' + uid) : null; };
async function loadCloud() { cloudState = 'wait'; listing(); try { const c = await cloudCol(); if (!c) { cloudState = 'CLOUDOFF'; } else { cloud = (await c.get()).docs.map(d => d.data()).filter(d => d && typeof d.name === 'string' && /^\d{4}-\d\d-\d\d$/.test(d.date)); cloudState = ''; } } catch { cloudState = 'CLOUDERR'; } listing(); }
function openList() {
  $('openp').innerHTML = `<input id="find" type="search" aria-label="${T('Search by name')}" placeholder="${esc(T('Search by name'))}"><div class="sg" role="group" id="wh" hidden><button type="button" data-w="dev">${T('On this device')}</button><button type="button" data-w="cloud">${T('Cloud')}</button></div><div id="klist"></div>`;
  $('find').value = query; $('find').oninput = e => { query = e.target.value; listing(); }; $('wh').onclick = e => { const b = e.target.closest('button'); if (b) { where = b.dataset.w; where === 'cloud' ? loadCloud() : listing(); } };
  $('klist').onclick = async e => {
    const b = e.target.closest('button'); if (!b) return; const p = shown[b.closest('.it').dataset.i], a = b.dataset.a;
    if (a === 'open' || a === 'edit') { for (const n of NM) vals[''][n] = p[n] ?? ''; build(''); if (!run('')) { $('sheet').close(); location.hash = 'new'; return; } made = true; save('last', cur.p); recent = [cur.p, ...recent.filter(x => key(x) !== key(cur.p))].slice(0, 6); save('recent', recent); $('sheet').close(); location.hash = a === 'edit' ? 'new' : 'kundli'; show(); scrollTo(0, 0); }
    if (a === 'up') { b.disabled = true; try { const c = await cloudCol(); if (!c) b.textContent = T('CLOUDOFF'); else { await c.doc(docId(p)).set(Object.fromEntries(NM.map(n => [n, p[n] ?? '']))); b.textContent = T('Saved'); cloud = null; } } catch { b.textContent = T('CLOUDERR'); b.disabled = false; } }
    if (a === 'del') { if (where === 'cloud') { b.disabled = true; try { const c = await cloudCol(); await c.doc(docId(p)).delete(); await loadCloud(); } catch { b.textContent = T('CLOUDERR'); b.disabled = false; } } else { saved = saved.filter(x => key(x) !== key(p)); recent = recent.filter(x => key(x) !== key(p)); save('saved', saved); save('recent', recent); build('b'); build('g'); listing(); } }
  };
  where === 'cloud' ? loadCloud() : listing();
}
function listing() {
  if (!$('klist')) return; $('wh').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.w === where)); shown = [];
  const item = p => { const i = shown.push(p) - 1; return `<div class="it" data-i="${i}"><i aria-hidden="true">${esc([...p.name][0] || '?')}</i><button type="button" class="o" data-a="open"><b>${esc(p.name)}</b><span class="small">${esc(`${K.dateText(p.date)}, ${p.time}, ${p.place}`)}</span></button><details><summary aria-label="${T('Edit')}">⋮</summary><div><button type="button" data-a="edit">${T('Edit')}</button><button type="button" data-a="del">${T('Delete')}</button></div></details></div>`; };
  const hit = p => p.name.toLowerCase().includes(query.trim().toLowerCase()), sec = (t, a) => a.length ? `<h3 style="margin:18px 0 4px;color:var(--soft);font-size:15px">${T(t)}</h3>${a.map(item).join('')}` : '', none = `<p class="small">${T('Nothing saved yet.')}</p>`;
  $('klist').innerHTML = where === 'dev' ? (sec('Recent kundlis', recent.filter(hit)) + sec('On this device', saved.filter(hit)) || none) : `<p class="small">${T('CLOUDNOTE')}</p>` + (cloudState === 'wait' ? '<p>…</p>' : cloudState ? `<p class="err">${T(cloudState)}</p>` : (cloud || []).filter(hit).map(item).join('') || none);
}

/* ---------- routing ---------- */
const TABS = ['kundli', 'matching', 'panchang', 'horoscope'];
function show() {
  const h = location.hash.slice(1), tb = /^t-([1-9])$/.exec(h), k = tb ? KT[tb[1]][1][0] : h.startsWith('k-') && K.GROUPS.some(g => g[1].some(a => a[0] === h.slice(2))) ? h.slice(2) : '', front = h === '' || !made && h !== 'new', t = !made || front ? 'new' : k ? 'kundli' : TABS.includes(h) ? h : 'new', first = t === 'new';
  $('v-new').hidden = !first || front; $('v-front').hidden = !front; document.body.classList.toggle('front', front); if (front) { $('fgo').hidden = !made; $('fgo').textContent = `${T('Continue with')}: ${cur?.p.name || ''}`; $('langs').innerHTML = window.LANGS.map(([c, n]) => `<button type="button" data-l="${c}" lang="${c}" aria-pressed="${c === set.lang}">${n}</button>`).join(''); } $('nav').hidden = $('foot').hidden = first;
  TABS.forEach(x => $('v-' + x).hidden = x !== t || !!k); $('v-section').hidden = !k || first; document.querySelectorAll('nav a').forEach(a => a.hash === '#' + t ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  $('ktabs').hidden = t !== 'kundli'; if (first) return; shut = !!tb; if (t === 'kundli') tabs(k); if (k) section(k); else ({ kundli: () => { home(); wall(); }, matching, panchang, horoscope: horo, ask: drawChat })[t]();
}
function run(k) { if (k === '') { const p = read(''); if (!p) return false; const other = JSON.stringify(p) !== JSON.stringify(cur?.p); cur = { p, c: J.chart(p, opt()) }; if (other) { age = null; sign = null; chat = []; } show(); return true; } show(); return true; }
const hostTheme = document.documentElement.dataset.theme;
function theme() { const v = set.theme === 'auto' ? hostTheme : set.theme, d = document.documentElement.dataset; if (v) d.theme = v; else delete d.theme; }
/* settings changed: recalculate the open chart without touching the form */
function redo() { cur = { p: cur.p, c: J.chart(cur.p, opt()) }; $('ayan2').value = set.ayan; show(); }
function lang() { K.lang = set.lang; document.documentElement.lang = set.lang; document.querySelectorAll('[data-t]').forEach(e => e.textContent = T(e.dataset.t)); document.title = T('APP'); $('qin').placeholder = T('Ask about this kundli'); $('note').placeholder = T('Write notes for this kundli'); FK.forEach(build); }
function start(d) {
  let last = load('last', null); if (last?.name === SAMPLE[''].name && last.date === SAMPLE[''].date) last = null; made = !!last;
  for (const k of FK) vals[k] = { ...SAMPLE[k], ...(k === '' && last || {}), ...(d?.vals?.[k] || {}) };
  $('lang').innerHTML = window.LANGS.map(([k, n]) => `<option value="${k}">${n}</option>`).join(''); theme(); for (const k of ['lang', 'theme', 'ayan', 'node', 'style', 'calc']) { $(k).value = set[k]; $(k).onchange = () => { set[k] = $(k).value; save('settings', set); if (k === 'lang') lang(); theme(); redo(); }; }
  lang(); if (!run('')) { made = false; vals[''] = { ...SAMPLE[''] }; build(''); run(''); }
  if (!made) { vals[''] = { ...(d?.vals?.[''] || {}) }; build(''); }
}
$('wall').onclick = e => { const b = e.target.closest('button'); if (b) { zoom(+b.dataset.i); $('zoom').showModal(); } }; $('zp').onclick = () => zoom(at - 1); $('zn').onclick = () => zoom(at + 1);
$('which').onclick = e => { const b = e.target.closest('button'); if (b) { view = b.dataset.k; home(); $('which').querySelector(`[data-k=${view}]`).focus(); } };
$('chart').onclick = $('chart').onkeydown = e => { const g = e.target.closest('.hs'); if (!g || e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ') return; e.preventDefault(); sel = +g.dataset.h; home(); if (e.type === 'keydown') $('chart').querySelector(`[data-h="${sel}"]`).focus(); };
document.addEventListener('click', e => { if (e.target.id === 'parse') parse(); });
$('note').oninput = () => { const n = load('notes', {}); n[noteKey()] = $('note').value; save('notes', n); };
$('share').onclick = async () => { const { p, c } = cur, s = [p.name, `${K.dateText(p.date)}, ${p.time}, ${p.place}`, `${T('Lagna')}: ${K.sg(c.asc.sign)}`, ...J.PLANETS.map(n => `${T(n)}: ${K.sg(c.planets[n].sign)} ${K.dms(c.planets[n].deg)}, ${K.nk(c.planets[n].nak)} ${c.planets[n].pada}`)].join('\n'); try { await navigator.clipboard.writeText(s); $('share').textContent = T('Copied'); setTimeout(() => $('share').textContent = T('Copy to share'), 1500); } catch {} };
$('edit').onclick = () => { location.hash = 'new'; }; $('fnew').onclick = () => { location.hash = 'new'; }; $('fgo').onclick = () => { location.hash = 'kundli'; }; $('langs').onclick = e => { const b = e.target.closest('button'); if (b) { $('lang').value = b.dataset.l; $('lang').onchange(); $('langs').querySelector('[aria-pressed=true]').focus(); } }; document.querySelectorAll('[data-logo]').forEach(e => { e.src = K.LOGO; });
$('opn').onclick = $('opn2').onclick = $('opn3').onclick = () => { openList(); $('sheet').showModal(); }; $('gear').onclick = () => $('prefs').showModal(); $('pdf').onclick = () => { picker(); $('print').showModal(); };
document.querySelectorAll('dialog').forEach(d => d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-close]')) d.close(); }));
$('tools').onclick = e => { const b = e.target.closest('button'); if (b) { tool = b.dataset.k; const x = $('tools').scrollLeft; panchang(); $('tools').scrollLeft = x; } };
$('pan').onclick = e => { const mb = e.target.closest('[data-m]'), k2 = e.target.closest('[data-mk]'); if (k2) { mk = k2.dataset.mk; panchang(); return; } if (mb) { const [y, m] = $('date-p').value.split('-').map(Number), d = new Date(Date.UTC(y, m - 1 + +mb.dataset.m, 1)); $('date-p').value = d.toISOString().slice(0, 10); panchang(); return; } const b = e.target.closest('[data-d]'); if (b) { $('date-p').value = b.dataset.d; tool = 'day'; panchang(); } };
$('signs').onclick = e => { const b = e.target.closest('button'); if (b) { sign = +b.dataset.i; horo(); } }; $('spans').onclick = e => { const b = e.target.closest('button'); if (b) { rp = b.dataset.k; horo(); } };
$('qform').onsubmit = e => { e.preventDefault(); const q = $('qin').value; $('qin').value = ''; ask(q); }; $('quick').onclick = e => { const b = e.target.closest('button'); if (b) ask(b.textContent); };
$('plist').onchange = tick; $('pall').onchange = () => { boxes().forEach(b => b.checked = $('pall').checked); tick(); }; $('pmake').onclick = makePdf; $('psave').onclick = savePdf;
addEventListener('hashchange', () => { show(); scrollTo(0, 0); const k = location.hash.slice(3), d = k && document.querySelector(`.sec[data-s="${CSS.escape(k)}"]`); if (d?.previousElementSibling) d.firstChild.scrollIntoView(); });
addEventListener('input', () => { for (const k of FK) for (const n of NM) if ($(id(k, n))) vals[k][n] = $(id(k, n)).value; window.claude?.hot?.snapshot?.(() => ({ vals })); });
fetch('cities.json').then(r => r.json()).then(c => { cities = c; window.Places.set(c); }).catch(() => {});
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data);
}
