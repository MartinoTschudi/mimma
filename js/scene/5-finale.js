/* Scena 5: Mimma tira la corda, prima arriva una papera, poi il buono gigante. Resta in scena per sempre. */
(function () {
'use strict';
const INK = '#111216', V0 = 3.7, GIRO = 6;               /* prima salva di coriandoli, poi una ogni GIRO secondi */
/* stato del download: vive fuori dal DOM, che viene rifatto quando si gira lo schermo */
const stato = { tipo: '', url: '' }; let dipingi = () => {}, festa = -99, ora = 0;
async function scarica() {
  if (stato.tipo === 'apro') return;
  stato.tipo = 'apro'; dipingi();
  try { const r = await Storia.scarica(); if (stato.url && stato.url !== r.url) URL.revokeObjectURL(stato.url); stato.url = r.url; stato.tipo = 'fatto'; festa = ora; if (window.Suono && Suono.suona) { Suono.suona('tada'); Suono.suona('applauso'); } }
  catch (e) { stato.tipo = e && e.message === 'chiave' ? 'senzaChiave' : 'errore'; }
  dipingi(true);
}
const turb = '<path d="M36 28C28 4 50-14 72-6C98-10 104 16 92 30C76 18 54 18 36 28Z" fill="#fff" stroke="#111216" stroke-width="6" stroke-linejoin="round"/><path d="M46 20C54 4 70 0 88 6" fill="none" stroke="#111216" stroke-width="4.5" stroke-linecap="round"/>';

Storia.scena({ id: 'finale', titolo: 'Il regalo per Mimma', durata: 9, fermi: [6.3], musica: 'festa', colori: ['#FFD21F', '#1E9BFF', '#FF2E3F'],
costruisci({ el, tl, P, W, H, C, D, T, F, mimma, strato, ogni, suono }) {
  const t = T.finale, K = D.K, L = D.L, S = Math.sin, mondo = strato(0), r = C.caso('finale');
  const rit = o => C.ritaglio({ in: mondo, ...o });
  const html = (cls, css, dentro = '', p = mondo, tag = 'div') => { const e = document.createElement(tag); if (cls) e.className = cls; e.style.cssText = css; e.innerHTML = dentro; p.append(e); return e; };
  const stile = document.createElement('style'); stile.textContent = `
    #s-finale .timbro{display:flex;align-items:center;justify-content:center;width:100%;height:100%;padding:.1em .3em .04em;white-space:nowrap;color:${INK}}
    #s-finale .grande{background:#FFD21F}#s-finale .grande:hover{background:#FFE36B}#s-finale .grande:disabled{background:#FFF0B0;cursor:progress}
    #s-finale .rivedi{background:#fff}#s-finale .rivedi:hover{background:#FFE9C7}
    #s-finale .apri{background:#0B4FB3;color:#fff;width:auto;padding:0 .5em}#s-finale .apri:hover{background:#083C8A}
    #s-finale .timbro:focus-visible{outline:8px solid ${INK};outline-offset:5px;box-shadow:0 0 0 5px #fff,0 8px 0 ${INK}}
    #s-finale .vg{font-family:var(--titoli);line-height:1;white-space:nowrap;position:absolute}
    #s-finale ul{list-style:none;padding:0}#s-finale li{display:flex;align-items:center;gap:.32em;font-family:var(--titoli);white-space:nowrap}#s-finale li svg{flex:none;width:.82em;height:.82em}
    #s-finale .avviso{position:absolute;background:#FFF3C4;border:6px solid ${INK};border-radius:18px;display:flex;align-items:center;justify-content:center;text-align:center;font-family:var(--titoli);line-height:1.12;text-wrap:balance;color:${INK}}
    #s-finale [hidden]{display:none}`; mondo.append(stile);

  /* misure dei due formati */
  const M = P ? { cx: 450, cy: 760, pav: 1516, bx: 40, by: 556, bw: 820, bh: 566, funi: [548, 862], m0: { x: 270, y: 1562, s: 1.14 }, m1: { x: 704, y: 566, s: .7 }, papY: 1484, papX: [152, 304, 456, 608], pap0: 662, can: [[4, 1436], [746, 1436]] }
              : { cx: 1000, cy: 420, pav: 806, bx: 620, by: 40, bw: 940, bh: 392, funi: [700, 1480], m0: { x: 330, y: 876, s: .94 }, m1: { x: 340, y: 876, s: .655 }, papY: 792, papX: [690, 868, 1046, 1224], pap0: 150, can: [[6, 746], [1444, 746]] };

  /* sfondo: raggi e palco */
  const raggi = rit({ x: M.cx, y: M.cy, w: 10, h: 10, z: 0, origine: '0 0', disegno: D.raggi('#FF2E3F', '#FF7A00', 14, 2400) });
  rit({ x: -700, y: M.pav, w: W + 1400, h: H - M.pav + 700, z: 1, disegno: `<rect x="-10" y="0" width="${W+1420}" height="${H-M.pav+720}" fill="#1450B8" ${K}/>${Array.from({ length: Math.ceil((W+1400)/150) }, (_, i) => `<circle cx="${i*150+75}" cy="26" r="13" fill="#FFD21F" ${K}/>`).join('')}${Array.from({ length: Math.ceil((W+1400)/75) }, (_, i) => `<path d="M${i*75} 92H${i*75+75}L${i*75+37.5} 168Z" fill="${['#FF2E3F', '#fff', '#19C45A', '#FFD21F'][i % 4]}" ${K}/>`).join('')}<path d="M-10 92H${W+1410}" ${L}/>` });

  /* festoni in alto */
  const giro = P ? 450 : 400, fest = i => Array.from({ length: 6 }, (_, k) => { const y = q => 4*70*q*(1 - q), a = (k + .12)/6, b = (k + .88)/6, m = (a + b)/2; return `<path d="M${C.n1(i*giro+a*giro)} ${C.n1(y(a)+3)}L${C.n1(i*giro+b*giro)} ${C.n1(y(b)+3)}L${C.n1(i*giro+m*giro)} ${C.n1(y(m)+58)}Z" fill="${['#FFD21F', '#1E9BFF', '#fff', '#19C45A', '#FF5FA2', '#00D1B2'][k]}" ${K}/>`; }).join('') + `<path d="M${i*giro} 0Q${(i+.5)*giro} 140 ${(i+1)*giro} 0" ${L}/>`;
  const festone = rit({ x: -giro, y: P ? -150 : -8, w: W + 2*giro, h: 140, z: 2, origine: '50% 0', disegno: Array.from({ length: Math.ceil(W/giro) + 2 }, (_, i) => fest(i)).join('') });
  ogni(q => gsap.set(festone, { scaleY: 1 + .07*S(q*2.3), skewX: 2*S(q*1.7) }), 60);

  /* cannoni e coriandoli */
  const cannone = `<g transform="rotate(-58 70 92)"><path d="M46 62L170 54L176 130L46 122C20 118 20 66 46 62Z" fill="#8A2BD9" ${K}/><path d="M164 46H184V138H164Z" fill="#FFD21F" ${K}/><path d="M92 60V124" ${L}/></g><circle cx="66" cy="112" r="38" fill="#FFD21F" ${K}/><circle cx="66" cy="112" r="10" fill="${INK}"/><path d="M66 78V146M32 112H100" ${L}/>`;
  const can = M.can.map(([x, y], i) => { const g = html('abs', `left:${x}px;top:${y}px;width:150px;height:150px;z-index:9;transform-origin:50% 100%`), b = C.ritaglio({ in: g, w: 150, h: 150, disegno: `<g ${i ? 'transform="translate(150 0) scale(-1 1)"' : ''}>${cannone}</g>` }); const f = C.ritaglio({ in: g, x: i ? -90 : 60, y: -90, w: 190, h: 100, disegno: D.nuvola('#FFF3C4') }); return { b, f, v: i ? -1 : 1, x: x + (i ? 28 : 122), y: y - 0 }; });
  const COLORI = ['#FFD21F', '#1E9BFF', '#19C45A', '#FF5FA2', '#fff', '#00D1B2'], pezzi = Array.from({ length: 56 }, (_, i) => { const w = r.tra(20, 34)*(P ? 1.15 : 1), h = i % 3 ? w*.62 : w, c = i % 2; return { c, vx: r.tra(P ? 40 : 120, P ? 1150 : 1900)*(c ? -1 : 1), vy: r.tra(P ? 900 : 600, P ? 2700 : 1620), rot: r.tra(-420, 420), f: r.tra(0, 6), el: html('abs', `left:0;top:0;width:${w.toFixed(0)}px;height:${h.toFixed(0)}px;background:${r.uno(COLORI)};border:4px solid ${INK};border-radius:${i % 3 ? 3 : 40}px;z-index:4;visibility:hidden`) }; });
  ogni(q => {
    ora = q; gsap.set(raggi, { rotation: q*7 });
    let u = q < V0 ? -1 : (q - V0) % GIRO; if (q >= festa && q - festa < 5) u = q - festa;
    const k = u >= 0 ? (1 - Math.exp(-1.7*u))/1.7 : 0;
    pezzi.forEach(p => { if (u < 0) { p.el.style.visibility = 'hidden'; return; } const o = can[p.c]; p.el.style.visibility = 'visible';
      gsap.set(p.el, { x: o.x + p.vx*k + 26*S(u*3 + p.f)*Math.min(1, u), y: o.y - (p.vy + 390)*k + 390*u, rotation: p.rot*u, scaleY: .35 + .65*Math.abs(Math.cos(u*4 + p.f)) }); });
    can.forEach(o => { const a = u >= 0 && u < .6 ? Math.exp(-6*u) : 0; gsap.set(o.b, { x: -30*a*o.v, y: 26*a, scaleY: 1 - .2*a }); gsap.set(o.f, { scale: u >= 0 && u < .4 ? .4 + 2*u : 0, transformOrigin: '50% 100%' }); });
  }, 60);

  /* il buono: rotolo che cade e si srotola */
  const { bx, by, bw, bh } = M, cont = html('abs', `left:${bx}px;top:${by}px;width:${bw}px;height:${bh}px;z-index:15;transform-origin:50% -300px`), cade = html('abs', 'left:0;top:0;width:100%;height:100%', '', cont);
  M.funi.forEach(x => C.ritaglio({ in: cade, x: x - bx - 10, y: -1700, w: 20, h: 1712, disegno: `<path d="M10 0V1710" stroke="${INK}" stroke-width="20"/><path d="M10 0V1710" stroke="#FFC261" stroke-width="9" stroke-dasharray="22 8"/>` }));
  const finestra = html('abs', `left:-12px;top:-12px;width:${bw+24}px;height:${bh+24}px;overflow:hidden`, '', cade), foglio = html('abs', 'left:12px;top:12px', '', finestra);
  const tacche = [.36, .6, .84].map(k => k*bh), R0 = 22, lato = tacche.map(y => `V${y-R0}A${R0} ${R0} 0 0 0 ${bw} ${y+R0}`).join(''), latoS = [...tacche].reverse().map(y => `V${y+R0}A${R0} ${R0} 0 0 0 0 ${y-R0}`).join(''), th = P ? 128 : 134;
  const papVasca = `<g transform="translate(8 0)">${D.papera()}${turb}</g><path d="M-6 88Q14 72 34 88T74 88T114 88T154 88T172 88V128H-6Z" fill="#1E9BFF" ${K}/>`;
  C.ritaglio({ in: foglio, w: bw, h: bh, disegno: `<path d="M0 0H${bw}${lato}V${bh}H0${latoS}Z" fill="#fff" ${K}/><path d="M0 0H${bw}V${th}H0Z" fill="#00B79C" ${K}/>${P ? `<path d="M34 312H${bw-34}" stroke="${INK}" stroke-width="5" stroke-dasharray="16 13"/>` : `<path d="M482 ${th+22}V${bh-20}" stroke="${INK}" stroke-width="5" stroke-dasharray="16 13"/>`}<g transform="translate(${P ? 632 : 306} ${P ? 178 : 264}) scale(${P ? .92 : .84})">${papVasca}</g>` });
  const vg = (x, y, dim, txt, css = '') => html('vg', `left:${x}px;top:${y}px;font-size:${dim}px;${css}`, txt, foglio);
  vg(0, P ? 14 : 16, P ? 112 : 114, t.buono[0], `width:${bw}px;text-align:center;text-transform:uppercase;color:${INK}`);
  vg(36, P ? 150 : 152, P ? 94 : 82, t.buono[1]); vg(38, P ? 248 : 238, P ? 50 : 42, P ? t.luogo : t.luogo.replace(', ', ',<br>'), 'color:#0B4FB3;line-height:1.12');
  const spunta = '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M6 22L16 32L35 8" fill="none" stroke="#0A8F3C" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const lista = html('abs', P ? 'left:40px;top:328px;font-size:50px;line-height:56px' : `left:502px;top:${th+18}px;font-size:38px;line-height:56px`, t.compreso.map(v => `<li>${spunta}${v}</li>`).join(''), foglio, 'ul');
  const rh = P ? 120 : 110, rotolo = C.ritaglio({ in: cade, x: -26, y: -20, w: bw + 52, h: rh, origine: '50% 0', disegno: `<rect x="3" y="3" width="${bw+46}" height="${rh-6}" rx="${rh/2}" fill="#fff" ${K}/><path d="M40 ${rh*.68}H${bw+10}" ${L}/><path d="M${bw+6} 20C${bw+34} 26 ${bw+34} ${rh-26} ${bw+8} ${rh-24}C${bw-8} ${rh-34} ${bw-4} 44 ${bw+12} 44" ${L}/><path d="M${bw/2-46} 3H${bw/2+46}V${rh-3}H${bw/2-46}Z" fill="#FF2E3F" ${K}/>` });
  const FT = 2.86;
  tl.fromTo(cade, { y: -by - 1100 }, { y: 0, duration: .26, ease: 'power2.in', immediateRender: false }, FT - .26); tl.set(cade, { y: -by - 1100 }, 0);
  tl.to(cade, { y: 34, duration: .08 }, FT); tl.to(cade, { y: 0, duration: .5, ease: 'elastic.out(1.2,.4)' }, FT + .08);
  tl.set(finestra, { y: -bh - 24 }, 0); tl.set(foglio, { y: bh + 24 }, 0);
  const SR = { duration: .55, ease: 'bounce.out' };
  tl.to(finestra, { y: 0, ...SR }, FT + .3); tl.to(foglio, { y: 0, ...SR }, FT + .3); tl.to(rotolo, { y: bh - 40, ...SR }, FT + .3); tl.to(rotolo, { scaleY: 0, y: bh, duration: .16 }, FT + .85); tl.set(rotolo, { visibility: 'hidden' }, FT + 1.02);
  /* stella del botto */
  const stella = rit({ x: bx + bw/2, y: by + 40, w: 10, h: 10, z: 14, origine: '0 0', disegno: `<path d="M${Array.from({ length: 28 }, (_, i) => { const a = i/28*Math.PI*2, q = (i % 2 ? .62 : 1); return `${C.n1(Math.cos(a)*(bw*.62)*q)} ${C.n1(S(a)*(P ? 330 : 270)*q)}`; }).join('L')}Z" fill="#FFD21F" ${K}/>` });
  tl.set(stella, { scale: 0 }, 0); tl.to(stella, { scale: 1.1, duration: .12, ease: 'power3.out' }, FT); tl.to(stella, { scale: 0, rotation: 40, duration: .3, ease: 'power2.in' }, FT + .3);
  tl.fromTo(mondo, { x: 0, y: 0 }, { keyframes: [{ x: 14, y: 20 }, { x: -12, y: -12 }, { x: 8, y: 8 }, { x: 0, y: 0 }], duration: .36, ease: 'none', immediateRender: false }, FT);

  /* papere: la banda */
  const bast = `<path d="M10 66L-22 14" stroke="${INK}" stroke-width="14" stroke-linecap="round"/><path d="M10 66L-22 14" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`;
  const tromba = `<path d="M20 50L-26 32" stroke="${INK}" stroke-width="17"/><path d="M20 50L-26 32" stroke="#FFD21F" stroke-width="7"/><path d="M-22 32L-52-4L-62 46Z" fill="#FFD21F" ${K}/>`;
  const tamburo = `<path d="M26 66H124V116H26Z" fill="#FF2E3F" ${K}/><ellipse cx="75" cy="66" rx="49" ry="13" fill="#fff" ${K}/><path d="M34 80L52 112L75 82L98 112L118 80" ${L}/>`;
  const piatti = `<ellipse cx="6" cy="78" rx="12" ry="36" transform="rotate(-16 6 78)" fill="#FFD21F" ${K}/><ellipse cx="34" cy="80" rx="12" ry="36" transform="rotate(14 34 80)" fill="#FFD21F" ${K}/>`;
  const zampe = `<path d="M62 108V130H44M92 108V130H74" fill="none" stroke="#111216" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/><path d="M62 108V130H44M92 108V130H74" fill="none" stroke="#FFB000" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`;
  const banda = M.papX.map((x, i) => { const g = html('abs', `left:${x}px;top:${M.papY - 26}px;width:150px;height:134px;z-index:${i ? 11 : 16}`), c = html('abs', 'left:0;top:0;width:150px;height:134px;transform-origin:50% 100%', '', g); C.ritaglio({ in: c, w: 150, h: 134, disegno: `${zampe}${D.papera(['#FFD21F', '#fff', '#FF9EC4', '#7DE0FF'][i])}${turb}${['', tromba, tamburo, piatti][i]}` }); return { g, c }; });
  const bacch = C.ritaglio({ in: banda[0].c, w: 150, h: 134, disegno: bast, origine: '10px 66px' });
  ogni(q => banda.forEach(({ c }, i) => { const a = Math.abs(S(q*4.4 + i*.8)); if (i || q > 3.9) gsap.set(c, { y: -16*a, scaleY: .94 + .08*a, rotation: 4*S(q*2.2 + i) }); else gsap.set(c, { y: 0, scaleY: 1, rotation: 14*S(q*9) }); gsap.set(bacch, { rotation: q > 3.9 ? 22*S(q*8.8) : 0 }); }), 60);
  banda.slice(1).forEach(({ g }, i) => { tl.set(g, { y: 340 }, 0); tl.to(g, { y: 0, duration: .4, ease: 'back.out(1.8)' }, P && !i ? 3.05 : .4 + i*.12); });
  /* la prima arriva attaccata alla corda, poi il buono la spedisce nella banda */
  const p0 = banda[0].g, dx = M.funi[0] - M.papX[0] - 66, dy = M.pap0 - M.papY; tl.set(bacch, { visibility: 'hidden' }, 0); tl.set(bacch, { visibility: 'visible' }, 3.75);
  const fune = rit({ x: M.funi[0] - 10, y: -1700, w: 20, h: 1700 + M.pap0 + 60, z: 10, disegno: `<path d="M10 0V${1690+M.pap0+50}" stroke="${INK}" stroke-width="20" stroke-linecap="round"/><path d="M10 0V${1690+M.pap0+50}" stroke="#FFC261" stroke-width="9" stroke-dasharray="22 8"/>` });
  [[p0, dx, dy], [fune, 0, 0]].forEach(([e, x, y]) => { tl.set(e, { x, y: y - 1500 }, 0); tl.to(e, { y, duration: .32, ease: 'power2.in' }, 1.6); tl.to(e, { y: y - 50, duration: .14, ease: 'power2.out' }, 1.92); tl.to(e, { y, duration: .2, ease: 'power2.in' }, 2.06); });
  tl.set(fune, { visibility: 'hidden' }, FT); tl.to(p0, { scaleY: .32, scaleX: 1.6, duration: .07 }, FT - .07); tl.to(p0, { y: dy + 40, duration: .09 }, FT);
  tl.to(p0, { x: 0, duration: .62, ease: 'none' }, FT + .1); tl.to(p0, { y: 0, duration: .62, ease: 'power2.in' }, FT + .1); tl.to(p0, { scaleX: 1, scaleY: 1, rotation: 720, duration: .62, ease: 'power1.out' }, FT + .1);
  tl.to(p0, { scaleY: .5, scaleX: 1.35, transformOrigin: '50% 100%', duration: .08 }, FT + .72); tl.to(p0, { scaleY: 1, scaleX: 1, duration: .5, ease: 'elastic.out(1.2,.4)' }, FT + .8);

  /* Mimma alla sbarra: tira, resta appesa, vola via, ritorna */
  const contM = strato(31, mondo), { m0, m1 } = M, m = mimma({ in: contM, z: 1, abito: 'accappatoio', scala: m0.s, posa: { x: m0.x, y: m0.y, turbante: 1, faccia: F.sorriso, bS: 140, bD: -140, aS: 0, aD: 0 } }), q0 = m.posa;
  contM.style.pointerEvents = 'none'; contM.style.transformOrigin = `${m1.x}px ${m1.y}px`;
  const barra = C.ritaglio({ in: contM, x: -210, y: -10, w: 420, h: 20, z: 0, origine: '210px 10px', disegno: `<path d="M210 -2600V10" stroke="${INK}" stroke-width="20"/><path d="M210 -2600V10" stroke="#FFC261" stroke-width="9" stroke-dasharray="22 8"/><rect x="0" y="-4" width="420" height="28" rx="14" fill="#8A2BD9" ${K}/>` });
  ogni(q => { barra.style.visibility = q < 3.3 ? 'visible' : 'hidden'; gsap.set(barra, { x: q0.x, y: q0.y - 20*q0.scala - 500*q0.scala*q0.sy, scale: q0.scala*.9, rotation: q0.rot }); });
  const G = (o, d, a, ease = 'power2.out') => tl.to(q0, { ...o, duration: d, ease }, a);
  G({ sy: .86, sx: 1.07, testa: 2 }, .16, .5); G({ sy: 1, sx: 1, testa: -4 }, .16, .7);
  G({ sy: .84, sx: 1.08, testa: 2 }, .14, .9); G({ y: m0.y - (P ? 170 : 80), sy: 1.06, sx: .97, testa: -6 }, .2, 1.05);
  tl.set(q0, { fase: 0 }, 0); G({ passo: 1.5 }, .1, 1.05); G({ fase: 2.5 }, .55, 1.08, 'none'); G({ passo: 0 }, .08, 1.6);
  G({ y: m0.y, sy: .84, sx: 1.08 }, .18, 1.62, 'power2.in'); G({ sy: 1, sx: 1, testa: 0 }, .2, 1.8);
  tl.set(q0, { faccia: F.risata }, 1.95); G({ testa: 5, rot: 3 }, .2, 2);
  G({ sy: .8, sx: 1.1, testa: 0, rot: 0 }, .22, 2.34); G({ y: -760, sy: 1.16, sx: .92, cS: 14, cD: -14, gS: 14, gD: -10 }, .3, FT - .26, 'power2.in');
  tl.set(q0, { scala: m1.s, x: m1.x, sx: .95, sy: 1.12 }, 3.35); G({ y: m1.y, cS: 0, cD: 0, gS: 0, gD: 0 }, .3, 3.86, 'power2.in');
  G({ sy: .74, sx: 1.16 }, .08, 4.16); G({ sy: 1, sx: 1 }, .55, 4.24, 'elastic.out(1.2,.4)'); G({ saluto: .8 }, .3, 4.4);
  if (P) { tl.to(cade, { y: 26, duration: .08 }, 4.16); tl.to(cade, { y: 0, duration: .5, ease: 'elastic.out(1.2,.4)' }, 4.24); }
  G({ sy: .84, sx: 1.08 }, .14, 6.1); G({ y: m1.y - (P ? 70 : 60), sy: 1.08, sx: .96 }, .22, 6.24); G({ y: m1.y }, .2, 6.46, 'power2.in'); G({ sy: .85, sx: 1.08 }, .08, 6.66); G({ sy: 1, sx: 1 }, .4, 6.74, 'elastic.out(1.2,.4)');
  ogni(q => {
    const a = Math.min(1, Math.max(0, (q - 4.9)*2)), f = q >= festa && q - festa < 4 ? 1 : 0; gsap.set(contM, { rotation: 2.2*S(q*3.1)*a, y: -Math.abs(S((q - festa)*6))*(P ? 40 : 60)*f });
    gsap.set(cont, { rotation: .55*S(q*1.7)*a });
  }, 60);

  /* titolo e lettera */
  const tit = C.titolo(t.titolo, { in: mondo, x: P ? 34 : 56, y: P ? 14 : 26, dim: P ? 122 : 140, stili: ['bianco', 'nero'], z: 30 }); C.arriva(tl, tit, 3.62, { da: 'botto', d: .3, passo: .2 });
  const let0 = P ? { x: 34, y: 296, w: 488, h: 246 } : { x: 620, y: 450, w: 940, h: 152 };
  const lettera = html('abs', `left:${let0.x}px;top:${let0.y}px;width:${let0.w}px;height:${let0.h}px;z-index:18`);
  const cartaL = html('abs', `inset:0;background:#FFF3C4;border:6px solid ${INK};border-radius:18px;padding:${P ? '8px 18px' : '8px 28px'};font-weight:700;font-size:${P ? 40 : 37}px;line-height:${P ? 43 : 41}px`, P ? `<p>${t.saluto}</p><p>${t.lettera}</p><p style="text-align:right">${t.chiusa}</p>` : `<p>${t.saluto} ${t.lettera}</p><p style="text-align:right">${t.chiusa}</p>`, lettera);
  tl.set(lettera, { visibility: 'hidden' }, 0); tl.set(lettera, { visibility: 'visible' }, 4.4); tl.fromTo(lettera, P ? { x: -760, rotation: -14 } : { x: 1200, rotation: 10 }, { x: 0, rotation: P ? -1.2 : 0, duration: .5, ease: 'back.out(1.4)', immediateRender: false }, 4.4);

  /* pulsanti veri */
  const bg = P ? [40, 1144, 820, 174] : [620, 616, 610, 106], br = P ? [200, 1338, 500, 106] : [1256, 616, 304, 106];
  const freccia = '<svg viewBox="0 0 60 60" aria-hidden="true" style="width:.8em;height:.8em;margin:-.06em .28em 0 0;flex:none"><path d="M30 6V38M14 26L30 42L46 26M8 54H52" fill="none" stroke="currentColor" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const scatola = ([x, y, w, h], cls, dim, txt, a) => { const s = html('abs', `left:${x}px;top:${y}px;width:${w}px;height:${h}px;z-index:40`), b = html('timbro ' + cls, `font-size:${dim}px`, txt, s, 'button'); b.type = 'button'; tl.set(s, { autoAlpha: 0 }, 0); tl.set(s, { autoAlpha: 1 }, a); tl.fromTo(s, { y: 900 }, { y: 0, duration: .5, ease: 'back.out(1.5)', immediateRender: false }, a); return { s, b }; };
  const G1 = scatola(bg, 'grande', P ? 92 : 70, `${freccia}<span>${t.scarica}</span>`, 4.75), G2 = scatola(br, 'rivedi', P ? 62 : 50, t.rivedi, 5);
  /* ogni tanto il pulsante si scuote, poi sta fermo */
  ogni(q => { const u = q > 6 ? (q - 6) % 4 : 9; gsap.set(G1.b, { rotation: u < .6 ? 1.6*S(u*31.4)*(1 - u/.6) : 0 }); }, 60);

  /* messaggi: prendono il posto della lista (telefono) o della lettera (schermo largo), sempre appena sopra il pulsante */
  const av = html('avviso', P ? `left:26px;top:324px;width:${bw-52}px;height:224px;flex-direction:column;gap:14px;font-size:46px;padding:6px 20px;z-index:3` : `inset:0;gap:30px;font-size:44px;padding:8px 26px`, '', P ? foglio : lettera);
  const testo = html('', '', '', av); testo.setAttribute('role', 'status');
  const apri = html('timbro apri', `font-size:${P ? 64 : 50}px;height:${P ? 108 : 88}px;flex:none`, t.apri, av, 'a'); apri.target = '_blank'; apri.rel = 'noopener';
  const dip = dipingi = fuoco => {
    const s = stato.tipo, on = !!s, apro = s === 'apro'; av.style.opacity = on ? 1 : 0; av.style.pointerEvents = on ? '' : 'none'; (P ? lista : cartaL).style.visibility = on ? 'hidden' : '';
    const avevaFuoco = document.activeElement === G1.b; testo.textContent = on ? t[s] : ''; testo.style.fontSize = s === 'fatto' || apro ? (P ? '62px' : '56px') : '';
    apri.hidden = s !== 'fatto'; if (stato.url) apri.href = stato.url; G1.b.disabled = apro; G1.b.lastChild.textContent = apro ? t.apro : t.scarica;
    if (avevaFuoco && !apro || fuoco && document.activeElement === document.body) G1.b.focus({ preventScroll: true });
  };
  dip(); G1.b.onclick = scarica; G2.b.onclick = () => { if (stato.tipo !== 'apro') { stato.tipo = ''; dipingi(); } festa = -99; Storia.rivedi(); };

  /* suoni */
  [.5, .7, .9, 1.1, 1.3, 1.5].forEach(a => suono(a, 'tamburo', { volume: .5 })); suono(1.05, 'boing'); suono(1.92, 'quack'); suono(2.4, 'tamburo'); suono(FT - .3, 'fischio'); suono(FT, 'botto'); suono(FT + .02, 'quack', { tono: 1.5 }); suono(FT + .3, 'strappo'); suono(FT + .72, 'pop');
  suono(V0, 'botto', { volume: .6 }); suono(V0 + .1, 'tada'); suono(4.16, 'boing'); suono(4.5, 'applauso'); suono(5.1, 'pop'); suono(5.35, 'pop'); suono(6.24, 'boing', { volume: .5 });
} });
})();
