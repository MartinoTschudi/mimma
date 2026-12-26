/* Scena 3: la rivelazione. Porte chiuse, rullo di tamburi, botto, volta in pietra del Hürlimannbad, tuffo a bomba. */
(function () {
'use strict';
const TONFO = 'Splash!'; /* unico testo non presente in testi.js */
const { K, L, INK } = D, n1 = C.n1, rad = g => g*Math.PI/180;
const goccia = (r = 40, c = '#5CE6F5') => `<path d="M${r} 0C${r*1.5} ${r*.7} ${r*2} ${r} ${r*2} ${r*1.5}A${r} ${r} 0 0 1 0 ${r*1.5}C0 ${r} ${r*.5} ${r*.7} ${r} 0Z" fill="${c}" ${K}/><path data-nb d="M${r*.42} ${r*1.5}C${r*.42} ${r*1.9} ${r*.7} ${r*2.08} ${r} ${r*2.1}" fill="none" stroke="#fff" stroke-width="${r*.18}" stroke-linecap="round"/>`;
const vapore = (c = '#fff', o = '#BFEFF7') => `${D.nuvola(c)}<path data-nb d="M44 78C66 86 120 86 146 78" fill="none" stroke="${o}" stroke-width="9" stroke-linecap="round"/>`;
/* fondo di botte visto di fronte: cerchio d’ottone, doghe, rubinetto */
const fondoBotte = r => `<circle r="${r-16}" fill="#E8792B" ${K}/><path data-nb d="M${-r*.42} ${-r*.7}V${r*.7}M0 ${-r*.8}V${r*.8}M${r*.42} ${-r*.7}V${r*.7}" ${L}/><path d="M${-r*.8} ${-r*.13}H${r*.8}V${r*.15}H${-r*.8}Z" fill="#B84E16" ${K}/>`;
const cerchio = r => `<circle r="${r}" fill="#FFC21A" ${K}/><path data-nb d="M${n1(-r*.72)} ${n1(-r*.55)}A${n1(r*.91)} ${n1(r*.91)} 0 0 1 ${n1(-r*.2)} ${n1(-r*.89)}" fill="none" stroke="#FFF1B0" stroke-width="7" stroke-linecap="round"/>`;
const rubinetto = r => `<path d="M-9 ${r*.36}H9V${r*.56}H20V${r*.7}H-9Z" fill="#FFC21A" ${K}/>`;
const botte = r => cerchio(r) + fondoBotte(r) + rubinetto(r);
/* arco di profilo: base al centro (0,0), larghezza w, altezza h */
const arcoD = (w, h) => `M${-w/2} 0V${-(h-w/2)}A${w/2} ${w/2} 0 0 1 ${w/2} ${-(h-w/2)}V0Z`;

Storia.scena({ id: 'rivelazione', titolo: 'La rivelazione', durata: 13.6, fermi: [1.2, 5.2, 9.9], musica: 'attesa', colori: ['#FFD21F', '#FF2E3F', '#0A1836'],
costruisci({ el, tl, P, W, H, C, D, T, F, mimma, strato, ogni, suono }) {
  const X = T.rivelazione, cx = W/2, B = 4, r0 = C.caso('rivela'), vedi = (e, a, b) => { gsap.set(e, { autoAlpha: 0 }); tl.set(e, { autoAlpha: 1 }, a); if (b) tl.set(e, { autoAlpha: 0 }, b); };
  const scossa = (e, t, f = 1) => { const q = [[-26,18],[22,-20],[-18,-12],[14,14],[-8,6],[0,0]]; q.forEach(([x, y], i) => tl.to(e, { x: x*f, y: y*f, duration: .055, ease: 'none' }, t + i*.055)); };

  /* ------------------------------------------------------------ 1. il palco buio */
  const buio = strato(1), an = P ? 190 : 140, dw = P ? 760 : 640, dh = P ? 1060 : 690, suolo = P ? 1330 : 770, dy = suolo - dh, cy = suolo - dh*.45, R2 = dw/2;
  const pieghe = (x, w, v) => `<path d="M${x} 0H${x+w}C${x+w+v*30} ${H*.6} ${x+w-v*20} ${H} ${x+w+v*20} ${H+1400}H${x}Z" fill="#E01B38" ${K}/>${[.25,.5,.75].map(k => `<path d="M${x+w*k} 0C${x+w*k+v*18} ${H*.6} ${x+w*k-v*10} ${H} ${x+w*k+v*8} ${H+1400}" ${L}/>`).join('')}`;
  C.ritaglio({ in: buio, x: -700, y: -700, w: W+1400, h: H+1400, z: 0, disegno: `<rect width="${W+1400}" height="${H+1400}" fill="#1D4FA8"/>${Array.from({ length: 16 }, (_, i) => `<path data-nb d="M${i*(W+1400)/16+40} 0V${suolo+700}" stroke="#17408C" stroke-width="22"/>`).join('')}<rect x="-10" y="${suolo+700}" width="${W+1420}" height="1500" fill="#C9702E" ${K}/>${[60,140,240,360].map(y => `<path d="M0 ${suolo+700+y}H${W+1400}" ${L}/>`).join('')}` });
  /* cornice di pietra e vano luminoso */
  const vano = (g, c) => `<path transform="translate(${dw/2+g} ${dh+g})" d="${arcoD(dw+2*g, dh+g)}" fill="${c}" ${K}/>`;
  const conci = Array.from({ length: 13 }, (_, i) => { const a = rad(180 + i*15); return `M${n1(R2+60+R2*Math.cos(a))} ${n1(R2+60+R2*Math.sin(a))}L${n1(R2+60+(R2+60)*Math.cos(a))} ${n1(R2+60+(R2+60)*Math.sin(a))}`; }).join('') + Array.from({ length: P ? 6 : 3 }, (_, i) => `M0 ${R2+150+i*110}H60M${dw+60} ${R2+150+i*110}H${dw+120}`).join('');
  C.ritaglio({ in: buio, x: cx-dw/2-60, y: dy-60, w: dw+120, h: dh+60, z: 1, disegno: `<g>${vano(60, '#E3B768')}</g><path d="${conci}" ${L}/><g transform="translate(60 60)">${vano(0, '#FFF6B8')}</g>` });
  const anta = s => { const w = dw/2, a = s ? `M0 0C${w*.55} 0 ${w} ${w*.45} ${w} ${w}V${dh}H0Z` : `M${w} 0C${w*.45} 0 0 ${w*.45} 0 ${w}V${dh}H${w}Z`, m = x => s ? w-x : x;
    const cern = y => `<path d="M${m(0)} ${y-26}H${m(w*.55)}C${m(w*.7)} ${y-50} ${m(w*.86)} ${y-26} ${m(w*.74)} ${y}C${m(w*.86)} ${y+26} ${m(w*.7)} ${y+50} ${m(w*.55)} ${y+26}H${m(0)}Z" fill="#39435E" ${K}/>${[.12,.32,.52].map(k => `<circle data-nb cx="${m(w*k)}" cy="${y}" r="8" fill="#AEB9D6" stroke="${INK}" stroke-width="4"/>`).join('')}`;
    return `<path d="${a}" fill="#D2561B" ${K}/><path d="M${w*.25} ${w*.45}V${dh}M${w*.5} ${w*.2}V${dh}M${w*.75} ${w*.2}V${dh}" ${L}/>${cern(w*1.05)}${cern(dh-110)}<circle cx="${m(w-an)}" cy="${dh*.65}" r="34" fill="none" stroke="${INK}" stroke-width="24"/><circle data-nb cx="${m(w-an)}" cy="${dh*.65}" r="34" fill="none" stroke="#FFC21A" stroke-width="12"/><circle cx="${m(w-an)}" cy="${dh*.65-36}" r="15" fill="#FFC21A" ${K}/>`; };
  const ante = [0, 1].map(s => C.ritaglio({ in: buio, x: cx - (s ? 0 : dw/2), y: dy, w: dw/2, h: dh, z: 2, origine: s ? '100% 60%' : '0% 60%', disegno: anta(s) }));
  [0, 1].forEach(s => C.ritaglio({ in: buio, x: s ? (P ? W-70 : W-190) : -700, y: -700, w: P ? 770 : 890, h: H+1400, z: 9, disegno: s ? `<g transform="translate(${P ? 770 : 890} 0) scale(-1 1)">${pieghe(0, P ? 770 : 890, 1)}</g>` : pieghe(0, P ? 770 : 890, 1) }));
  /* vapore che striscia fuori da sotto le porte */
  const sbuffi = Array.from({ length: 9 }, (_, i) => { const d = (i-4)/4, s = r0.tra(1, 1.6)*(P ? 1.35 : 1), e = C.ritaglio({ in: buio, x: cx-95, y: suolo-90, w: 190, h: 100, z: i%2 ? 4 : 7, origine: '50% 100%', disegno: vapore() });
    gsap.set(e, { x: d*dw*.25, scale: 0 }); tl.to(e, { x: d*dw*.72, y: r0.tra(10, 50), scale: s, duration: 2.6 - i%3*.3, ease: 'power1.out' }, 1 + (i%3)*.35); return e; });
  /* papera al rullante */
  const ds = P ? 1.75 : 1.4, px = P ? 60 : 215, py = suolo + (P ? 40 : 10) - 205*ds;
  const rullo = C.ritaglio({ in: buio, x: px, y: py, w: 230, h: 230, z: 6, origine: '0 0', disegno: `<g transform="translate(150 0) scale(-1 1)">${D.papera()}</g><path d="M30 126V196C30 222 170 222 170 196V126Z" fill="#FF2E3F" ${K}/><ellipse cx="100" cy="126" rx="70" ry="20" fill="#fff" ${K}/><path d="M34 150L58 210L84 154L112 212L138 152L160 202" ${L}/>` }); gsap.set(rullo, { scale: ds });
  const bacch = [0, 1].map(i => C.ritaglio({ in: rullo, x: i ? 128 : 60, y: 56, w: 14, h: 72, z: 2, origine: '50% 0%', disegno: `<path d="M7 0V66" stroke="${INK}" stroke-width="15" stroke-linecap="round"/><path d="M7 0V66" stroke="#FFE9A8" stroke-width="6" stroke-linecap="round"/>` }));
  ogni(t => { const v = t > .7 && t < 3.72 ? Math.sin(t*46) : .6; gsap.set(bacch[0], { rotation: 18 + 24*v }); gsap.set(bacch[1], { rotation: -18 + 24*v }); }, 60);
  /* Mimma di spalle: capelli e camicia disegnati sopra */
  const ms = P ? 1 : .66, m1 = mimma({ in: buio, z: 5, scala: ms, posa: { x: cx, y: suolo + (P ? 85 : 50), faccia: F.sorriso, borsa: 1 } });
  const agg = (p, sel, html) => { const g = document.createElementNS(C.NS, 'g'); g.innerHTML = html; p.el.querySelector(sel).append(g); return g; };
  const nuca = agg(m1, '.j-h', `<path d="M-46-30H46V26H-46Z" fill="#F2B690" ${K}/><path d="M-112-60C-146-130-128-250-30-272C80-290 142-220 128-120C126-70 112-40 96-22C70 2 52-14 38-8C10 6-10 4-34-6C-60 6-94-14-112-60Z" fill="#4A2E22" ${K}/><path d="M-6-262C-70-230-96-150-84-60M4-262C-20-180-22-100-14-20M14-260C70-220 90-130 70-40" ${L}/><path data-nb d="M50-228C78-206 92-180 96-150" fill="none" stroke="#8A5B40" stroke-width="12" stroke-linecap="round"/>`);
  const dorso = agg(m1, '.colletto', `<path d="M-56-178C-30-190 30-190 56-178L64-90L72 22C30 34-30 34-72 22L-64-90Z" fill="${C.righe('#ffffff', 24, 6, 6, '#1E9BFF')}" ${K}/><path d="M-50-190C-20-172 20-172 50-190L58-158C20-140-20-140-58-158Z" fill="#fff" ${K}/>`);
  const giro = (t, avanti) => { tl.to(m1.posa, { sx: .08, duration: .1, ease: 'power2.in' }, t); tl.set([nuca, dorso], { autoAlpha: avanti ? 0 : 1 }, t + .1); tl.to(m1.posa, { sx: 1, duration: .2, ease: 'back.out(3)' }, t + .1); };
  giro(.95, true); tl.to(m1.posa, { testa: 10, duration: .14, yoyo: true, repeat: 3 }, 1.2); tl.to(m1.posa, { bS: 128, aS: 30, duration: .2, ease: 'back.out(2)' }, 1.15); tl.to(m1.posa, { bS: 8, aS: -6, duration: .2 }, 1.68); giro(1.7, false);
  /* faro: una tenda nera con un buco */
  const faro = C.ritaglio({ in: buio, x: 0, y: 0, w: 10, h: 10, z: 10, origine: '0 0', disegno: `<path fill-rule="evenodd" d="M-9000-9000H9000V9000H-9000ZM400 0A400 400 0 1 0-400 0A400 400 0 1 0 400 0Z" fill="#07112B" opacity=".74"/>` });
  const fy = P ? suolo - 420 : suolo - 330, fr = P ? 1.22 : 1.02;
  gsap.set(faro, { x: px + 120, y: py + 150, scale: .5 }); tl.to(faro, { x: cx+70, y: fy, scale: fr*.8, duration: .45, ease: 'back.out(1.6)' }, .72); tl.to(faro, { x: cx, scale: fr, duration: .4 }, 1.2);
  suono(.55, 'quack', { volume: .5 }); tl.fromTo(rullo, { rotation: 0 }, { rotation: -6, duration: .09, yoyo: true, repeat: 3, immediateRender: false }, .5);

  /* conto alla rovescia, sempre più grande; a ogni numero la porta prende un colpo da dentro */
  const TT = [.8, 1.95, 2.6, 3.25], DIM = P ? [190, 300, 380, 450] : [130, 200, 235, 265], ST = ['bianco', 'giallo', 'giallo', 'rosso'];
  X.attesa.forEach((q, i) => { const c = C.titolo([q], { in: el, x: cx, y: (P ? 420 : 190) - DIM[i]*.55, dim: DIM[i], stili: [ST[i]], lato: 'cx', z: 40 }), t = TT[i]; C.arriva(tl, c, t, { da: 'botto', d: .16 }); tl.set(c, { autoAlpha: 0 }, i < 3 ? TT[i+1] - (i ? .06 : .3) : B);
    tl.to(c, { scale: 1.06, duration: .5, ease: 'none' }, t + .17); suono(t + .16, i ? 'tamburo' : 'boing', { tono: 1 - i*.1 });
    if (i) { const f = i*.022; ante.forEach((a, s) => { tl.to(a, { scaleX: 1-f*1.6, scaleY: 1+f*.4, rotation: (s ? 1 : -1)*i*.5, duration: .07 }, t+.15); tl.to(a, { scaleX: 1-f*.35, scaleY: 1, rotation: 0, duration: .4, ease: 'elastic.out(1.2,.3)' }, t+.22); }); scossa(buio, t+.15, .25*i);
      tl.to(m1.posa, { y: `-=${16+i*16}`, bS: 40+i*16, bD: -30-i*10, duration: .12, ease: 'power2.out' }, t+.17); tl.to(m1.posa, { y: suolo + (P ? 85 : 50), bS: 8, bD: -8, duration: .16, ease: 'power2.in' }, t+.29); } });
  [.75, 1.2, 1.65, 2.1, 2.5, 2.9, 3.2, 3.5].forEach((t, i) => suono(t, 'tamburo', { volume: .3 + i*.04, tono: 1.5 }));
  /* trattiene il fiato, poi si apre */
  ante.forEach((a, s) => tl.to(a, { scaleX: .86, scaleY: 1.03, duration: .3, ease: 'power2.in' }, 3.68)); suono(3.68, 'porta');
  tl.to(m1.posa, { sy: .84, sx: 1.12, duration: .25 }, 3.7);
  ante.forEach((a, s) => tl.to(a, { x: (s ? 1 : -1)*W*.9, y: -260, rotation: (s ? 1 : -1)*70, scaleX: 2.1, scaleY: 2.1, duration: .45, ease: 'power2.out' }, B)); suono(B, 'botto'); suono(B + .05, 'fischio');
  tl.set([nuca, dorso], { autoAlpha: 0 }, B); tl.set(m1.posa, { faccia: F.risata, borsa: 0 }, B);

  /* ------------------------------------------------------------ 2. lo scoppio */
  const lampo = strato(2), RR = 1950, stella = (n, a, b, c) => `<path d="M${Array.from({ length: n*2 }, (_, i) => { const q = i/n*Math.PI, r = i%2 ? b : a; return `${n1(r*Math.cos(q))} ${n1(r*Math.sin(q))}`; }).join('L')}Z" fill="${c}" ${K}/>`;
  const sole = (n, z) => { const e = C.ritaglio({ in: lampo, x: cx, y: P ? 760 : 450, w: 10, h: 10, z, origine: '0 0', disegno: n }); return e; };
  const st1 = sole(stella(16, 440, 290, '#fff'), 1), st2 = sole(stella(14, 440, 290, '#00C2F0'), 2), tinte = ['#FFD21F', '#FF2E3F', '#fff', '#00C2F0', '#FFD21F', '#FF7A00', '#fff', '#FF4F9A'];
  const raggi = sole(`<circle r="${RR}" fill="#FFD21F" stroke="${INK}" stroke-width="34"/>${Array.from({ length: 24 }, (_, i) => { const a = rad(i*15), b = rad(i*15+15.2); return `<path d="M0 0L${n1(RR*Math.cos(a))} ${n1(RR*Math.sin(a))}L${n1(RR*Math.cos(b))} ${n1(RR*Math.sin(b))}Z" fill="${tinte[i%8]}"/>`; }).join('')}${stella(18, 560, 400, '#fff')}`, 3);
  [[st1, B+.02, 7], [st2, B+.14, 7], [raggi, B+.2, 1]].forEach(([e, t, s]) => { gsap.set(e, { scale: .001 }); tl.to(e, { scale: s, duration: .46, ease: 'power2.in' }, t); });
  ogni(t => gsap.set(raggi, { rotation: t*16 }), 60);
  vedi(lampo, B, 5.92); tl.set(buio, { autoAlpha: 0 }, B + .62);
  /* Mimma sparata in aria dal vapore */
  const volo = strato(4); const m2 = mimma({ in: volo, z: 1, scala: ms*(P ? 1.15 : 1.4), posa: { x: cx, y: suolo, faccia: F.risata, bS: 140, aS: 20, bD: -140, aD: -20, cS: 30, cD: -30, gS: 30, gD: -10 } }); vedi(volo, B, B + .95); tl.set(m1.posa, { y: 5000 }, B);
  gsap.set(volo, { transformOrigin: `${cx}px ${suolo - 330*ms}px` }); tl.to(volo, { y: -(P ? 1650 : 1050), rotation: 420, duration: .8, ease: 'power1.in' }, B + .04);
  /* nuvole di vapore verso chi guarda */
  const nubi = strato(3); vedi(nubi, B, 5.6);
  for (let i = 0; i < 14; i++) { const a = rad(i*360/14 + r0.tra(-9, 9)), d = Math.hypot(W, H)*.95, e = C.ritaglio({ in: nubi, x: cx-95, y: (P ? 800 : 460)-50, w: 190, h: 100, disegno: vapore(i%3 ? '#fff' : '#D8F8FF') });
    gsap.set(e, { scale: .2 }); tl.to(e, { x: Math.cos(a)*d, y: Math.sin(a)*d, scale: r0.tra(4, 6), rotation: r0.tra(-60, 60), duration: r0.tra(.8, 1.25), ease: 'power1.in' }, B + (i%4)*.06); }

  /* titolo enorme, poi sale in alto */
  const gt = strato(45), righe = P ? X.titolo.join(' ').split(' ') : X.titolo, td = P ? 440 : 350, ty = P ? 330 : 190, th = righe.length*td*1.12;
  const tit = C.titolo(righe, { in: gt, x: cx, y: ty, dim: td, stili: ['rosso', 'giallo'], lato: 'cx' }), sot = C.titolo([X.sotto], { in: gt, x: cx, y: ty + th + (P ? 0 : -8), dim: 100, stili: ['nero'], lato: 'cx' });
  C.arriva(tl, tit, 4.42, { da: 'botto', d: .24, passo: .2 }); C.arriva(tl, sot, 4.98, { da: 'basso', d: .4 }); suono(4.66, 'botto'); suono(4.7, 'tada'); suono(5, 'pop');
  const colpo = 4.66; scossa(lampo, colpo, 1.6); scossa(nubi, colpo, 1.2); if (P) scossa(lampo, colpo+.33, 1.2);
  tl.to(gt, { scale: 1.05, duration: .12, yoyo: true, repeat: 1 }, P ? 4.88 : 4.68); gsap.set(gt, { transformOrigin: `50% ${ty}px` });
  const ks = P ? .38 : .5; tl.to(sot, { scale: P ? 1.5 : 1.15, transformOrigin: '50% 0%', duration: .4 }, 5.7); tl.to(gt, { scale: ks, x: P ? 0 : -430, y: (P ? 24 : 22) - ty, duration: .5, ease: 'back.inOut(1.3)' }, 5.62);

  /* onda di vapore che copre e scopre la volta */
  const sm = r => { let d = '', n = 14, p = (W+1400)/n; for (let i = 0; i < n; i++) d += `a${p/2} ${r} 0 0 1 ${n1(p)} 0`; return d; }, vh = H + 1400;
  const muroV = C.ritaglio({ in: el, x: -700, y: -700, w: W+1400, h: vh, z: 30, disegno: `<path d="M0 0${sm(105)}V${vh}a90 90 0 0 1 0 0${Array.from({ length: 14 }, () => `a${(W+1400)/28} 105 0 0 1 ${n1(-(W+1400)/14)} 0`).join('')}Z" fill="#fff" ${K}/>${Array.from({ length: 26 }, (_, i) => `<g transform="translate(${n1(r0.tra(100, W+1100))} ${n1(60 + (i%13)*vh/13)}) scale(${n1(r0.tra(1.2, 2.2))})"><path data-nb d="M0 40C0 10 44 4 56 26C74 2 118 12 116 42" fill="none" stroke="#A8E9F5" stroke-width="7" stroke-linecap="round"/></g>`).join('')}` });
  gsap.set(muroV, { y: vh + 150 }); tl.to(muroV, { y: 0, duration: .34, ease: 'power1.in' }, 5.56); tl.to(muroV, { y: -vh - 150, duration: .55, ease: 'power1.inOut' }, 5.96); suono(5.6, 'sospiro');

  /* ------------------------------------------------------------ 3. la volta in pietra */
  const mondo = strato(5); vedi(mondo, 5.9);
  const G = P ? { soff: 470, wl: 1010, aw: 500, ah: 500, passo: 610, acq: 1190, acq2: 1410, r: 104 } : { soff: 130, wl: 590, aw: 440, ah: 355, passo: 560, acq: 690, acq2: 790, r: 90 };
  /* pietre irregolari: una sola traccia per tinta */
  const tn = { '#F2CD8C': '', '#E6B566': '', '#D99F4E': '', '#FBE0AE': '' }, col = Object.keys(tn); let yy = G.soff - 20, riga = 0;
  while (yy < G.wl + 20) { const h = r0.tra(50, 70); let x = -720 - (riga%2)*50; while (x < W+720) { const w = r0.tra(70, 150), j = () => r0.tra(-6, 6), a = [x+6+j(), yy+5+j()], b = [x+w-5+j(), yy+5+j()], c = [x+w-5+j(), yy+h-5+j()], d = [x+6+j(), yy+h-5+j()], M = (p, q) => `${n1((p[0]+q[0])/2)} ${n1((p[1]+q[1])/2)}`, Q = p => `${n1(p[0])} ${n1(p[1])}`; tn[r0.uno(col)] += `M${M(d, a)}Q${Q(a)} ${M(a, b)}Q${Q(b)} ${M(b, c)}Q${Q(c)} ${M(c, d)}Q${Q(d)} ${M(d, a)}Z`; x += w; } yy += h; riga++; }
  const pietre = `<rect x="-700" y="${G.soff-40}" width="${W+1400}" height="${G.wl-G.soff+140}" fill="#8C5426"/>${col.map(c => `<path data-nb d="${tn[c]}" fill="${c}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`).join('')}`;
  /* arco con botti in luce calda */
  const w = G.aw, h = G.ah, ro = w/2+44, by = -(h-w/2), rr = G.r;
  const ghiera = Array.from({ length: 11 }, (_, i) => { const a = rad(180 + i*18); return `M${n1(w/2*Math.cos(a))} ${n1(by+w/2*Math.sin(a))}L${n1(ro*Math.cos(a))} ${n1(by+ro*Math.sin(a))}`; }).join('');
  const arco = `<path d="M${-ro} 30V${by}A${ro} ${ro} 0 0 1 ${ro} ${by}V30Z" fill="#FFE9BC" ${K}/><path d="${ghiera}M${-ro} ${by*.45}H${-w/2}M${w/2} ${by*.45}H${ro}" ${L}/><path d="${arcoD(w, h)}" fill="#8E230F" ${K}/><path data-nb d="M${-w/2+3} -4V${by}A${w/2-3} ${w/2-3} 0 0 1 ${-w*.2} ${n1(by-w*.45)}C${-w*.36} ${by-w*.2} ${-w*.38} ${by} ${-w*.38} -4Z" fill="#C9862F"/>
    <path data-nb d="M${-w*.3} -30C${-w*.34} ${-h*.8} ${w*.34} ${-h*.8} ${w*.3} -30Z" fill="#FF9A1F"/><rect x="${-w/2+4}" y="-34" width="${w-8}" height="40" fill="#5E1608" ${K}/><g transform="translate(${-rr-4} ${-rr-34})">${botte(rr)}</g><g transform="translate(${rr+4} ${-rr-34})">${botte(rr)}</g><g transform="translate(0 ${n1(-rr*2.72-34)})">${botte(rr*.86)}</g>`;
  /* lampade a muro tra gli archi */
  const lamp = x => `<g transform="translate(${x} ${G.wl-h*.62})"><path data-nb d="M-34-30L-52-110H52L34-30Z" fill="#FFF3B0"/><path d="M-26-34H26L16 22H-16Z" fill="#FFD21F" ${K}/></g>`;
  /* soffitto a coste, come nella vera cantina */
  const cost = Array.from({ length: P ? 9 : 5 }, (_, i) => { const hh = P ? 58 : 40; return `<path d="M-720 ${G.soff - i*hh*(1+i*.16)}H${W+720}V${n1(G.soff - (i+1)*hh*(1+(i+1)*.16))}H-720Z" fill="${i%2 ? '#0C9BA6' : '#25C9C4'}" ${K}/>`; }).join('');
  C.ritaglio({ in: mondo, x: 0, y: 0, w: W, h: H, z: 0, disegno: `<rect x="-720" y="-720" width="${W+1440}" height="${G.soff+720}" fill="#087F8C"/>${pietre}${cost}<rect x="-720" y="${G.soff-14}" width="${W+1440}" height="26" fill="#FFE9BC" ${K}/><g transform="translate(${cx} ${G.wl})"><g id="arco-volta">${arco}</g></g>` + [-2,-1,1,2].map(i => `<use href="#arco-volta" transform="translate(${cx+i*G.passo} ${G.wl})"/>`).join('') + [-1.5,-.5,.5,1.5].map(i => lamp(cx+i*G.passo)).join('') });
  /* acqua */
  const acqua = (y, c, z, amp, o = {}) => { const ww = W+1800, d = C.onda(ww, H+720-y, { n: o.n || 16, amp, seme: 'a'+z }), cr = d.replace(/^M\S+ \S+L/, 'M').replace(/L\S+ \S+Z$/, ''); return C.ritaglio({ in: mondo, x: -900, y, w: ww, h: H+720-y, z, disegno: `<path d="${d}" fill="${c}" ${K}/><path data-nb d="${cr}" transform="translate(0 15)" fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round"/>${o.sopra || ''}` }); };
  const luci = (n, hh, y0 = 50) => Array.from({ length: n }, () => { const x = r0.tra(200, W+1600), y = r0.tra(y0, y0+hh), s = r0.tra(50, 110); return `<path data-nb d="M${n1(x)} ${n1(y)}q${n1(s/4)} -16 ${n1(s/2)} 0t${n1(s/2)} 0" fill="none" stroke="#B9FBFF" stroke-width="8" stroke-linecap="round"/>`; }).join('');
  const a0 = acqua(G.wl, '#22DDE6', 1, 7, { n: 22, sopra: luci(22, G.acq-G.wl-20) }), a1 = acqua(G.acq, '#06C1DA', 8, 13, { sopra: luci(18, G.acq2-G.acq) }), a2 = acqua(G.acq2, '#0098C7', 12, 18, { n: 13, sopra: luci(18, P ? 180 : 90, 60) });
  ogni(t => { gsap.set(a0, { x: 30*Math.sin(t*.8) }); gsap.set(a1, { x: 60*Math.sin(t*.9+1), y: 5*Math.sin(t*2) }); gsap.set(a2, { x: 80*Math.sin(t*.7+2), y: 7*Math.sin(t*1.7) }); }, 60);
  /* papere: ognuna galleggia in un contenitore che si muove nella storia */
  const papera = (x, y, s, z, v = 1, c, extra = '', p = mondo) => { const g = C.ritaglio({ in: p, x, y, w: 0, h: 0, z, origine: '0 0', disegno: '' }), e = C.ritaglio({ in: g, x: -75, y: -100, w: 150, h: 120, origine: '50% 85%', disegno: `<g ${v < 0 ? 'transform="translate(150 0) scale(-1 1)"' : ''}>${D.papera(c)}${extra}</g>` }); const f = r0.tra(0, 6); gsap.set(e, { scale: s }); ogni(t => gsap.set(e, { y: 8*s*Math.sin(t*2.6+f), rotation: 5*Math.sin(t*2.1+f) }), 60); return g; };
  const pap = (P ? [[120, 1090, 1.05, 3, -1], [800, 1080, .95, 3, 1], [790, 1285, 1.35, 9, 1, '#FF8FC0']] : [[170, 660, 1, 3, -1], [420, 640, .75, 3, -1, '#FF8FC0'], [1240, 645, .8, 3, 1], [1480, 755, 1.35, 9, 1]]).map(q => papera(...q));
  /* fischio: tutte guardano su, l’ombra cresce */
  suono(6.62, 'fischio'); pap.forEach((g, i) => { const v = (P ? [1,-1,-1] : [1,1,-1,-1])[i]; tl.to(g, { rotation: -22*v, duration: .2, ease: 'back.out(2)' }, 6.65 + i*.05); });
  const ombra = C.ritaglio({ in: mondo, x: cx-180, y: G.acq-46, w: 360, h: 60, z: 2, origine: '50% 50%', disegno: `<ellipse cx="180" cy="30" rx="180" ry="30" fill="#0A6E8C"/>` }); gsap.set(ombra, { scale: 0 }); tl.to(ombra, { scale: 1, duration: .75, ease: 'power2.in' }, 6.65); tl.set(ombra, { scale: 0 }, 7.45);
  /* Mimma a bomba, poi fuori dall’acqua */
  const I = 7.45, sc = P ? 1.3 : .98, yF = G.acq + (P ? 78 : 46) + 200*sc, cad = strato(6, mondo), m = mimma({ in: cad, z: 6, abito: 'costume', scala: sc, posa: { x: cx, y: yF + 60*sc, faccia: F.risata, turbante: 1, gambe: 0, bS: 28, aS: -78, bD: -28, aD: 78 } });
  const gin = agg(m, '.j-t', [-1, 1].map(s => `<g transform="scale(${s} 1)"><path d="M10 30C-4-50 6-112 40-112C80-112 84-60 74 0L66 58L20 58Z" fill="#F2B690" ${K}/><path d="M16 50C10 76 14 92 34 94H92C104 92 100 70 78 64L66 46Z" fill="#F2B690" ${K}/><path d="M30-84C40-92 50-90 56-82" ${L}/></g>`).join(''));
  gsap.set(cad, { transformOrigin: `${cx}px ${yF - 330*sc}px`, y: -3000 }); tl.fromTo(cad, { y: P ? -1250 : -950 }, { y: 420*sc, duration: .85, ease: 'power1.in', immediateRender: false }, I - .8); tl.fromTo(cad, { rotation: -400 }, { rotation: -6, duration: .66, ease: 'none', immediateRender: false }, I - .8); tl.set(m.posa, { y: 6000 }, I + .1); tl.set(cad, { y: 0, rotation: 0 }, I + .12);
  suono(I, 'splash', { volume: 1 }); suono(I, 'botto', { volume: .7 }); scossa(mondo, I, 1.8);
  pap.forEach((g, i) => { const v = (P ? [-1,1,1] : [-1,-1,1,1])[i]; tl.to(g, { y: -(P ? 420 : 300) - i*40, x: v*60, rotation: v*330, duration: .5, ease: 'power2.out' }, I + .05); tl.to(g, { y: 0, x: 0, rotation: v*360, duration: .5, ease: 'power2.in' }, I + .9); tl.set(g, { rotation: 0 }, I + 1.42); });
  /* corona di schizzi */
  const getti = [-78,-60,-44,-28,-12,4,20,36,52,70].map((a, i) => { const l = [330,430,500,640,540,700,560,600,450,350][i], q = rad(a), s = Math.sin(q), k = -Math.cos(q), g = 40 - i%2*10, b = i*50-225; return `<path d="M${b-85} 30Q${n1(s*l*.3-g+b*.45)} ${n1(k*l*.6)} ${n1(s*l-g*.8)} ${n1(k*l)}A${g} ${g} 0 1 1 ${n1(s*l+g*.8)} ${n1(k*l+8)}Q${n1(s*l*.3+g+b*.45)} ${n1(k*l*.6)} ${b+85} 30Z" fill="${i%2 ? '#22DDE6' : '#8FF4FB'}" ${K}/>`; }).join('');
  const corona = C.ritaglio({ in: mondo, x: cx, y: G.acq + 40, w: 1, h: 1, z: 7, origine: '0 0', disegno: getti + `<ellipse cx="0" cy="24" rx="330" ry="46" fill="#fff" ${K}/>` }), kc = P ? 1.35 : 1; gsap.set(corona, { scaleX: .2, scaleY: 0 });
  tl.to(corona, { scaleX: kc, scaleY: kc*1.05, duration: .22, ease: 'power3.out' }, I); tl.to(corona, { scaleX: kc*1.2, scaleY: 0, duration: .34, ease: 'power2.in' }, I + .62);
  /* muro d’acqua che riempie lo schermo */
  const mh = H+1500, md = C.onda(W+1400, mh, { n: 9, amp: 150, seme: 'muro' }), mc = md.replace(/^M\S+ \S+L/, 'M').replace(/L\S+ \S+Z$/, '');
  const muroA = C.ritaglio({ in: el, x: -700, y: -600, w: W+1400, h: mh, z: 50, disegno: `<path d="${md}" fill="#12CFE3" ${K}/><path data-nb d="${mc}" transform="translate(0 34)" fill="none" stroke="#fff" stroke-width="36" stroke-linecap="round"/><path data-nb d="${mc}" transform="translate(40 130)" fill="none" stroke="#7DF0F8" stroke-width="18" stroke-linecap="round"/>${Array.from({ length: 24 }, () => `<circle data-nb cx="${n1(r0.tra(100, W+1300))}" cy="${n1(r0.tra(320, H+900))}" r="${n1(r0.tra(12, 46))}" fill="#7DF0F8" stroke="${INK}" stroke-width="5"/>`).join('')}` });
  gsap.set(muroA, { y: mh + 200 }); tl.to(muroA, { y: 0, duration: .34, ease: 'power2.out' }, I + .14); tl.to(muroA, { y: mh + 200, duration: .56, ease: 'power1.in' }, I + .58);
  const tonfo = C.titolo([TONFO], { in: el, x: cx, y: P ? 560 : 260, dim: P ? 285 : 380, stili: ['giallo'], lato: 'cx', z: 51 }); C.arriva(tl, tonfo, I + .16, { da: 'botto', d: .16 }); tl.to(tonfo, { y: H + 900, rotation: 8, duration: .5, ease: 'power2.in' }, I + .6); tl.set(tonfo, { autoAlpha: 0 }, I + 1.1); scossa(muroA.firstElementChild, I + .33, 1);
  /* schizzi incollati allo schermo che colano */
  const schermo = strato(52); (P ? [[60,560,1.1],[700,640,1.5],[90,1010,1.7],[640,1180,1.2],[380,1330,1]] : [[90,300,1.3],[330,560,.9],[1180,250,1],[1370,470,1.6],[620,640,.8],[1050,600,1.1]]).forEach(([x, y, s], i) => { const e = C.ritaglio({ in: schermo, x, y, w: 90, h: 110, origine: '50% 0%', disegno: goccia(42, i%2 ? '#8FF4FB' : '#3FE0EE') }); const t = I + .5 + i*.05; gsap.set(e, { scale: 0 }); tl.to(e, { scale: s, duration: .14, ease: 'back.out(3)' }, t); tl.to(e, { y: H + 300, scaleY: s*1.5, duration: 1.5, ease: 'power2.in' }, t + .35 + i*.06); });
  /* una papera si spiaccica sul vetro */
  const spia = C.ritaglio({ in: schermo, x: P ? 165 : 210, y: P ? 1060 : 470, w: 150, h: 120, origine: '50% 50%', disegno: `<g>${D.papera()}<circle data-nb cx="58" cy="38" r="17" fill="#fff" stroke="${INK}" stroke-width="5"/><circle data-nb cx="55" cy="40" r="6" fill="${INK}"/></g>` }), ss = P ? 2.9 : 2.7;
  gsap.set(spia, { scale: 0, rotation: -160 }); tl.to(spia, { scaleX: ss*1.25, scaleY: ss*.85, rotation: 14, duration: .24, ease: 'power2.in' }, I + .72); tl.to(spia, { scaleX: ss, scaleY: ss, duration: .3, ease: 'elastic.out(1,.4)' }, I + .96); tl.to(spia, { y: H, scaleY: ss*1.25, duration: .95, ease: 'power2.in' }, I + 1.3); suono(I + .94, 'quack', { tono: .8 }); suono(I + .92, 'pop'); suono(I + 1.7, 'sospiro', { volume: .4 });

  /* eccola: braccia al cielo */
  const E = I + .98; tl.set(gin, { autoAlpha: 0 }, I + .1); tl.set(m.posa, { bS: 128, aS: 22, bD: -128, aD: -22 }, I + .1);
  tl.fromTo(m.posa, { y: yF + 640*sc, sx: .86, sy: 1.16 }, { y: yF - (P ? 40 : 60), sx: .94, sy: 1.08, duration: .3, ease: 'power3.out', immediateRender: false }, E); tl.to(m.posa, { y: yF, sx: 1.05, sy: .94, duration: .28, ease: 'power2.in' }, E + .34); tl.to(m.posa, { sx: 1, sy: 1, duration: .5, ease: 'elastic.out(1,.4)' }, E + .62); suono(E, 'splash', { volume: .6 }); suono(E + .15, 'tada');
  tl.to(m.posa, { bS: 104, bD: -104, duration: .2, yoyo: true, repeat: 7, ease: 'sine.inOut' }, E + .7); tl.to(m.posa, { busto: 7, testa: -5, duration: .4, yoyo: true, repeat: 3, ease: 'sine.inOut' }, E + .7);
  for (let i = 0; i < 12; i++) { const a = rad(-160 + i*12.7), d = r0.tra(260, 430)*(P ? 1.2 : 1), e = C.ritaglio({ in: mondo, x: cx-20, y: G.acq-60, w: 40, h: 50, z: 5, disegno: goccia(20) }); gsap.set(e, { scale: 0 }); tl.set(e, { scale: r0.tra(.8, 1.7) }, E + .06); tl.to(e, { x: Math.cos(a)*d*1.2, duration: .9, ease: 'none' }, E + .06); tl.to(e, { y: Math.sin(a)*d, rotation: Math.cos(a)*70, duration: .4, ease: 'power2.out' }, E + .06); tl.to(e, { y: 260, rotation: Math.cos(a)*180, duration: .5, ease: 'power2.in' }, E + .46); }

  /* le papere fanno surf */
  const S0 = 9.75, so = strato(10, mondo), ks2 = P ? 1.5 : 1.2, gs = C.ritaglio({ in: so, x: 0, y: G.acq2 + (P ? 60 : 165), w: 1, h: 1, origine: '0 0', disegno: `<path d="M-760 60C-560 40-420-60-250-160C-110-240 70-250 130-150C168-84 110-30 60-60C84-104 30-134-10-96C-40-50 40 40 220 60Z" fill="#22DDE6" ${K}/><path data-nb d="M-600 40C-440 0-330-80-220-134M-420 40C-300 0-200-60-110-150M-220 40C-160 10-110-30-70-90" fill="none" stroke="#B9FBFF" stroke-width="11" stroke-linecap="round"/><path d="M-120-206C-90-252-30-246-14-226C20-258 78-240 88-204C130-204 160-168 146-138C150-108 118-92 104-108C98-160 30-196-30-184C-66-178-100-184-120-206Z" fill="#fff" ${K}/>` });
  const sPap = [[-60, -236, 1.15, '#FFD21F'], [-250, -166, 1, '#FF8FC0'], [-420, -84, .85, '#FFD21F']].map(([x, y, s, c], i) => { const e = C.ritaglio({ in: gs, x: x-75, y: y-104, w: 150, h: 130, z: 2, origine: '50% 90%', disegno: `<path d="M-14 108C30 126 130 122 172 88C176 122 120 142 74 140C30 140 0 128-14 108Z" fill="${['#FF2E3F','#FFD21F','#7A3BFF'][i] === '#7A3BFF' ? '#FF7A00' : ['#FF2E3F','#FFD21F'][i]}" ${K}/><g transform="translate(150 0) scale(-1 1)">${D.papera(c)}</g>` }); gsap.set(e, { scale: s }); ogni(t => gsap.set(e, { rotation: 10 - i*8 + 9*Math.sin(t*7+i*2), y: 9*Math.sin(t*8+i) }), 60); return e; });
  gsap.set(gs, { x: -420, scale: ks2, autoAlpha: 0 }); tl.set(gs, { autoAlpha: 1 }, S0); tl.fromTo(gs, { x: -420 }, { x: W + 1000, duration: P ? 1.75 : 2, ease: 'none', immediateRender: false }, S0); tl.to(gs, { y: -30, duration: .25, yoyo: true, repeat: 7, ease: 'sine.inOut' }, S0);
  suono(S0, 'splash', { volume: .6 }); [.2, .6, 1].forEach((t, i) => suono(S0 + t, 'quack', { tono: 1 + i*.15, volume: .7 }));
  /* l’onda solleva Mimma */
  const su = S0 + (P ? .55 : .85); tl.to(m.posa, { y: yF - 60*sc, rot: 9, duration: .28, ease: 'sine.out' }, su); tl.to(m.posa, { y: yF, rot: 0, duration: .4, ease: 'back.out(2)' }, su + .3);

  /* una botte si apre: c’è un inquilino */
  const br = P ? 120 : 90*1.12, bx = P ? 165 : cx + G.passo - G.r - 4, bby = P ? 1290 : G.wl - G.r - 34, bo = C.ritaglio({ in: mondo, x: bx, y: bby, w: 1, h: 1, z: P ? 9 : 1, origine: '0 0', disegno: `<g>${cerchio(br)}<circle r="${br-16}" fill="#4A1206" ${K}/></g>` }), O = 10.95;
  const inq = C.ritaglio({ in: bo, x: -75, y: -62, w: 150, h: 120, z: 1, origine: '50% 80%', disegno: D.papera() }), cop = C.ritaglio({ in: bo, x: 0, y: 0, w: 1, h: 1, z: 2, origine: `${-(br-16)}px 0`, disegno: fondoBotte(br) + rubinetto(br) });
  gsap.set(inq, { scale: 0 }); tl.to(cop, { x: 5, duration: .05, yoyo: true, repeat: 5 }, O - .32); tl.to(cop, { scaleX: -.34, skewY: 9, duration: .22, ease: 'power2.out' }, O); tl.to(cop, { scaleX: -.24, duration: .5, ease: 'elastic.out(1,.3)' }, O + .22); tl.to(inq, { scale: P ? 1.45 : 1.15, x: P ? 6 : -10, duration: .32, ease: 'back.out(3)' }, O + .1); tl.to(inq, { rotation: -14, duration: .16, yoyo: true, repeat: 5, ease: 'sine.inOut' }, O + .5); suono(O, 'porta'); suono(O + .2, 'quack', { tono: 1.3 });
  if (P) { gsap.set(bo, { x: -420 }); tl.to(bo, { x: 0, rotation: 0, duration: .5, ease: 'back.out(1.4)' }, O - .85); ogni(t => gsap.set(bo, { y: 9*Math.sin(t*2.2) }), 60); }

  /* la papera in relax: turbante e cetrioli */
  const fetta = `<circle r="21" fill="#18A647" ${K}/><circle data-nb r="14" fill="#D6F99B"/>${[0,72,144,216,288].map(a => `<ellipse data-nb transform="rotate(${a}) translate(0 -7)" rx="1.8" ry="3.4" fill="#5DBB3A"/>`).join('')}`;
  const vip = papera(P ? 560 : 1120, P ? 1590 : 815, P ? 2.8 : 1.95, 13, 1, '#FFD21F', `<g transform="translate(4 21) rotate(-4 62 20)"><path d="M34 22C22-4 34-36 62-38C92-42 112-14 92 18C76 8 54 8 34 22Z" fill="#fff" ${K}/><path d="M40 8C46-18 66-30 88-22M58 8C68-6 80-12 96-10" ${L}/></g><g transform="translate(36 34) rotate(-10) scale(.66)">${fetta}</g><path data-nb d="M-6 112Q74 134 154 110" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`), V0 = 11.05;
  const cet = C.ritaglio({ in: vip.firstElementChild.nextElementSibling || vip, x: 63, y: 41, w: 1, h: 1, z: 3, origine: '0 0', disegno: `<g transform="scale(.8)">${fetta}</g>` });
  gsap.set(vip, { x: 1300 }); tl.to(vip, { x: 0, duration: .85, ease: 'power2.out' }, V0); tl.to(cet, { y: -74, x: -6, rotation: -200, duration: .26, ease: 'back.out(2)' }, V0 + 1); tl.to(cet, { y: 0, x: 0, rotation: 0, duration: .2, ease: 'power2.in' }, V0 + 1.5); suono(V0 + 1, 'pop'); suono(V0 + 1.7, 'boing', { volume: .5 }); suono(V0 + .3, 'quack', { tono: .7 });
  /* gran finale: saluti e applausi */
  tl.to(m.posa, { bD: -150, aD: -10, bS: 60, aS: 55, busto: 0, testa: 0, saluto: 1, duration: .3, ease: 'back.out(2)' }, 11.3); suono(11.7, 'applauso');
  for (let i = 0; i < 9; i++) { const q = r0.tra(16, 34)*(P ? 1.3 : 1), x = r0.tra(60, W-60), t = 9.2 + i*.42, e = C.ritaglio({ in: mondo, x, y: G.acq2, w: 1, h: 1, z: 5, disegno: `<circle r="${n1(q)}" fill="#D8FBFF" ${K}/><path data-nb d="M${n1(-q*.5)} ${n1(-q*.2)}Q${n1(-q*.4)} ${n1(-q*.55)} 0 ${n1(-q*.58)}" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>` }); gsap.set(e, { scale: 0 }); tl.to(e, { scale: 1, duration: .2, ease: 'back.out(3)' }, t); tl.to(e, { y: -(P ? 700 : 480), x: r0.tra(-60, 60), duration: 1.7, ease: 'sine.in' }, t); tl.set(e, { scale: 0 }, t + 1.7); if (i%3 === 0) suono(t, 'bolla', { volume: .5 }); }
} });
})();
