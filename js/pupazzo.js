/* Mimma di carta: giunture, vestiti, teste. Si muove a 12 pose al secondo. */
(function () {
'use strict';
const { COL, retino, righe, vesti } = C, HT = 262;
window.FACCE = {}; TESTE.forEach((t, i) => FACCE[t.nome] = i);
const INK = '#111216', K = `stroke="${INK}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"`, KF = `fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" data-nb`;
const fermo = () => '';
const ombra = (d, o = .2) => `<path data-nb d="${d}" fill="#0a1040" opacity="${o}"/>`;
const mano = p => `<path d="M-11 62L-12 74C-24 78-30 90-26 96C-22 101-15 96-12 92C-15 104-13 116-5 116C-1 119 5 118 6 113C12 115 17 110 16 103C22 102 23 92 20 84C18 76 14 72 12 62Z" fill="${p}" ${K}/><path d="M-4 114L-3 100M6 112L6 99M15 103L13 92" ${KF}/>`;
const V = {
  viaggio: p => ({
    busto: `<path d="M-56-178C-30-190 30-190 56-178L64-90L72 22C30 34-30 34-72 22L-64-90Z" fill="${righe('#ffffff', 24, 6, 6, '#1E9BFF')}" ${K}/>${ombra('M56-178L64-90L72 22C58 26 46 29 34 30C46-40 44-110 34-186Z')}<path d="M0-150L1 30" ${KF}/>${[-112,-70,-28].map(y => `<circle data-nb cx="12" cy="${y}" r="5" fill="#fff" stroke="${INK}" stroke-width="3"/>`).join('')}`,
    colletto: `<path d="M-2-152L-40-190L-56-164L-28-128Z M2-152L40-190L56-164L28-128Z" fill="#fff" ${K}/>`,
    su: `<path d="M-24-14C-10-28 14-28 25-12L23 84L-21 84Z" fill="${righe('#ffffff', 24, 6, 6, '#1E9BFF')}" ${K}/>`,
    giu: `${mano(p)}<path d="M-21-10C-8-20 10-20 21-10L19 68L-19 68Z" fill="${righe('#ffffff', 24, 6, 6, '#1E9BFF')}" ${K}/><path d="M-22 56L22 56L21 72L-21 72Z" fill="#fff" ${K}/>`,
    coscia: `<path d="M-34-26C-10-34 12-34 34-26L27 98L-25 98Z" fill="#2A49C9" ${K}/>${ombra('M34-26L27 98L8 98L14-30Z', .28)}`,
    stinco: `<path d="M-24-12C-8-20 10-20 25-12L21 84L-20 84Z" fill="#2A49C9" ${K}/><path d="M-22 70L23 70L22 87L-21 87Z" fill="#7FA2FF" ${K}/>`,
    piede: `<path d="M-19 86L18 86C26 92 54 94 60 108C61 114 57 118 50 118L-20 118C-25 106-24 94-19 86Z" fill="#FF2E3F" ${K}/><path data-nb d="M-22 112L58 112" stroke="#fff" stroke-width="6"/><path d="M20 90L28 99M28 90L36 100" ${KF}/>` }),
  accappatoio: p => ({
    busto: `<path d="M-62-178C-30-194 30-194 62-178L78-70L98 118C50 134-50 134-98 118L-78-70Z" fill="#fff" ${K}/>${ombra('M62-178L78-70L98 118C80 124 66 127 52 128C62 20 54-90 38-188Z', .13)}<path d="M-34-186C-20-120 0-90 20-62L30 126M34-186C26-130 14-90-6-66" ${KF}/><path data-nb d="M-82-54C-30-40 30-40 81-54L84-28C30-14-30-14-86-28Z" fill="#00D1B2" stroke="${INK}" stroke-width="5"/><path data-nb d="M14-34C40-26 34 20 44 52L26 56C18 26 12-4 4-28Z" fill="#00D1B2" stroke="${INK}" stroke-width="5"/>`,
    colletto: `<path d="M-4-124L-44-194L-66-172L-30-104Z M4-124L44-194L66-172L30-104Z" fill="#fff" ${K}/>`,
    su: `<path d="M-30-16C-10-30 14-30 30-14L35 88L-33 88Z" fill="#fff" ${K}/>`,
    giu: `${mano(p)}<path d="M-28-12C-8-24 10-24 28-12L31 70L-31 70Z" fill="#fff" ${K}/><path d="M-31 54L31 54L31 72L-31 72Z" fill="#00D1B2" ${K}/>`,
    coscia: `<path d="M-20-20L20-20L17 98L-16 98Z" fill="${p}" ${K}/>`, stinco: `<path d="M-16-10L16-10L13 92L-12 92Z" fill="${p}" ${K}/>`,
    piede: `<path d="M-19 98C-14 86 12 80 32 90C48 96 60 102 58 112L50 118L-20 118C-24 112-22 104-19 98Z" fill="#FF5FA2" ${K}/>` }),
  costume: p => ({
    busto: `<path d="M-58-174C-30-186 30-186 58-174L62-90L66 40C30 50-30 50-66 40L-62-90Z" fill="${p}" ${K}/><path d="M-46-176C-30-140 30-140 46-176L58-172L64-60L66 40C30 50-30 50-66 40L-64-60L-58-172Z" fill="${righe('#ffffff', 34, 17, 90, '#FF2E3F')}" ${K}/>`,
    colletto: '', su: `<path d="M-19-14C-8-24 12-24 21-12L19 86L-17 86Z" fill="${p}" ${K}/>`, giu: `${mano(p)}<path d="M-18-10C-8-18 10-18 18-10L14 72L-14 72Z" fill="${p}" ${K}/>`, coscia: '', stinco: '', piede: '' })
};
const borsa = `<path d="M-30 78C-34 20-10-4 0-4C10-4 34 20 30 78" fill="none" stroke="${INK}" stroke-width="18"/><path data-nb d="M-30 78C-34 20-10-4 0-4C10-4 34 20 30 78" fill="none" stroke="#00D1A0" stroke-width="8"/><path d="M-58 74C-30 64 30 64 58 74C72 132 50 180 0 182C-50 180-72 132-58 74Z" fill="${righe('#7DFFE0', 18, 5, 45, '#00B98E')}" ${K}/><path d="M-58 76C-30 88 30 88 58 76" ${KF}/>`;
const turbante = `<path d="M-108 40C-134-34-96-112-22-122C10-152 80-136 94-100C130-74 128 8 108 42C64 10-58 8-108 40Z" fill="#fff" ${K}/><path d="M-94 16C-60-50 0-96 88-100M-30 12C0-40 46-74 112-66" ${KF}/>`;
const fetta = `<circle r="36" fill="#18A647" ${K}/><circle data-nb r="28" fill="#C9F58B"/><circle data-nb r="15" fill="#EDFFC9"/>${[0,60,120,180,240,300].map(a => `<ellipse data-nb transform="rotate(${a}) translate(0 -12)" rx="2.800" ry="5.600" fill="#5DBB3A"/>`).join('')}`;

window.Pupazzo = function (o = {}) {
  const { abito = 'viaggio', scala = 1 } = o, v = V[abito](o.pelle || '#F2B690'), e = document.createElement('div');
  e.className = 'pupazzo'; e.style.cssText = `left:0;top:0;width:0;height:0;z-index:${o.z ?? 20}`;
  const G = (cl, d, dentro = '') => `<g class="${cl}"><g class="p">${d}</g>${dentro}</g>`;
  const arto = (l, f1, f2, dopo = '') => G('j-b' + l, v.su, `<g transform="translate(0 78)">${G('j-a' + l, v.giu, fermo(0,0) + `<g class="mano-${l}" transform="translate(0 88)">${dopo}</g>`)}</g>${fermo(0,0)}`);
  const gamba = l => v.coscia ? G('j-c' + l, v.coscia, `<g transform="translate(0 92)">${G('j-g' + l, v.stinco, `<g class="j-p${l}"><g class="p">${v.piede}</g></g>${fermo(0,0)}`)}</g>${fermo(0,0)}`) : '';
  e.innerHTML = `<svg width="700" height="900" viewBox="-350 -700 700 900" style="left:-350px;top:-900px;overflow:visible" aria-hidden="true"><g class="corpo">
    <g class="gambe"><g transform="translate(-26 -2)">${gamba('S')}</g><g transform="translate(26 -2)">${gamba('D')}</g></g>
    <g class="j-t"><g transform="translate(${abito==='accappatoio'?-60:-54} -158)">${arto('S')}</g><g class="p">${v.busto}</g>
      <g transform="translate(0 -170)"><g class="j-h">${TESTE.map((t, i) => { const k = HT*(t.nome === 'cappello' ? 1.22 : 1)/Math.hypot(t.collo[0]-t.cima[0], t.collo[1]-t.cima[1]); return `<g class="f f${i}" style="display:none"><image href="${window.RADICE||''}teste/${t.file}" width="${t.w}" height="${t.h}" transform="scale(${k.toFixed(4)}) translate(${-t.collo[0]} ${-t.collo[1]})"/><g class="turb" transform="translate(${((t.cima[0]-t.collo[0])*k).toFixed(1)} ${((t.cima[1]-t.collo[1])*k+24).toFixed(1)}) scale(.94)"><g class="p">${turbante}</g></g>${t.occhi.map((q, j) => `<g class="cet c${j}" transform="translate(${((q[0]-t.collo[0])*k).toFixed(1)} ${((q[1]-t.collo[1])*k).toFixed(1)})"><g class="gira"><g class="p">${fetta}</g></g></g>`).join('')}</g>`; }).join('')}</g></g>
      <g class="p colletto">${v.colletto}</g><g transform="translate(${abito==='accappatoio'?60:54} -158)">${arto('D', 0, 0, `<g class="borsa"><g class="p">${borsa}</g></g>`)}</g>
    </g></g></svg>`;
  e.querySelectorAll('.p').forEach(p => 0);
  const q = s => e.querySelector(s), J = {}; ['j-t','j-h','j-bS','j-aS','j-bD','j-aD','j-cS','j-gS','j-pS','j-cD','j-gD','j-pD'].forEach(k => J[k] = q('.' + k));
  const F = [...e.querySelectorAll('.f')], tb = [...e.querySelectorAll('.turb')], ce = [...e.querySelectorAll('.cet')], bo = q('.borsa'), corpo = q('.corpo'), gambe = q('.gambe');
  const posa = { x: 0, y: 0, rot: 0, sx: 1, sy: 1, scala, verso: 1, busto: 0, testa: 0, bS: 8, aS: -6, bD: -8, aD: -8, cS: 0, gS: 0, cD: 0, gD: 0, passo: 0, fase: 0, saluto: 0, respiro: 1, borsa: 0, turbante: 0, cetrioli: 0, giraCet: 0, gambe: 1, faccia: 0, ...(o.posa || {}) };
  let fa = -1, ultimo = ''; const R = (k, a) => J[k] && J[k].setAttribute('transform', `rotate(${a.toFixed(1)})`);
  this.el = e; this.posa = posa; if (o.in) o.in.append(e);
  this.mano = (l, html, tr = '') => { const g = document.createElementNS(C.NS, 'g'); g.setAttribute('transform', tr); g.innerHTML = `<g class="p">${html}</g>`; q('.mano-' + l).append(g);  return g; };
  this.applica = t => {
    const p = posa, f = p.fase*Math.PI*2, k = p.passo, s = Math.sin(f), c = Math.cos(f), re = p.respiro*Math.sin(t*2.1);
    gsap.set(e, { x: p.x, y: p.y - 20*p.scala + k*7*Math.abs(s)*p.scala, rotation: p.rot, scaleX: p.scala*p.sx*p.verso, scaleY: p.scala*p.sy });
    const chiave = [p.busto,p.testa,p.bS,p.aS,p.bD,p.aD,p.cS,p.gS,p.cD,p.gD,k,p.fase,p.saluto,re,p.borsa,p.turbante,p.cetrioli,p.giraCet,p.gambe,p.faccia].map(v => (+v).toFixed(2)).join(); if (chiave === ultimo) return; ultimo = chiave;
    const cS = p.cS - k*27*s, cD = p.cD + k*27*s, gS = p.gS + k*46*Math.max(0, c), gD = p.gD + k*46*Math.max(0, -c);
    R('j-cS', cS); R('j-gS', gS); R('j-pS', -(cS+gS)*.55); R('j-cD', cD); R('j-gD', gD); R('j-pD', -(cD+gD)*.55);
    const bt = p.busto + k*3 + re*.5; R('j-t', bt); R('j-h', p.testa + re*1.2 - k*2*s);
    const bS = p.bS + k*26*s + re, aS = p.aS - k*14, bD = p.bD - k*(p.borsa ? 9 : 26)*s - re, aD = p.aD - k*(p.borsa ? 4 : 14) + p.saluto*26*Math.sin(t*10);
    R('j-bS', bS); R('j-aS', aS); R('j-bD', bD); R('j-aD', aD);
    bo.style.display = p.borsa > .5 ? '' : 'none'; if (p.borsa > .5) bo.setAttribute('transform', `rotate(${(-(bt+bD+aD) + k*9*s + re*2).toFixed(1)})`);
    gambe.style.display = p.gambe > .5 ? '' : 'none';
    const fi = Math.round(p.faccia); if (fi !== fa) { F.forEach((g, i) => g.style.display = i === fi ? '' : 'none'); fa = fi; }
    tb.forEach(g => g.style.display = p.turbante > .5 ? '' : 'none');
    ce.forEach(g => { const j = g.classList.contains('c0') ? 0 : 1, su = Math.max(0, Math.min(1, p.cetrioli - j)); g.style.display = su > .01 ? '' : 'none'; g.querySelector('.gira').setAttribute('transform', `translate(0 ${(-(1-su)*620).toFixed(0)}) rotate(${(p.giraCet*(j ? -1 : 1) + (1-su)*540).toFixed(0)})`); });
  };
  /* camminata: passi proporzionati alla distanza */
  this.cammina = (tl, t, da, a, durata, ease = 'none') => {
    const passi = Math.max(1, Math.round(Math.abs(a-da)/(150*posa.scala)))/2;
    tl.set(posa, { verso: a >= da ? 1 : -1 }, t); tl.fromTo(posa, { x: da }, { x: a, duration: durata, ease, immediateRender: false }, t);
    tl.fromTo(posa, { fase: 0 }, { fase: passi, duration: durata, ease, immediateRender: false }, t); tl.to(posa, { passo: 1, duration: .18 }, t); tl.to(posa, { passo: 0, duration: .2 }, t + durata - .2);
  };
};
})();
