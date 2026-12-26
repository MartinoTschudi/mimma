/* Scena 2: il viaggio. Tutto il mondo è in "unità bus" (D.bus a scala 1, strada a y 382); mondo = zoom della cinepresa. */
Storia.scena({ id: 'bus', titolo: 'Il viaggio in autobus', durata: 19, musica: 'viaggio', fermi: [1.5, 3.8, 6.4, 8.6, 13.5, 16.7], colori: ['#FF2E3F', '#FFD21F', '#1E9BFF'],
costruisci({ el, tl, C, D, T, F, P, W, H, mimma, strato, ogni, suono }) {
const TB = T.bus, { K, L, INK, R } = D, U = P ? 1.6 : 1.2, SUOLO = P ? 1430 : 840, CX = P ? 562 : 592, n = C.n1;
const st = { t: 0 }, cam = { z: 1, x: CX, y: 0 }; tl.fromTo(st, { t: 0 }, { t: 19, duration: 19, ease: 'none' }, 0);
const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), k = (t, a, b) => cl((t - a)/(b - a)), li = x => x*x*(3 - 2*x), sm = (t, a, b) => li(k(t, a, b)), fra = (t, a, b) => t >= a && t < b;
const back = x => { const c = 1.9; x -= 1; return 1 + (c + 1)*x*x*x + c*x*x; };
/* ---------- orario: quando appare ogni fermata ---------- */
const QUANDO = [.7, 2, 2.65, 3.3, 5.05, 5.65, 6.25, 6.85, 7.45, 8.05, 8.65, 9.25, 11.15, 11.75, 12.35, 13, 14.5], FERM = TB.tratte.flatMap(r => r.fermate.map(nome => ({ ...r, nome }))).map((f, i) => ({ ...f, t: QUANDO[i] }));
const CAMBI = [4.35, 10.35], FINE = 16;
/* ---------- velocità e strada percorsa ---------- */
const VV = [[0, 0], [.75, 0], [1.5, 640], [3.3, 640], [3.7, 330], [4.4, 330], [5, 640], [9.2, 640], [9.6, 360], [10.3, 360], [10.7, 900], [11.3, 640], [12.9, 640], [13.2, 420], [14.1, 420], [14.5, 560], [14.9, 330], [15.8, 330], [16.6, 700], [19, 700]];
const vel = t => { let i = 0; while (i < VV.length - 2 && VV[i+1][0] < t) i++; const [a, u] = VV[i], [b, v] = VV[i+1]; return u + (v - u)*k(t, a, b); };
const TAB = [0]; for (let i = 1; i <= 19*60 + 1; i++) TAB.push(TAB[i-1] + vel((i - .5)/60)/60);
const via = t => { const q = cl(t, 0, 19)*60, i = Math.floor(q); return TAB[i] + (TAB[i+1] - TAB[i])*(q - i); };
const dove = (p, t, s = 590) => s + p*via(t);   /* x nel piano con parallasse p, perché passi a x=s al tempo t */
/* ---------- piani ---------- */
const mondo = strato(1); mondo.style.cssText += 'width:0;height:0;transform-origin:0 0';
const piani = [], piano = (z, p) => { const g = strato(z, mondo); g.style.width = g.style.height = '0'; if (p != null) piani.push([g, p]); return g; };
const rit = (g, x, y, w, h, disegno, o = {}) => C.ritaglio({ in: g, x, y, w, h, disegno, ...o });
const cielo = piano(0), cielo2 = piano(1), lonta = piano(2, .1), boschi = piano(3, .3), case_ = piano(4, .55), marcia = piano(5), tram = piano(6), strada = piano(7, 1), bus = piano(9), vicino = piano(12), galleria = piano(20), occhi = piano(21);
rit(cielo, -1500, -1500, 4200, 3200, `<rect width="4200" height="3200" fill="#27A9FF"/>`);
rit(cielo2, -1500, -1500, 4300, 3200, `<path d="M90 0H4300V3200H90L0 2600L90 2000L0 1400L90 800L0 200Z" fill="#FFB52B"/><circle cx="1850" cy="1330" r="150" fill="#FFE98A" ${K}/>`);
/* ---------- nuvole ---------- */
const nuv = [[80, -300, 1.1, 14], [620, -250, .8, 22], [1130, -315, 1, 17], [350, -430, 1.3, 11], [820, -480, 1.1, 19], [560, -620, 1.4, 13]].map(([x, y, s, v]) => ({ x, y, s, v, e: rit(cielo2, 0, 0, 182, 100, D.nuvola()) }));
/* ---------- lontano: Uetliberg con la torre TV, funivia di Felsenegg ---------- */
rit(lonta, -700, P ? -330 : -285, 4000, 700, (() => {
  const cresta = 'M0 330C160 270 260 262 420 250C560 238 640 262 780 226C900 196 980 190 1100 172C1210 156 1270 128 1380 126C1470 126 1500 160 1620 184C1760 214 1860 212 2000 240C2200 280 2500 268 2700 300C3000 340 3500 320 4000 350V700H0Z';
  const torre = `<path d="M1360 130L1370-20H1382L1392 130Z" fill="#E9EDF5" ${K}/><path d="M1371-22L1375-150H1377L1381-22Z" fill="#fff" ${K}/><path data-nb d="M1372-50H1380M1373-84H1379M1374-116H1378" stroke="#FF2E3F" stroke-width="13"/><rect x="1348" y="-26" width="56" height="16" rx="5" fill="#FF2E3F" ${K}/><rect x="1354" y="10" width="44" height="13" rx="4" fill="#fff" ${K}/><path d="M1364 60H1388M1362 95H1391" ${L}/>`;
  const belv = `<path d="M1470 156L1488 60L1506 156M1476 124H1500M1480 96H1496M1476 124L1496 96M1500 124L1480 96" ${L}/><path d="M1476 60H1500L1488 34Z" fill="#FF2E3F" ${K}/><rect x="1520" y="128" width="80" height="44" fill="#fff" ${K}/><path d="M1512 130L1536 100H1584L1608 130Z" fill="#FF5A36" ${K}/><path data-nb d="M1534 140h12v14h-12zM1554 140h12v14h-12zM1574 140h12v14h-12z" fill="${INK}"/>`;
  return `<g transform="translate(1376 130) scale(.56) translate(-1376 -130)">${torre}</g><g transform="translate(1520 170) scale(.8) translate(-1520 -170)">${belv}</g><path d="${cresta}" fill="#0E8A4B" ${K}/><path d="M860 260q16-20 32 0t32 0M1000 250q16-20 32 0t32 0M1180 220q16-20 32 0t32 0M1330 200q16-20 32 0t32 0M1560 250q16-20 32 0t32 0M1700 270q16-20 32 0t32 0M600 300q16-20 32 0t32 0M1900 290q16-20 32 0t32 0" ${L}/>`; })());
const FY = P ? -290 : -262; rit(lonta, 250, FY, 700, 340, `<path d="M4 336L430 66" ${L}/><path d="M432 112L442 56H458L468 112M436 92H464M440 74H460M430 56H472" ${L}/>`);
const funi = rit(lonta, 0, 0, 76, 92, `<path d="M38 0V26" ${L}/><rect x="4" y="26" width="68" height="60" rx="14" fill="#FF2E3F" ${K}/><rect x="14" y="36" width="48" height="26" rx="6" fill="#CFF2FF" ${K}/><circle data-nb cx="38" cy="50" r="13" fill="#FFD21F"/><path data-nb d="M24 48l-10 3 10 4z" fill="#FF7A00"/>`);
/* ---------- boschi, poi lago con la città vecchia ---------- */
const XL = dove(.3, 7.9, 1300);
rit(boschi, -500, -70, XL + 640, 420, `<path d="${C.onda(XL + 640, 400, { n: 34, amp: 74, seme: 'bosco', y: 50 })}" fill="#17B257" ${K}/>`);
rit(boschi, XL, -240, 3200, 600, (() => {
  let s = `<path d="M-60 170C300 96 700 140 1100 110C1500 84 2000 140 3200 96V220H-60Z" fill="#38C172" ${K}/><rect x="-60" y="186" width="3300" height="420" fill="#1C6BE8" ${K}/>`;
  const casina = (x, c, h = 34) => `<path d="M${x} 186V${186-h}L${x+18} ${166-h}L${x+36} ${186-h}V186Z" fill="${c}" ${K}/>`;
  ['#fff', '#FFD98A', '#FF9E80', '#fff', '#FFE7B8', '#FFC2A1', '#fff', '#FFD98A'].forEach((c, i) => [0, 640, 1290].forEach((g, j) => { s += casina(90 + g + i*52 + (i > 3 ? 190 : 0), c, 26 + (i*7 + j*5)%20); }));
  /* Grossmünster, St. Peter, Fraumünster */
  [300, 950, 1600].forEach(x => { s += `<path d="M${x} 186V76H${x+34}V186ZM${x+42} 186V76H${x+76}V186Z" fill="#F4E3BE" ${K}/><path d="M${x} 76C${x} 46 ${x+34} 46 ${x+34} 76ZM${x+42} 76C${x+42} 46 ${x+76} 46 ${x+76} 76Z" fill="#8D97AB" ${K}/><path d="M${x+17} 52V30M${x+59} 52V30M${x+17} 100V120M${x+59} 100V120" ${L}/><rect x="${x+110}" y="92" width="36" height="94" fill="#fff" ${K}/><path d="M${x+106} 92L${x+128} 6L${x+150} 92Z" fill="#23B7A0" ${K}/><circle cx="${x+128}" cy="116" r="13" fill="#FFD21F" ${K}/>`; });
  for (let i = 0; i < 22; i++) s += `<path data-nb d="M${40 + i*142} ${216 + (i*37)%90}q18-14 36 0t36 0" fill="none" stroke="#8FD0FF" stroke-width="6" stroke-linecap="round"/>`;
  return s; })());
const vele = [[260, '#FF2E3F'], [620, '#fff'], [980, '#FFD21F'], [1330, '#fff']].map(([x, c], i) => rit(boschi, XL + x, -70, 120, 130, `<path d="M54 4V96" ${L}/><path d="M60 8C96 40 104 70 104 86H60Z" fill="${c}" ${K}/><path d="M48 24L16 86H48Z" fill="#fff" ${K}/><path d="M4 98H116L98 124H22Z" fill="#A5552B" ${K}/>`));
/* ---------- case ---------- */
const FIN = (x0, y0, nc, nr, dx, dy, w, h) => { let d = ''; for (let r = 0; r < nr; r++) for (let c = 0; c < nc; c++) d += `M${n(x0 + c*dx)} ${n(y0 + r*dy)}h${w}v${h}h-${w}z`; return d; };
const casa = (x, w, h, o = {}) => {   /* base a y 300 */
  const { tipo = 'falda', col = '#fff', tetto = '#FF5A36', pers = '#0FA36B', rh = 84 } = o, z = 30, T0 = rh, nc = Math.max(2, Math.floor(w/86)), dx = w/nc, f = tipo === 'zuri', dy = f ? 84 : 92, nr = Math.floor((h - (f ? 80 : 20))/dy); let s = '';
  if (tipo === 'punta') s += `<path d="M${z} ${T0+h}V${T0}L${z+w/2} 12L${z+w} ${T0}V${T0+h}Z" fill="${col}" ${K}/><path d="M${z-22} ${T0+16}L${z+w/2} 4L${z+w+22} ${T0+16}L${z+w+10} ${T0+34}L${z+w/2} 42L${z-10} ${T0+34}Z" fill="${tetto}" ${K}/>`;
  else { s += `<rect x="${z}" y="${T0}" width="${w}" height="${h}" fill="${col}" ${K}/>`; if (tipo !== 'piano') s += `<rect x="${z+w*.7}" y="2" width="28" height="60" fill="#C9553A" ${K}/><path d="M${z-18} ${T0+6}L${z+(f?16:44)} 24H${z+w-(f?16:44)}L${z+w+18} ${T0+6}Z" fill="${tetto}" ${K}/>`; else s += `<rect x="${z-10}" y="${T0-14}" width="${w+20}" height="18" fill="${tetto}" ${K}/>`; }
  if (f) for (let c = 0; c < nc; c++) { const a = z + dx*(c + .5); s += `<path d="M${n(a-19)} ${T0-4}V${T0-34}L${n(a)} ${T0-54}L${n(a+19)} ${T0-34}V${T0-4}Z" fill="#fff" ${K}/><rect data-nb x="${n(a-9)}" y="${T0-32}" width="18" height="22" fill="#2A3350"/>`; }
  const y0 = T0 + (tipo === 'punta' ? 56 : 26), x0 = z + dx/2 - 18;
  if (pers) s += `<path d="${FIN(x0 - 16, y0, nc, nr, dx, dy, 68, 50)}" fill="${pers}" stroke="${INK}" stroke-width="4"/>`;
  s += `<path d="${FIN(x0, y0, nc, nr, dx, dy, 36, 50)}" fill="#BDEBFF" stroke="${INK}" stroke-width="4"/><path d="${FIN(x0 + 18, y0, nc, nr, dx, dy, 0, 50)}" ${L}/>`;
  if (o.balconi) for (let r = 0; r < nr; r++) s += `<rect x="${n(z + w*.1)}" y="${y0 + r*dy + 40}" width="${n(w*.8)}" height="22" fill="${o.balconi}" ${K}/>`;
  if (o.gerani) for (let c = 0; c < nc; c++) s += `<path d="M${n(x0-6+c*dx)} ${y0+50}q8-18 16 0q8-18 16 0q8-18 16 0z" fill="#FF2E3F" stroke="${INK}" stroke-width="4"/>`;
  if (f) s += `<path d="M${z} ${T0+h-74}H${z+w}V${T0+h-50}H${z}Z" fill="${o.tenda || '#FF2E3F'}" ${K}/>`;
  return rit(case_, x - z, 300 - h - rh, w + 60, h + rh, s);
};
let x = -420; const A1 = dove(.55, 4.9, 1250), A2 = dove(.55, 7.2, 1330), A3 = dove(.55, 19, 1500);
[[210,330,{ tipo:'punta', rh:120, gerani:1 }], [260,300,{ col:'#FFE08A', pers:'#C4302B' }], [250,400,{ tipo:'piano', tetto:'#8D97AB', pers:'', balconi:'#FF9A3D' }], [230,310,{ tipo:'punta', rh:130, col:'#FFC9A8', pers:'#0B63CE' }], [280,320,{ col:'#fff', gerani:1 }], [220,350,{ tipo:'punta', rh:120, col:'#D8F5C8', pers:'#A5552B' }], [250,300,{ col:'#FFD0DC', pers:'#0FA36B' }], [240,410,{ tipo:'piano', tetto:'#8D97AB', pers:'', balconi:'#25B8E8', col:'#FFF3C4' }], [230,320,{ tipo:'punta', rh:126, col:'#fff', pers:'#C4302B', gerani:1 }], [270,310,{ col:'#FFE08A' }], [220,340,{ tipo:'punta', rh:120, col:'#BFE9FF', pers:'#0B63CE' }], [260,310,{ col:'#fff', gerani:1 }]].forEach(([w, h, o], i) => { if (x < A1) { casa(x, w, h, o); x += w + 40; if (i%3 === 2) { rit(case_, x - 14, 60, 124, 226, D.albero(i%2 ? '#19C45A' : '#0FA36B')); x += 104; } } });
/* prati della valle della Sihl */
const X2 = x; rit(case_, X2 - 160, -60, A2 - X2 + 420, 420, (() => { const w = A2 - X2 + 420; return `<path d="M0 400C${n(w*.1)} 60 ${n(w*.22)} 40 ${n(w*.32)} 70C${n(w*.45)} 110 ${n(w*.55)} 20 ${n(w*.68)} 46C${n(w*.85)} 80 ${n(w*.93)} 120 ${w} 400Z" fill="#8BE03A" ${K}/>`; })());
const lv = A2 - X2 + 420, px = q => X2 - 160 + lv*q;
[[.17, -145, '#0FA36B'], [.24, -175, '#19C45A'], [.5, -170, '#19C45A'], [.56, -190, '#0FA36B'], [.74, -170, '#19C45A'], [.84, -140, '#0FA36B']].forEach(([q, y, c]) => rit(case_, px(q), y, 124, 226, D.albero(c)));
rit(case_, px(.33), -130, 220, 190, `<rect x="20" y="78" width="180" height="104" fill="#A5552B" ${K}/><path d="M2 84L40 10H180L218 84Z" fill="#FF5A36" ${K}/><path d="M84 182V112H136V182M84 112L136 182M136 112L84 182M50 78V182M170 78V182" ${L}/>`);
rit(case_, px(.62), -84, 150, 130, `<g transform="scale(.56)">${D.mucca()}</g>`, { }); 
/* case di Zurigo con mansarda e botteghe; due aperture sul lago */
x = A2 + 150; const Z = [['#FFE3A3', '#5A6B8C', '#0FA36B', '#FF2E3F'], ['#FFB7A0', '#5A6B8C', '#fff', '#0B63CE'], ['#FFF6DC', '#C9553A', '#0B63CE', '#FFB31A'], ['#BFE8D4', '#5A6B8C', '#0E8A4B', '#FF2E3F'], ['#FFD0DC', '#C9553A', '#5A6B8C', '#0FA36B'], ['#CFE6FF', '#5A6B8C', '#fff', '#FF7A00']];
const vuoti = [[dove(.55, 8.7, 600), 560], [dove(.55, 13.2, 420), 760]]; let vi = 0;
for (let i = 0; x < A3; i++) { if (vi < 2 && x > vuoti[vi][0] - 200) { rit(case_, x + 30, 30, 124, 226, D.albero('#19C45A')); x += vuoti[vi][1]; rit(case_, x - 130, 40, 124, 226, D.albero('#0FA36B')); vi++; } const q = Z[i%6], w = [270, 350, 260, 340][i%4]; casa(x, w, [420, 380, 450, 400, 430][i%5], { tipo: 'zuri', rh: 92, col: q[0], tetto: q[1], pers: q[2], tenda: q[3] }); x += w + 2; }
/* ---------- strada ---------- */
rit(marcia, -1500, 262, 4200, 1300, `<rect y="0" width="4200" height="70" fill="#D9DDE8" ${K}/><rect y="62" width="4200" height="18" fill="#fff" ${K}/><rect y="80" width="4200" height="${P ? 132 : 700}" fill="#465068"/>${P ? `<rect y="212" width="4200" height="20" fill="#fff" ${K}/><rect y="232" width="4200" height="900" fill="#19C45A"/>` : ''}`);
const righe = rit(marcia, -900, 402, 4200, 100, Array.from({ length: 24 }, (_, i) => `<rect data-nb x="${i*170}" y="6" width="96" height="12" rx="4" fill="#fff"/>`).join(''));
const prato = P && rit(marcia, -900, 520, 4200, 220, Array.from({ length: 18 }, (_, i) => `<path d="M${i*220} 60q12-44 24 0q12-56 24 0q12-40 24 0z" fill="#0E8A4B" ${K}/><circle cx="${i*220+130}" cy="${i%2 ? 40 : 74}" r="13" fill="${['#FF2E3F', '#FFD21F', '#fff'][i%3]}" ${K}/>`).join(''));
/* cartelli veri, uno per fermata, e fili del tram */
const MIS = document.createElement('canvas').getContext('2d'); MIS.font = '100px "League Gothic"'; const mis1 = s => MIS.measureText(s).width/100;
const SC = P ? .94 : .86;
FERM.forEach((f, i) => {
  const linee = f.nome === 'Morgental' ? ['184', '72'] : f.nome === 'Bahnhof' ? ['153', '184'] : [f.linea], fs = Math.min(70, 330/mis1(f.nome)), w = Math.max(mis1(f.nome)*fs + 44, mis1(f.citta)*38 + linee.length*72 + 56), h = 74 + fs, y0 = -34 - h*SC, xc = dove(1, f.t + (i ? .3 : 0), i ? (P ? 560 : 580) : P ? 620 : 660);
  rit(strada, xc - w/2*SC, y0, w*SC, 294 - y0, `<rect x="${(w/2 - 9)*SC}" y="${h*SC - 6}" width="${18*SC}" height="${300 - y0 - h*SC}" fill="#AEB6C6" ${K}/><g transform="scale(${SC})"><rect x="3" y="3" width="${n(w-6)}" height="${n(h-6)}" rx="14" fill="#0B4FB3" ${K}/><text data-nb x="22" y="50" font-family="League Gothic" font-size="38" fill="#fff">${f.citta}</text>${linee.map((l, q) => `<rect data-nb x="${n(w - 20 - (linee.length - q)*72 + 8)}" y="17" width="64" height="38" rx="5" fill="#fff"/><text data-nb x="${n(w - 20 - (linee.length - q)*72 + 40)}" y="49" text-anchor="middle" font-family="League Gothic" font-size="36" fill="${INK}">${l}</text>`).join('')}<text data-nb x="22" y="${n(58 + fs*.9)}" font-family="League Gothic" font-size="${n(fs)}" fill="#fff">${f.nome}</text></g>`, { z: 2 }); });
const XF = dove(1, 7.5, 1400); rit(strada, XF, -262, 8600, 580, `${Array.from({ length: 16 }, (_, i) => `<rect x="${i*560}" y="10" width="12" height="560" fill="#5A6B8C" ${K}/><path d="M${i*560+6} 24H${i*560+92}" ${L}/>`).join('')}<path d="M0 40${Array.from({ length: 15 }, (_, i) => `Q${i*560+370} 62 ${(i+1)*560+90} 40`).join('')}" ${L}/>`, { z: 1 });
/* la collina di Hügelstrasse */
const HB = P ? 74 : 60; rit(strada, dove(1, 13, 590) - 520, 382 - HB - 40, 1040, HB + 60, `<path d="M0 ${HB+40}C240 ${HB+40} 300 40 520 40C740 40 800 ${HB+40} 1040 ${HB+40}V${HB+56}H0Z" fill="#465068"/><path d="M60 ${HB+37}C260 ${HB+20} 320 40 520 40C720 40 780 ${HB+20} 980 ${HB+37}" ${L}/>`, { z: 3 });
/* tram 7 in senso contrario */
const tramE = rit(tram, 0, -170, 1500, 470, `<path d="M330 56L390 6L450 56" ${L}/>${[0, 1].map(j => `<g transform="translate(${j*740} 0)"><path d="M34 56H700Q722 56 722 80V440H8V130Q10 60 34 56Z" fill="#fff" ${K}/><rect data-nb x="11" y="230" width="708" height="180" fill="#0B63CE"/><path d="M40 96H700V214H34Z" fill="#A9E6FF" ${K}/><path d="M170 96V214M300 96V214M430 96V214M560 96V214" ${L}/><circle cx="160" cy="440" r="26" fill="#2b2d36" ${K}/><circle cx="560" cy="440" r="26" fill="#2b2d36" ${K}/></g>`).join('')}<rect x="60" y="66" width="70" height="60" rx="8" fill="${INK}"/><text data-nb x="95" y="116" text-anchor="middle" font-family="League Gothic" font-size="60" fill="#FFB31A">7</text>${[230, 365, 960].map((q, i) => `<g transform="translate(${q-50} 112) scale(.86)">${D.papera(['#FFD21F', '#FF9EC4', '#fff'][i])}</g>`).join('')}`);
/* ---------- papere ---------- */
const OCC = `<path d="M42 27H88V35H79C78 50 47 52 45 33H42Z" fill="${INK}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path data-nb d="M54 43L62 32" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`;
const CAP = `<path d="M36 16C34-8 44-20 62-20C82-20 90-6 88 14Z" fill="#0B2A6B" ${K}/><path d="M24 22C30 10 82 8 90 14L88 24C70 16 44 18 24 22Z" fill="${INK}" ${K}/><path data-nb d="M37 6C50 0 74 0 88 5" stroke="#FF2E3F" stroke-width="8" fill="none"/><circle cx="60" cy="-6" r="6" fill="#FFD21F" stroke="${INK}" stroke-width="3"/>`;
const pap = (g, c, extra = '', o = {}) => rit(g, 0, 0, 150, 118, D.papera(c) + extra, o);
/* ---------- autobus ---------- */
const corpo = strato(2, bus); corpo.style.cssText += 'width:1180px;height:350px;transform-origin:590px 330px';
rit(corpo, 0, 0, 1180, 350, D.busFondo(), { z: 1 });
const pA = pap(corpo, '#FFD21F', OCC, { z: 2 }), pB = pap(corpo, '#FF9EC4', OCC, { z: 2 }), pC = pap(corpo, '#7CE577', OCC, { z: 2 }), pI = pap(corpo, '#fff', CAP + `<path d="M8 92L-26 74M8 92L-22 100" ${L}/><circle cx="12" cy="93" r="8" fill="#FF2E3F" ${K}/>`, { z: 3 });
const muso = D.mucca().match(/<g class="muso">[\s\S]*<\/g>$/)[0], pM = rit(corpo, 0, 0, 100, 146, muso + `<g class="om"><path d="M14 58H86V68C84 88 58 88 54 70H46C42 88 16 88 14 68Z" fill="${INK}" ${K}/><path data-nb d="M26 78L34 64M66 78L74 64" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g>`, { z: 2 }), om = pM.querySelector('.om');
const telaio = rit(corpo, 0, 0, 1180, 350, D.bus('153', '? ? ?'), { z: 4 }), numero = telaio.querySelectorAll('text')[0];
D.PORTE.forEach(([a, b]) => [0, 60].forEach(d => rit(corpo, a + d, b, 60, 262, D.porta(), { z: 4 })));
const autista = rit(corpo, 975, 82, 150, 118, `<g transform="translate(150 6) scale(-1 1)">${D.papera('#FFD21F')}${CAP}</g><path d="M112 116L132 62" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>`, { z: 5 });
rit(corpo, 940, 199, 234, 40, `<rect data-nb x="6" y="4" width="222" height="31" fill="#fff"/>`, { z: 5 });
/* Mimma si affaccia: il ritaglio finisce al davanzale */
const posto = strato(6, corpo); posto.style.cssText += 'width:1180px;height:192px;clip-path:inset(-900px -900px 0 -900px)';
const m = mimma({ in: posto, scala: .5, posa: { x: 405, y: 368, gambe: 0, faccia: F.risata, bD: -128, aD: -34, saluto: 1, bS: 22 } });
const biglietto = m.mano('D', `<rect x="-46" y="4" width="92" height="56" rx="6" fill="#FFD21F" ${K}/><path d="M-26 24H26M-26 42H10" ${L}/>`, 'translate(4 14) rotate(180)');
rit(corpo, 326, 186, 158, 14, `<rect x="3" y="3" width="152" height="9" rx="4" fill="#AEB6C6" ${K}/>`, { z: 7 });
/* papera sul tetto con il cartello a occhi chiusi */
const tettoP = rit(corpo, 0, 0, 150, 118, `<g class="ct"><path d="M20 78L-14-60" stroke="${INK}" stroke-width="16" stroke-linecap="round"/><path d="M20 78L-14-60" stroke="#D08A4A" stroke-width="6" stroke-linecap="round"/><rect x="-132" y="-178" width="212" height="132" rx="18" fill="#FFD21F" ${K}/><path d="M-106-122Q-76-88-46-122M-6-122Q24-88 54-122M-98-104L-108-92M-76-102V-88M-54-104L-44-92M2-104L-8-92M24-102V-88M46-104L56-92" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/></g>${D.papera('#7CE577')}${OCC}`, { z: 0, origine: '75px 110px' }), ct = tettoP.querySelector('.ct');
const ruote = D.RUOTE.map(q => rit(bus, q - 52, 278, 104, 104, D.ruota(), { z: 3 }));
const fumo = [0, 1, 2].map(() => rit(bus, 0, 0, 60, 60, `<circle cx="30" cy="30" r="26" fill="#fff" ${K}/>`, { z: 1 }));
/* fumetti sulla fiancata, punta verso l'alto o di lato */
const fumetto = (txt, w, x, y, punta) => rit(corpo, x, y, w, 84, `<path d="M20 4H${w-20}Q${w-4} 4 ${w-4} 20V64Q${w-4} 80 ${w-20} 80H20Q4 80 4 64V20Q4 4 20 4Z" fill="#fff" ${K}/><path d="${punta}" fill="#fff" ${K}/><path data-nb d="M20 7H${w-20}Q${w-7} 7 ${w-7} 20V64Q${w-7} 77 ${w-20} 77H20Q7 77 7 64V20Q7 7 20 7Z" fill="#fff"/><text data-nb x="${w/2}" y="62" text-anchor="middle" font-family="League Gothic" font-size="58" fill="${INK}">${txt}</text>`, { z: 9, origine: '50% 0' });
const fMuu = fumetto(TB.fumetti[0], 160, 0, 0, 'M140 30L196 42L140 62Z'), fQua = fumetto(TB.fumetti[1], 196, 0, 0, 'M80 72L70 112L120 72Z'), fBig = fumetto(TB.fumetti[2], 316, 362, 214, 'M182 12L208-26L232 12Z');
[fMuu, fQua].forEach(e => { vicino.append(e); e.style.left = e.style.top = 0; e.style.zIndex = 30; });
/* corsia vicina: papere che inseguono, mucca */
const zampe = `<g class="z1"><path d="M62 108V128H46" ${L} stroke="#FF7A00"/></g><g class="z2"><path d="M86 108V128H70" ${L} stroke="#FF7A00"/></g>`;
const corsa = ['#FF9EC4', '#7CE577', '#FFD21F'].map((c, i) => { const e = rit(vicino, 0, 0, 150, 130, `${zampe.replace(/stroke="#111216" stroke-width="4.5"/g, 'stroke="#FF7A00" stroke-width="9"').replace(/ stroke="#FF7A00"\/>/g, '/>')}${D.papera(c)}${i < 2 ? OCC : ''}`, { z: 4 + i }); return { e, z1: e.querySelector('.z1'), z2: e.querySelector('.z2') }; });
const mucca = rit(vicino, 0, 0, 300, 236, D.mucca(), { z: 3 });
/* ---------- galleria ---------- */
const tunnel = rit(galleria, 0, -1500, 5200, 3400, `<rect x="0" width="5200" height="3400" fill="#0B0D14" ${K}/>${Array.from({ length: 17 }, (_, i) => `<rect x="${i%2 ? -26 : 0}" y="${i*200}" width="${i%2 ? 176 : 150}" height="200" fill="${i%2 ? '#C3CAD8' : '#8D97AB'}" ${K}/>`).join('')}`);
const buio = strato(1, occhi); buio.style.cssText += 'width:1180px;height:350px';
const insegna = rit(buio, 0, 0, 1180, 60, `<text data-nb x="350" y="22" font-family="League Gothic" font-size="58" fill="#FFB31A">72</text><text data-nb x="782" y="22" text-anchor="end" font-family="League Gothic" font-size="58" fill="#FFB31A">? ? ?</text>`);
const paia = [[70, 104, 1.3], [350, 96, 1.6], [520, 98, 1.5], [690, 110, 1.3], [P ? 690 : 850, P ? -116 : -70, 1.3], [1010, 100, 1.3]].map(([x, y, s], i) => rit(buio, x, y, 74, 40, `<g transform="scale(${s})"><circle data-nb cx="16" cy="18" r="15" fill="#fff"/><circle data-nb cx="54" cy="18" r="15" fill="#fff"/><circle data-nb cx="20" cy="18" r="7" fill="${INK}"/><circle data-nb cx="58" cy="18" r="7" fill="${INK}"/>${i === 1 ? '<path data-nb d="M-7 18a23 22 0 1 0 46 0a23 22 0 1 0-46 0M39 14q-2-6-8-6M33 18a23 22 0 1 0 46 0a23 22 0 1 0-46 0" fill="none" stroke="#FFB31A" stroke-width="4"/>' : ''}</g>`));
/* ---------- tabellone a palette ---------- */
const bw = P ? 820 : 740, bh = P ? 252 : 138, ex = P ? 40 : 822, ey = P ? 56 : 20, ph = P ? 160 : 88, lh = P ? 60 : 32, bd = document.createElement('div'); bd.className = 'abs';
bd.style.cssText = `left:${ex}px;top:${ey}px;width:${bw}px;height:${bh}px;z-index:50;background:#0B63CE;border:6px solid ${INK};border-radius:16px;font-family:"League Gothic";line-height:1;white-space:nowrap;color:#fff;transform-origin:50% -200px`; el.append(bd);
const div = (p, css, txt = '') => { const e = document.createElement('div'); e.style.cssText = 'position:absolute;' + css; e.textContent = txt; p.append(e); return e; };
const fl = P ? 50 : 30, nw = P ? 130 : 96, eti = div(bd, `left:16px;top:${P ? 10 : 4}px;font-size:${fl}px`, TB.prossima), cit = div(bd, `right:16px;top:${P ? 10 : 4}px;font-size:${fl}px;color:#FFD21F`), num = div(bd, `left:12px;top:${lh+4}px;width:${nw}px;height:${ph}px;background:#fff;color:${INK};border-radius:8px;font-size:${P ? 96 : 66}px;line-height:${ph+6}px;text-align:center`);
const pw = bw - 12 - nw - 36;
const largo = s => Math.min(P ? 138 : 82, (pw - 28)/mis1(s));
const mezza = (alto, z) => { const q = div(bd, `left:${nw+24}px;top:${lh+4+(alto ? 0 : ph/2)}px;width:${pw}px;height:${ph/2}px;overflow:hidden;background:${alto ? '#1B2030' : '#232A3D'};border-radius:${alto ? '8px 8px 0 0' : '0 0 8px 8px'};z-index:${z};transform-origin:50% ${alto ? '100%' : '0'}`), t = div(q, `left:0;top:${alto ? 0 : -ph/2}px;width:100%;height:${ph}px;line-height:${ph+6}px;text-align:center;color:#FFD21F`); return { q, t, v: null }; };
const su0 = mezza(1, 1), gi0 = mezza(0, 1), su1 = mezza(1, 2), gi1 = mezza(0, 2);
const metti = (h, s) => { if (h.v === s) return; h.v = s; h.t.textContent = s; h.t.style.fontSize = largo(s).toFixed(1) + 'px'; };
const VOCI = [{ t: -1, nome: FERM[0].nome, citta: FERM[0].citta, linea: '153' }, ...FERM, ...CAMBI.map((t, i) => ({ t, nome: TB.cambio, citta: '', linea: ['184', '72'][i], cambio: 1 })), { t: FINE, nome: '? ? ?', citta: '', linea: '72' }].sort((a, b) => a.t - b.t);
let ultimaVoce = ''; const scrivi = (e, s) => { if (e.textContent !== s) e.textContent = s; };
/* ---------- regia ---------- */
const mv = (e, x, y, r = 0, s = 1, s2 = s) => { e.style.transform = `translate(${n(x)}px,${n(y)}px) rotate(${n(r)}deg) scale(${s.toFixed(3)},${s2.toFixed(3)})`; }, vis = (e, v) => { const d = v ? '' : 'none'; if (e.style.display !== d) e.style.display = d; };
const bolla = (e, t, a, b, x, y) => { const v = fra(t, a, b); vis(e, v); if (v) mv(e, x, y, 2*Math.sin(t*9), t < a + .22 ? Math.max(.05, back(k(t, a, a + .22))) : 1 - .95*k(t, b - .12, b)); };
const arco = (t, a, b, x0, y0, x1, y1, h) => { const q = k(t, a, b); return [x0 + (x1 - x0)*q, y0 + (y1 - y0)*q - h*4*q*(1 - q)]; };
const J = P ? 200 : 84, TX = P ? 676 : 846, TY = P ? -138 : -92;
const salto = t => t < 12.6 || t > 14.7 ? 0 : t < 13 ? HB*li(k(t, 12.6, 13)) : t < 14.2 ? (q => HB*(1 - q) + J*4*q*(1 - q))(k(t, 13, 14.2)) : 34*Math.abs(Math.sin(k(t, 14.2, 14.7)*Math.PI*2))*(1 - k(t, 14.2, 14.7));
const galla = t => sm(t, 13.05, 13.35)*(1 - sm(t, 13.95, 14.2));
ogni(() => {
  const t = st.t, d = via(t), z = U*cam.z, vv = vel(t)/640;
  mondo.style.transform = `translate(${n(W/2 - cam.x*z)}px,${n(SUOLO + cam.y - 382*z)}px) scale(${z.toFixed(4)})`;
  piani.forEach(([g, p]) => { g.style.transform = `translate(${n(-p*d)}px,0)`; });
  nuv.forEach(q => { const e = q.e; if (e.parentNode !== cielo) cielo.append(e); mv(e, ((q.x - t*q.v*2.4 + 700)%1900 + 1900)%1900 - 420, q.y + 4*Math.sin(t*2 + q.x), 0, q.s); });
  mv(cielo2, (1 - sm(t, 10.45, 10.95))*3000, 0);
  const fq = .32 + .66*cl(t/9); mv(funi, 254 + fq*426 - 38, FY + 336 - fq*270, 5*Math.sin(t*4), .8);
  vele.forEach((e, i) => mv(e, 14*t, 4*Math.sin(t*3 + i), 5*Math.sin(t*2.4 + i*2)));
  mv(righe, -(d%170), 0); if (prato) mv(prato, -((d*1.25)%660), 0);
  mv(tramE, 1500 - (t - 8.9)*1500, 0); vis(tramE, fra(t, 8.7, 10.9));
  /* autobus */
  let bx = 0, by = 0, br = 0, bs = 1;
  if (t < .8) bx = -26*sm(t, .5, .75); else bx = -26*(1 - sm(t, .8, 1.3)) + 10*Math.sin(t*1.3)*k(t, 1.3, 2);
  if (t > .55 && t < 1.3) br = -3*Math.sin(k(t, .75, 1.3)*Math.PI);
  if (fra(t, 4.4, 5.05)) { const q = li(k(t, 4.4, 5.05)); br = 360*q; bs = 1 - .34*Math.sin(q*Math.PI); by = -120*Math.sin(q*Math.PI); } else if (t < 4.4) br += 5*sm(t, 4.2, 4.38)*-1; else if (t < 5.4) by = -16*Math.abs(Math.sin((t - 5.05)*18))*(1 - k(t, 5.05, 5.4));
  if (fra(t, 10.3, 10.86)) { bx -= 50*sm(t, 10.3, 10.42); bx += 1750*k(t, 10.42, 10.8)**2; br -= 4*sm(t, 10.4, 10.5); } else if (fra(t, 10.86, 11.4)) { const q = k(t, 10.86, 11.3); bx = -1750*(1 - q)**3 + bx*q; br = 3*(1 - q); }
  const s0 = salto(t); by -= s0; if (fra(t, 12.6, 14.2)) br += t < 13 ? -7*Math.sin(k(t, 12.6, 13)*Math.PI/2) : -7 + 14*li(k(t, 13, 14.05)) - 7*k(t, 14.05, 14.2);
  const g = galla(t), ball = vv*(1 - g);
  mv(bus, bx, by); bus.style.transformOrigin = '590px 220px'; bus.style.transform += ` rotate(${n(br)}deg) scale(${bs.toFixed(3)})`;
  mv(corpo, 0, -Math.abs(Math.sin(t*8.5))*9*ball - g*6, Math.sin(t*8.5)*.7*ball);
  ruote.forEach((e, i) => mv(e, 0, (i ? 1 : -1)*2*Math.sin(t*17)*ball + g*16, d/49*57.3%360));
  fumo.forEach((e, i) => { const q = ((t*2.2 + i/3)%1), v = t > .7 && vv > .1 && g < .1; vis(e, v); if (v) mv(e, -40 - q*110, 276 - q*46, 0, .4 + q*.8*Math.min(1.2, vv)); });
  scrivi(numero, t < 4.72 ? '153' : t < 10.8 ? '184' : '72');
  /* passeggeri: finestrini x 36, 492, 654 */
  const giu = sm(t, 7.75, 7.95)*(1 - sm(t, 9.35, 9.55)), bal = i => 5*Math.sin(t*8.5 + i)*(ball + .15), ro = i => 5*Math.sin(t*5 + i);
  mv(pA, 36, 82 + bal(0) + giu*120 - g*26, ro(0) + g*30, -1, 1);
  const cambiati = t > 10.86; vis(pB, t > 4.12); mv(pB, cambiati ? 656 : 494, 82 + bal(1) + giu*120 - g*30, ro(1) - g*150, cambiati ? .96 : -.96, .96);
  vis(pC, fra(t, 4.26, 7.32)); mv(pC, 654, 82 + bal(2), ro(2), .96);
  vis(pI, fra(t, 7.7, 9.6)); mv(pI, 500, 86 + (1 - back(k(t, 7.8, 8.05)))*120 + sm(t, 9.35, 9.55)*130 + bal(3)*.4, 0 + 4*Math.sin(t*12)*fra(t, 8.1, 8.9), .94);
  vis(pM, t > 7.3); mv(pM, cambiati ? 517 : 679, 72 + (1 - back(k(t, 7.3, 7.55)))*110 + bal(4) + giu*56 - g*14, ro(4) + g*18, .84); vis(om, t > 11);
  mv(autista, 0, bal(5)*.5 - g*10, ro(5)*.5); vis(biglietto, fra(t, 8.1, 9.35));
  vis(tettoP, t > 7.32 && t < 19); const [tx, ty] = t < 7.8 ? arco(t, 7.32, 7.8, 654, 40, TX, TY, 90) : [TX, TY]; mv(tettoP, tx, ty - g*66 + bal(2), ro(2)*1.6 + g*200*0 + 360*k(t, 7.32, 7.8) + 360*li(k(t, 13.05, 14.15)), .92);
  const cs = t < 16.1 ? 0 : back(k(t, 16.1, 16.4)); ct.setAttribute('transform', `translate(20 78) scale(${Math.max(.001, cs).toFixed(3)}) rotate(${n(4*Math.sin(t*6))}) translate(-20 -78)`); ct.style.display = cs ? '' : 'none';
  bolla(fBig, t, 8, 9.35, 0, 0);
  /* papere all'inseguimento, poi saltano dentro */
  corsa.forEach((q, i) => {
    let a = -1, X, Y, rr; const meta = (P ? [470, 640, 300] : [420, 610, 240])[i];
    if (fra(t, 1.9, 4.9) && !(i < 2 && t > 4.12 + i*.14)) {
      const c = P ? 250 : -160, e0 = c - 170 - i*120; X = e0 + (meta - e0)*sm(t, 1.9 + i*.12, 3.4 + i*.1); if (i === 2) X -= 900*sm(t, 4.3, 4.9); Y = 296 - 16*Math.abs(Math.sin(t*15 + i*1.2)); rr = 8*Math.sin(t*15 + i*1.2);
      const s = 3.72 + i*.14; if (i < 2 && t > s) { [X, Y] = arco(t, s, s + .4, meta, 296, [494, 654][i], 82, 100); rr = 360*k(t, s, s + .4); } a = 1;
    }
    if (i === 2 && fra(t, 10.4, 11.9)) { const e0 = P ? 300 : 260; X = e0 + 260*sm(t, 10.4, 11) - 900*sm(t, 11.2, 11.9); Y = 296 - 18*Math.abs(Math.sin(t*17)); rr = 10*Math.sin(t*17); a = 1; }
    vis(q.e, a > 0); if (a > 0) { mv(q.e, X, Y, rr, -1, 1); q.z1.setAttribute('transform', `rotate(${n(38*Math.sin(t*22))} 62 108)`); q.z2.setAttribute('transform', `rotate(${n(-38*Math.sin(t*22))} 86 108)`); }
  });
  bolla(fQua, t, 2.7, 3.7, P ? 420 : 330, 205);
  /* mucca: guarda, poi parte al galoppo e sale */
  const MX = P ? 535 : 590, mu = fra(t, 5.05, 7.32); vis(mucca, mu);
  if (mu) { const fermo = 1330 - (via(t) - via(5.05)), q = sm(t, 5.5, 5.95), gal = sm(t, 5.8, 6.1); let X = fermo*(1 - q) + MX*q, Y = 198 - gal*18*Math.abs(Math.sin(t*13)), rr = gal*6*Math.sin(t*13), s = .95; if (t > 6.9) { [X, Y] = arco(t, 6.9, 7.32, MX, 198, 600, 20, 60); rr = -20*k(t, 6.9, 7.1); s = .95 - .5*k(t, 6.95, 7.32); } mv(mucca, X, Y, rr, s); }
  bolla(fMuu, t, 5.95, 6.9, P ? 365 : 420, 222);
  /* galleria: tutto nero, restano gli occhi */
  vis(tunnel, t > 16.8); mv(tunnel, 1700 - 3300*k(t, 16.85, 17.5), 0); const nero = t > 17.3; vis(occhi, nero); if (nero) { mv(buio, bx, by - Math.abs(Math.sin(t*8.5))*9*ball); paia.forEach((e, i) => { const b = (t*1.1 + i*.37)%1, su = k(t, 17.32 + i*.06, 17.4 + i*.06); mv(e, 0, 0, 0, 1, Math.max(.06, su*(b > .9 ? .08 : 1))); }); insegna.style.opacity = Math.floor(t*6)%5 === 4 ? .35 : 1; }
  /* tabellone */
  let i = 0; while (i < VOCI.length - 1 && VOCI[i+1].t <= t) i++; const v = VOCI[i], o = VOCI[Math.max(0, i-1)], q = i ? k(t, v.t, v.t + .16) : 1;
  metti(su0, v.nome); metti(gi0, q < 1 ? o.nome : v.nome); vis(su1.q, q < .5); vis(gi1.q, q >= .5 && q < 1);
  if (q < .5) { metti(su1, o.nome); su1.q.style.transform = `scaleY(${(1 - 2*q).toFixed(3)})`; } else if (q < 1) { metti(gi1, v.nome); gi1.q.style.transform = `scaleY(${(2*q - 1).toFixed(3)})`; }
  if (ultimaVoce !== i) { ultimaVoce = i; scrivi(num, v.linea); scrivi(cit, v.citta); eti.style.visibility = v.cambio ? 'hidden' : ''; }
  const en = k(t, .35, .8), sc = v.cambio ? 1 : 0; mv(bd, 0, -(P ? 700 : 400)*(1 - (en < 1 ? back(en) : 1) + sm(t, 15.9, 16.25)), 1.4*Math.sin(t*2.6)*(1 - k(t, .8, 3))*en + sc*2.4*Math.sin(t*34)*(1 - k(t, v.t, v.t + .6)));
}, 60);
/* ---------- Mimma recita ---------- */
const p = m.posa, volto = (t, f) => tl.set(p, { faccia: f }, t), va = (t, o, d = .2, e = 'back.out(1.6)') => tl.to(p, { ...o, duration: d, ease: e }, t);
const S = (dx, tx, ty) => { const l1 = 78, l2 = 94, sx = dx ? 54 : -54, vx = tx - sx, vy = ty + 158, q = Math.min(Math.hypot(vx, vy), l1 + l2 - 1), A = Math.acos((l1*l1 + q*q - l2*l2)/(2*l1*q)), v = Math.atan2(-vx, vy), a = v + (dx ? -A : A), gx = sx - Math.sin(a)*l1, gy = -158 + Math.cos(a)*l1; let b = Math.atan2(-(tx - gx), ty - gy) - a; while (b > Math.PI) b -= 2*Math.PI; while (b < -Math.PI) b += 2*Math.PI; const g = 180/Math.PI; return dx ? { bD: a*g, aD: b*g } : { bS: a*g, aS: b*g }; };
const SALUTA = { bD: -128, aD: -34, saluto: 1 }, GIU = { bD: -18, aD: -10, saluto: 0 };
va(.6, { testa: 6 }, .3); va(2, { testa: -5 }, .3); va(2.6, { ...GIU, testa: -8, busto: -4 }); va(3.9, { testa: 4, busto: 0 }); va(4.3, { ...SALUTA, saluto: 0, bS: 128, aS: 34 });
volto(5.05, F.cena); va(5.1, { ...GIU, bS: 22, aS: -6, testa: 0 }); va(5.7, { testa: 9, busto: 4 }, .3); va(6.5, { ...SALUTA, testa: -3, busto: 0 });
volto(7.3, F.sorriso); va(7.4, { testa: 7 }); va(7.95, { ...GIU }); va(8.15, { bD: -118, aD: -62, testa: 3 }, .25); va(9.4, { ...GIU, testa: 0 });
volto(9.45, F.risata); va(9.6, { ...SALUTA, testa: -5 }); va(10.3, { ...GIU, testa: -10 }, .15);
volto(10.9, F.sorriso); va(11.3, { ...SALUTA, testa: 5 }); va(12, { testa: -5 }, .3); va(12.6, { ...GIU, testa: 6 });
volto(13, F.risata); va(13.02, { y: 346, bD: -150, aD: -14, bS: 150, aS: 14, testa: -9 }, .3); va(13.6, { testa: 9 }, .4, 'sine.inOut'); va(14.1, { y: 368, bS: 22, aS: -6, ...GIU, testa: 0 }, .18, 'power2.in');
volto(14.55, F.cena); va(14.7, { ...SALUTA, testa: 5 }); va(15.8, { ...GIU, testa: 0 }); volto(16, F.sorriso);
va(16.25, { ...S(1, 30, -288) }, .3); va(16.7, { testa: -5 }, .15); va(16.9, { testa: 5 }, .2, 'sine.inOut');
/* cinepresa */
const zoom = (t, z, x, d = .45, y = 0) => tl.to(cam, { z, x, y, duration: d, ease: 'power2.inOut' }, t);
zoom(7.75, P ? 1.1 : 1.12, P ? 548 : 575, .45, P ? 0 : 44); zoom(9.35, 1, CX);
zoom(12.9, P ? .94 : 1, CX, .4); zoom(14.2, 1, CX, .3);
/* ---------- titoli ---------- */
const tit = (r, a, b, stili, da, vv, ty, td) => { const uno = r.length < 2, e = C.titolo(r, { in: el, x: P ? 450 : 60, y: ty || (P ? 338 : uno ? 34 : 18), dim: td ? td : P ? (uno ? 150 : 96) : (uno ? 116 : 80), stili, lato: P ? 'cx' : '' }); C.arriva(tl, e, a, { da }); if (b) C.via(tl, e, b, { a: vv }); };
tit(TB.titoli[0], .5, 1.85, ['rosso'], 'sinistra', 'sinistra'); tit(TB.titoli[1], 11.2, 13, ['giallo', 'nero'], 'sinistra', 'alto'); tit(TB.titoli[2], 16, 0, ['bianco', 'rosso'], 'sinistra', '', P ? 90 : 26, P ? 128 : 104);
/* ---------- suoni ---------- */
FERM.forEach(f => suono(f.t, 'pop', { volume: .4 })); suono(.45, 'motore'); suono(.7, 'clacson'); suono(2.7, 'quack'); suono(2.95, 'quack', { tono: 1.3 }); suono(3.72, 'boing'); suono(3.86, 'boing', { tono: 1.2 }); suono(4.4, 'fischio'); suono(5.05, 'botto', { volume: .6 }); suono(5.95, 'muu'); suono(6.9, 'boing', { tono: .7 }); suono(7.35, 'muu', { tono: 1.3, volume: .6 }); suono(8, 'campanello'); suono(8.1, 'quack', { tono: .8 }); suono(9.1, 'campanello', { tono: .8 }); suono(10.42, 'motore', { tono: 1.4 }); suono(10.7, 'quack', { tono: 1.4 }); suono(11.05, 'clacson'); suono(13, 'fischio', { tono: 1.2 }); suono(14.2, 'boing'); suono(16.1, 'pop'); suono(16.9, 'motore', { tono: .7 }); suono(17.5, 'tamburo');
} });
