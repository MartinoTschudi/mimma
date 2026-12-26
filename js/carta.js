/* Libreria di carta: ritagli, strappi, retini, titoli da giornale. */
(function () {
'use strict';
const COL = { carta:'#EFEDE6', bianco:'#FFFFFF', ink:'#17181C', rosso:'#FF2E3F', giallo:'#FFD21F', acqua:'#12A5B0', fondo:'#0A4B57', cielo:'#BFE3EA', rosa:'#F5A9B0', verde:'#4C9A5A', bosco:'#1F5B3F', arancio:'#F47C2B', menta:'#1FC8A0', celeste:'#8CC7E8', jeans:'#2F4D78', grigio:'#C9C6BD', grigione:'#77756F' };
function caso(seme) {
  let a = 0; for (const c of String(seme)) a = (a * 31 + c.charCodeAt(0)) >>> 0; a = a || 7;
  const f = () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  f.tra = (x, y) => x + f() * (y - x); f.uno = l => l[Math.floor(f() * l.length)]; return f;
}
const n1 = v => Math.round(v * 10) / 10;
let defs, fatti = {};
function def(id, html) {
  if (!defs) { const d = document.createElement('div'); d.innerHTML = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs></defs></svg>'; document.body.prepend(d.firstChild); defs = document.querySelector('svg defs'); }
  if (!fatti[id]) { fatti[id] = 1; defs.insertAdjacentHTML('beforeend', html); }
  return `url(#${id})`;
}
const nid = s => s.replace(/[^a-z0-9]/gi, '');
/* puntini di stampa: densità 0..1 */
function retino(col = COL.ink, dens = .2, passo = 8, ang = 32) {
  const id = nid(`r${col}${dens}p${passo}a${ang}`);
  return def(id, `<pattern id="${id}" width="${passo}" height="${passo}" patternUnits="userSpaceOnUse" patternTransform="rotate(${ang})"><circle cx="${passo/2}" cy="${passo/2}" r="${n1(passo*Math.sqrt(dens/Math.PI)*10)/10}" fill="${col}"/></pattern>`);
}
function righe(col = COL.bianco, passo = 14, sp = 3, ang = 0, base = '') {
  const id = nid(`l${col}${passo}s${sp}a${ang}b${base}`);
  return def(id, `<pattern id="${id}" width="${passo}" height="${passo}" patternUnits="userSpaceOnUse" patternTransform="rotate(${ang})">${base ? `<rect width="${passo}" height="${passo}" fill="${base}"/>` : ''}<rect width="${sp}" height="${passo}" fill="${col}"/></pattern>`);
}
/* carta da giornale con articoli leggibili */
function stampa(i = 0, sc = 1, ang = 0, fondo = COL.carta) {
  const id = nid(`st${i}s${sc}a${ang}${fondo}`); if (fatti[id]) return `url(#${id})`;
  const A = window.TESTI.stampa, W = 340, H = 470; let s = `<rect width="${W}" height="${H}" fill="${fondo}"/>`;
  const col = (x, k) => {
    let y = 14;
    while (y < H - 40) {
      const [t, corpo] = A[k++ % A.length];
      s += `<text x="${x}" y="${y+20}" font-family="League Gothic" font-size="26" textLength="${Math.min(150, t.length*9.6)}" lengthAdjust="spacingAndGlyphs" fill="${COL.ink}">${t}</text>`; y += 32;
      let r = '', L = []; for (const p of corpo.split(' ')) { if ((r + p).length > 31) { L.push(r.trim()); r = ''; } r += p + ' '; } L.push(r.trim());
      L.forEach((q, j) => { if (y < H - 8) s += `<text x="${x}" y="${y}" font-family="Old Standard TT" font-size="10.6" ${j < L.length-1 ? 'textLength="150" lengthAdjust="spacing"' : ''} fill="#3a3a3c">${q}</text>`; y += 12.4; });
      y += 9; s += `<rect x="${x}" y="${y-8}" width="150" height="1" fill="${COL.ink}"/>`; y += 4;
    }
  };
  col(12, i); col(178, i + 3); s += `<rect x="169.5" y="8" width="1" height="${H-16}" fill="${COL.ink}"/>`;
  return def(id, `<pattern id="${id}" width="${W}" height="${H}" patternUnits="userSpaceOnUse" patternTransform="rotate(${ang}) scale(${sc})">${s}</pattern>`);
}
/* forme */
function forbici(w, h, { seme = 1, s = 7, x = 0, y = 0 } = {}) {
  const r = caso('f' + seme + w), j = () => r.tra(-s, s);
  const P = [[j()*.6, j()], [w*r.tra(.3,.7), r.tra(-s*.7,0)], [w+j()*.6, j()], [w+r.tra(0,s*.5), h*r.tra(.35,.65)], [w+j()*.6, h+j()], [w*r.tra(.3,.7), h+r.tra(0,s*.7)], [j()*.6, h+j()], [r.tra(-s*.5,0), h*r.tra(.35,.65)]];
  return 'M' + P.map(p => n1(p[0]+x) + ' ' + n1(p[1]+y)).join('L') + 'Z';
}
function strappo(w, h, { seme = 1, lati = 'b', amp = 9, passo = 13, x = 0, y = 0 } = {}) {
  const r = caso('s' + seme + lati), P = [];
  const lato = (x0, y0, x1, y1, nx, ny, si) => {
    const L = Math.hypot(x1-x0, y1-y0), n = si ? Math.max(3, Math.round(L/passo)) : 1; let d = 0;
    for (let i = 0; i < n; i++) { const t = i/n; if (si) d = d*.55 + r.tra(-amp, amp)*.7; P.push([x0+(x1-x0)*t+nx*d, y0+(y1-y0)*t+ny*d]); }
  };
  lato(0,0,w,0,0,1,lati.includes('t')); lato(w,0,w,h,1,0,lati.includes('r')); lato(w,h,0,h,0,1,lati.includes('b')); lato(0,h,0,0,1,0,lati.includes('l'));
  return 'M' + P.map(p => n1(p[0]+x) + ' ' + n1(p[1]+y)).join('L') + 'Z';
}
function onda(w, h, { n = 12, amp = 14, seme = 1, x = 0, y = 0 } = {}) {
  const r = caso('o' + seme), p = w/n; let d = `M${x} ${y+h}L${x} ${y}`;
  for (let i = 0; i < n; i++) { const a = amp*r.tra(.7,1.25); d += `Q${n1(x+p*(i+.5))} ${n1(y-a)} ${n1(x+p*(i+1))} ${n1(y+(i<n-1?r.tra(-2,2):0))}`; }
  return d + `L${x+w} ${y+h}Z`;
}
/* contorno bianco di forbici e ombra: cloni del disegno in tinta unita */
function sagoma(svgG, col, sp) {
  const g = svgG.cloneNode(true);
  g.querySelectorAll('[data-nb],defs,image,text').forEach(e => e.remove());
  g.querySelectorAll('*').forEach(e => {
    e.removeAttribute('id'); e.removeAttribute('class'); e.removeAttribute('opacity'); if (e.tagName === 'g') { e.removeAttribute('fill'); e.removeAttribute('stroke'); return; }
    const vuoto = e.getAttribute('fill') === 'none', sw = (e.getAttribute('stroke') && e.getAttribute('stroke') !== 'none') ? parseFloat(e.getAttribute('stroke-width') || 1) : 0;
    e.setAttribute('fill', vuoto ? 'none' : col); e.setAttribute('stroke', col); e.setAttribute('stroke-width', sw + 2*sp); e.setAttribute('stroke-linejoin', 'round'); e.setAttribute('stroke-linecap', 'round');
  });
  return g;
}
const NS = 'http://www.w3.org/2000/svg';
function vesti(gDisegno, { bordo = 6, ombra = 5, colBordo = '#fff' } = {}) {
  const p = gDisegno.parentNode;
  if (ombra) { const o = sagoma(gDisegno, '#0b1418', bordo); o.setAttribute('transform', `translate(${ombra*.8} ${ombra})`); const w = document.createElementNS(NS, 'g'); w.setAttribute('opacity', '.24'); w.append(o); p.insertBefore(w, gDisegno); }
  if (bordo) p.insertBefore(sagoma(gDisegno, colBordo, bordo), gDisegno);
}
function ritaglio(o) {
  const e = document.createElement('div'), { x = 0, y = 0, w, h, vb, z, bordo = 0, ombra = 0, trema = false, rot = 0, origine } = o;
  e.className = 'rit' + (trema ? ' trema' : '') + (o.classe ? ' ' + o.classe : '');
  e.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${h}px;${z != null ? `z-index:${z};` : ''}${origine ? `transform-origin:${origine};` : ''}`;
  e.innerHTML = `<svg viewBox="${(vb || [0,0,w,h]).join(' ')}" width="${w}" height="${h}" aria-hidden="true"><g>${o.disegno}</g></svg>`;
  if (bordo || ombra) vesti(e.querySelector('g'), { bordo, ombra, colBordo: o.colBordo });
  if (rot) gsap.set(e, { rotation: rot });
  if (o.in) o.in.append(e); return e;
}
/* foglio di carta strappata con anima bianca sul bordo */
function carta(o) {
  const lati = o.lati || 'b', sc = o.scosta ?? 7;
  return ritaglio({ bordo: 0, ombra: 0, trema: false, ...o, disegno: `${o.ombra === 0 ? '' : `<path d="${strappo(o.w, o.h, { seme: o.seme, lati, amp: o.amp })}" fill="#0b1418" opacity=".2" transform="translate(6 9)"/>`}<path d="${strappo(o.w, o.h, { seme: o.seme, lati, amp: o.amp })}" fill="#fff"/><path d="${strappo(o.w - (lati.includes('r')?sc:0) - (lati.includes('l')?sc:0), o.h - (lati.includes('b')?sc:0) - (lati.includes('t')?sc:0), { seme: (o.seme||1)+'b', lati, amp: o.amp, x: lati.includes('l')?sc:0, y: lati.includes('t')?sc:0 })}" fill="${o.colore}"/>${o.sopra || ''}` });
}
function colline({ w = 2240, h = 400, seme = 1, n = 4, amp = 90, colore = COL.verde, puntini = .16, extra = '', ...o }) {
  const r = caso('c' + seme); let P = [], N = n*2;
  for (let i = 0; i <= N; i++) P.push([w*i/N, amp + (i%2 ? -amp : amp)*r.tra(.3,1)]);
  let d = `M0 ${h}L0 ${n1(P[0][1])}`; for (let i = 1; i <= N; i++) { const a = P[i-1], b = P[i], mx = (a[0]+b[0])/2; d += `C${n1(mx)} ${n1(a[1])} ${n1(mx)} ${n1(b[1])} ${n1(b[0])} ${n1(b[1])}`; }
  d += `L${w} ${h}Z`;
  return ritaglio({ w, h, bordo: 5, ombra: 6, trema: false, disegno: `<path d="${d}" fill="${colore}"/>${puntini ? `<path data-nb d="${d}" fill="${retino('#0b2a20', puntini, 9)}" opacity=".5"/>` : ''}${extra}`, ...o });
}
const STILI = { nero: [COL.ink,'#fff'], giallo: [COL.giallo,COL.ink], rosso: [COL.rosso,'#fff'], carta: [COL.carta,COL.ink], bianco: ['#fff',COL.ink], acqua: [COL.fondo,'#fff'], cielo: [COL.cielo,COL.ink] };
function poli(r, s = 5) { const a = () => n1(r.tra(0, s)), b = () => n1(100 - r.tra(0, s)); return `polygon(${n1(r.tra(0,1.2))}% ${a()}%,${n1(r.tra(30,70))}% 0%,${n1(100-r.tra(0,1.2))}% ${a()}%,100% ${n1(r.tra(35,65))}%,${n1(100-r.tra(0,1.2))}% ${b()}%,${n1(r.tra(30,70))}% 100%,${n1(r.tra(0,1.2))}% ${b()}%)`; }
/* titolo a strisce di giornale */
function titolo(R, o = {}) {
  const e = document.createElement('div'), r = caso('t' + (o.seme || R.join(''))), { x = 80, y = 60, dim = 92, stili = ['nero','giallo'], z = 60, lato = '' } = o;
  e.className = 'titolo ' + lato; e.style.cssText = `${lato === 'dx' ? `right:${(C.W||1600)-x}px` : lato === 'cx' ? `left:${x-700}px;width:1400px` : `left:${x}px`};top:${y}px;z-index:${z}`;
  e.righe = R.map((t, i) => { const s = document.createElement('div'), [bg, fg] = STILI[stili[i % stili.length]]; s.className = 'riga'; s.textContent = t; const d = Array.isArray(dim) ? dim[i % dim.length] : dim;
    s.style.cssText = `font-size:${d}px;background:${bg};color:${fg};clip-path:${poli(r, 6)};margin-top:${i ? -d*.05 : 0}px;margin-${lato === 'dx' ? 'right' : 'left'}:${lato === 'cx' ? 0 : n1(i*r.tra(14,46))}px`; gsap.set(s, { rotation: r.tra(-2.2, 1.6) }); e.append(s); return s; });
  if (o.in) o.in.append(e); return e;
}
function arriva(tl, e, t, { da = 'sinistra', d = .5, passo = .16 } = {}) {
  const v = { sinistra: { x: -1300 }, destra: { x: 1300 }, alto: { y: -700 }, basso: { y: 900 }, botto: { scale: 2.1 } }[da];
  (e.righe || [e]).forEach((s, i) => { const rr = gsap.getProperty(s, 'rotation'); const Y = v.scale ? gsap.getProperty(s, 'y') : 0; tl.set(s, { visibility: 'hidden' }, 0); tl.set(s, { visibility: 'visible' }, t + i*passo); tl.fromTo(s, { y: Y, ...v, rotation: rr + (i%2 ? 14 : -12) }, { x: 0, y: Y, scale: 1, rotation: rr, duration: d, ease: da === 'botto' ? 'power4.in' : 'back.out(1.25)' }, t + i*passo); });
}
function via(tl, e, t, { a = 'sinistra', d = .4, passo = .07 } = {}) {
  const v = { sinistra: { x: -1400 }, destra: { x: 1400 }, alto: { y: -900 }, basso: { y: 950 } }[a];
  (e.righe || [e]).forEach((s, i) => tl.to(s, { ...v, rotation: `+=${i%2 ? 20 : -16}`, duration: d, ease: 'power2.in' }, t + i*passo));
}
/* lettere ritagliate da giornali diversi */
function lettere(txt, o = {}) {
  const e = document.createElement('div'), r = caso('l' + (o.seme || txt)), { x = 0, y = 0, dim = 130, z = 60 } = o, F = ['Alfa Slab One','Anton','League Gothic','Old Standard TT'], S = [[COL.rosso,'#fff'],[COL.giallo,COL.ink],['#fff',COL.ink],[COL.ink,'#fff'],[COL.celeste,COL.ink],[COL.menta,COL.ink]];
  e.className = 'lettere'; e.style.cssText = `left:${x}px;top:${y}px;z-index:${z}`; let ps = -1, pf = -1;
  e.righe = [...txt].map(c => { let s, f; do s = Math.floor(r()*S.length); while (s === ps); do f = Math.floor(r()*F.length); while (f === pf); ps = s; pf = f; const q = document.createElement('span'); q.textContent = c;
    q.style.cssText = `font-family:"${F[f]}";font-weight:${f===3?700:400};font-size:${n1(dim*r.tra(.86,1.1)*(f===2?1.18:f===0?.8:1))}px;background:${S[s][0]};color:${S[s][1]};clip-path:${poli(r, 9)}`; gsap.set(q, { rotation: r.tra(-8, 8), y: r.tra(-6, 8) }); e.append(q); return q; });
  if (o.in) o.in.append(e); return e;
}
window.C = { COL, caso, n1, retino, righe, stampa, forbici, strappo, onda, ritaglio, carta, colline, titolo, lettere, arriva, via, vesti, poli, NS };
})();
