/* Suoni e musiche: tutto sintetizzato, nessun file, melodie originali.
   Ogni nota e ogni effetto è calcolato una volta sola come campione, poi suonato da un lettore
   che si stacca da solo quando finisce.
   Suono.accendi() nel clic, musica(nome), suona(nome, { volume: 1, tono: 1 }), pausa(), riprendi(), commuta(), acceso.
   tono moltiplica l'altezza: 1 normale, 2 un'ottava sopra, .5 un'ottava sotto. */
(function () {
'use strict';
const SR = 32000, PI2 = Math.PI*2, { sin, exp, min, max, pow, floor, abs } = Math;

/* ---------- attrezzi per calcolare i campioni ---------- */
const caso = s => () => (s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 2147483648 - 1;
const fai = (dur, fn) => { const n = floor(dur*SR), a = new Float32Array(n); for (let i = 0; i < n; i++) a[i] = fn(i/SR, i); return a; };
const rampa01 = (t, a, b) => t <= a ? 0 : t >= b ? 1 : (t - a)/(b - a);
const inv = (t, att, dur, ril) => min(1, t/att) * min(1, max(0, (dur - t)/ril));
const hz = m => 440*pow(2, (m - 69)/12);
/* filtro a stato variabile: tipo 0 passa basso, 1 passa banda, 2 passa alto */
const filtro = () => { let a = 0, b = 0; return (x, f, q, tipo) => { const g = Math.tan(Math.PI*min(f, SR*.45)/SR), k = 1/q, v1 = (a + g*(x - b))/(1 + g*(g + k)), v2 = b + g*v1; a = 2*v1 - a; b = 2*v2 - b; return tipo === 0 ? v2 : tipo === 1 ? v1*k : x - k*v1 - v2; }; };
/* un ciclo d'onda con le armoniche date, senza superare la metà del campionamento */
const ciclo = (f, amp) => { const a = new Float32Array(1025), n = min(40, floor(SR*.45/f)); for (let h = 1; h <= n; h++) { const k = amp(h); if (k) for (let i = 0; i < 1025; i++) a[i] += k*sin(PI2*h*i/1024); } let p = 0; for (const v of a) p = max(p, abs(v)); for (let i = 0; i < 1025; i++) a[i] /= p || 1; return a; };
const leggi = (o, f) => { const x = (f - floor(f))*1024, i = x | 0; return o[i] + (o[i+1] - o[i])*(x - i); };
const formante = (c, l) => f => exp(-pow((f - c)/l, 2));
function rifinisci(a, picco) { let p = 0; const n = a.length, e = min(160, n >> 2); let media = 0; for (const v of a) media += v; media /= n; for (let i = 0; i < n; i++) { a[i] -= media; p = max(p, abs(a[i])); } const k = p ? picco/p : 0; for (let i = 0; i < n; i++) a[i] *= k * min(1, i/12, (n - 1 - i)/e); return a; }

/* ---------- strumenti: midi -> campione ---------- */
function ottone(f, dur, att, vibr) {
  const cupo = ciclo(f, h => pow(h, -2)), vivo = ciclo(f, h => pow(h, -.85)*exp(-h*f/4200)); let ph = 0;
  return fai(dur, t => { ph += f*(1 - .035*exp(-t*45) + vibr*rampa01(t, .25, .5)*sin(PI2*5.4*t))/SR; const l = min(1, t/att)*(.62 + .38*exp(-t*7)); return (leggi(cupo, ph)*(1 - l) + leggi(vivo, ph)*l)*min(1, t/att); });
}
const modi = (f, dur, m, colpo = 0) => { const r = caso(77), q = filtro(); return fai(dur, t => { let v = 0; for (const [k, a, d] of m) if (f*k < SR*.45) v += a*sin(PI2*f*k*t)*exp(-t*d); return v + (colpo ? colpo*q(r(), 2600, 1, 1)*exp(-t*260) : 0); }); };
const STR = {
  uku(m) { /* corda pizzicata di nylon */
    const f = hz(m), N = SR/f - .5, L = floor(N), fr = N - L, buf = new Float32Array(L + 2), r = caso(m*97 + 5); let p = 0;
    for (let i = 0; i < L + 1; i++) { p += (r() - p)*.42; buf[i] = p; } const punto = floor(L*.22), b2 = Float32Array.from(buf); for (let i = 0; i <= L; i++) buf[i] -= b2[(i + punto) % (L + 1)]*.7;
    const n = L + 1, perdita = pow(.001, 1/(f*(m > 71 ? .75 : 1.05))), cassa = filtro(); let w = 0, prec = 0;
    return fai(.95, () => { const a = buf[w], b = buf[(w + 1) % n], y = b*(1 - fr) + a*fr; buf[w] = (y + prec)*.5*perdita; prec = y; w = (w + 1) % n; return y + cassa(y, 420, 2.2, 1)*.9; });
  },
  basso(m) { const f = hz(m); return modi(f, .8, [[1, 1, 5], [2, .55, 8], [3, .28, 12], [4, .16, 17], [5, .08, 24]], .5); },
  tuba: m => ottone(hz(m), 1.1, .035, .002),
  tromba: m => ottone(hz(m), 1.6, .022, .005),
  fischio(m) { const f = hz(m), r = caso(m), q = filtro(); let ph = 0; return fai(1.5, t => { ph += f*(1 - .05*exp(-t*38) + .009*rampa01(t, .12, .3)*sin(PI2*6*t))/SR; return (sin(PI2*ph) + .09*sin(PI2*2*ph) + q(r(), f, 5, 1)*.16)*min(1, t/.02); }); },
  kazoo(m) { const f = hz(m), F1 = formante(950, 420), F2 = formante(2300, 700), o = ciclo(f, h => .22/h + F1(h*f)*.8 + F2(h*f)*.42); let ph = 0; return fai(1.5, t => { ph += f*(1 - .07*exp(-t*26) + .012*rampa01(t, .15, .3)*sin(PI2*6.3*t))/SR; const v = leggi(o, ph); return (v + .3*v*v*v)*min(1, t/.02); }); },
  clarino(m) { const f = hz(m), o = ciclo(f, h => (h % 2 ? 1 : .12)*pow(h, -1.15)*exp(-h*f/3600)); let ph = 0; return fai(1.5, t => { ph += f*(1 + .005*rampa01(t, .2, .4)*sin(PI2*4.8*t))/SR; return leggi(o, ph)*min(1, t/.04); }); },
  marimba: m => modi(hz(m), 1.5, [[1, 1, 3.6], [3.93, .32, 11], [9.2, .1, 30]], .25),
  campane: m => modi(hz(m), 1.2, [[1, 1, 4], [2.76, .5, 6], [5.4, .25, 11], [8.9, .1, 20]], .1),
  tappeto(m) { const f = hz(m), o = ciclo(f, h => pow(h, -1.9)); return fai(5.2, t => { const e = min(1, t/1.1)*min(1, max(0, (5.2 - t)/1.5)); return (leggi(o, f*t) + leggi(o, f*1.0035*t + .3) + leggi(o, f*.9968*t + .6))*e*(.88 + .12*sin(PI2*.4*t)); }); },
  /* percussioni: l'altezza sceglie il pezzo */
  perc(m) {
    const r = caso(m*31 + 3), q = filtro(), q2 = filtro();
    if (m === 0) { let ph = 0; return fai(.3, t => { ph += (58 + 130*exp(-t*38))/SR; return sin(PI2*ph)*exp(-t*13) + q(r(), 1700, 1, 1)*.35*exp(-t*150); }); } /* cassa */
    if (m === 1) return fai(.2, t => q(r(), 2600, .7, 1)*exp(-t*24) + .55*sin(PI2*205*t)*exp(-t*36)); /* rullante */
    if (m === 2) return fai(.09, t => q(r(), 7500, .8, 2)*min(1, t/.012)*exp(-t*50)); /* uovo */
    if (m === 3) return modi(870, .12, [[1, 1, 42], [1.51, .5, 60]], .3); /* legnetto acuto */
    if (m === 4) return modi(610, .14, [[1, 1, 38], [1.51, .5, 55]], .3); /* legnetto grave */
    if (m === 5) return fai(1.1, t => (q(r(), 6200, .6, 2)*.8 + q2(r(), 3800, 2, 1)*.7)*exp(-t*4.5)); /* piatto */
    return modi(2350, 1.4, [[1, .6, 2.6], [2.41, .5, 3.2], [3.9, .3, 5]]); /* 6: triangolo */
  }
};

/* ---------- effetti ---------- */
const somma = (dur, ...p) => { const a = new Float32Array(floor(dur*SR)); for (const [t0, b, k = 1] of p) { const o = floor(t0*SR); for (let i = 0; i < b.length && o + i < a.length; i++) a[o+i] += b[i]*k; } return a; };
const coda = (b, dur, ril) => { const n = min(b.length, floor(dur*SR)), e = ril*SR; return b.slice(0, n).map((v, i) => v*min(1, (n - i)/e)); };
const EFF = {
  passo: [.85, () => { const r = caso(11), q = filtro(); let ph = 0; return fai(.13, t => { ph += (95 + 190*exp(-t*60))/SR; return sin(PI2*ph)*exp(-t*34) + q(r(), 1300, 1.2, 1)*.7*exp(-t*70); }); }],
  pop: [.8, () => { let ph = 0; return fai(.11, t => { ph += (320 + 1500*pow(t/.11, 1.6))/SR; return sin(PI2*ph)*min(1, t/.004)*exp(-t*22); }); }],
  clacson: [.5, () => { const u = d => { const a = ciclo(349, h => pow(h, -.7)*exp(-h*349/2600)), b = ciclo(440, h => pow(h, -.7)*exp(-h*440/2600)); return fai(d, t => { const g = 1 - .05*exp(-t*40); return (leggi(a, 349*g*t) + leggi(b, 440*g*t))*inv(t, .012, d, .04); }); }; return somma(.62, [0, u(.13)], [.2, u(.4)]); }],
  porta: [.5, () => { const r = caso(21), q = filtro(), r2 = caso(5), q2 = filtro(); let ph = 0;
    return somma(1, [0, fai(.62, t => q(r(), 5200 - 3600*t/.62, 1.1, 1)*inv(t, .02, .62, .3))], [.12, fai(.4, t => { ph += (520 + 260*sin(t*9) + 40*sin(PI2*31*t))/SR; return sin(PI2*ph)*.13*inv(t, .05, .4, .15); })], [.62, fai(.25, t => sin(PI2*(118*t - 60*t*t))*exp(-t*20)*.95 + q2(r2(), 900, 1, 1)*.8*exp(-t*45))]); }],
  motore: [.6, () => { const r = caso(9), q = filtro(), q2 = filtro(); let ph = 0; return fai(2.2, t => { const giri = 17 + 15*rampa01(t, .15, .7) - 9*rampa01(t, .95, 1.1) + 14*rampa01(t, 1.1, 1.9); ph += giri/SR; const c = ph - floor(ph), sc = exp(-c*7), alt = floor(ph) % 3 === 0 ? 1 : .72; return (q(sc*alt*2 - .4 + r()*sc*.6, 210 + giri*9, 2.2, 0) + q2(r(), 700, .8, 1)*(.12 + .2*sc))*inv(t, .06, 2.2, .45); }); }],
  campanello: [.5, () => { const d = f => modi(f, 1, [[1, 1, 4.5], [2.01, .35, 6], [2.98, .3, 9], [5.2, .14, 16]], .15); return somma(1.3, [0, d(1318.5)], [.24, d(1046.5)]); }],
  quack: [.6, () => { const un = (d, f0) => { const a = filtro(), b = filtro(), r = caso(f0); let ph = 0; return fai(d, t => { const u = t/d; ph += (f0*(1.12 - .42*u) + r()*14)/SR; const c = ph - floor(ph), s = (c < .28 ? 1 - c/.14 : 0) + r()*.08; return (a(s, 1150 - 260*u, 4, 1) + b(s, 2350 - 300*u, 5, 1)*.8)*inv(t, .012, d, .06); }); }; return somma(.52, [0, un(.2, 285)], [.25, un(.25, 262)]); }],
  muu: [.6, () => { const a = filtro(), b = filtro(), c = filtro(), r = caso(4); let ph = 0; return fai(1.5, t => { const u = t/1.5; ph += (118 + 62*sin(Math.PI*pow(u, .6)) + 2.5*sin(PI2*6*t) + r()*3)/SR; const s = 1 - 2*(ph - floor(ph)), ap = rampa01(u, .08, .4)*(1 - .5*rampa01(u, .75, 1)); return (a(s, 260 + 330*ap, 4, 1) + b(s, 780 + 330*ap, 5, 1)*(.25 + .6*ap) + c(s, 2300, 4, 1)*.12*ap)*inv(t, .09, 1.5, .35); }); }],
  strappo: [.42, () => { const r = caso(33), q = filtro(), q2 = filtro(); let g = 0, k = 0; return fai(.5, t => { const u = t/.5; if (--k <= 0) { k = 40 + abs(r())*150; g = .25 + abs(r()); } const n = r()*g; return (q(n, 1500 + 3800*u, .9, 1) + q2(n, 5200, .8, 2)*.35)*inv(t, .02, .5, .1)*(.55 + .45*u); }); }],
  tamburo: [.95, () => { const col = (f, d) => { const r = caso(f), q = filtro(); let ph = 0; return fai(d, t => { ph += f*(1 + .9*exp(-t*32))/SR; return sin(PI2*ph)*exp(-t*9) + .35*sin(PI2*ph*1.59)*exp(-t*16) + q(r(), 1500, .8, 1)*.6*exp(-t*70); }); }; return somma(.85, [0, col(104, .8)], ...[.2, .27, .335, .395, .45].map((t, i) => [t, col(128, .3), .3 - i*.045])); }],
  botto: [1.1, () => { const r = caso(8), q = filtro(), q2 = filtro(); let ph = 0; return fai(.9, t => { ph += (46 + 190*exp(-t*17))/SR; const s = sin(PI2*ph)*exp(-t*5.5)*1.4; return s/(1 + abs(s)*.6) + q(r(), 350 + 4200*exp(-t*12), .8, 0)*1.5*exp(-t*7) + q2(r(), 2400, .8, 1)*.6*exp(-t*45); }); }],
  tada: [.58, () => { const ac = (ns, d) => ns.map(m => coda(ottone(hz(m), d, .02, .005), d, .12)); const a = ac([67, 72, 76, 55], .16), b = ac([67, 72, 76, 79, 48], 1.25); return somma(1.6, ...a.map(x => [0, x, .8]), ...b.map(x => [.21, x]), [.21, rifinisci(STR.perc(5), .9), .8], [.21, rifinisci(STR.perc(0), .9), 1.2]); }],
  splash: [.8, () => { const r = caso(61), q = filtro(), q2 = filtro(), g = [], k = caso(12); for (let i = 0; i < 15; i++) { const f = 500 + abs(k())*1500, d = .05 + abs(k())*.05; g.push([.16 + abs(k())*.75, fai(d, t => sin(PI2*(f*t + f*5*t*t))*Math.sin(Math.PI*t/d)), .1 + abs(k())*.15]); } return somma(1.15, [0, fai(1.1, t => (q(r(), 700 + 3600*exp(-t*5), .7, 1)*1.2 + q2(r(), 420, 1, 0)*exp(-t*14)*1.6)*min(1, t/.012)*exp(-t*4.8))], ...g); }],
  bolla: [.5, () => { const b = (f, d) => { let ph = 0; return fai(d, t => { ph += f*(1 + 1.5*pow(t/d, 2))/SR; return sin(PI2*ph)*Math.pow(Math.sin(Math.PI*t/d), .7); }); }; return somma(.3, [0, b(330, .1)], [.1, b(480, .08), .7], [.19, b(620, .07), .5]); }],
  fischio: [.34, () => { const r = caso(2), q = filtro(); let ph = 0; return fai(.95, t => { const u = t/.95, f = u < .45 ? 620 + 1150*pow(sin(u/.45*Math.PI/2), 2) : 1770 - 1250*pow((u - .45)/.55, 1.3); ph += f*(1 + .012*sin(PI2*7*t))/SR; return (sin(PI2*ph) + .12*sin(PI2*3*ph) + q(r(), f, 4, 1)*.18)*inv(t, .03, .95, .1); }); }],
  boing: [.65, () => { let ph = 0, pm = 0; return fai(.75, t => { const f = 175 + 60*t + 75*exp(-t*4)*sin(PI2*(15 - 6*t)*t); ph += f/SR; pm += f*2.02/SR; return sin(PI2*ph + 2.6*exp(-t*3.5)*sin(PI2*pm))*min(1, t/.004)*exp(-t*4.6); }); }],
  applauso: [.5, () => { const k = caso(40), p = []; const m = Array.from({ length: 9 }, (_, i) => { const r = caso(i + 70), q = filtro(), f = 850 + i*190; return fai(.045, t => q(r(), f, 1.6, 1)*exp(-t*95)); }); for (let i = 0; i < 330; i++) { const t = (k() + 1)*1.25; p.push([t, m[floor((k() + 1)*4.49)], (.35 + abs(k())*.65)*rampa01(t, -.15, .3)*(1 - rampa01(t, 1.6, 2.55))]); } return somma(2.7, ...p); }],
  sospiro: [.5, () => { const r = caso(17), a = filtro(), b = filtro(), o = ciclo(230, h => pow(h, -1.6)); let ph = 0; return fai(1.35, t => { const u = t/1.35, s = min(1, t/.18)*pow(1 - u, 1.3); ph += (300 - 120*pow(u, .7))/SR; const n = r()*.55 + leggi(o, ph)*.4; return (a(n, 820 - 260*u, 3, 1) + b(n, 1450 - 350*u, 4, 1)*.6 + n*.05)*s; }); }]
};

/* ---------- musiche ---------- */
const SEMI = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 };
const midi = s => { const m = /^([a-g])(#?)(\d)$/.exec(s); return SEMI[m[1]] + (m[2] ? 1 : 0) + 12*(+m[3] + 1); };
/* "e5:1 -:.5 g5:.5" -> [[quarto, midi, durata]], le barre sono solo per leggere */
const mel = (s, da = 0) => { let t = da; const r = []; for (const x of s.replace(/\|/g, ' ').trim().split(/\s+/)) { const [n, d] = x.split(':'); if (n !== '-') r.push([t, midi(n), +d]); t += +d; } return r; };
const ACC = { C: [0, 4, 7], C7: [0, 4, 7, 10], F: [5, 9, 0], Fm: [5, 8, 0], G: [7, 11, 2], G7: [7, 11, 2, 5], D7: [2, 6, 9, 0], Dm: [2, 5, 9], A7: [9, 1, 4, 7], Am: [9, 0, 4] };
const sopra = (pc, base) => base + ((pc - base) % 12 + 12) % 12;
const pezzo = (bpm, battute, swing, eco, vol) => { const ev = [], B = { bpm, quarti: battute*4, eco, vol, ev,
  nota(q, str, m, d, v) { const i = floor(q), f = q - i; ev.push([i + (f < .5 ? f*2*swing : swing + (f - .5)*2*(1 - swing)), str, m, d, v]); },
  linea(str, note, v, tr = 0, stacco = .92) { for (const [q, m, d] of note) B.nota(q, str, m + tr, d*stacco, v*(q % 2 === 0 ? 1.08 : .96)); } }; return B; };
const COMPONI = {
  viaggio() { /* passeggiata buffa: tuba, ukulele, fischiettata e risposta del kazoo */
    const B = pezzo(138, 24, .62, .1, .34);
    const A = 'g4:.5 c5:.5 e5:.5 c5:.5 g5:1 -:.5 e5:.5 | d#5:.5 e5:.5 g5:.5 e5:.5 c5:1 -:1 | a4:.5 c5:.5 f5:.5 c5:.5 a5:1 -:.5 f5:.5 | g5:.5 f#5:.5 g5:.5 e5:.5 c5:1 -:1 | f#5:.5 a5:.5 f#5:.5 d5:.5 c5:1 d5:1 | b4:.5 d5:.5 f5:.5 g5:.5 b5:1 -:.5 g5:.5 | ';
    B.linea('fischio', mel(A + 'e5:.5 g5:.5 e5:.5 c5:.5 d5:.5 d#5:.5 e5:1 | d5:.5 b4:.5 g4:1 -:2'), .23, 12);
    B.linea('kazoo', mel('a4:1.5 c5:.5 f5:1 e5:.5 d5:.5 | g#4:1.5 c5:.5 f5:1 d#5:1 | g4:1 e5:1 d#5:.5 e5:.5 c5:1 | c#5:.5 e5:.5 a4:1 -:.5 g4:.5 a4:.5 c#5:.5 | d5:1.5 f#5:.5 a5:1 f#5:1 | f5:.5 e5:.5 d5:.5 b4:.5 g4:1 b4:1 | c5:.5 -:.5 e5:.5 -:.5 g5:.5 f#5:.5 g5:.5 a5:.5 | g5:.5 -:.5 g4:.5 -:.5 g4:1 -:1', 32), .3, 0);
    const fine = 'e5:.5 g5:.5 e5:.5 c5:.5 a4:.5 b4:.5 d5:1 | c5:.5 -:.5 g4:.5 g#4:.5 a4:.5 b4:.5 c5:1'; B.linea('fischio', mel(A + fine, 64), .2, 12); B.linea('kazoo', mel(A + fine, 64), .17, 0);
    const giro = 'C C F C D7 G7 C G7 F Fm C A7 D7 G7 C G7 C C F C D7 G7 C C'.split(' ');
    giro.forEach((n, b) => { const a = ACC[n], q = b*4, r = sopra(a[0], 36), u = [...new Set(a.map(p => sopra(p, 62)))].sort((x, y) => x - y);
      if (b === 7) B.linea('tuba', mel('g2:.5 a2:.5 b2:.5 c3:.5 d3:.5 d#3:.5 e3:.5 f3:.5', q), .5, 0, .8); /* la tuba si prende un assolo */
      else if (b === 15) B.linea('tuba', mel('g2:1 g2:1 g2:.5 -:.5 c#3:.5 d3:.5', q), .5, 0, .7);
      else { B.nota(q, 'tuba', r, .75, .52); B.nota(q + 2, 'tuba', sopra(a[2], 36) > 44 ? sopra(a[2], 36) - 12 : sopra(a[2], 36), .75, .46); }
      for (const [d, v] of [[1, .42], [1.5, .2], [3, .42], [3.5, .25]]) u.forEach((m, i) => B.nota(q + d + i*.012, 'uku', m, 1, v));
      B.nota(q, 'perc', 0, 1, .42); B.nota(q + 2, 'perc', 0, 1, .34); for (let i = 0; i < 8; i++) B.nota(q + i/2, 'perc', 2, 1, i % 2 ? .24 : .15);
      if (b % 4 === 3) { B.nota(q + 2.5, 'perc', 3, 1, .34); B.nota(q + 3, 'perc', 4, 1, .4); } });
    return B;
  },
  attesa() { /* in punta di piedi */
    const B = pezzo(100, 8, .58, .3, .38);
    B.linea('basso', mel('a2:1 -:1 e3:1 -:1 | a2:1 c3:1 d#3:1 e3:1 | d3:1 -:1 a2:1 -:1 | e3:1 d#3:1 e3:1 g#2:1 | a2:1 -:1 e3:1 -:1 | f2:1 a2:1 c3:1 d#3:1 | d#3:1 d3:1 c#3:1 c3:1 | b2:1 e3:1 g#3:.5 e3:.5 -:1'), .95);
    B.linea('clarino', mel('-:2 e4:.5 f4:.5 e4:.5 d#4:.5 | e4:1 -:3 | -:2 a4:.5 a#4:.5 a4:.5 g#4:.5 | a4:1 -:3 | -:1 c5:.5 b4:.5 a#4:.5 a4:.5 g#4:1 | a4:1 -:3 | d#5:.5 -:.5 d5:.5 -:.5 c#5:.5 -:.5 c5:.5 -:.5 | b4:1 g#4:.5 e4:.5 -:2'), .2, 0, .85);
    for (let q = 0; q < 32; q++) B.nota(q, 'perc', q % 2 ? 4 : 3, 1, q % 2 ? .2 : .26);
    [57, 57, 53, 56].forEach((m, i) => { B.nota(i*8, 'tappeto', m, 8, .1); B.nota(i*8, 'tappeto', m + 6 + (i > 1 ? 1 : 0), 8, .055); });
    for (let i = 0; i < 4; i++) B.nota(28 + 2 + i/2, 'perc', 1, 1, .05 + i*.03);
    return B;
  },
  spa() { /* galleggiare */
    const B = pezzo(66, 8, .5, .5, .42);
    const acc = [[53, 60, 64, 69], [52, 60, 67, 71], [50, 57, 64, 65], [46, 57, 62, 65], [53, 60, 64, 69], [45, 55, 60, 64], [46, 58, 62, 69], [48, 58, 62, 65]];
    acc.forEach((a, b) => { const q = b*4; a.forEach((m, i) => B.nota(q, 'tappeto', m, 5.6, i ? .15 : .24));
      const su = a.slice(1).map(m => m + 12); [0, 1, 2, 1, 2, 0].forEach((k, i) => B.nota(q + .5 + i*.5, 'marimba', su[k] - (i === 5 ? 12 : 0), 2, .2 - i*.012)); B.nota(q, 'marimba', a[0], 2, .34); });
    B.linea('marimba', mel('-:4 | -:2 g5:1 e5:1 | f5:1.5 e5:.5 c5:2 | -:2 d5:1 f5:1 | a5:2 g5:1 e5:1 | c5:3 -:1 | d5:1 f5:1 a5:1.5 g5:.5 | f5:3 -:1'), .4, 0, 3);
    for (const [q, m] of [[3, 96], [11, 93], [19, 89], [27, 96]]) B.nota(q, 'campane', m, 3, .06);
    return B;
  },
  festa() { /* marcetta */
    const B = pezzo(120, 16, .5, .12, .33);
    const A = mel('d5:1 d5:.5 e5:.5 d5:1 b4:1 | g4:.5 b4:.5 d5:.5 g5:.5 d5:2 | e5:1 e5:.5 f#5:.5 g5:1 e5:1 | d5:1.5 c5:.5 b4:2 | c#5:1 e5:.5 c#5:.5 a4:1 c#5:1 | d5:.5 e5:.5 f#5:.5 g5:.5 a5:2 | g5:1 d5:.5 d5:.5 e5:.5 d5:.5 b4:.5 a4:.5 | g4:1 b4:.5 b4:.5 g4:1 -:1');
    const T = mel('e5:1 g5:.5 e5:.5 c5:1 e5:1 | g5:1 a5:.5 g5:.5 e5:2 | f5:1 a5:.5 f5:.5 c5:1 f5:1 | e5:1.5 f5:.5 g5:2 | d5:1 f5:.5 d5:.5 a4:1 d5:1 | b4:.5 c5:.5 d5:.5 e5:.5 f5:1 b5:1 | c6:1 g5:.5 g5:.5 a5:.5 g5:.5 e5:.5 d5:.5 | c5:1 d5:1 d5:.5 e5:.5 f#5:1', 32);
    B.linea('tromba', A, .3, 0, .82); B.linea('campane', A, .09, 12); B.linea('fischio', T, .2, 12, .88); B.linea('campane', T, .12, 12); B.linea('tromba', T, .13, -12, .8);
    'G G C G A7 D7 G G C C F C Dm G7 C D7'.split(' ').forEach((n, b) => { const a = ACC[n], q = b*4, r = sopra(a[0], 36), s = sopra(a[2], 36);
      B.nota(q, 'tuba', r, .7, .5); B.nota(q + 2, 'tuba', s > 44 ? s - 12 : s, .7, .46);
      for (const d of [1, 3]) a.slice(0, 3).forEach(p => { B.nota(q + d, 'tromba', sopra(p, 57), .3, .085); B.nota(q + d, 'uku', sopra(p, 62), 1, .3); });
      B.nota(q, 'perc', 0, 1, .5); B.nota(q + 2, 'perc', 0, 1, .44);
      for (const [d, v] of [[1, .36], [1.5, .15], [1.75, .19], [3, .36], [3.5, .19]]) B.nota(q + d, 'perc', 1, 1, v);
      if (b % 8 === 7) for (let i = 0; i < 8; i++) B.nota(q + 2 + i/4, 'perc', 1, 1, .08 + i*.024);
      if (b % 4 === 0) B.nota(q, 'perc', 5, 1, b % 8 ? .16 : .26); });
    return B;
  }
};
const brani = {}, brano = n => brani[n] || (COMPONI[n] ? (brani[n] = COMPONI[n](), brani[n].ev.sort((a, b) => a[0] - b[0]), brani[n]) : null);

/* ---------- campioni in memoria ---------- */
const grezzi = new Map(), pronti = new Map();
function grezzo(k) { let a = grezzi.get(k); if (!a) { const [s, m] = k.split('/'); a = rifinisci(s === 'eff' ? EFF[m][1]() : STR[s](+m), .9); grezzi.set(k, a); } return a; }
function campione(c, k) { let b = pronti.get(k); if (!b) { const a = grezzo(k); b = c.createBuffer(1, a.length, SR); b.getChannelData(0).set(a); pronti.set(k, b); grezzi.set(k, true); } return b; }
/* calcolo in anticipo, a piccoli pezzi, così l'animazione non perde quadri */
let coda1 = null;
function prepara() {
  if (coda1) return; coda1 = []; const visti = new Set(), metti = k => { if (!visti.has(k)) { visti.add(k); coda1.push(k); } };
  const note = n => brano(n).ev.forEach(e => metti(e[1] + '/' + e[2]));
  note('viaggio'); Object.keys(EFF).forEach(n => metti('eff/' + n)); ['attesa', 'spa', 'festa'].forEach(note);
  const giro = () => { try { const t = performance.now(); while (coda1.length && performance.now() - t < 4) grezzo(coda1.shift()); } catch (e) { coda1.length = 0; } if (coda1.length) setTimeout(giro, 24); }; giro();
}

/* ---------- uscita: volume, compressore, limite morbido ---------- */
function impianto(c) {
  const g = v => { const n = c.createGain(); n.gain.value = v; return n; }, I = { mus: g(1), eff: g(1), eco: g(1), fine: g(1) };
  const comp = c.createDynamicsCompressor(); comp.threshold.value = -13; comp.knee.value = 10; comp.ratio.value = 5; comp.attack.value = .004; comp.release.value = .18;
  const dopo = g(.72), lim = c.createWaveShaper(), n = 2049, cu = new Float32Array(n); for (let i = 0; i < n; i++) { const x = i/(n - 1)*2 - 1, a = abs(x); cu[i] = (a < .6 ? a : .6 + .32*Math.tanh((a - .6)/.32))*Math.sign(x); } lim.curve = cu;
  const rit = c.createDelay(1), giro = g(.36), scuro = c.createBiquadFilter(); rit.delayTime.value = .31; scuro.type = 'lowpass'; scuro.frequency.value = 2200;
  I.eco.connect(rit); rit.connect(scuro); scuro.connect(giro); giro.connect(rit); scuro.connect(I.mus);
  I.mus.connect(I.fine); I.eff.connect(I.fine); I.fine.connect(comp); comp.connect(dopo); dopo.connect(lim); lim.connect(c.destination); return I;
}
const voci = new Set();
/* un lettore e un volume, staccati appena finito */
function voce(c, k, dest, t, vol, dur, passo) {
  const s = c.createBufferSource(), g = c.createGain(), b = campione(c, k); s.buffer = b; if (passo) s.playbackRate.value = passo; g.gain.setValueAtTime(vol, t);
  s.connect(g); g.connect(dest); const v = { s, g, dest }; voci.add(v); s.onended = () => { s.disconnect(); g.disconnect(); voci.delete(v); }; s.start(t);
  if (dur && dur < b.duration) { g.gain.setTargetAtTime(0, t + dur, .022); s.stop(t + dur + .16); } return v;
}
function apri(c, I, nome, t, vol0) {
  const P = brano(nome), g = c.createGain(), e = c.createGain(); g.gain.setValueAtTime(vol0, c.currentTime); if (vol0 < 1) g.gain.linearRampToValueAtTime(1, t + .7);
  const v = c.createGain(); v.gain.value = P.vol; v.connect(g); g.connect(I.mus); e.gain.value = P.eco; g.connect(e); e.connect(I.eco); return { nome, P, v, g, e, i: 0, t0: t, fine: 0 };
}
function programma(c, b, a) {
  const q = 60/b.P.bpm, giro = b.P.quarti*q, ev = b.P.ev, ora = c.currentTime;
  for (;;) { if (b.i >= ev.length) { b.i = 0; b.t0 += giro; } const e = ev[b.i], t = b.t0 + e[0]*q; if (t > a) return; b.i++;
    if (t < ora - .06) { if (b.t0 + giro < ora) b.t0 += giro*floor((ora - b.t0)/giro); continue; } /* in ritardo: si salta, senza raffiche */
    voce(c, e[1] + '/' + e[2], b.v, max(t, ora), e[4], e[1] === 'perc' ? 0 : e[3]*q); }
}
function chiudi(c, b) { const t = c.currentTime; b.fine = t + .75; b.g.gain.cancelScheduledValues(t); b.g.gain.setValueAtTime(b.g.gain.value, t); b.g.gain.linearRampToValueAtTime(0, t + .7); for (const v of voci) if (v.dest === b.v) try { v.s.stop(b.fine); } catch (e) {} }
const stacca = b => { b.v.disconnect(); b.g.disconnect(); b.e.disconnect(); };

/* ---------- comandi ---------- */
let ctx = null, I = null, on = true, inPausa = false, voluta = '', suona1 = [], orologio = 0, spegni = 0, natoA = 0, corre = false, fermoDa = 0, tVisto = -1;
const prova = fn => (...a) => { try { return fn(...a); } catch (e) { return undefined; } }; /* l'audio non deve mai fermare la storia */
const zitto = p => { if (p && p.catch) p.catch(() => {}); };
const deve = () => !!ctx && on && !inPausa && !document.hidden;
function volume(v, tau) { const p = I.fine.gain, t = ctx.currentTime; p.cancelScheduledValues(t); p.setValueAtTime(p.value, t); p.setTargetAtTime(v, t, tau); }
function aggiorna() {
  if (!ctx) return; clearTimeout(spegni);
  if (deve()) { if (ctx.state !== 'running') zitto(ctx.resume()); if (!corre) { corre = true; volume(1, .04); } if (!orologio) orologio = setInterval(battito, 70); battito(); }
  else { if (corre) volume(0, .02); corre = false; clearInterval(orologio); orologio = 0; const via = prova(() => { if (!deve() && ctx.state === 'running') zitto(ctx.suspend()); }); document.hidden ? via() : (spegni = setTimeout(via, 130)); }
}
const battito = prova(() => {
  if (!deve()) return; const ora = ctx.currentTime;
  /* iOS dopo una telefonata: contesto "running" ma orologio fermo */
  if (ora !== tVisto) { tVisto = ora; fermoDa = performance.now(); } else if (ctx.state === 'running' && performance.now() - fermoDa > 1500) { fermoDa = performance.now(); const r = () => { if (deve()) zitto(ctx.resume()); }; const p = ctx.suspend(); p && p.then ? p.then(r, r) : r(); }
  if (ctx.state !== 'running' && performance.now() - natoA > 1500) return;
  const viva = suona1.find(b => !b.fine);
  if (voluta && (!viva || viva.nome !== voluta)) { if (viva) chiudi(ctx, viva); suona1.push(apri(ctx, I, voluta, ora + (viva ? .25 : .06), viva ? 0 : 1)); }
  suona1 = suona1.filter(b => { if (b.fine && ora > b.fine + .1) { stacca(b); return false; } if (!b.fine) programma(ctx, b, ora + .4); return true; });
});
const accendi = prova(() => {
  if (!ctx) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return; ctx = new A(); I = impianto(ctx); I.fine.gain.value = 0; natoA = fermoDa = performance.now(); ctx.onstatechange = prova(() => { if (deve() && ctx.state === 'suspended') zitto(ctx.resume()); });
    ['pointerup', 'touchend', 'click', 'keydown'].forEach(n => document.addEventListener(n, sblocca, { capture: true, passive: true })); }
  const s = ctx.createBufferSource(); s.buffer = ctx.createBuffer(1, 1, 22050); s.connect(ctx.destination); s.onended = () => s.disconnect(); s.start(0); /* sblocco per iOS */
  if (ctx.state !== 'running') zitto(ctx.resume()); inPausa = false; aggiorna(); prepara();
});
const sblocca = prova(() => { if (deve() && ctx.state !== 'running') { natoA = performance.now(); zitto(ctx.resume()); } });
/* la storia riparte anche con "avanti" senza riprendi(): una musica nuova o un effetto tolgono la pausa */
const riparte = () => { if (inPausa && !document.hidden) { inPausa = false; aggiorna(); } };
window.Suono = {
  accendi,
  musica: prova(n => { if (n && !COMPONI[n]) return; const nuova = n !== voluta; voluta = n || ''; if (!n) { if (ctx) suona1.forEach(b => b.fine || chiudi(ctx, b)); } else if (nuova) riparte(); battito(); }),
  suona: prova((n, o) => { if (!EFF[n] || !ctx) return; riparte(); if (!deve() || (ctx.state !== 'running' && performance.now() - natoA > 1500)) return; let k = 0; for (const v of voci) if (v.dest === I.eff) k++; if (k > 18) return;
    const { volume: v = 1, tono = 1 } = o || {}, t = +tono > 0 ? min(4, max(.25, +tono)) : 1, w = Number.isFinite(+v) ? min(1.6, max(0, +v)) : 1; if (w) voce(ctx, 'eff/' + n, I.eff, ctx.currentTime + .005, EFF[n][0]*w, 0, t); }),
  pausa: prova(() => { inPausa = true; aggiorna(); }),
  riprendi: prova(() => { inPausa = false; aggiorna(); }),
  commuta: prova(() => { on = !on; if (!on && ctx) for (const v of voci) if (v.dest === I.eff) try { v.s.stop(ctx.currentTime + .12); } catch (e) {} aggiorna(); return on; }),
  get acceso() { return on; },
  nomi: Object.keys(EFF),
  /* solo per i controlli: stesso impianto su un contesto fuori linea */
  _prova: { stato: () => ({ ctx, voci: voci.size, brani: suona1.map(b => b.nome), I }), rendi(tipo, nome, sec) { const c = new OfflineAudioContext(1, floor(44100*sec), 44100), J = impianto(c); if (tipo === 'musica') programma(c, apri(c, J, nome, .05, 1), sec); else voce(c, 'eff/' + nome, J.eff, .005, EFF[nome][0]); return c.startRendering().then(b => { voci.clear(); return b.getChannelData(0); }); } }
};
document.addEventListener('visibilitychange', prova(aggiorna));
addEventListener('load', () => setTimeout(prova(prepara), 1200));
})();
