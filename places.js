/* Place search: English, old spellings, and Tamil, Hindi or Telugu script.
   First the listed names, then by sound, so மேலூர் finds Melur even when no Tamil name is listed. */
{
const fold = s => s.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[’'`.\-]/g, '').replace(/\s+/g, ' ').trim();
const indic = /[\u0900-\u097f\u0b80-\u0bff\u0c00-\u0c7f]/;
/* the Indian scripts share one order in Unicode, so one table reads all three */
const CO = { 21: 'k', 22: 'k', 23: 'k', 24: 'k', 25: 'n', 26: 'c', 27: 'c', 28: 'c', 29: 'c', 30: 'n', 31: 't', 32: 't', 33: 't', 34: 't', 35: 'n', 36: 't', 37: 't', 38: 't', 39: 't', 40: 'n', 41: 'n', 42: 'p', 43: 'p', 44: 'p', 45: 'p', 46: 'm', 47: 'y', 48: 'r', 49: 'r', 50: 'l', 51: 'l', 52: 'l', 53: 'v', 54: 'c', 55: 'c', 56: 'c', 57: 'k', 88: 'k', 89: 'k', 90: 'k', 91: 'c', 92: 't', 93: 't', 94: 'p', 95: 'y' };
const VI = { 5: 'a', 6: 'a', 7: 'i', 8: 'i', 9: 'u', 10: 'u', 11: 'r', 14: 'e', 15: 'e', 16: 'ai', 17: 'o', 18: 'o', 19: 'o', 20: 'o' }, VS = { 62: 'a', 63: 'i', 64: 'i', 65: 'u', 66: 'u', 67: 'r', 69: 'e', 70: 'e', 71: 'e', 72: 'ai', 73: 'o', 74: 'o', 75: 'o', 76: 'o' };
function roman(s) {
  let out = ''; const a = [...s.normalize('NFC').replace(/[\u200c\u200d]/g, '').replace(/ற்ற/g, 'ட்ட').replace(/[\u095c\u095d]/g, 'ड').replace(/ड़|ढ़/g, 'ड')];
  a.forEach((ch, i) => { const c = ch.codePointAt(0); if (!indic.test(ch)) { out += ch === ' ' ? ' ' : fold(ch); return; } const k = c & 127, nx = a[i + 1] ? a[i + 1].codePointAt(0) & 127 : -1; if (VI[k]) out += VI[k]; else if (CO[k]) out += CO[k] + (nx === 77 || VS[nx] ? '' : 'a'); else if (VS[k]) out += VS[k]; else if (k === 1 || k === 2) out += 'n'; });
  return out;
}
const tidy = s => s.replace(/n(?=p)/g, 'm').replace(/(.)\1+/g, '$1');
const sound = s => { s = fold(s); return tidy(indic.test(s) ? roman(s).replace(/ /g, '') : s.replace(/[^a-z]/g, '').replace(/ksh|x/g, 'kc').replace(/zh|lh/g, 'l').replace(/ch|sh/g, 'c').replace(/[pb]h|f|b/g, 'p').replace(/[td]h|d/g, 't').replace(/[kg]h|g|q/g, 'k').replace(/[sjz]h?/g, 'c').replace(/w/g, 'v').replace(/ee|y$/g, 'i').replace(/oo/g, 'u').replace(/h/g, 'k')).replace(/n?tr/g, m => m === 'ntr' ? 'nr' : m); };
/* இராமநாதபுரம் and Ramanathapuram: Tamil may add a vowel before r */
const bones = s => { s = s.replace(/^[iau](?=r[aeiou])/, ''); const a = /^[aeiou]/.test(s) ? 'a' : ''; return a + tidy(s.replace(/[aeiouy]/g, '')); };
const far = (a, b) => { let p = Array.from({ length: b.length + 1 }, (_, i) => i); for (let i = 1; i <= a.length; i++) { const q = [i]; for (let j = 1; j <= b.length; j++) q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = q; } return Math.min(...p.slice(Math.max(1, Math.min(b.length, a.length - 1)))); };
/* English c is k before a, o, u and consonants: Coimbatore, Cuddalore */
const latin = s => sound(fold(s).replace(/c(?![hei])/g, 'k'));
let L = null;
window.Places = {
  sound: s => indic.test(s) ? sound(s) : latin(s), bones,
  set(c) { L = c; },
  find(text, max = 12) {
    const s = fold(text); if (!L || s.length < 2 && !(indic.test(s) && s)) return [];
    const own = indic.test(s), a = [], m = [], seen = new Set(), add = (to, c) => { if (!seen.has(c)) { seen.add(c); to.push(c); } };
    for (const c of L) { c.h ??= [fold(c.n), ...(c.k || '').split('|'), ...(c.e || '').split('|')].map(fold).filter(Boolean); const names = own ? (c.t || '').split('|').map(fold) : c.h; if (names.some(n => n.startsWith(s))) add(a, c); else if (!own && names.some(n => n.includes(s))) add(m, c); }
    let out = a.concat(m);
    if (out.length < (own ? max : 1)) {
      const q = this.sound(s), b = bones(q); if (b.length && q.length > 1) {
        const hit = [];
        for (const c of L) { if (seen.has(c)) continue; c.s ??= [c.h[0].split(',')[0], ...c.h.slice(1)].map(latin); let d = 9; for (const n of c.s) if (bones(n).startsWith(b)) d = Math.min(d, far(q.replace(/^i(?=r[aeiou])/, ''), n) + Math.max(0, n.length - q.length) * .04 - (bones(n) === b ? .7 : 0)); if (d <= 1 + q.length * (own ? .34 : .24)) hit.push([d - (/India$/.test(c.n) ? .5 : 0) - (own && /[\u0b80-\u0bff]/.test(s) && /Tamil Nadu/.test(c.n) ? .5 : 0), c]); }
        out = out.concat(hit.sort((x, y) => x[0] - y[0]).map(x => x[1]));
      }
    }
    return out.slice(0, max);
  },
  /* one sure match, for pasted text: a listed name, or the same consonants */
  sure(text) { const c = this.find(text, 1)[0], t = fold(text); return c && ((c.t || '').split('|').some(n => fold(n) === t) || (c.s || []).some(n => bones(n) === bones(this.sound(text)) && far(this.sound(text), n) < 2)) ? c : null; },
  /* the name in the script that was typed, if it is listed */
  own(c, text) { const r = /[\u0b80-\u0bff]/.test(text) ? /[\u0b80-\u0bff]/ : /[\u0c00-\u0c7f]/.test(text) ? /[\u0c00-\u0c7f]/ : /[\u0900-\u097f]/.test(text) ? /[\u0900-\u097f]/ : null, a = r && (c.t || '').split('|').filter(x => r.test(x)); return a && (a.find(x => x.startsWith(text.trim())) || a[0]) || ''; }
};
}
