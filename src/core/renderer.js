import { ASSETS, INGR_IDS, SPRITES } from '../config/assets.js';
import { lerp } from '../utils/math.js';

export function collectDom() {
  const sprites = Object.fromEntries(
    Object.keys(SPRITES).map((id) => [id, document.getElementById(id)])
  );

  for (const [id, s] of Object.entries(SPRITES)) {
    const el = sprites[id];
    el.style.backgroundImage = `url("${ASSETS[s.sheet]}")`;
    el.style.backgroundSize = `${(s.W / s.w) * 100}% ${(s.H / s.h) * 100}%`;
    el.style.backgroundPosition = `${(s.x / (s.W - s.w)) * 100}% ${(s.y / (s.H - s.h)) * 100}%`;
  }

  return {
    nav: document.getElementById('nav'),
    navBrand: document.getElementById('navBrand'),
    navLinks: document.getElementById('navLinks'),
    track: document.getElementById('track'),
    bgField: document.getElementById('bgField'),
    bgProd: document.getElementById('bgProd'),
    headline: document.getElementById('headline'),
    blends: document.getElementById('blends'),
    mark: document.getElementById('mark'),
    dunes: document.getElementById('dunes'),
    flL: document.getElementById('fl_l'),
    flR: document.getElementById('fl_r'),
    funnel: document.getElementById('funnel'),
    funnelC: document.getElementById('funnelC'),
    drop: sprites.drop,
    ingr: Object.fromEntries(INGR_IDS.map((k) => [k, sprites[`i_${k}`]])),
    lbl: Object.fromEntries(INGR_IDS.map((k) => [k, document.getElementById(`t_${k}`)])),
    tins: { l: sprites.tin_l, m: sprites.tin_m, r: sprites.tin_r },
    lids: { l: sprites.lid_l, m: sprites.lid_m, r: sprites.lid_r },
    plinths: { l: sprites.p_l, m: sprites.p_m, r: sprites.p_r },
    sprites,
  };
}

export function renderFrame(dom, layout, progress) {
  if (!layout) return;
  const { states, metrics } = layout;
  const i = Math.min(6, Math.floor(progress));
  const t = progress - i;
  const A = states[i];
  const B = states[i + 1];
  const { u, ox, oy, sx, dunesRestTopPx, flLX, flRX, flLRestY, flRRestY, flLeaveY, funW } = metrics;

  const pxX = (x) => ox + sx(x) * u;
  const pxY = (y) => oy + y * u;

  dom.bgField.style.opacity = lerp(A.bgField, B.bgField, t);
  dom.bgProd.style.opacity = lerp(A.bgProd, B.bgProd, t);

  dom.headline.style.transform = `translate3d(${pxX(lerp(A.hl.x, B.hl.x, t))}px, ${pxY(lerp(A.hl.y, B.hl.y, t))}px, 0)`;

  const dunesDy = lerp(A.dunesY, B.dunesY, t) * u;
  dom.dunes.style.transform = `translate3d(0, ${dunesRestTopPx + dunesDy}px, 0)`;

  const flT = lerp(A.flY, B.flY, t);
  dom.flL.style.transform = `translate3d(${flLX}px, ${lerp(flLRestY, flLeaveY, flT)}px, 0)`;
  dom.flR.style.transform = `translate3d(${flRX}px, ${lerp(flRRestY, flLeaveY, flT)}px, 0)`;

  dom.blends.style.transform = `translate3d(${pxX(lerp(A.blends.x, B.blends.x, t))}px, ${pxY(lerp(A.blends.y, B.blends.y, t))}px, 0) translate(-50%, -50%)`;
  dom.blends.style.opacity = lerp(A.blends.o, B.blends.o, t);

  dom.mark.style.transform = `translate3d(${pxX(lerp(A.mark.x, B.mark.x, t))}px, ${pxY(lerp(A.mark.y, B.mark.y, t))}px, 0) translate(-50%, -50%)`;
  dom.mark.style.opacity = lerp(A.mark.o, B.mark.o, t);

  const fX = pxX(lerp(A.funnel.x, B.funnel.x, t)) - (funW * u) / 2;
  const fY = pxY(lerp(A.funnel.top, B.funnel.top, t));
  dom.funnel.style.transform = `translate3d(${fX}px, ${fY}px, 0)`;

  const placeSprite = (el, a, b, mirror = false) => {
    const x = pxX(lerp(a.x, b.x, t));
    const y = pxY(lerp(a.y, b.y, t));
    const w = lerp(a.w, b.w, t);
    const r = lerp(a.r || 0, b.r || 0, t);
    const s = w / 400;
    const bw = el.offsetWidth || 400 * u;
    const bh = el.offsetHeight || 400 * u;
    el.style.transform = `translate3d(${x - bw / 2}px, ${y - bh / 2}px, 0) rotate(${r}deg) scale(${mirror ? -s : s}, ${s})`;
    el.style.opacity = lerp(a.o, b.o, t);
  };

  placeSprite(dom.drop, A.drop, B.drop);

  for (const k of INGR_IDS) {
    placeSprite(dom.ingr[k], A.ingr[k], B.ingr[k]);
    dom.lbl[k].style.transform = `translate3d(${pxX(lerp(A.lbl[k].x, B.lbl[k].x, t))}px, ${pxY(lerp(A.lbl[k].y, B.lbl[k].y, t))}px, 0) translate(-50%, -50%)`;
    dom.lbl[k].style.opacity = lerp(A.lbl[k].o, B.lbl[k].o, t);
  }

  for (const k of ['l', 'm', 'r']) {
    placeSprite(dom.plinths[k], A.p[k], B.p[k], k === 'r');
    placeSprite(dom.tins[k], A.tin[k], B.tin[k]);
    placeSprite(dom.lids[k], A.lid[k], B.lid[k]);
  }
}
