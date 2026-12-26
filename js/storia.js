/* Motore: una linea del tempo sola, scene, sipario di carta strappata, comandi, download. */
(function () {
'use strict';
const DEF = [], S = [], $ = s => document.querySelector(s);
const ridotto = matchMedia('(prefers-reduced-motion:reduce)').matches;
gsap.config({ force3D: true }); gsap.defaults({ overwrite: false });
let master, cur = -1, ozio = 0, fermoUtente = false, attesa = -1, passato = false, ultimaFoto = -1, tPrec = 0, partita = false, finita = false, cartelli = [];
const Storia = window.Storia = { scena: d => DEF.push(d), S };
let P = false, W = 1600, H = 900;
function formato() { P = innerHeight > innerWidth; W = P ? 900 : 1600; H = P ? 1600 : 900; Object.assign(C, { P, W, H }); document.body.classList.toggle('alto', P); const p = $('#palco'); p.style.cssText = `width:${W}px;height:${H}px;margin:${-H/2}px 0 0 ${-W/2}px`; }

function costruisci() {
  const palco = $('#palco'); master = gsap.timeline({ paused: true }); let t0 = 0;
  DEF.forEach((d, i) => {
    const el = document.createElement('div'); el.className = 'scena'; el.id = 's-' + d.id; palco.append(el);
    const s = { d, el, inizio: t0, pup: [], ogni12: [], ogni60: [], suoni: [], tremano: [], i }, tl = gsap.timeline(); S.push(s);
    d.costruisci({ el, tl, P, W, H, C, D: window.D, COL: C.COL, T: TESTI, durata: d.durata, F: FACCE,
      strato: (z = 0, p = el) => { const g = document.createElement('div'); g.className = 'strato'; g.style.zIndex = z; p.append(g); return g; },
      mimma: o => { const p = new Pupazzo({ in: el, ...o }); s.pup.push(p); return p; },
      ogni: (fn, fps = 12) => (fps === 60 ? s.ogni60 : s.ogni12).push(fn),
      suono: (t, nome, o) => s.suoni.push({ t, nome, o }),
      aspettaClic: t => { attesa = t0 + t; } });
    tl.set({}, {}, d.durata); s.tremano = [...el.querySelectorAll('.trema')]; s.fine = t0 + d.durata; master.add(tl, t0); t0 += d.durata;
  });
  Storia.durata = t0; sipario(palco);
}
/* tre fasce di colore coprono il cambio di scena */
function sipario(palco) {
  const b = document.createElement('div'); b.id = 'sipario'; palco.append(b);
  S.forEach((s, i) => { if (!i || s.d.entrata === 'nessuna') return; const L = W + 1500, col = s.d.colori || ['#FF2E3F', '#FFD21F', '#1E9BFF'];
    col.forEach((c, k) => { const f = document.createElement('div'); f.className = 'telo'; f.style.cssText = `left:${-600}px;top:-700px;width:${W+1200}px;height:${H+1400}px;background:${c};z-index:${k}`; b.append(f);
      const t = s.inizio - .6 + k*.09; master.set(f, { autoAlpha: 0 }, 0); master.set(f, { x: -L*1.1, skewX: -12, autoAlpha: 1 }, t); master.to(f, { x: 0, duration: .42, ease: 'power3.out' }, t); master.to(f, { x: L*1.1, duration: .5, ease: 'power3.in' }, s.inizio + .04 + (2-k)*.08); master.set(f, { autoAlpha: 0 }, s.inizio + .8); });
    s.suoni.push({ t: -.55, nome: 'strappo' }); });
}
function scenaA(t) { let i = S.length - 1; while (i > 0 && S[i].inizio > t + 1e-4) i--; return i; }
function quadro(t, forza) {
  const i = scenaA(t), s = S[i];
  if (i !== cur) { S.forEach((q, j) => q.el.classList.toggle('viva', j === i)); cur = i; forza = true; $('#annuncio').textContent = s.d.titolo; if (partita && window.Suono) Suono.musica(s.d.musica || 'viaggio'); }
  const lt = t - s.inizio + ozio, f = Math.floor(lt*12 + 1e-4);
  if (f !== ultimaFoto || forza) { ultimaFoto = f; s.pup.forEach(p => p.applica(f/12)); s.ogni12.forEach(fn => fn(f/12, f));
    if (f % 2 === 0 || forza) s.tremano.forEach((e, k) => { const h = Math.sin((f>>1)*12.9898 + k*78.233)*43758.5453, r = h - Math.floor(h); e.style.rotate = ((r-.5)*.7).toFixed(2) + 'deg'; }); }
  s.ogni60.forEach(fn => fn(lt));
}
function suoni(a, b) { if (!window.Suono || b <= a || b - a > .5) return; S.forEach(s => s.suoni.forEach(q => { const t = s.inizio + q.t; if (t > a && t <= b) Suono.suona(q.nome, q.o); })); }
/* ritmo di ogni scena: quanto corre rispetto ai tempi scritti nel suo file */
const RITMO = { casa: 1.5, bus: 1.85, rivelazione: 1.3, tetto: 1.65, finale: 1.5 };
function battito(_, dt) {
  const t = master.time(), r = RITMO[S[scenaA(t)].d.id] || 1; if (master.timeScale() !== r) master.timeScale(r);
  if (master.paused()) { if (!fermoUtente && !Storia.ferma) ozio += Math.min(dt, 100)/1000; }
  else {
    if (!passato && attesa >= 0 && t >= attesa) { master.pause(attesa); }
    suoni(tPrec, t);
    if (t >= Storia.durata - .001) { master.pause(); finita = true; bottoni(); }
  }
  tPrec = master.time(); quadro(tPrec);
}
Storia.vai = t => { master.pause(); Storia.ferma = true; ozio = 0; t = Math.max(0, Math.min(Storia.durata, t)); if (t > attesa) passato = true; master.time(t); tPrec = t; quadro(t, true); };
Storia.comincia = () => { partita = passato = true; Storia.ferma = false; fermoUtente = false; if (window.Suono) { Suono.accendi(); Suono.musica(S[cur].d.musica || 'viaggio'); } $('#comandi').hidden = false; if (ridotto) return avanti(1); master.play(); bottoni(); mostra(); };
/* con "riduci movimento": quadri fermi che si sfogliano */
let quadroN = 0; const fermi = () => S.flatMap(s => (s.d.fermi || [s.d.durata*.6]).map(t => s.inizio + t));
function avanti(v) {
  if (ridotto) { const F = fermi(); quadroN = Math.max(0, Math.min(F.length - 1, quadroN + v)); Storia.vai(F[quadroN]); return bottoni(); }
  const t = master.time(); let i = scenaA(t) + v; if (v < 0 && t - S[scenaA(t)].inizio > 2.5) i++; if (i >= S.length) return vaiFinale(); i = Math.max(0, i);
  finita = false; ozio = 0; Storia.ferma = false; fermoUtente = false; master.time(i ? S[i].inizio + .02 : attesa + .02); tPrec = master.time(); passato = true; master.play(); bottoni();
}
function vaiFinale() { passato = true; if (ridotto) { quadroN = fermi().length - 1; Storia.vai(fermi()[quadroN]); return bottoni(); } const s = S[S.length-1]; Storia.ferma = false; fermoUtente = false; ozio = 0; if (!(finita)) { master.time(Math.max(s.inizio + s.d.durata - 3.2, s.inizio)); tPrec = master.time(); master.play(); } bottoni(); }
Storia.rivedi = () => { finita = false; ozio = 0; quadroN = 0; if (ridotto) return avanti(0); Storia.ferma = false; fermoUtente = false; passato = true; master.time(attesa + .02); tPrec = attesa; master.play(); bottoni(); };
function pausa() { if (ridotto || finita || !partita) return; if (master.paused()) { fermoUtente = false; master.play(); if (window.Suono) Suono.riprendi(); } else { fermoUtente = true; master.pause(); if (window.Suono) Suono.pausa(); } bottoni(); }
const IC = { pausa: 'M6 4h4v16H6zM14 4h4v16h-4z', play: 'M6 3l15 9-15 9z', ind: 'M5 4h3v16H5zM20 4v16L9 12z', av: 'M16 4h3v16h-3zM4 4l11 8-11 8z', si: 'M3 9v6h4l6 5V4L7 9zM16 8c2 2 2 6 0 8l1.5 1.5c3-3 3-8 0-11z', no: 'M3 9v6h4l6 5V4L7 9zM16 9.5l1.4-1.4 2.1 2.1 2.1-2.1L23 9.5l-2.1 2.1L23 13.700l-1.400 1.400-2.100-2.100-2.100 2.100L16 13.700l2.100-2.100z' };
function bottoni() {
  const T = TESTI.comandi, p = $('#b-pausa'), ferma = master.paused(); p.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ferma ? IC.play : IC.pausa}"/></svg>`; p.setAttribute('aria-label', ferma ? T.riprendi : T.pausa); p.title = ferma ? T.riprendi : T.pausa; p.hidden = ridotto || finita;
  const a = $('#b-audio'), on = window.Suono && Suono.acceso; a.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${on ? IC.si : IC.no}"/></svg>`; a.setAttribute('aria-label', on ? T.audioNo : T.audioSi); a.title = on ? T.audioNo : T.audioSi;
}
let nascondi; function mostra() { const c = $('#comandi'); c.classList.add('visibili'); clearTimeout(nascondi); nascondi = setTimeout(() => ridotto || c.classList.remove('visibili'), 2600); }
/* il buono: la chiave sta nel link, dopo il # */
Storia.chiave = () => { const m = location.hash.slice(1).split('&').find(x => x && !x.includes('=')); return m ? decodeURIComponent(m).trim() : ''; };
Storia.scarica = async () => {
  const k = Storia.chiave(), B = window.BUONO, by = s => Uint8Array.from(atob(s), c => c.charCodeAt(0)); if (!k) throw new Error('chiave');
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(k), 'PBKDF2', false, ['deriveKey']);
  const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: by(B.sale), iterations: B.giri }, base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
  const dati = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: by(B.iv) }, key, by(B.dati));
  const u = URL.createObjectURL(new Blob([dati], { type: 'application/pdf' })), a = document.createElement('a'); a.href = u; a.download = TESTI.pdf.nomeScaricato; document.body.append(a); a.click(); a.remove(); return { url: u, byte: dati.byteLength };
};
function misura() { const p = $('#palco'), k = Math.min(innerWidth/W, innerHeight/H); p.style.transform = `scale(${k})`; }
/* schermo girato: si ricostruisce tutto nell'altro formato, allo stesso punto */
function rifai() { const t = master.time(), corre = !master.paused(); master.kill(); S.length = 0; cur = -1; $('#palco').innerHTML = ''; formato(); costruisci(); master.time(t); tPrec = t; quadro(t, true); if (corre) master.play(); }
async function avvia() {
  formato(); misura(); addEventListener('resize', () => { if ((innerHeight > innerWidth) !== P) rifai(); misura(); });
  await Promise.all(['League Gothic','Old Standard TT','700 20px "Old Standard TT"'].map(f => document.fonts.load(/px/.test(f) ? f : `20px "${f}"`)));
  await Promise.all(TESTE.map(t => new Promise(r => { const i = new Image(); i.onload = i.onerror = r; i.src = 'teste/' + t.file; })));
  costruisci(); const T = TESTI.comandi;
  const lega = (id, ic, et, fn) => { const b = $(id); b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ic}"/></svg>`; b.setAttribute('aria-label', et); b.title = et; b.onclick = fn; };
  lega('#b-ind', IC.ind, T.indietro, () => avanti(-1)); lega('#b-av', IC.av, T.avanti, () => avanti(1)); $('#b-pausa').onclick = pausa; $('#b-audio').onclick = () => { if (window.Suono) Suono.commuta(); bottoni(); }; $('#b-buono').textContent = T.buono; $('#b-buono').onclick = vaiFinale; 
  addEventListener('keydown', e => { if (!partita) return; const suB = /^(BUTTON|A)$/.test(document.activeElement.tagName); if (e.code === 'Space' && !suB) { e.preventDefault(); pausa(); } else if (e.key === 'ArrowRight') avanti(1); else if (e.key === 'ArrowLeft') avanti(-1); else return; mostra(); });
  ['pointermove','pointerdown'].forEach(n => addEventListener(n, () => partita && mostra()));
  document.addEventListener('visibilitychange', () => { if (window.Suono) document.hidden ? Suono.pausa() : (fermoUtente || Suono.riprendi()); });
  gsap.ticker.lagSmoothing(200, 33); gsap.ticker.add(battito); bottoni();
  const m = location.hash.match(/t=([\d.]+)/); document.body.dataset.pronta = '1';
  if (m) Storia.vai(+m[1]); else if (ridotto) Storia.vai(attesa); else { master.play(0); }
}
addEventListener('DOMContentLoaded', avvia);
})();
