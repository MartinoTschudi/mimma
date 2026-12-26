/* Scena 1: la casa lilla di Adliswil. Mimma esce, torna indietro, riesce in incognito e prende il 153. */
Storia.scena({ id: 'casa', titolo: 'Mimma esce di casa', durata: 14.4, fermi: [1.2, 3.8, 10.2, 12.45], musica: 'viaggio', entrata: 'nessuna', colori: ['#FF2E3F', '#FFD21F', '#0B63CE'],
costruisci({ el, tl, P, W, H, C, D, T, F, mimma, strato, ogni, suono, aspettaClic }) {
  const { K, L, INK, R } = D, X0 = -700, TW = W + 1400, sin = Math.sin, r = C.caso('casa');
  const mondo = strato(1), A = (o, p = mondo) => C.ritaglio({ in: p, ...o }); gsap.set(mondo, { transformOrigin: '0 0' });
  /* misure dei due formati: g = terra della casa, r1-r2 = strada, k = scala della casa */
  const Q = P ? { hx: -225, k: 1.2, g: 1085, r1: 1172, r2: 1288, erba: 1548, bk: 1.5, bx: -962, by: 702, mx: 232, my: 1500, ms: 1.05, m1: 430, px: 500, ps: 1.35, sx: 522, sy: 938, sk: 1.12 }
              : { hx: 640, k: 1, g: 648, r1: 716, r2: 798, erba: 906, bk: 1.3, bx: -330, by: 290, mx: 1010, my: 882, ms: .85, m1: 960, px: 1165, ps: .95, sx: 1250, sy: 396, sk: 1 };
  const hy = Q.g - 620*Q.k, wx = x => Q.hx + x*Q.k, wy = y => hy + y*Q.k, PX = wx(790), PY = wy(622), PS = .275*Q.k;

  /* ---------- fondale ---------- */
  const colle = (y, a, n, s, c, z) => A({ x: X0, y, w: TW, h: 900, z, disegno: `<path d="${C.onda(TW, 900, { n, amp: a, seme: s })}" fill="${c}" ${K}/>` });
  A({ x: X0, y: -700, w: TW, h: H+1400, z: 0, disegno: `<rect width="${TW}" height="${H+1400}" fill="#2FB4FF"/>` });
  const nuvole = [[60, P ? 330 : 60, 1.5], [P ? 600 : 455, P ? -90 : 250, 1.1], [P ? -420 : -380, 150, 1.6], [W+160, 240, 1.7]].map(([x, y, s], i) => { const n = A({ x, y, w: 190, h: 100, z: 0, disegno: D.nuvola(), origine: '0 0' }); gsap.set(n, { scale: s }); return [n, i]; });
  const sole = A({ x: P ? 640 : 90, y: P ? 10 : 46, w: 200, h: 200, z: 0, disegno: `<g class="ra">${Array.from({ length: 12 }, (_, i) => `<path transform="rotate(${i*30} 100 100)" d="M84 14L100-30L116 14Z" fill="#FF9F1C" ${K}/>`).join('')}</g><circle cx="100" cy="100" r="78" fill="#FFD21F" ${K}/><path d="M36 78H164L158 104Q136 124 116 100L108 88H92L84 100Q64 124 42 104Z" fill="${INK}"/><path d="M52 90l12 12M122 90l12 12" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M66 132Q100 162 134 132" ${L}/>` }), raggi = sole.querySelector('.ra');
  const cresta = Q.g - (P ? 260 : 190);
  colle(cresta, 80, 6, 'albis', '#109B57', 1);
  A({ x: P ? 60 : 380, y: cresta - 190, w: 40, h: 170, z: 1, disegno: `<path d="M20 170V6M8 170L20 70L32 170M6 82H34" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M20 40V8" stroke="#FF2E3F" stroke-width="8"/>` });
  /* la funivia della Felsenegg */
  const fx = P ? -120 : -60, fy = Q.g - (P ? 190 : 90), fl = P ? 420 : 470, fh = P ? 170 : 125;
  A({ x: fx, y: fy - fh, w: fl, h: fh, z: 1, disegno: `<path d="M0 ${fh}Q${fl*.55} ${fh*.75} ${fl} 0" fill="none" stroke="${INK}" stroke-width="4"/>` });
  const cabina = A({ x: -30, y: 0, w: 60, h: 66, z: 1, disegno: `<path d="M30 0V18" stroke="${INK}" stroke-width="5"/>${R(4, 18, 52, 40, '#FF2E3F', 10)}<path d="M12 28H48V40H12Z" fill="#CFF3FF" stroke="${INK}" stroke-width="3"/>` });
  colle(Q.g - 62, 34, 11, 'prato2', '#35C95E', 2);
  /* vicini */
  const vicina = (x, w, h, c, t) => A({ x, y: Q.g + 14 - h - 70, w, h: h + 70, z: 2, disegno: `${R(0, 70, w, h, c)}<path d="M-22 74L${w/2} 4L${w+22} 74Z" fill="${t}" ${K}/>${[.16, .58].map(q => R(w*q, 104, w*.26, 50, '#8FE0FF', 4)).join('')}` });
  if (!P) vicina(70, 210, 128, '#FFE27A', '#D9452B'); vicina(P ? -330 : -330, 230, 170, '#FFB98A', '#8E4B32'); vicina(W + (P ? 60 : 130), 250, 190, '#FFE27A', '#D9452B');
  /* terra: prato, marciapiede, strada, strisce gialle svizzere */
  const yy = y => y - (Q.g - 6), zx = P ? 540 : 1285, zl = P ? 280 : 250;
  A({ x: X0, y: Q.g - 6, w: TW, h: H + 700 - Q.g, z: 3, disegno: `<path d="${C.onda(TW, 900, { n: 60, amp: 9, seme: 'erba' })}" fill="#7BE04B" ${K}/>
    <path d="M${PX+700-62*Q.k} 0H${PX+700+62*Q.k}L${PX+700+70*Q.k} ${yy(Q.r1)}H${PX+700-110*Q.k}Z" fill="#F1E3C6" ${K}/>
    <rect x="-10" y="${yy(Q.r1)-26}" width="${TW+20}" height="26" fill="#DDE1EC" ${K}/><rect x="-10" y="${yy(Q.r1)}" width="${TW+20}" height="${Q.r2-Q.r1}" fill="#50566B" ${K}/>
    ${Array.from({ length: 16 }, (_, i) => { const x = i*190 + 20; return x > zx+700-150 && x < zx+700+zl+30 ? '' : `<rect x="${x}" y="${yy((Q.r1+Q.r2)/2)-4}" width="96" height="8" fill="#fff"/>`; }).join('')}
    ${[0,1,2,3,4].map(i => { const x = zx+700+i*zl/5; return `<path d="M${x+26} ${yy(Q.r1)+8}h${zl/9}L${x+zl/9} ${yy(Q.r2)-8}h${-zl/9}Z" fill="#FFD21F"/>`; }).join('')}
    <rect x="-10" y="${yy(Q.r2)}" width="${TW+20}" height="16" fill="#fff" ${K}/><rect x="-10" y="${yy(Q.r2)+16}" width="${TW+20}" height="900" fill="#C9CEDD"/>
    ${Array.from({ length: 15 }, (_, i) => `<path d="M${i*(P?220:215)+60} ${yy(Q.r2)+18}l-70 ${P?250:120}" ${L} opacity=".25"/>`).join('')}` });
  A({ x: X0, y: Q.erba, w: TW, h: 900, z: 40, disegno: `<path d="${C.onda(TW, 900, { n: 70, amp: 24, seme: 'aiuola' })}" fill="#22B14C" ${K}/>${Array.from({ length: P ? 60 : 44 }, (_, i) => { const x = i*TW/(P?60:44) + r.tra(0, 20), y = P ? 34 + (i%3)*100 + r.tra(0, 40) : 26 + (i%2)*60 + r.tra(0, 16), c = r.uno(['#FFD21F', '#fff', '#FF5FA2']); return `<circle cx="${C.n1(x)}" cy="${C.n1(y)}" r="13" fill="${c}" stroke="${INK}" stroke-width="4"/><circle cx="${C.n1(x)}" cy="${C.n1(y)}" r="4" fill="${INK}"/>`; }).join('')}` });

  /* ---------- la casa lilla ---------- */
  const casa = strato(5, mondo); gsap.set(casa, { x: Q.hx, y: hy, scale: Q.k, transformOrigin: '0 0', width: 940, height: 620 });
  const corpo = strato(0, casa); gsap.set(corpo, { transformOrigin: '50% 100%' });
  const LI = '#E3D0FA', LS = '#C9AFEE', tetto = (x, y, w) => `${R(x-16, y-4, w+32, 16, '#fff')}${R(x-24, y-22, w+48, 18, '#5A4038')}`;
  const fin = (x, y, w, h, dentro = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#8FDDFF" ${K}/><path d="M${x+w*.12} ${y+h*.72}L${x+w*.4} ${y+h*.2}" stroke="#fff" stroke-width="7" stroke-linecap="round"/>${dentro}<path d="M${x+w/2} ${y}V${y+h}" stroke="${INK}" stroke-width="13"/><path d="M${x+w/2} ${y}V${y+h}" stroke="#F01E32" stroke-width="6"/><rect x="${x-1}" y="${y-1}" width="${w+2}" height="${h+2}" fill="none" stroke="${INK}" stroke-width="19"/><rect x="${x-1}" y="${y-1}" width="${w+2}" height="${h+2}" fill="none" stroke="#F01E32" stroke-width="11"/>${R(x-14, y+h+8, w+28, 10, '#fff')}`;
  const YF = [92, 272, 452];
  A({ x: 0, y: 0, w: 940, h: 620, z: 0, disegno: `${R(262, 44, 390, 576, LS)}${R(0, 64, 270, 556, LI)}${R(640, 22, 300, 598, LI)}
    <path d="M640 40H664V617H643V40Z" fill="${LS}"/>
    ${tetto(262, 44, 390)}${tetto(0, 64, 270)}${tetto(640, 22, 300)}
    ${YF.map(y => fin(34, y+20, 74, 92) + fin(162, y+20, 74, 92)).join('')}
    ${YF.map(y => fin(318, y+8, 100, 130) + fin(486, y+8, 108, 130)).join('')}
    ${fin(690, 88, 76, 96)}${fin(828, 88, 76, 96)}${fin(690, 258, 76, 96)}${fin(828, 258, 76, 96)}
    ${R(728, 436, 124, 184, '#3A2A55')}<path d="M740 620V470H840V620Z" fill="#FFCF5C"/><path d="M790 470V500" ${L}/><circle cx="790" cy="508" r="11" fill="#fff" ${K}/>
    ${R(-6, 604, 952, 18, '#9A86BD')}` }, corpo);
  /* la vicina curiosa: occhi dietro la tenda */
  const spiona = A({ x: 34, y: 292, w: 74, h: 92, z: 1, disegno: `<rect width="74" height="92" fill="#3A2A55"/><g class="occhi"><circle cx="26" cy="42" r="12" fill="#fff"/><circle cx="50" cy="42" r="12" fill="#fff"/><g class="pup2"><circle cx="26" cy="43" r="5.500" fill="${INK}"/><circle cx="50" cy="43" r="5.500" fill="${INK}"/></g></g>` }, corpo);
  const tende = [0, 37].map(x => A({ x: 34+x, y: 292, w: 37, h: 92, z: 2, origine: x ? '100% 0' : '0 0', disegno: `<rect width="37" height="92" fill="#FF9F1C" stroke="${INK}" stroke-width="4"/><path d="M12 0V92M25 0V92" stroke="${INK}" stroke-width="3" opacity=".5"/>` }, corpo));
  A({ x: 34, y: 292, w: 74, h: 92, z: 3, disegno: `<rect x="-1" y="-1" width="76" height="94" fill="none" stroke="${INK}" stroke-width="19"/><rect x="-1" y="-1" width="76" height="94" fill="none" stroke="#F01E32" stroke-width="11"/>` }, corpo);
  const m0 = (window.RADICE || '') + 'teste/', magra = (m, tieni) => { m.el.querySelectorAll('.turb,.cet').forEach(e => e.remove()); m.el.querySelectorAll('.f').forEach((e, i) => tieni.includes(i) || e.remove()); m.capp = m.el.querySelector('.f' + F.cappello); m.posa.gira = 1; if (m.capp) ogni(() => m.capp.setAttribute("transform", `scale(${m.posa.gira*m.posa.verso < 0 ? -1 : 1} 1)`)); return m; };
  /* la foto col cappello è in ombra: si schiariscono i mezzitoni una volta sola */
  const chiara = new Image(); chiara.onload = () => { try { const c = document.createElement('canvas'), w = c.width = chiara.naturalWidth, h = c.height = chiara.naturalHeight, g = c.getContext('2d'); g.drawImage(chiara, 0, 0); const q = g.getImageData(0, 0, w, h), d = q.data;
    for (let i = 0; i < d.length; i += 4) { const l = (d[i]*.4 + d[i+1]*.45 + d[i+2]*.15)/255, u = Math.max(0, Math.min(1, (l - .1)/.14)), v = 1 + u*(Math.pow(Math.max(l, .02), .62)/Math.max(l, .02) - 1); d[i] = Math.min(255, d[i]*v*(1 + .05*u)); d[i+1] = Math.min(255, d[i+1]*v); d[i+2] = Math.min(255, d[i+2]*v*(1 - .05*u)); }
    g.putImageData(q, 0, 0); const u = c.toDataURL('image/webp', .9); [spia, m].forEach(p => p.capp.querySelector('image').setAttribute('href', u)); } catch (e) { /* resta la foto com’è */ } };
  chiara.src = m0 + TESTE[F.cappello].file;
  /* gira: dove guarda il cappello sullo schermo (1 = sinistra, -1 = destra) */
  const terr = document.createElement('div'); terr.style.cssText = 'position:absolute;left:270px;top:-200px;width:390px;height:436px;overflow:hidden;z-index:4'; corpo.append(terr);
  const bal = magra(mimma({ in: terr, scala: .5, posa: { x: 184, y: 542, faccia: F.risata, gambe: 0, bD: -150, aD: -18, saluto: 1, bS: 34, aS: -60 } }), [F.risata]);
  const ger = Array.from({ length: 13 }, (_, i) => `<circle cx="${14+i*25+r.tra(-4,4)|0}" cy="${r.tra(-20,-4)|0}" r="13" fill="${i%3 ? '#FF1F3D' : '#FF5B6E'}" stroke="${INK}" stroke-width="4"/>`).join('');
  A({ x: 0, y: 0, w: 940, h: 620, z: 5, disegno: YF.map((y, i) => `${i < 2 ? `<path d="M296 ${y+138}V${y+180}M640 ${y+138}V${y+180}" stroke="${INK}" stroke-width="12"/><path d="M296 ${y+138}V${y+180}M640 ${y+138}V${y+180}" stroke="#D5DAE6" stroke-width="5"/>` : ''}${R(278, y+92, 380, 56, '#fff', 4)}<path d="M290 ${y+134}H646" stroke="#D9CDEB" stroke-width="10"/>${R(300, y+84, 336, 24, '#B5602F', 4)}<path transform="translate(300 ${y+66})" d="${C.onda(336, 22, { n: 12, amp: 14, seme: 'g'+i })}" fill="#16A34A" ${K}/><g transform="translate(304 ${y+76})">${ger}</g>`).join('') }, corpo);
  /* tettoia e porta */
  A({ x: 690, y: 404, w: 220, h: 220, z: 6, disegno: `<path d="M200 20V214" stroke="${INK}" stroke-width="15"/><path d="M200 20V214" stroke="#D5DAE6" stroke-width="6"/>${R(0, 6, 216, 18, '#fff')}${R(-6, -8, 228, 15, '#5A4038')}` }, corpo);
  const vano = document.createElement('div'); vano.style.cssText = 'position:absolute;left:731px;top:439px;width:118px;height:181px;overflow:hidden;z-index:7'; corpo.append(vano);
  const spia = magra(mimma({ in: vano, scala: .265, posa: { x: 210, y: 184, faccia: F.cappello, borsa: 1, busto: -10, verso: -1, gira: 1 } }), [F.cappello]);
  const porta = A({ x: 728, y: 436, w: 124, h: 184, z: 8, origine: '0 50%', disegno: `${R(0, 0, 124, 184, '#F01E32', 4)}${R(20, 20, 84, 72, '#8FDDFF', 4)}<path d="M36 76L58 36" stroke="#fff" stroke-width="7" stroke-linecap="round"/><circle cx="104" cy="112" r="8" fill="#FFD21F" ${K}/><path d="M20 140H104M20 156H104" ${L}/>` }, corpo);
  /* siepi, ortensia, papera nascosta */
  const cesp = (x, w, h, c, z, fiori) => A({ x, y: 632-h, w, h: h+10, z, origine: '50% 100%', disegno: `<path d="M8 ${h+6}C-12 ${h*.7} 0 ${h*.35} ${w*.16} ${h*.36}C${w*.18} ${h*.04} ${w*.42} -4 ${w*.5} ${h*.14}C${w*.62} -6 ${w*.86} ${h*.06} ${w*.84} ${h*.36}C${w} ${h*.36} ${w+12} ${h*.7} ${w-8} ${h+6}Z" fill="${c}" ${K}/>${fiori || `<path d="M${w*.28} ${h*.5}l9-15M${w*.62} ${h*.36}l-3-15M${w*.46} ${h*.7}l9-15M${w*.76} ${h*.66}l3-15M${w*.2} ${h*.8}l6-12" ${L}/>`}` }, casa);
  const nasc = strato(9, casa); const nascIn = A({ x: 872, y: 508, w: 150, h: 120, disegno: D.papera(), origine: '50% 100%' }, nasc);
  const verdi = [cesp(20, 120, 74, '#19A84F', 10), cesp(290, 150, 82, '#12964A', 10), cesp(880, 170, 92, '#19A84F', 10),
    cesp(500, 150, 100, '#22B14C', 10, [[34,46],[66,28],[104,34],[50,74],[84,62],[122,66]].map(([x, y]) => `<g transform="translate(${x} ${y})"><circle r="21" fill="#FF6FB5" stroke="${INK}" stroke-width="5"/><path d="M-9-4h8M3-8h7M-4 7h8" stroke="#fff" stroke-width="6" stroke-linecap="round"/></g>`).join(''))];
  const pianta = `${R(52, 140, 20, 82, '#A5552B')}<path d="M62 4C100 2 122 34 114 64C138 92 116 154 62 154C8 154-14 92 10 64C2 34 24 2 62 4Z" fill="#12B85A" ${K}/><path d="M88 26C102 40 104 56 98 68M112 96C112 118 100 132 84 138M30 40l6-13M26 104l5-13M60 84l6-13M52 124l5-13" ${L}/>`;
  const alberi = (P ? [[-190, 1.4], [W+60, 1.7]] : [[395, 1.35], [-150, 1.7], [1690, 1.6]]).map(([x, s]) => { const a = A({ x, y: Q.g + 24 - 224, w: 124, h: 224, z: 6, disegno: pianta, origine: '50% 100%' }); gsap.set(a, { scale: s }); return a; });
  if (!P) A({ x: 300, y: 594, w: 300, h: 80, z: 7, disegno: `<path d="${C.onda(300, 66, { n: 7, amp: 26, seme: 'siepe', y: 14 })}" fill="#19A84F" ${K}/>` });
  /* passerotto sul balcone */
  const volo = strato(11, casa), uccello = A({ x: 590, y: 118, w: 70, h: 60, origine: '50% 100%', disegno: `<path d="M8 34C8 8 40 4 50 22L66 28L51 33C50 54 20 60 8 34Z" fill="#FF7A2E" ${K}/><path d="M12 38L-12 30L-8 46Z" fill="#B5470F" ${K}/><path d="M18 34C26 28 34 32 34 42" ${L}/><circle cx="42" cy="21" r="4" fill="${INK}"/><path d="M24 51V60M34 50V60" ${L}/>` }, volo);

  /* ---------- la papera agente segreto ---------- */
  const PAGLIA = `<path d="M-34 6C-36-40-22-52 0-52C22-52 36-40 34 6Z" fill="#F6D77A" ${K}/><path data-nb d="M-34-10Q0 4 34-10L34 6Q0 18-34 6Z" fill="#FF2E3F" stroke="${INK}" stroke-width="4"/><path d="M-66 8Q0-14 66 8Q60 26 0 26Q-60 26-66 8Z" fill="#F6D77A" ${K}/><path data-nb d="M-16-36l8 10M4-40l8 10M-40 14l10 4M22 14l10-3" ${L}/>`;
  const paperaG = (p, z) => { const o = strato(z, p), sq = document.createElement('div'); o.append(sq); const s = A({ x: 0, y: 0, w: 1, h: 1, disegno: `<g class="z1"><path d="M-14-26V-4H-32" fill="none" stroke="${INK}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/><path d="M-14-26V-4H-32" fill="none" stroke="#FF7A00" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g><g class="z2"><path d="M14-26V-4H-4" fill="none" stroke="${INK}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/><path d="M14-26V-4H-4" fill="none" stroke="#FF7A00" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(-75 -134)">${D.papera()}<path d="M30 28H88L84 44Q74 52 64 40L58 34L52 42Q40 52 32 40Z" fill="${INK}" ${K}/><path d="M66 34h10" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g><g class="vaso" transform="translate(-8 -120)"><path d="M-34-34H34L26 6H-26Z" fill="#C8662F" ${K}/><path d="M-22-36C-40-70-14-84 0-66C14-86 42-66 22-36Z" fill="#16A34A" ${K}/>${[[-20,-62],[2,-78],[22,-60],[0,-52]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="12" fill="#FF1F3D" stroke="${INK}" stroke-width="4"/>`).join('')}</g><g class="paglia" style="display:none"><g transform="translate(-14 -128) rotate(-6)">${PAGLIA}</g></g>` }, sq);
    return { o, sq, z1: s.querySelector('.z1'), z2: s.querySelector('.z2'), vaso: s.querySelector('.vaso'), paglia: s.querySelector('.paglia') }; };
  const pap = paperaG(mondo, 21); gsap.set(pap.o, { transformOrigin: '0 0', width: 0, height: 0 });

  /* ---------- autobus ---------- */
  const bus = strato(12, mondo); gsap.set(bus, { transformOrigin: '0 0', width: 1180, height: 382 });
  const cassa = strato(0, bus); gsap.set(cassa, { transformOrigin: '60% 100%' }); const S = (o) => A(o, cassa);
  S({ x: 0, y: 0, w: 1180, h: 350, z: 0, disegno: `<rect x="14" y="200" width="1130" height="126" fill="#D9B45A"/>` + D.busFondo() });
  const dentro = magra(mimma({ in: cassa, z: 2, scala: .41, posa: { x: 882, y: 326, faccia: F.risata, borsa: 1 } }), [F.risata]);
  const papD = paperaG(cassa, 1); gsap.set(papD.o, { transformOrigin: '0 0', width: 0, height: 0 }); papD.vaso.style.display = 'none'; papD.paglia.style.display = '';
  S({ x: 0, y: 0, w: 1180, h: 350, z: 3, disegno: D.bus('153', T.casa.cartello) }).querySelectorAll('rect[y="-32"],text').forEach(e => P && e.setAttribute('transform', 'translate(300 0)')); /* in verticale la linea si legge sul muso */
  const ante = D.PORTE.flatMap(([a, b]) => [0, 60].map(d => S({ x: a+d, y: b, w: 60, h: 262, z: 4, disegno: D.porta() })));
  const ruote = D.RUOTE.map(q => A({ x: q-52, y: 278, w: 104, h: 104, z: 5, origine: '50% 50%', disegno: D.ruota() }, bus));

  /* ---------- fermata e protagonista ---------- */
  const palo = A({ x: Q.sx, y: Q.sy, w: 330, h: 470, z: 14, origine: '50% 100%', disegno: D.fermata(...T.casa.fermata) });
  const m = magra(mimma({ in: mondo, z: 20, scala: Q.ms, posa: { x: PX, y: PY, faccia: F.sorriso, borsa: 1 } }), [F.sorriso, F.calma, F.risata, F.cappello]);

  /* ---------- fumetti ---------- */
  const fumo = (t0, t1, x, y, w, h, txt, dim, code) => { const a = w/2, b = h/2, n = 11, p = Array.from({ length: n }, (_, i) => { const q = i/n*Math.PI*2; return [C.n1(a+(a-34)*Math.cos(q)), C.n1(b+(b-30)*Math.sin(q))]; });
    const d = `M${p[0].join(' ')}` + p.map((q, i) => { const s = p[(i+1)%n], g = Math.hypot(s[0]-q[0], s[1]-q[1])*.56; return `A${C.n1(g)} ${C.n1(g)} 0 0 1 ${s.join(' ')}`; }).join('') + 'Z';
    const e = A({ x, y, w, h, z: 50, origine: `${code[2][0]}px ${code[2][1]}px`, disegno: `<path d="${d}" fill="#fff" ${K}/>${code.map(([u, v], i) => `<circle cx="${u}" cy="${v}" r="${[22, 15, 9][i]}" fill="#fff" ${K}/>`).join('')}<text x="${a}" y="${b+dim*.36}" text-anchor="middle" font-family="League Gothic" font-size="${dim}" fill="${INK}">${txt}</text>` });
    entra(e, t0, t1); return e; };
  const entra = (e, t0, t1) => { tl.set(e, { autoAlpha: 0 }, 0); tl.set(e, { autoAlpha: 1 }, t0); tl.fromTo(e, { scale: 0, rotation: -12 }, { scale: 1, rotation: 0, duration: .38, ease: 'back.out(2.2)', immediateRender: false }, t0); tl.to(e, { scale: 0, duration: .16, ease: 'back.in(2)' }, t1); tl.set(e, { autoAlpha: 0 }, t1 + .17); };
  const sbuffo = (t, x, y, s = 1, z = 22) => { const e = A({ x: x-60, y: y-70, w: 120, h: 80, z, origine: '50% 90%', disegno: `<path d="M16 72C-10 70-4 36 20 38C24 8 60 4 70 28C96 14 120 40 104 56C112 70 100 76 90 74Z" fill="#fff" ${K}/>` }); tl.set(e, { autoAlpha: 0 }, 0); tl.set(e, { autoAlpha: 1 }, t); tl.fromTo(e, { scale: .2*s, y: 0 }, { scale: 1.1*s, y: -26*s, duration: .26, ease: 'power2.out', immediateRender: false }, t); tl.to(e, { scale: 0, duration: .2, ease: 'power1.in' }, t + .26); tl.set(e, { autoAlpha: 0 }, t + .47); };
  const cam = (t, s, x, y, d, ease = 'power2.inOut') => tl.to(mondo, { scale: s, x: W/2 - s*x, y: H/2 - s*y, duration: d, ease }, t);

  /* ---------- apertura ---------- */
  const tit = C.titolo(T.casa.titolo, { in: el, x: P ? W/2 : 44, y: P ? 20 : 44, dim: P ? [112, 164] : [86, 158], stili: ['nero', 'giallo'], lato: P ? 'cx' : '' });
  C.arriva(tl, tit, .05, { da: 'botto', d: .3, passo: .2 }); suono(.35, 'botto', { volume: .5 }); suono(.55, 'botto', { volume: .6, tono: 1.2 });
  const avvio = document.createElement('div'); avvio.className = 'abs'; avvio.style.cssText = `z-index:70;text-align:center;${P ? `left:0;width:${W}px;top:1306px` : 'left:60px;width:400px;top:348px'}`;
  avvio.innerHTML = `<div class="molla"><button type="button" class="timbro" style="font-size:${P ? 104 : 74}px;padding:${P ? '26px 60px 20px' : '20px 44px 15px'}"></button></div><p style="font-family:var(--titoli);font-size:${P ? 48 : 34}px;line-height:1.1;margin-top:${P ? 20 : 24}px;color:${INK}"><span style="background:#fff;padding:.12em .4em .06em;border-radius:10px;display:inline-block"></span></p>`;
  const bott = avvio.querySelector('button'), molla = avvio.querySelector('.molla'); bott.textContent = T.casa.pulsante; avvio.querySelector('span').textContent = T.casa.nota; bott.onclick = () => Storia.comincia(); el.append(avvio);
  tl.fromTo(avvio, { scale: 0 }, { scale: 1, duration: .45, ease: 'back.out(2)' }, .6); suono(.65, 'pop');
  tl.fromTo(corpo, { scaleY: .9, scaleX: 1.04 }, { scaleY: 1, scaleX: 1, duration: .9, ease: 'elastic.out(1,.4)' }, 0);
  aspettaClic(1.2);

  /* moti continui */
  ogni(t => {
    nuvole.forEach(([n, i]) => gsap.set(n, { x: 60*sin(t*.16 + i*1.7) + t*3 }));
    const c = .5 - .5*Math.cos(t*.35); gsap.set(cabina, { x: fx + fl*c, y: fy - fh*(.25*2*c*(1-c) + c*c) - 2, rotation: 4*sin(t*2) });
    alberi.forEach((a, i) => gsap.set(a, { rotation: 1.8*sin(t*1.3 + i) })); verdi.forEach((v, i) => gsap.set(v, { rotation: 1.5*sin(t*1.7 + i*2) }));
    const u = (t % 3.2)/3.2, a = u < .12 ? u/.12 : u < .55 ? 1 : u < .62 ? (.62-u)/.07 : 0; tende.forEach(q => gsap.set(q, { scaleX: 1 - .72*a }));
    const s = t % 2.4, salto = s < .3 ? s/.3 : s > .5 && s < .8 ? (s-.5)/.3 : 0; gsap.set(uccello, { y: -18*sin(salto*Math.PI), rotation: s > 1.3 && s < 1.9 ? 26*Math.abs(sin((s-1.3)*10.5)) : 0 });
    const n = (t + 1.6) % 3.6, su = n < .25 ? n/.25 : n < 1.7 ? 1 : n < 1.9 ? (1.9-n)/.2 : 0; gsap.set(nascIn, { scale: .74, y: 2 - 58*su, rotation: su*7*sin(t*7) });
    const b = t % 2.6, bb = b < .7 ? sin(b/.7*Math.PI) : 0; gsap.set(molla, { rotation: 3*bb*sin(b*27), y: -12*bb });
  }, 60);
  const pup2 = spiona.querySelector('.pup2'); ogni(t => pup2.setAttribute('transform', `translate(${5*Math.sign(sin(t*2.6))} 0)`));

  /* ---------- via: dal balcone alla porta ---------- */
  C.via(tl, tit, 1.25, { a: 'alto', d: .35 }); tl.to(avvio, { scale: 0, duration: .28, ease: 'back.in(2)' }, 1.24); tl.set(avvio, { visibility: 'hidden' }, 1.53);
  tl.to(bal.posa, { y: 512, sy: 1.08, duration: .16, ease: 'power2.out' }, 1.3); tl.to(bal.posa, { y: 860, sy: 1, duration: .26, ease: 'power2.in' }, 1.46); tl.set(bal.el, { autoAlpha: 0 }, 1.72); suono(1.42, 'fischio');
  tl.set(bal.posa, { saluto: 0 }, 1.46);
  cam(1.5, P ? 1.75 : 1.8, PX - (P ? 60 : 40), PY - (P ? 130 : 95), .5);
  tl.fromTo(porta, { x: 0 }, { x: 5, duration: .045, repeat: 7, yoyo: true, immediateRender: false }, 1.8); tl.set(porta, { x: 0 }, 2.18); [1.8, 1.98].forEach(t => suono(t, 'tamburo'));
  const apri = (t, d, ease, q = -.32) => tl.to(porta, { scaleX: q, duration: d, ease }, t), chiudi = (t, d) => tl.to(porta, { scaleX: 1, duration: d, ease: 'bounce.out' }, t);
  apri(2.2, .4, 'elastic.out(1.1,.35)'); suono(2.2, 'porta'); suono(2.22, 'botto'); sbuffo(2.2, PX-80, PY, .8); sbuffo(2.25, PX+80, PY, .7);
  tl.to(corpo, { skewX: 1.6, duration: .06 }, 2.2); tl.to(corpo, { skewX: 0, duration: .5, ease: 'elastic.out(1.2,.25)' }, 2.26);
  tl.to(volo, { x: P ? 180 : -260, y: -330, duration: .7, ease: 'power1.in' }, 2.22); tl.set(volo, { autoAlpha: 0 }, 2.95);

  tl.fromTo(sole, { y: 700, scale: .5 }, { y: 0, scale: 1, duration: .8, ease: 'back.out(1.3)' }, 2.3); ogni(t => raggi.setAttribute('transform', `rotate(${(t*14).toFixed(1)} 100 100)`));
  /* prima uscita, di corsa */
  tl.set(m.el, { autoAlpha: 0 }, 0); tl.set(m.el, { autoAlpha: 1 }, 2.22); tl.set(spia.el, { autoAlpha: 0 }, 0);
  const corri = (t, d, a, b, e1, e2) => { m.cammina(tl, t, a[0], b[0], d); tl.fromTo(m.posa, { y: a[1] }, { y: b[1], duration: d, ease: e1, immediateRender: false }, t); tl.fromTo(m.posa, { scala: a[2] }, { scala: b[2], duration: d, ease: e2, immediateRender: false }, t); };
  const qui = [Q.m1, Q.my, Q.ms], lì = [PX, PY, PS];
  tl.set(m.posa, { x: PX, y: PY, scala: PS, verso: -1 }, 0); tl.set(m.posa, { bS: 80, aS: 20, busto: 8 }, 2.22);
  corri(2.32, .85, lì, qui, 'power1.in', 'power1.in'); cam(2.35, 1, W/2, H/2, .8); [2.45, 2.65, 2.85, 3.05].forEach(t => suono(t, 'passo'));
  tl.to(m.posa, { busto: 0, bS: 8, aS: -6, duration: .2 }, 3.1); tl.to(m.posa, { sy: .86, sx: 1.08, duration: .09 }, 3.17); tl.to(m.posa, { sy: 1, sx: 1, duration: .4, ease: 'elastic.out(1,.4)' }, 3.26); sbuffo(3.15, Q.m1-90*Q.ms, Q.my, Q.ms*1.2);
  tl.set(m.posa, { faccia: F.calma }, 3.3); tl.to(m.posa, { bS: 150, aS: 45, testa: -7, duration: .22, ease: 'back.out(2)' }, 3.35); tl.to(m.posa, { testa: 7, duration: .3, ease: 'power1.inOut' }, 3.8);
  if (P) fumo(3.35, 4.25, 60, 380, 720, 330, T.casa.pensieri[0], 136, [[372, 346], [380, 388], [384, 420]]); else fumo(3.35, 4.25, 330, 90, 470, 220, T.casa.pensieri[0], 84, [[430, 216], [478, 240], [510, 258]]);
  suono(3.35, 'bolla');
  /* oh no! */
  tl.set(m.posa, { faccia: F.risata }, 4.22); tl.to(m.posa, { y: Q.my - 90*Q.ms, sy: 1.12, sx: .93, testa: 0, bS: 160, aS: 10, bD: -100, duration: .14, ease: 'power2.out' }, 4.2); tl.to(m.posa, { y: Q.my, sy: .84, sx: 1.1, duration: .13, ease: 'power2.in' }, 4.34); suono(4.2, 'boing');
  tl.to(m.posa, { sy: 1, sx: 1, bS: -50, aS: -60, bD: -30, busto: 16, duration: .1 }, 4.48); sbuffo(4.5, Q.m1-60, Q.my, 1.4*Q.ms); sbuffo(4.58, Q.m1+90, Q.my-40, 1.1*Q.ms);
  corri(4.52, .6, qui, lì, 'power1.out', 'power1.out'); [4.55, 4.67, 4.79, 4.91, 5.03].forEach(t => suono(t, 'passo', { tono: 1.3 }));
  tl.set(m.el, { autoAlpha: 0 }, 5.12); chiudi(5.12, .3); suono(5.14, 'porta'); suono(5.15, 'botto'); sbuffo(5.15, PX, PY, .9);

  /* si cerca: volano cose dalle finestre */
  cam(4.95, P ? 1.12 : 1.22, P ? 500 : 1130, P ? 800 : 440, .5);
  for (let i = 0; i < 4; i++) { tl.to(corpo, { scaleY: i%2 ? .965 : 1.035, scaleX: i%2 ? 1.02 : .985, rotation: i%2 ? .9 : -.9, duration: .13, ease: 'sine.inOut' }, 5.4 + i*.15); suono(5.4 + i*.15, i%2 ? 'boing' : 'pop'); } tl.to(corpo, { scaleX: 1, scaleY: 1, rotation: 0, duration: .4, ease: 'elastic.out(1,.4)' }, 6);
  const cose = [
    [728, 130, -430, `<path d="M6 60C10 16 46 0 62 0C82 0 116 16 120 60C108 48 92 48 82 60C72 48 54 48 44 60C32 48 18 48 6 60Z" fill="#FFD21F" ${K}/><path d="M62 0V-10M62 56V112C62 130 40 130 40 114" ${L}/>`],
    [866, 130, 250, `<path d="M26 26L4 12M94 26L116 12M34 104L22 120M86 104L98 120" ${L}/><circle cx="60" cy="64" r="46" fill="#00C2B2" ${K}/><circle cx="60" cy="64" r="32" fill="#fff" ${K}/><path d="M60 42V64L76 72" ${L}/><path d="M20 28C24 6 48 8 50 18ZM100 28C96 6 72 8 70 18Z" fill="#FF2E3F" ${K}/>`],
    [728, 300, -260, `<path d="M4 30C22 40 44 38 56 20L70 24C82 52 128 50 130 84H36L26 58L20 84H6C10 64-2 48 4 30Z" fill="#FF2E8A" ${K}/><path d="M76 40L92 34" ${L}/>`],
    [199, 130, -330, `<path d="M30 84H90L82 124H38Z" fill="#FF7A2E" ${K}/><path d="M44 84V28C44 4 76 4 76 28V84ZM44 58H26C14 58 14 34 24 34M76 50H94C106 50 106 26 96 26" fill="none" stroke="${INK}" stroke-width="26" stroke-linecap="round"/><path d="M46 84V28C46 8 74 8 74 28V84Z" fill="#18B84E"/><path d="M44 58H28C20 58 20 46 22 38M76 50H92C100 50 100 38 98 30" fill="none" stroke="#18B84E" stroke-width="14" stroke-linecap="round"/><path d="M54 34v8M66 48v8M54 62v8" stroke="#fff" stroke-width="4"/>`]];
  cose.forEach(([x, y, dx, d], i) => { const t = 5.35 + i*.16, e = A({ x: wx(x)-60, y: wy(y)-50, w: 124, h: 124, z: 18, origine: '50% 50%', disegno: d }); tl.set(e, { autoAlpha: 0 }, 0); tl.set(e, { autoAlpha: 1 }, t);
    tl.fromTo(e, { x: 0, rotation: 0, scale: .4 }, { x: dx*(P ? .7 : 1), rotation: dx < 0 ? -500 : 460, scale: P ? 1.9 : 1.6, duration: 1.05, ease: 'none', immediateRender: false }, t); tl.fromTo(e, { y: 0 }, { y: -150, duration: .32, ease: 'power2.out', immediateRender: false }, t); tl.to(e, { y: H - wy(y) + 420, duration: .73, ease: 'power2.in' }, t + .32); tl.set(e, { autoAlpha: 0 }, t + 1.06); });

  /* in incognito: spia dalla porta */
  cam(5.95, P ? 1.9 : 2.1, PX, PY - 95, .5); apri(6.35, .4, 'power1.inOut', .12); suono(6.35, 'porta', { tono: .6, volume: .5 });
  tl.set(spia.el, { autoAlpha: 1 }, 6.4); tl.to(spia.posa, { x: 88, duration: .28, ease: 'back.out(1.6)' }, 6.5); tl.set(spia.posa, { gira: -1 }, 6.82); tl.set(spia.posa, { gira: 1 }, 7.04); [6.82, 7.04].forEach(t => { tl.to(spia.posa, { testa: 6, duration: .06 }, t); tl.to(spia.posa, { testa: 0, duration: .1 }, t+.06); suono(t, 'pop', { tono: .7, volume: .5 }); });
  tl.to(spia.posa, { x: 59, busto: 0, duration: .12 }, 7.14); tl.set(spia.el, { autoAlpha: 0 }, 7.26);
  /* in punta di piedi, con la papera dietro */
  tl.set(m.el, { autoAlpha: 1 }, 7.26); tl.set(m.posa, { x: PX, y: PY, scala: PS, faccia: F.cappello, gira: 1, verso: -1, busto: 14, testa: -8, bS: -74, aS: -84, bD: -24, aD: -40, passo: 1.5, fase: 0, sx: 1, sy: 1 }, 7.26);
  const N = 8, durP = .24, tp = i => 7.28 + i*durP + (i >= 4 ? .56 : 0), via = (a, b, i) => a + (b-a)*Math.pow(i/N, 1.25);
  const hx0 = wx(925), hy0 = wy(630); gsap.set(pap.o, { x: hx0, y: hy0, scale: .4*Q.k }); tl.set(pap.o, { autoAlpha: 0 }, 0); tl.set(pap.o, { autoAlpha: 1 }, 7.3); tl.to(nasc, { y: 30, duration: .12 }, 7.18); tl.set(nasc, { autoAlpha: 0 }, 7.3); tl.set(pap.vaso, { scale: 0, transformOrigin: '50% 100%' }, 0);
  for (let i = 0; i < N; i++) { const t = tp(i), j = i+1;
    tl.to(m.posa, { x: via(PX, Q.mx, j), y: via(PY, Q.my, j), scala: via(PS, Q.ms, j), fase: j/2, duration: durP*.8, ease: 'power2.inOut' }, t); tl.to(m.posa, { sy: 1.05, duration: durP*.4 }, t); tl.to(m.posa, { sy: .95, duration: durP*.4 }, t + durP*.42); suono(t + durP*.6, 'passo', { volume: .4, tono: 1.4 });
    const u = t + .1; tl.to(pap.o, { x: via(hx0, Q.px, j), y: via(hy0, Q.my + 8, j), scale: via(.4*Q.k, Q.ps, j), duration: durP*.8, ease: 'power2.inOut' }, u); tl.to(pap.sq, { y: -26, duration: durP*.4, ease: 'power2.out' }, u); tl.to(pap.sq, { y: 0, duration: durP*.38, ease: 'power2.in' }, u + durP*.4);
    tl.to(i%2 ? pap.z1 : pap.z2, { x: -22, y: -16, duration: durP*.4 }, u); tl.to(i%2 ? pap.z1 : pap.z2, { x: 0, y: 0, duration: durP*.38 }, u + durP*.4); }
  cam(7.3, 1.5, P ? 540 : 1300, P ? 1130 : 640, .95, 'sine.inOut'); cam(8.7, 1, W/2, H/2, .9);
  /* lei si volta: la papera finge di essere un geranio */
  tl.set(m.posa, { gira: -1 }, 8.3); tl.to(m.posa, { testa: 8, duration: .1 }, 8.3); tl.to(pap.vaso, { scale: 1.15, duration: .12, ease: 'back.out(2)' }, 8.34); suono(8.34, 'boing', { tono: 1.4 }); suono(8.3, 'tamburo', { volume: .5 });
  tl.set(m.posa, { gira: 1 }, 8.72); tl.to(m.posa, { testa: -8, duration: .1 }, 8.72); tl.to(pap.vaso, { scale: 0, duration: .14 }, 8.86);

  /* la fermata spunta da terra */
  const fT = 9.55; tl.set(palo, { autoAlpha: 0 }, 0); tl.set(palo, { autoAlpha: 1 }, fT); tl.fromTo(palo, { scaleY: 0, scaleX: .6 }, { scaleY: Q.sk, scaleX: Q.sk, duration: .6, ease: 'elastic.out(1,.45)', immediateRender: false }, fT); suono(fT, 'boing'); sbuffo(fT, Q.sx+165, Q.sy+470, 1.2);
  const tA = tp(N) ; tl.to(m.posa, { passo: 0, busto: 0, testa: 0, sy: 1, bS: 8, aS: -6, bD: -8, aD: -8, duration: .2 }, tA); tl.set(m.posa, { verso: 1, gira: -1 }, tA + .1);
  /* fine dell’incognito: il cappello vola in testa alla papera */
  const vola = A({ x: 0, y: 0, w: 1, h: 1, z: 22, origine: '0 0', disegno: PAGLIA }), v0 = tA + .06, vd = .36, hx = Q.px + 14*Q.ps, hyy = Q.my + 8 - 128*Q.ps;
  tl.set(vola, { autoAlpha: 0 }, 0); tl.set(vola, { autoAlpha: 1 }, v0); tl.set(m.posa, { faccia: F.calma }, v0);
  tl.fromTo(vola, { x: Q.mx, scale: 2*Q.ms, rotation: 0 }, { x: hx, scale: Q.ps, rotation: 366, duration: vd, ease: 'none', immediateRender: false }, v0);
  tl.fromTo(vola, { y: Q.my - 560*Q.ms }, { y: Q.my - 760*Q.ms, duration: vd*.4, ease: 'power2.out', immediateRender: false }, v0); tl.to(vola, { y: hyy, duration: vd*.6, ease: 'power2.in' }, v0 + vd*.4);
  tl.set(vola, { autoAlpha: 0 }, v0 + vd); tl.set(pap.paglia, { display: 'none' }, 0); tl.set(pap.paglia, { display: 'inline' }, v0 + vd); tl.to(pap.sq, { scaleY: .72, duration: .07 }, v0 + vd); tl.to(pap.sq, { scaleY: 1, duration: .3, ease: 'elastic.out(1.2,.4)' }, v0 + vd + .07); suono(v0, 'fischio', { tono: 1.4, volume: .5 }); suono(v0 + vd, 'pop');
  tl.set(m.posa, { faccia: F.risata }, 10.62); tl.set(m.posa, { faccia: F.sorriso }, 11.1); tl.set(m.posa, { faccia: F.risata }, 11.6);
  tl.set(pap.sq, { scaleX: -1 }, tA + .3);
  /* Boh! con le spalle */
  tl.to(m.posa, { bS: 58, aS: 88, bD: -40, aD: -50, sy: 1.04, testa: 9, duration: .2, ease: 'back.out(2)' }, tA + .24); tl.to(m.posa, { bS: 8, aS: -6, bD: -8, aD: -8, sy: 1, testa: 0, duration: .2 }, 10.4);
  if (P) fumo(tA + .22, 10.45, 50, 318, 440, 300, T.casa.pensieri[1], 210, [[190, 312], [186, 350], [184, 380]]); else fumo(tA + .22, 10.45, 600, 70, 300, 200, T.casa.pensieri[1], 130, [[238, 206], [262, 230], [280, 248]]);

  /* arriva il 153, frena troppo */
  const fuori = -(1200*Q.bk + 760), giri = d => d/(49*Q.bk)*57.3; tl.set(bus, { x: fuori, y: Q.by, scale: Q.bk }, 0); suono(10.05, 'clacson'); suono(10.1, 'motore');
  tl.fromTo(bus, { x: fuori }, { x: Q.bx + 95, duration: .75, ease: 'power1.out', immediateRender: false }, 10.35); tl.to(bus, { x: Q.bx, duration: .3, ease: 'back.out(1.5)' }, 11.12);
  tl.fromTo(ruote, { rotation: 0 }, { rotation: giri(Q.bx + 95 - fuori), duration: .75, ease: 'power1.out', immediateRender: false }, 10.35); tl.to(ruote, { rotation: `-=${giri(95)}`, duration: .3 }, 11.12);
  tl.to(cassa, { skewX: 7, duration: .3, ease: 'power1.out' }, 10.4); tl.to(cassa, { skewX: -13, scaleY: 1.03, duration: .22, ease: 'power2.out' }, 10.86); tl.to(cassa, { skewX: 0, scaleY: 1, duration: .7, ease: 'elastic.out(1.1,.35)' }, 11.1); suono(10.85, 'fischio', { tono: 1.5 }); suono(11.1, 'botto');
  D.RUOTE.forEach((q, i) => [0, .12].forEach(d => sbuffo(10.9 + d + i*.05, Q.bx + (q - 60)*Q.bk, Q.by + 382*Q.bk, 1.3, 13)));
  /* lo spostamento d'aria */
  tl.to(m.posa, { busto: 17, bS: 95, bD: 55, y: Q.my - 34, duration: .16, ease: 'power2.out' }, 10.62); tl.to(m.posa, { y: Q.my, duration: .14, ease: 'power2.in' }, 10.8); tl.to(m.posa, { busto: 0, bS: 8, bD: -8, duration: .5, ease: 'elastic.out(1,.4)' }, 10.98);
  tl.to(pap.sq, { rotation: 380, y: -120, duration: .24, ease: 'power2.out' }, 10.66); tl.to(pap.sq, { rotation: 720, y: 0, duration: .24, ease: 'power2.in' }, 10.9); suono(10.7, 'quack'); tl.to(palo, { rotation: 13, duration: .16 }, 10.7); tl.to(palo, { rotation: 0, duration: .9, ease: 'elastic.out(1.2,.25)' }, 10.86);
  /* porte e "In carrozza!" */
  const porte = (t, v) => { [0, 1, 2, 3].forEach(i => tl.to(ante[i], { x: v ? (i%2 ? 56 : -56) : 0, duration: .22, ease: 'back.out(1.4)' }, t)); }; porte(11.32, 1); suono(11.32, 'porta'); suono(11.35, 'campanello');
  const bf = P ? [270, 235, 590, 200, 128] : [1070, 34, 470, 160, 100], car = A({ x: bf[0], y: bf[1], w: bf[2], h: bf[3], z: 50, origine: '70% 130%', disegno: `<path d="M24 4H${bf[2]-24}Q${bf[2]-4} 4 ${bf[2]-4} 24V${bf[3]-24}Q${bf[2]-4} ${bf[3]-4} ${bf[2]-24} ${bf[3]-4}H${bf[2]*.78}L${bf[2]*.66} ${bf[3]+46}L${bf[2]*.62} ${bf[3]-4}H24Q4 ${bf[3]-4} 4 ${bf[3]-24}V24Q4 4 24 4Z" fill="#FFD21F" ${K}/><text x="${bf[2]/2}" y="${bf[3]/2+bf[4]*.37}" text-anchor="middle" font-family="League Gothic" font-size="${bf[4]}" fill="${INK}">${T.casa.annuncio}</text>` }); entra(car, 11.3, 12.5);
  /* si sale: prima lei, poi la papera */
  const sx = Q.bx + 882*Q.bk, sy = Q.by + 326*Q.bk, ss = .41*Q.bk, salta = 11.62;
  tl.set(m.posa, { verso: sx < Q.mx ? -1 : 1, gira: sx < Q.mx ? 1 : -1 }, salta - .12); tl.to(m.posa, { sy: .8, sx: 1.12, duration: .13 }, salta - .13);
  tl.to(m.posa, { x: sx, scala: ss, duration: .42, ease: 'none' }, salta); tl.to(m.posa, { y: Math.min(Q.my, sy) - (P ? 100 : 60), sy: 1.08, sx: .95, bS: 140, cS: 24, gS: 50, cD: -36, gD: 40, duration: .22, ease: 'power2.out' }, salta); tl.to(m.posa, { y: sy, sy: 1, sx: 1, bS: 8, cS: 0, gS: 0, cD: 0, gD: 0, duration: .2, ease: 'power2.in' }, salta + .22); suono(salta, 'boing');
  const su = salta + .42; tl.set(m.el, { autoAlpha: 0 }, su); tl.set(dentro.el, { autoAlpha: 0 }, 0); tl.set(dentro.el, { autoAlpha: 1 }, su); tl.to(cassa, { scaleY: .96, duration: .08 }, su); tl.to(cassa, { scaleY: 1, duration: .4, ease: 'elastic.out(1.2,.35)' }, su + .08); suono(su, 'passo');
  tl.to(dentro.posa, { x: 734, y: 320, scala: .355, duration: .4, ease: 'power1.inOut' }, su + .1); tl.set(dentro.posa, { bS: 150, aS: 10 }, su + .5); tl.set(dentro.posa, { verso: 1, borsa: 0, bD: -140, aD: -20, saluto: 1 }, su + .5);
  const pt = 12.05; tl.set(pap.sq, { rotation: 0, scaleX: sx < Q.px ? 1 : -1 }, pt - .1); tl.to(pap.o, { x: sx, scale: .62*Q.bk, duration: .34, ease: 'none' }, pt); tl.to(pap.o, { y: Math.min(sy, Q.my) - 130, duration: .18, ease: 'power2.out' }, pt); tl.to(pap.o, { y: sy, duration: .16, ease: 'power2.in' }, pt + .18); suono(pt, 'quack');
  tl.set(pap.o, { autoAlpha: 0 }, pt + .34); tl.set(papD.o, { autoAlpha: 0, x: 882, y: 326, scale: .62 }, 0); tl.set(papD.sq, { scaleX: 1 }, 0); tl.set(papD.o, { autoAlpha: 1 }, pt + .34); tl.to(papD.o, { x: 572, y: 214, scale: .85, duration: .42, ease: 'power1.inOut' }, pt + .44); tl.set(papD.sq, { scaleX: -1 }, pt + .86);
  porte(12.52, 0); suono(12.52, 'porta');
  /* via verso destra, e una scarpa in ritardo */
  const via2 = 12.95; tl.to(bus, { x: Q.bx - 46, duration: .24, ease: 'power2.out' }, via2 - .24); tl.to(cassa, { skewX: -5, duration: .2 }, via2 - .24); tl.to(cassa, { skewX: 9, duration: .3 }, via2); tl.to(bus, { x: W + 760, duration: 1, ease: 'power2.in' }, via2); tl.to(ruote, { rotation: `+=${giri(W + 760 - Q.bx)}`, duration: 1, ease: 'power2.in' }, via2); suono(via2 - .1, 'motore'); suono(via2 + .2, 'clacson', { tono: 1.2 });
  [0, .15, .3].forEach((d, i) => sbuffo(via2 + d, Q.bx + 40 + i*190, Q.by + 330*Q.bk, 1.5, 13)); tl.to(palo, { rotation: 10, duration: .2 }, 13.5); tl.to(palo, { rotation: 0, duration: .6, ease: 'elastic.out(1.2,.3)' }, 13.7);
} });
