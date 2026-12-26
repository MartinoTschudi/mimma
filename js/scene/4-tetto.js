/* Scena 4: la piscina sul tetto dell'Hürlimannbad al tramonto. Mimma non fa niente, le papere fanno tutto. */
(function () {
'use strict';
const { K, L, INK } = D, n = C.n1;
/* chiavi [t, valore, ease per arrivarci]: posizione esatta a un tempo qualsiasi */
const E = {}, ease = s => E[s] || (E[s] = gsap.parseEase(s));
const k = (t, q) => { if (t <= q[0][0]) return q[0][1]; for (let i = 1; i < q.length; i++) if (t < q[i][0]) { const a = q[i-1], b = q[i]; return a[1] + (b[1]-a[1])*ease(b[2] || 'sine.inOut')((t-a[0])/(b[0]-a[0])); } return q[q.length-1][1]; };
const met = (e, x, y, r = 0, sx = 1, sy = sx) => { const s = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) rotate(${r.toFixed(2)}deg) scale(${sx.toFixed(3)},${sy.toFixed(3)})`; if (e._t !== s) e.style.transform = e._t = s; };
const vis = (e, o) => { const s = o < .01 ? '0' : o.toFixed(2); if (e._o !== s) { e.style.opacity = e._o = s; e.style.visibility = s === '0' ? 'hidden' : 'visible'; } };

/* --- disegni --- */
const fetta = r => `<circle r="${r}" fill="#18A647" ${K}/><circle data-nb r="${r*.76}" fill="#C9F58B"/><circle data-nb r="${r*.4}" fill="#EDFFC9"/>${[0,60,120,180,240,300].map(a => `<ellipse data-nb transform="rotate(${a}) translate(0 ${-r*.36})" rx="${r*.08}" ry="${r*.16}" fill="#5DBB3A"/>`).join('')}`;
/* origine in basso al centro */
const sanPietro = `<path d="M-30-100H92V0H-30Z" fill="#FFE2B0" ${K}/><path d="M-36-98L-10-146H84L104-98Z" fill="#C8323F" ${K}/><rect x="-34" y="-196" width="68" height="196" fill="#FFEFD0" ${K}/><path data-nb d="M14-193H31V-3H14Z" fill="#F2BE8E"/><path d="M-42-194L-24-226H24L42-194Z" fill="#C8323F" ${K}/><path d="M-24-226L0-330L24-226Z" fill="#C8323F" ${K}/><path d="M0-330V-352" ${L}/><circle cx="0" cy="-352" r="6" fill="#FFD21F" ${K}/><circle cx="0" cy="-150" r="31" fill="#1D2A6B" ${K}/><circle data-nb cx="0" cy="-150" r="25" fill="none" stroke="#FFD21F" stroke-width="5" stroke-dasharray="4 9.100"/><g transform="translate(0 -150)"><path class="lancetta" data-nb d="M0 4V-20" stroke="#FFD21F" stroke-width="6" stroke-linecap="round"/><path class="ore" data-nb d="M0 3V-13" stroke="#FFD21F" stroke-width="7" stroke-linecap="round"/></g>`;
const fraumunster = `<path d="M10-84H128V0H10Z" fill="#FFD3A6" ${K}/><path d="M4-82L26-126H122L138-82Z" fill="#8E3A7E" ${K}/><path data-nb d="M44 0V-46Q56-66 68-46V0ZM86 0V-46Q98-66 110-46V0Z" fill="#4A2A7A"/><rect x="-24" y="-150" width="48" height="150" fill="#FFF0D6" ${K}/><path data-nb d="M8-147H21V-3H8Z" fill="#F2BE8E"/><path data-nb d="M-10-92V-112Q0-128 10-112V-92Z" fill="#4A2A7A"/><path d="M-30-148L0-352L30-148Z" fill="#14C79B" ${K}/><path data-nb d="M6-300L24-152H8Z" fill="#0A9A80"/><circle cx="0" cy="-352" r="6" fill="#FFD21F" ${K}/>`;
const torre = `<rect x="-29" y="-190" width="58" height="190" fill="#F7D9A0" ${K}/><path data-nb d="M10-187H26V-3H10Z" fill="#E0A872"/><path data-nb d="M-14-26V-62Q0-80 14-62V-26ZM-16-112V-150Q-9-162-2-150V-112ZM4-112V-150Q11-162 18-150V-112Z" fill="#4A2A7A"/><path d="M-32-90H32" ${L}/><path d="M-34-190H34V-206H-34Z" fill="#FFF0D6" ${K}/><path d="M-26-206V-240H26V-206Z" fill="#F7D9A0" ${K}/><path d="M-30-240C-30-276-12-288 0-300C12-288 30-276 30-240Z" fill="#7A6FB5" ${K}/><path d="M0-300V-322" ${L}/>`;
const grossmunster = `<path d="M40-104H176V0H40Z" fill="#FFD9A0" ${K}/><path d="M34-102L52-150H168L186-102Z" fill="#C8323F" ${K}/><g transform="translate(-36 0)">${torre}</g><g transform="translate(36 0)">${torre}</g>`;
const papera = (c, sotto = '', sopra = '') => `<ellipse class="sc" data-nb cx="74" cy="106" rx="92" ry="17" fill="#A8F6F2"/>${sotto}${D.papera(c)}${sopra}<path class="sc" data-nb d="M-4 108Q14 96 32 106T70 106T108 106T150 104" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`;
const bicchiere = `<path d="M10-84L30-128" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path data-nb d="M10-84L30-128" stroke="#FF2E3F" stroke-width="6" stroke-linecap="round"/><path d="M-27-84H27C27-58 14-50 14-38C14-22 27-16 24 10H-24C-27-16-14-22-14-38C-14-50-27-58-27-84Z" fill="#E8FBFF" ${K}/><path data-nb d="M-23-66H23C20-54 11-48 11-38C11-22 22-14 20 6H-20C-22-14-11-22-11-38C-11-48-20-54-23-66Z" fill="#F28A16"/><path data-nb d="M-14-58C-11-50-6-46-6-38" fill="none" stroke="#FFD58A" stroke-width="5" stroke-linecap="round"/><g transform="translate(-26 -84) scale(.62)">${fetta(26)}</g>`;
const telefono = `<rect x="-48" y="-160" width="96" height="160" rx="18" fill="#20243A" ${K}/><rect data-nb x="-37" y="-144" width="74" height="122" rx="6" fill="#2FE07A"/><path data-nb d="M-20-52Q0-34 20-52" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><circle data-nb cx="-15" cy="-92" r="7" fill="${INK}"/><circle data-nb cx="15" cy="-92" r="7" fill="${INK}"/>`;
const occhialiSole = `<path d="M-60-8H60" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><path d="M-50-10H-5C-4 22-46 24-50-10ZM50-10H5C4 22 46 24 50-10Z" fill="#FF3E9A" ${K}/><path data-nb d="M-38-2L-30 8M18-2L26 8" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`;

function fumetto(testo, dim, tx, ty, base = 0) {
  const c = document.createElement('canvas').getContext('2d'); c.font = `${dim}px "League Gothic"`;
  const pa = testo.split(' '), rg = C.P && pa.length > 2 ? [pa[0], pa.slice(1).join(' ')] : [testo], w = Math.ceil(Math.max(...rg.map(q => c.measureText(q).width))) + dim*.9, h = dim*(.5 + rg.length), coda = Math.abs(ty) > h/2 ? `M${base-24} ${Math.sign(ty)*(h/2-14)}L${tx} ${ty}L${base+24} ${Math.sign(ty)*(h/2-14)}Z` : `M${Math.sign(tx)*(w/2-14)} ${base-20}L${tx} ${ty}L${Math.sign(tx)*(w/2-14)} ${base+20}Z`;
  return `<path d="${coda}" fill="#fff" ${K}/><rect x="${n(-w/2)}" y="${n(-h/2)}" width="${n(w)}" height="${n(h)}" rx="${n(dim*.42)}" fill="#fff" ${K}/><path data-nb d="${coda}" fill="#fff"/>${rg.map((q, i) => `<text data-nb x="0" y="${n(dim*(.37 + i - (rg.length-1)/2))}" text-anchor="middle" font-family="League Gothic" font-size="${dim}" fill="${INK}">${q}</text>`).join('')}`;
}

Storia.scena({ id: 'tetto', titolo: 'Mimma nella piscina sul tetto', durata: 13.6, fermi: [2, 6.4, 11.8], musica: 'spa', colori: ['#FF3E8A', '#FFB02E', '#12C9D6'],
costruisci({ el, tl, P, W, H, C, D, T, F, mimma, ogni, suono }) {
  const X0 = -700, LW = W + 1400, O = P ? 850 : 500;             /* O = bordo della vasca, dove l'acqua finisce nel panorama */
  const M = P ? { x: 478, y: 1180, s: 1.18 } : { x: 520, y: 690, s: .98 };
  const S = P ? 1.62 : 1.3;                                      /* papere */
  const st = { t: 0 }; tl.fromTo(st, { t: 0 }, { t: 13.6, duration: 13.6, ease: 'none' }, 0);
  const nodo = (x, y, s, z, p = el) => { const e = document.createElement('div'); e.style.cssText = `position:absolute;left:${x}px;top:${y}px;width:0;height:0;z-index:${z};transform-origin:0 0;${s !== 1 ? `transform:scale(${s})` : ''}`; p.append(e); return e; };
  const dis = (p, disegno, z) => C.ritaglio({ in: p, x: 0, y: 0, w: 10, h: 10, z, disegno, origine: '0 0' });
  const fondo = (disegno, z) => { const e = dis(el, disegno, z); return e; };

  /* cielo a fasce: tramonto, poi sera */
  const fasce = (col, y0, passo, seme) => col.map((c, i) => `<path d="${C.onda(LW, H + 1500, { n: 9, amp: 34, seme: seme + i, x: X0, y: i ? y0 + i*passo : -760 })}" fill="${c}"/>`).join('');
  const y0 = P ? -40 : -60, ps = P ? 152 : 92;
  fondo(fasce(['#7A2FD0', '#C42FB8', '#FF3E8A', '#FF7043', '#FFB02E', '#FFDD55'], y0, ps, 'g'), 0);
  const rs = C.caso('stelle'), sera = fondo(fasce(['#1E1660', '#34208A', '#5B2AA8', '#A3329F', '#F0527E', '#FF9A4D'], y0, ps, 'g') + Array.from({ length: 26 }, () => { const x = rs.tra(-300, W + 300), y = rs.tra(P ? -150 : -40, P ? 480 : 230), r = rs.tra(6, 13); return `<path d="M${n(x)} ${n(y-r)}L${n(x+r*.3)} ${n(y-r*.3)}L${n(x+r)} ${n(y)}L${n(x+r*.3)} ${n(y+r*.3)}L${n(x)} ${n(y+r)}L${n(x-r*.3)} ${n(y+r*.3)}L${n(x-r)} ${n(y)}L${n(x-r*.3)} ${n(y-r*.3)}Z" fill="#FFF3A6"/>`; }).join(''), 1);

  /* sole: raggi, faccia, palpebre, berretto da notte */
  const sole = nodo(0, 0, 1, 2), raggi = dis(sole, Array.from({ length: 12 }, (_, i) => `<path transform="rotate(${i*30})" d="M-20-122L0-168L20-122Z" fill="#FFD21F" ${K}/>`).join(''));
  dis(sole, `<circle r="108" fill="#FFE14A" ${K}/><circle data-nb cx="-62" cy="22" r="17" fill="#FF8A3D"/><circle data-nb cx="62" cy="22" r="17" fill="#FF8A3D"/><path data-nb d="M-32 34Q0 66 32 34" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`);
  const occhiS = dis(sole, `<circle cx="-34" cy="-14" r="19" fill="#fff" stroke="${INK}" stroke-width="5"/><circle cx="34" cy="-14" r="19" fill="#fff" stroke="${INK}" stroke-width="5"/><circle cx="-40" cy="-8" r="9" fill="${INK}"/><circle cx="28" cy="-8" r="9" fill="${INK}"/>`);
  const chiusiS = dis(sole, `<path d="M-54-12Q-34 8-14-12M14-12Q34 8 54-12" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`);
  const berretto = dis(sole, `<path d="M-84-66C-60-150 20-190 92-150C130-130 138-90 134-58C108-100 92-92 84-66C40-92-40-92-84-66Z" fill="#1E9BFF" ${K}/><path data-nb d="M-46-112L-22-86M4-144L24-90M58-150L62-88" stroke="#fff" stroke-width="12"/><path d="M-94-62C-40-92 40-92 94-62L88-42C40-70-40-70-88-42Z" fill="#fff" ${K}/><circle cx="134" cy="-46" r="19" fill="#fff" ${K}/>`);
  const zeta = [0, 1, 2].map(() => dis(el, `<text text-anchor="middle" font-family="League Gothic" font-size="${P ? 92 : 78}" fill="#fff" stroke="${INK}" stroke-width="12" paint-order="stroke" stroke-linejoin="round">Z</text>`, 12));

  /* nuvole di passaggio */
  const nuv = (P ? [[60, 330, .8], [600, 60, 1], [90, -70, 1.1]] : [[60, 120, .9], [1130, 180, .75], [1500, 60, 1]]).map(([x, y, s], i) => { const g = nodo(x, y, s, 2), e = dis(g, D.nuvola(['#FFC3DD', '#FFE3C2', '#FFC3DD'][i])); return e; });

  /* colline: Zürichberg */
  const HY = O - (P ? 190 : 150);
  fondo(`<path d="M${X0} ${O+40}V${HY+20}C${X0+300} ${HY-60} ${n(W*.1-100)} ${HY-20} ${n(W*.18)} ${HY+8}S${n(W*.42)} ${HY-66} ${n(W*.6)} ${HY-18}S${n(W*.9)} ${HY-40} ${W+700} ${HY+10}V${O+40}Z" fill="#8A3FB0" ${K}/><path d="M${X0} ${O+40}V${HY+66}C${n(W*.1)} ${HY+20} ${n(W*.3)} ${HY+84} ${n(W*.5)} ${HY+52}S${n(W*.9)} ${HY+20} ${W+700} ${HY+70}V${O+40}Z" fill="#5E3597" ${K}/>`, 3);

  /* citta': tetti e campanili veri */
  const rc = C.caso('tetti'), luci = [];
  const fila = (y, a, b, s) => { let x = a, o = ''; while (x < b) { const w = rc.tra(64, 104)*s, h = rc.tra(34, 62)*s, r = rc.tra(32, 46)*s, c = rc.uno(['#E8452F', '#C8323F', '#F26A2E', '#A92F62']), m = rc.uno(['#FFD9A0', '#FFC08F', '#FFD0DA', '#FFF0D6']);
    o += `<path d="M${n(x)} ${n(y-h)}H${n(x+w)}V${y+30}H${n(x)}Z" fill="${m}" ${K}/><path d="M${n(x-8)} ${n(y-h)}L${n(x+w*.2)} ${n(y-h-r)}H${n(x+w*.8)}L${n(x+w+8)} ${n(y-h)}Z" fill="${c}" ${K}/>`;
    for (let q = 0; q < 2; q++) { const wx = n(x + w*(.2 + q*.36)), wy = n(y - h + 12); o += `<rect x="${wx}" y="${wy}" width="${n(14*s)}" height="${n(17*s)}" fill="#4A2A7A"/>`; if (rc() < .75) luci.push(`<rect x="${wx}" y="${wy}" width="${n(14*s)}" height="${n(17*s)}" fill="#FFE14A"/>`); }
    x += w + rc.tra(-6, 8); } return o; };
  const qs = P ? 1.12 : .92, mon = (x, y, s, d) => `<g transform="translate(${x} ${y}) scale(${s})">${d}</g>`;
  const citta = fondo(fila(O - 62, P ? -260 : -200, P ? 1000 : 1400, qs*.82) + (P ? mon(262, O-30, .92, sanPietro) + mon(620, O-26, .84, fraumunster) : mon(118, O-24, .84, sanPietro) + mon(800, O-24, .78, fraumunster) + mon(1150, O-24, .84, grossmunster)) + fila(O + 4, P ? -260 : -200, P ? 1000 : 1400, qs), 4);
  if (P) { const g = nodo(0, 0, 1, 3); dis(g, mon(716, O-60, .86, grossmunster)); }
  const finestre = fondo(luci.join(''), 4), lancetta = citta.querySelector('.lancetta'), ore = citta.querySelector('.ore');

  /* ciminiera di mattoni della vecchia birreria, con inquilina */
  const cx = P ? 836 : 1420, cy = P ? 392 : 96, ch = O + 60 - cy; let matt = '';
  for (let y = 60, i = 0; y < ch; y += 34, i++) { const w = 46 + 12*y/ch; matt += `M${n(-w)} ${y}Q0 ${y+13} ${n(w)} ${y}`; for (const u of (i%2 ? [-.55, .1, .7] : [-.25, .42])) matt += `M${n(u*w)} ${n(y+7)}v24`; }
  const cam = nodo(cx, cy, 1, 5); dis(cam, `<path d="M-46 0L-60 ${ch}H60L46 0Z" fill="#E2562E" ${K}/><path data-nb d="M18 6L22 ${ch}H57L43 6Z" fill="#B53A2A"/><path d="${matt}" fill="none" stroke="#7E2325" stroke-width="4"/><rect x="-56" y="-8" width="112" height="26" rx="5" fill="#F07A3E" ${K}/><rect x="-52" y="30" width="104" height="16" rx="4" fill="#F07A3E" ${K}/>`, 2);
  const inquilina = dis(cam, `<g transform="translate(-60 -92) scale(.86)">${D.papera('#fff')}<circle data-nb cx="58" cy="38" r="8" fill="#fff"/><path d="M50 38Q58 46 66 38" ${L}/></g>`, 1);

  /* acqua */
  const ra = C.caso('acqua'); let onde = '', fasceA = '';
  for (let i = 0; i < 6; i++) { const y = O + 40 + (H - O + 300)*Math.pow(i/6, 1.35); fasceA += `<path d="${C.onda(LW, 1800, { n: 20 - i*2, amp: 7 + i*4, seme: 'a' + i, x: X0, y: n(y) })}" fill="${['#2FDCE0', '#12C9D6', '#22D4DC', '#0DBBD0', '#12C9D6', '#0AAFC8'][i]}"/>`; }
  const pool = fondo(`<rect x="${X0}" y="${O}" width="${LW}" height="${H-O+760}" fill="#7DF0EA"/>${fasceA}<path d="M${X0} ${O}H${W+700}" stroke="${INK}" stroke-width="6"/><path d="M${X0} ${O+11}H${W+700}" stroke="#fff" stroke-width="10"/>`, 6);
  for (let i = 0; i < (P ? 26 : 34); i++) { const y = O + 40 + (H - O + 60)*Math.pow(ra(), .9), f = .5 + (y - O)/(H - O)*.9, x = ra.tra(-200, W + 200); onde += `<path d="M${n(x)} ${n(y)}q${n(17*f)} ${n(-13*f)} ${n(34*f)} 0t${n(34*f)} 0${ra() < .5 ? `t${n(34*f)} 0` : ''}" stroke-width="${n(4 + 4*f)}"/>`; }
  const increspa = fondo(`<g fill="none" stroke="#D6FFFB" stroke-linecap="round">${onde}</g>`, 7);
  const solX = P ? 112 : 962; const riflesso = nodo(solX, O, 1, 7), rif = dis(riflesso, [0,1,2,3,4].map(i => `<path d="M${-86+i*13} ${28+i*26}H${86-i*15}" stroke="${i%2 ? '#FFB02E' : '#FFE14A'}" stroke-width="12" stroke-linecap="round"/>`).join(''));

  /* cemento chiaro piegato, come sul tetto vero */
  const cem = P
    ? `<path d="M-700 560L-60 730L62 ${O+18}L10 1010L-700 1240Z" fill="#FFF1EA" ${K}/><path d="M-60 730L62 ${O+18}L10 1010L-190 900Z" fill="#E3C6DA" ${K}/><path d="M1600 480L960 660L806 742L704 ${O+16}L850 1000L1600 1230Z" fill="#FFF1EA" ${K}/><path d="M704 ${O+16}L806 742L884 ${O+30}L850 1000Z" fill="#E3C6DA" ${K}/><path d="M806 742L960 660L1100 860L884 ${O+30}Z" fill="#F7DCE2" ${K}/>`
    : `<path d="M-700 230L-160 340L60 ${O+12}L-20 640L-700 800Z" fill="#FFF1EA" ${K}/><path d="M-160 340L60 ${O+12}L-20 640L-250 560Z" fill="#E3C6DA" ${K}/><path d="M2300 190L1660 322L1340 408L1196 ${O+14}L1330 640L2300 900Z" fill="#FFF1EA" ${K}/><path d="M1196 ${O+14}L1340 408L1452 540L1330 640Z" fill="#E3C6DA" ${K}/><path d="M1340 408L1660 322L1800 500L1452 540Z" fill="#F7DCE2" ${K}/>`;
  fondo(cem, 8);
  const buio = fondo(`<rect x="${X0}" y="${O+3}" width="${LW}" height="${H-O+760}" fill="#2A1B86"/>`, 7), buio2 = fondo(cem.replace(/fill="#\w+"/g, 'fill="#2A1B86"').replaceAll(K, ''), 8);

  /* pedana di legno con cartello dell'acqua e telefono */
  const pd = P ? { x: -700, y: 1424, w: 2300 } : { x: 1130, y: 752, w: 1200 }, tavole = Array.from({ length: 6 }, (_, i) => `M${pd.x - (P ? 0 : 16*(i+1))} ${pd.y + 44*(i+1)}H${pd.x + pd.w}`).join('');
  fondo(`<path d="M${pd.x} ${pd.y}H${pd.x+pd.w}V${H+700}H${pd.x - (P ? 0 : 310)}Z" fill="#E08A3C" ${K}/><path data-nb d="M${pd.x+2} ${pd.y+10}H${pd.x+pd.w}" stroke="#FFC173" stroke-width="12"/><path d="${tavole}" stroke="#8A4520" stroke-width="5"/>${[0,1,2,3,4,5,6].map(i => `<path d="M${(P ? 40 : 1210) + i*(P ? 210 : 170) + (i%2)*60} ${pd.y + 44*(i%3+1)}v44" stroke="#8A4520" stroke-width="5"/>`).join('')}`, 40);
  /* ciabatte, asciugamani e orme di papera sulla pedana */
  const ciab = `<path d="M-24 40C-34 10-30-34 0-36C30-34 34 10 24 40C20 62-20 62-24 40Z" fill="#FF9EC4" ${K}/><path d="M-32-2C-34-40 34-40 32-2C16-14-16-14-32-2Z" fill="#FF3E8A" ${K}/>`, orma = `<path d="M0 0L-13-24M0 0V-28M0 0L13-24" stroke="#A85A26" stroke-width="7" stroke-linecap="round" fill="none"/>`;
  fondo(P ? `<g transform="translate(640 1640) rotate(-12)">${ciab}</g><g transform="translate(716 1650) rotate(10)">${ciab}</g>${[0,1,2,3,4,5].map(i => `<g transform="translate(${330+i*46} ${1610 + (i%2)*34}) rotate(80)">${orma}</g>`).join('')}<g transform="translate(60 1690)">${['#1E9BFF', '#FFFFFF', '#00D1B2'].map((c, i) => `<rect x="${i*5}" y="${-44-i*42}" width="${190-i*10}" height="42" rx="20" fill="${c}" ${K}/><path d="M${40+i*5} ${-23-i*42}H${150-i*4}" ${L}/>`).join('')}</g>` : `<g transform="translate(1420 812) rotate(64)">${ciab}</g><g transform="translate(1500 842) rotate(80)">${ciab}</g>`, 42);
  const cs = P ? { x: 296, y: 1452, d: 74 } : { x: 1392, y: 668, d: 60 }, cg = nodo(cs.x, cs.y, 1, 41), cartello = dis(cg, (() => { const c = document.createElement('canvas').getContext('2d'); c.font = `${cs.d}px "League Gothic"`; const w = c.measureText(T.tetto.gradi).width + 128, h = cs.d*1.45, y = -h - 34;
    return `<path d="M${n(-w*.3)} 8V${y+40}M${n(w*.3)} 8V${y+40}" stroke="${INK}" stroke-width="22"/><path d="M${n(-w*.3)} 5V${y+40}M${n(w*.3)} 5V${y+40}" stroke="#C06A2A" stroke-width="11"/><rect x="${n(-w/2)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="16" fill="#fff" ${K}/><text x="${n(-w/2+98)}" y="${n(y+h/2+cs.d*.37)}" font-family="League Gothic" font-size="${cs.d}" fill="${INK}">${T.tetto.gradi}</text>
    <g transform="translate(${n(-w/2+50)} ${n(y+h+4)})"><path d="M-14-34V-${n(h+26)}A14 14 0 0 1 14-${n(h+26)}V-34A25 25 0 1 1-14-34Z" fill="#fff" ${K}/><circle cx="0" cy="-14" r="16" fill="#FF2E3F"/><path class="mercurio" d="M0-16V-${n(h+20)}" stroke="#FF2E3F" stroke-width="13" stroke-linecap="round"/></g>`; })()), mercurio = cartello.querySelector('.mercurio');
  const tel = nodo(0, 0, 1, 43), telD = dis(tel, telefono), squilli = dis(tel, `<path d="M-74-150Q-96-120-80-92M-100-168Q-134-122-108-74M74-150Q96-120 80-92M100-168Q134-122 108-74" fill="none" stroke="#fff" stroke-width="17" stroke-linecap="round"/><path d="M-74-150Q-96-120-80-92M-100-168Q-134-122-108-74M74-150Q96-120 80-92M100-168Q134-122 108-74" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>`), occh = dis(tel, occhialiSole);

  /* vapore */
  const vap = (P ? [70, 250, 640, 830] : [150, 760, 930, 1110]).map((x, i) => ({ x, i, e: dis(el, `<path d="M0 0C-26-18 22-34 0-58S20-96 2-118" fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round"/>`, 10) }));

  /* Mimma nella ciambella: tutto dentro un solo galleggiante */
  const fuori = nodo(M.x, M.y, M.s, 20), g = nodo(0, 0, 1, 1, fuori);
  dis(g, `<ellipse data-nb cx="0" cy="62" rx="352" ry="80" fill="#A8F6F2"/><ellipse data-nb cx="0" cy="58" rx="326" ry="66" fill="#0AAFC8"/><path d="M214-34C262-60 300-104 316-128C340-84 330-24 282 14Z" fill="#FFD21F" ${K}/><ellipse cx="0" cy="0" rx="300" ry="106" fill="#FFD21F" ${K}/><ellipse cx="0" cy="-26" rx="152" ry="42" fill="#D98A00" ${K}/>`, 1);
  const m = mimma({ in: g, z: 2, abito: 'costume', scala: 1, posa: { x: 0, y: 226, gambe: 0, turbante: 1, faccia: F.calma, bS: 62, aS: 8, bD: -30, aD: -22 } });
  const tazza = m.mano('D', bicchiere); tazza.style.display = 'none';
  dis(g, `<path d="M-300 0A300 106 0 0 0 300 0L152-26A152 42 0 0 1-152-26Z" fill="#FFD21F"/><path data-nb d="M-270 46A300 106 0 0 0 292 24A290 84 0 0 1-270 46Z" fill="#F2A900"/><path d="M-300 0A300 106 0 0 0 300 0M-152-26A152 42 0 0 0 152-26" fill="none" stroke="${INK}" stroke-width="6"/><path data-nb d="M96 58Q170 48 214 26" fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round"/><circle data-nb cx="242" cy="8" r="7" fill="#fff"/>`, 3);
  const collo = dis(g, `<path d="M-286 34C-262-40-232-70-242-130C-256-140-300-150-306-196C-314-252-268-292-220-284C-168-276-146-226-164-176C-176-142-160-90-150-40C-146 10-196 62-240 62C-262 62-282 52-286 34Z" fill="#FFD21F" ${K}/><path data-nb d="M-166-172C-178-140-164-90-154-40C-150 6-190 50-226 56C-190 0-196-80-198-130C-190-140-176-150-166-172Z" fill="#F2A900"/><path d="M-292-214C-326-222-356-214-372-196C-352-176-318-166-290-172Z" fill="#FF7A00" ${K}/><path d="M-366-196Q-330-198-300-190" ${L}/><circle cx="-256" cy="-226" r="22" fill="#fff" stroke="${INK}" stroke-width="5"/><circle data-nb cx="-262" cy="-224" r="10" fill="${INK}"/><path data-nb d="M-196-250Q-180-232-180-208" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round"/>`, 4), palpebra = dis(g, `<circle cx="-256" cy="-226" r="22" fill="#FFB800" stroke="${INK}" stroke-width="5"/><path d="M-277-222Q-256-206-235-222" ${L}/>`, 5);
  const ombra = dis(g, `<path d="M-178-545Q0-520 188-545L268 40Q0 120-268 40Z" fill="#2A1B86"/>`, 6);
  const schizzo = nodo(0, 0, 1, 26), gocce = [-70, -35, 0, 35, 70].map(a => ({ a, e: dis(schizzo, `<path d="M0-16C12 2 12 14 0 14C-12 14-12 2 0-16Z" fill="#E6FFFD" ${K}/>`) }));

  /* nuvola gentile col ventaglio */
  const ng = nodo(0, 0, 1, 24), nv = dis(ng, `<g transform="scale(${P ? 2 : 1.85}) translate(-94 -52)">${D.nuvola('#fff').replace(/stroke-width="6"/g, 'stroke-width="3.300"')}</g><circle data-nb cx="-52" cy="28" r="14" fill="#FF9EC4"/><circle data-nb cx="52" cy="28" r="14" fill="#FF9EC4"/><path d="M-44 4Q-31-14-18 4M18 4Q31-14 44 4" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M-20 30Q0 50 20 30" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`);
  const ventaglio = nodo(130, 44, 1, 2, ng); const vent = dis(ventaglio, `<path d="M0 0L22 44" stroke="${INK}" stroke-width="16" stroke-linecap="round"/><path d="M0 0L22 44" stroke="#C06A2A" stroke-width="6" stroke-linecap="round"/><path d="M20 40L-34 128Q30 170 102 118Z" fill="#FF3E8A" ${K}/><path d="M22 46L2 142M23 46L36 146M24 46L70 136" ${L}/><circle cx="0" cy="0" r="19" fill="#fff" ${K}/>`);

  /* papere al lavoro */
  const nuoto = (c, z, sotto, sopra) => { const a = nodo(0, 0, 1, z), b = nodo(0, 0, S, 1, a), e = dis(b, `<g transform="translate(-74 -108)">${papera(c, sotto, sopra)}</g>`); return { a, e }; };
  const cam1 = nuoto('#FFFFFF', 25, '', `<path d="M50 70L30 58V84ZM50 70L70 58V84Z" fill="#FF2E3F" ${K}/><path d="M92 74L128 66L124 106L98 104Z" fill="#1E9BFF" ${K}/><path d="M22 4H104L94 16H32Z" fill="#C9D3E6" ${K}/>`);
  const te = dis(nodo(-10*S, -104*S, 1, 3, cam1.a), `<g transform="scale(1.05) translate(0 -10)">${bicchiere}</g>`);
  const corr = nuoto('#FF9ACB', 28, '', '');
  const ladra = nuoto('#7BE495', 27, '', `<path data-nb d="M36 30C48 18 72 20 86 32L84 42C74 38 70 50 58 50C46 50 44 40 36 40Z" fill="${INK}"/><circle data-nb cx="58" cy="37" r="9" fill="#fff"/><circle data-nb cx="55" cy="37" r="5" fill="${INK}"/><path d="M84 34L104 24L100 38L112 46L86 42Z" fill="${INK}" ${K}/>`);
  const bottino = dis(ladra.a, fetta(30), 3);
  const vasca = nuoto('#FFD21F', 11, '', `<path d="M36 28C38 0 80 0 86 30C70 22 52 22 36 28Z" fill="#FF3E8A" ${K}/>`);

  /* parole */
  const tt = C.titolo(T.tetto.titolo, { in: el, x: P ? 412 : 1088, y: P ? 96 : 44, dim: P ? [150, 158] : [128, 136], stili: ['giallo', 'nero'], lato: 'cx', z: 70 });
  C.arriva(tl, tt, .55, { da: 'alto' }); C.via(tl, tt, 4.05, { a: 'alto' });
  const bolla = (txt, x, y, t0, t1, tx, ty, base) => { const e = dis(nodo(x, y, 1, 80), fumetto(txt, P ? 86 : 70, tx, ty, base)); return { e, t0, t1 }; };
  const B = T.tetto.battute, bolle = P
    ? [bolla(B[0], 250, 1336, 4.65, 6.1, 280, -8, 0), bolla(B[1], 718, 790, 6.05, 7.3, -122, 158, -60), bolla(B[2], 712, 740, 11.15, 99, -112, 212, -60)]
    : [bolla(B[0], 900, 590, 4.65, 6.1, 40, 140, 30), bolla(B[1], 846, 420, 6.05, 7.4, -196, 48, 10), bolla(B[2], 884, 420, 11.15, 99, -238, 48, 10)];

  /* --- Mimma: pose --- */
  const p = m.posa, su = { bD: -44, aD: -92 };
  tl.to(p, { bD: -84, aD: -4, busto: 4, testa: 5, duration: .45, ease: 'back.out(1.5)' }, 1.95);
  tl.to(p, { ...su, busto: -2, testa: -3, duration: .5, ease: 'back.out(1.4)' }, 2.55);
  tl.to(p, { cetrioli: 1, duration: .5, ease: 'power1.in' }, 3.0); tl.to(p, { cetrioli: 2, duration: .5, ease: 'power1.in' }, 3.55);
  [3.5, 4.05, 10.95].forEach((t, i) => { tl.to(p, { sy: .95, sx: 1.03, testa: i%2 ? 5 : -6, duration: .09 }, t); tl.to(p, { sy: 1, sx: 1, testa: 0, duration: .5, ease: 'elastic.out(1,.4)' }, t + .09); });
  tl.to(p, { bS: 78, aS: -18, duration: .25 }, 4.6); tl.to(p, { bS: 62, aS: 8, duration: .3, ease: 'back.out(3)' }, 4.85); tl.to(p, { bS: 78, aS: -18, duration: .25 }, 5.2); tl.to(p, { bS: 62, aS: 8, duration: .3, ease: 'back.out(3)' }, 5.45);
  tl.to(p, { bD: -72, aD: -30, testa: 4, duration: .4, ease: 'back.out(1.6)' }, 6.05); tl.to(p, { bD: -68, aD: -142, testa: 6, duration: .6, ease: 'sine.inOut' }, 7.3); tl.to(p, { ...su, testa: -2, duration: .6, ease: 'sine.inOut' }, 8.1);
  tl.set(p, { cetrioli: 1 }, 9.5); tl.to(p, { testa: 9, busto: 3, duration: .3, ease: 'back.out(2)' }, 9.55); tl.to(p, { testa: -2, busto: 0, duration: .4 }, 10.35); tl.to(p, { cetrioli: 2, duration: .5, ease: 'power1.in' }, 10.45);
  tl.to(p, { testa: -9, busto: -3, bD: -52, aD: -70, duration: .9, ease: 'sine.inOut' }, 11.6);

  /* --- suoni --- */
  suono(.6, 'sospiro', { volume: .5 }); suono(1.25, 'quack', { volume: .5 }); suono(2.4, 'pop', { volume: .6 }); [3.5, 4.05, 10.95].forEach(t => suono(t, 'boing', { volume: .4 }));
  [4.2, 4.7].forEach(t => suono(t, 'campanello', { volume: .6 })); suono(4.65, 'quack', { volume: .7 }); suono(5.35, 'splash', { volume: .5 }); suono(5.75, 'pop'); suono(6.05, 'pop', { volume: .5 }); suono(8, 'fischio', { volume: .3 }); suono(9.15, 'fischio', { volume: .4 }); suono(9.9, 'splash', { volume: .6 }); suono(10.2, 'quack', { volume: .6 }); suono(11, 'sospiro', { volume: .6 }); [1.5, 7, 12].forEach(t => suono(t, 'bolla', { volume: .4 }));

  /* --- tutto il resto: funzione del tempo di scena t; q = tempo che non si ferma mai, solo per i cicli --- */
  const mano = [M.x + 222*M.s, M.y - 134*M.s], occhio = [M.x + 36*M.s, M.y - 284*M.s], corsia = P ? 1392 : 842;
  const deck = P ? [742, 1486] : [1236, 858], solY = P ? [540, 505, O + 30] : [330, 262, O - 40];
  ogni(q => {
    const t = st.t, notte = k(t, [[9.6, 0], [12, 1]]), bob = Math.sin(q*1.35);
    vis(sera, notte); vis(buio, notte*.34); vis(buio2, notte*.3); vis(finestre, k(t, [[10.6, 0], [11.4, 1]]));
    /* sole */
    met(sole, solX, k(t, [[0, solY[0]], [4.2, solY[0]], [5, solY[1], 'back.out(2)'], [9.9, solY[1]], [12.4, solY[2]]]) + Math.sin(q*1.7)*5, Math.sin(q*.9)*3, P ? .86 : .9, (P ? .86 : .9)*(1 + .02*Math.sin(q*2.6)));
    met(raggi, 0, 0, q*14 % 360, k(t, [[10, 1], [10.9, .7]])); const dorme = t > 10.1; vis(occhiS, dorme || q % 3.4 < .12 ? 0 : 1); vis(chiusiS, dorme || q % 3.4 < .12 ? 1 : 0);
    met(berretto, 0, k(t, [[9.7, -700], [10.15, 0, 'bounce.out']]), -6); vis(berretto, t > 9.7 ? 1 : 0);
    zeta.forEach((e, i) => { const f = (q*.42 + i/3) % 1, zx = solX + (P ? 70 : 120), zy = P ? 640 : 330; met(e, zx + f*70 + Math.sin(f*9)*14, zy - f*150, -8 + f*22, .4 + f*.75); vis(e, k(t, [[11, 0], [11.4, 1]])*(f < .15 ? f/.15 : f > .75 ? (1-f)*4 : 1)); });
    nuv.forEach((e, i) => met(e, Math.sin(q*.22 + i*2)*70, Math.sin(q*.9 + i)*7));
    met(increspa, Math.sin(q*.55)*34, Math.sin(q*1.1)*7); met(rif, Math.sin(q*1.9)*12, 0, 0, .92 + .1*Math.sin(q*1.3), 1); vis(rif, 1 - notte);
    met(inquilina, 0, Math.abs(Math.sin(q*1.2))*-4, Math.sin(q*1.2)*3);
    vap.forEach(v => { const f = (q*.2 + v.i*.29) % 1; met(v.e, v.x + Math.sin(q + v.i)*16, O + (P ? 260 : 170) - f*130, Math.sin(q*1.3 + v.i)*8, .75 + f*.6); vis(v.e, .62*Math.sin(f*Math.PI)); });
    /* ciambella */
    met(g, Math.sin(q*.5)*10, bob*9 + k(t, [[9.4, 0], [9.52, 14], [10.2, 0, 'elastic.out(1,.4)']]), Math.sin(q*1.05 + .8)*2.3);
    vis(palpebra, (t > 11.3 || q % 2.9 < .13) ? 1 : 0); met(collo, 0, 0, 0);
    vis(ombra, k(t, [[8, 0], [8.7, .13], [10, .13], [11, 0]]));
    met(ng, k(t, [[7.3, W + 420], [8.5, M.x + 10, 'back.out(1.1)']]) + Math.sin(q*.8)*12, (P ? 452 : 86) + Math.sin(q*1.6)*8, 0, P ? 1 : .86, (P ? 1 : .86)*(1 + .03*Math.sin(q*3.2)));
    met(vent, 0, 0, -14 + Math.sin(q*5.6)*22);
    /* cameriera col te' */
    const cxw = k(t, [[.9, W + 260], [2.1, mano[0] + (P ? 26 : 34)], [2.75, mano[0] + (P ? 26 : 34)], [4.1, W + 330, 'power1.in']]), cyw = mano[1] + (P ? 270 : 214); met(cam1.a, cxw, cyw + Math.sin(q*3)*5, Math.sin(q*3.4)*3.5, t > 2.9 ? -1 : 1, 1); vis(te, t < 2.38 ? 1 : 0); vis(cam1.a, t > .8 && t < 4.2 ? 1 : 0);
    /* telefono in vacanza */
    const px = k(t, [[4.1, P ? W + 200 : 1330], [4.8, P ? 690 : 1010, 'power2.out'], [5.5, P ? 690 : 1010], [9.2, -330, 'power1.in']]), py = corsia + Math.sin(q*2.7)*5, tuffo = k(t, [[5.35, 0], [5.45, 12], [5.9, 0, 'elastic.out(1,.4)']]); met(corr.a, px, py + tuffo, Math.sin(q*3.1)*3, 1); vis(corr.a, t > 4 && t < 9.3 ? 1 : 0);
    const sal = k(t, [[4.95, 0], [5.38, 1, 'none']]), squilla = t > 3.95 && t < 4.9, sc = P ? 1 : .86, bx = px + 36*S, by = py + tuffo - 34*S;
    met(tel, deck[0] + (bx - deck[0])*sal, deck[1] + (by - deck[1])*sal - Math.sin(sal*Math.PI)*170 - (squilla ? Math.abs(Math.sin(t*16))*16 : 0), squilla ? Math.sin(t*52)*10 : sal < 1 ? sal*-360 : Math.sin(q*3.1)*4 + 5, sc); vis(tel, t < 9.3 ? 1 : 0);
    vis(squilli, squilla && Math.floor(t*12) % 3 ? 1 : 0); met(occh, 0, k(t, [[5.55, -620], [5.8, -92, 'power2.in']]) , 0, .92); vis(occh, t > 5.55 ? 1 : 0); tel.style.zIndex = sal >= 1 ? 29 : 43;
    /* ladra di cetrioli */
    const lx0 = P ? 742 : 860, ly0 = P ? 1300 : 760, ax = occhio[0] + 58*S*.9, ay = occhio[1] + 58*S, j = k(t, [[9.05, 0], [9.5, 1, 'sine.out'], [9.52, 1], [9.95, 2, 'sine.in']]), giu = j > 1, u = giu ? 2 - j : j;
    const lx = k(t, [[8.2, W + 260], [8.95, lx0, 'power2.out']]) + (ax - lx0)*u, ly = ly0 + (ay - ly0)*(1 - (1-u)*(1-u)) + k(t, [[8.95, 0], [9.05, 18], [9.12, 0]]) + (u ? 0 : Math.sin(q*2.6)*5);
    met(ladra.a, lx, ly, u ? (giu ? -14 : 16)*Math.min(1, u*3) : k(t, [[10.2, 0], [10.7, 9]]) + Math.sin(q*2)*3, 1); vis(ladra.a, t > 8.1 ? 1 : 0); const aria = u > .06 ? 'none' : ''; if (ladra.aria !== aria) { ladra.aria = aria; ladra.e.querySelectorAll('.sc').forEach(e => e.style.display = aria); }
    const mt = k(t, [[10, 0], [10.25, 1, 'back.out(2.5)']]); met(bottino, S*(-66 + 50*mt), S*(-58 - 13*mt), mt*260, P ? 1.05 : .86); vis(bottino, t >= 9.5 ? 1 : 0);
    gocce.forEach((o, i) => { const fa = [[5.38, px, py], [9.95, lx0, ly0]].find(z => t >= z[0] && t < z[0] + .7); if (!fa) return vis(o.e, 0); const f = (t - fa[0])/.7; vis(o.e, 1); met(o.e, fa[1] + o.a*(1 + f*1.6), fa[2] - 20 - Math.sin(f*Math.PI)*(150 - Math.abs(o.a)) , o.a*f, P ? 1.3 : 1); });
    /* papera che fa le vasche */
    const v = ((q*.075 + .12) % 1), and = v < .5 ? v*2 : 2 - v*2; met(vasca.a, (P ? 120 : 90) + and*(P ? 560 : 1080), O + (P ? 84 : 62) + Math.sin(q*3)*3, Math.sin(q*4)*3, (v < .5 ? -1 : 1)*(P ? .56 : .5), P ? .56 : .5);
    bolle.forEach(b => { const f = Math.min(k(t, [[b.t0, 0], [b.t0 + .32, 1, 'back.out(2)']]), k(t, [[b.t1, 1], [b.t1 + .18, 0]])); vis(b.e, f > .02 ? 1 : 0); met(b.e, 0, Math.sin(q*2)*4, Math.sin(q*1.6)*1.2, Math.max(.02, f)); });
  }, 60);
  ogni(q => {
    const t = st.t; tazza.style.display = t >= 2.38 ? '' : 'none'; tazza.setAttribute('transform', `rotate(${(-(p.busto + p.bD + p.aD) + (t > 7.6 && t < 8.2 ? -14 : 0)).toFixed(1)}) translate(0 26)`);
    lancetta.setAttribute('transform', `rotate(${(q*40 % 360).toFixed(0)})`); ore.setAttribute('transform', `rotate(${(q*3.3 + 200).toFixed(0)})`);
    mercurio.style.strokeDasharray = '200'; mercurio.style.strokeDashoffset = (200 - k(t, [[1.2, 18], [2.4, cs.d*1.45 + 4, 'back.out(1.6)']])).toFixed(0);
    met(cartello, 0, 0, 0, 1, Math.max(.02, P && t > 4 ? k(t, [[4.15, 1], [4.4, .02, 'back.in(1.6)']]) : k(t, [[.9, .02], [1.35, 1, 'back.out(2)']]))); vis(cartello, t < .9 || P && t > 4.4 ? 0 : 1);
  });
} });
})();
