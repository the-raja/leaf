import { INGR_IDS, SPRITES } from '../config/assets.js';
import { clamp } from '../utils/math.js';

export function computeFrameLayout(dom) {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const isDesk = (vw / vh) >= 0.9;
  const W = isDesk ? 1440 : 390;
  const H = isDesk ? 900 : 844;
  const u = Math.min(vw / W, vh / H);
  const ox = (vw - W * u) / 2;
  const oy = (vh - H * u) / 2;
  const spread = isDesk ? 1 : clamp((vw / u) / 390 * 0.92, 1, 1.55);
  const sx = (x) => W / 2 + (x - W / 2) * spread;

  const BELOW = (vh - oy) / u;
  const ABOVE = -oy / u;

  // Nav sizing
  const n = Math.min(vw / 1440, vh / 900);
  if (isDesk) {
    dom.nav.style.padding = `${Math.max(12, 30 * n)}px ${Math.max(16, 78 * vw / 1440)}px 0`;
    dom.navBrand.style.fontSize = `${Math.max(18, 30 * n)}px`;
    dom.navLinks.style.fontSize = `${Math.max(11, 14 * n)}px`;
    dom.navLinks.style.gap = `${Math.max(14, 40 * n)}px`;
  } else {
    dom.nav.style.padding = `${Math.max(14, 22 * u)}px ${Math.max(16, vw * 0.055)}px 0`;
    dom.navBrand.style.fontSize = `${Math.max(18, 22 * u)}px`;
    dom.navLinks.style.fontSize = `${Math.max(11, 11 * u)}px`;
    dom.navLinks.style.gap = '8px';
  }
  const navBottomPx = dom.nav.getBoundingClientRect().bottom;

  // Sprite base boxes (400 frame units wide)
  for (const [id, s] of Object.entries(SPRITES)) {
    const el = dom.sprites[id];
    const bw = 400 * u;
    el.style.width = `${bw}px`;
    el.style.height = `${bw * (s.h / s.w)}px`;
  }

  // Typography
  dom.headline.style.fontSize = `${(isDesk ? 148 : 72) * u}px`;
  const blendsFsFrame = isDesk ? 252 : 84;
  dom.blends.style.fontSize = `${blendsFsFrame * u}px`;
  const markFsFrame = isDesk ? 80 : 54;
  dom.mark.style.fontSize = `${markFsFrame * u}px`;

  const lblFsPx = isDesk ? Math.max(11, 22 * u) : Math.max(11, 14 * u);
  for (const k of INGR_IDS) {
    dom.lbl[k].style.fontSize = `${lblFsPx}px`;
  }

  // Dunes canvas
  const hill = isDesk ? 380 : 338;
  const hillPx = oy + hill * u;
  let dunesH = Math.max(vw * 0.5625, W * u * 0.5625, (vh - hillPx) / (1 - 0.3585) + 2);
  if (!isDesk) {
    dunesH = Math.max(dunesH, ((vh - hillPx) / (1 - 0.3585)) * 1.04);
  }
  const dunesW = dunesH / 0.5625;
  const dunesRestTopPx = hillPx - 0.3585 * dunesH;
  const dunesTopFrame = (dunesRestTopPx - oy) / u;
  dom.dunes.style.width = `${dunesW}px`;
  dom.dunes.style.height = `${dunesH}px`;
  dom.dunes.style.marginLeft = `${-dunesW / 2}px`;

  // Marigold corners
  const flW = (isDesk ? 300 : 130) * u;
  const flHL = flW * (838 / 579);
  const flHR = flW * (789 / 617);
  dom.flL.style.width = `${flW}px`;
  dom.flL.style.height = `${flHL}px`;
  dom.flR.style.width = `${flW}px`;
  dom.flR.style.height = `${flHR}px`;
  const flLX = -0.06 * flW;
  const flRX = vw - 0.94 * flW;
  const flLRestY = vh - 0.86 * flHL;
  const flRRestY = vh - 0.86 * flHR;
  const flLeaveY = oy + (BELOW + 40) * u;

  // Funnel & drop
  const funW = isDesk ? 483 : 330;
  const funH = funW * (2578 / 1636);
  dom.funnel.style.width = `${funW * u}px`;
  dom.funnel.style.height = `${funH * u}px`;

  const dropW = isDesk ? 34 : 22;
  const dropH = dropW * (SPRITES.drop.h / SPRITES.drop.w);

  const down = BELOW - dunesTopFrame + 40;
  const hlX = isDesk ? 92 : 22;
  const hlY = isDesk ? 224 : 272;

  const gridItems = isDesk
    ? {
        rose:   { x: 292,  y: 355, w: 230, ly: 188 },
        tea:    { x: 720,  y: 355, w: 240, ly: 188 },
        peel:   { x: 1150, y: 355, w: 228, ly: 188 },
        cassia: { x: 292,  y: 712, w: 240, ly: 548 },
        amber:  { x: 720,  y: 712, w: 180, ly: 548 },
        card:   { x: 1150, y: 712, w: 236, ly: 548 },
      }
    : {
        rose:   { x: 105, y: 232, w: 138, ly: 140 },
        tea:    { x: 285, y: 232, w: 146, ly: 140 },
        peel:   { x: 105, y: 440, w: 136, ly: 348 },
        cassia: { x: 285, y: 440, w: 146, ly: 348 },
        amber:  { x: 105, y: 648, w: 110, ly: 556 },
        card:   { x: 285, y: 648, w: 142, ly: 556 },
      };

  const heroIngr = isDesk
    ? {
        tea:    { x: 300,  y: 560, w: 100, r: -8 },
        card:   { x: 1035, y: 520, w: 92,  r: 6 },
        rose:   { x: 585,  y: 628, w: 96,  r: -4 },
        peel:   { x: 1215, y: 612, w: 104, r: 10 },
        cassia: { x: 860,  y: 575, w: 104, r: -6 },
        amber:  { x: 430,  y: 720, w: 78,  r: 0 },
      }
    : {
        tea:    { x: 70,  y: 450, w: 62, r: -8 },
        card:   { x: 300, y: 430, w: 58, r: 6 },
        rose:   { x: 180, y: 520, w: 62, r: -4 },
        peel:   { x: 330, y: 560, w: 64, r: 10 },
        cassia: { x: 120, y: 610, w: 66, r: -6 },
        amber:  { x: 250, y: 640, w: 50, r: 0 },
      };

  const gatherCenter = isDesk ? { x: 720, y: 175 } : { x: 195, y: 190 };
  const gatherOffsets = isDesk
    ? {
        rose:   { dx: -120, dy: -20, w: 150, r: -10 },
        tea:    { dx: 10,   dy: -55, w: 165, r: 0 },
        peel:   { dx: 125,  dy: -5,  w: 140, r: 12 },
        cassia: { dx: -55,  dy: 55,  w: 150, r: -14 },
        amber:  { dx: 75,   dy: 58,  w: 108, r: 8 },
        card:   { dx: 0,    dy: 25,  w: 140, r: 4 },
      }
    : {
        rose:   { dx: -70, dy: -12, w: 92,  r: -10 },
        tea:    { dx: 6,   dy: -34, w: 100, r: 0 },
        peel:   { dx: 74,  dy: -3,  w: 86,  r: 12 },
        cassia: { dx: -34, dy: 34,  w: 92,  r: -14 },
        amber:  { dx: 46,  dy: 36,  w: 66,  r: 8 },
        card:   { dx: 0,   dy: 15,  w: 86,  r: 4 },
      };

  const funIngr = isDesk
    ? {
        rose:   { x: 636, y: 178, w: 160, r: -8 },
        tea:    { x: 806, y: 170, w: 168, r: 4 },
        cassia: { x: 660, y: 262, w: 152, r: -16 },
        card:   { x: 790, y: 270, w: 148, r: 10 },
        peel:   { x: 716, y: 350, w: 132, r: 6 },
        amber:  { x: 724, y: 424, w: 96,  r: 0 },
      }
    : {
        rose:   { x: 150, y: 200, w: 88, r: -8 },
        tea:    { x: 240, y: 196, w: 94, r: 4 },
        cassia: { x: 160, y: 258, w: 84, r: -16 },
        card:   { x: 232, y: 262, w: 80, r: 10 },
        peel:   { x: 185, y: 316, w: 74, r: 6 },
        amber:  { x: 204, y: 368, w: 56, r: 0 },
      };

  const funTop2 = isDesk ? 660 : 640;
  const funTop3 = isDesk ? 89 : 150;
  const shift4 = isDesk ? -560 : -330;
  const shift5 = isDesk ? -810 : -610;

  const blendsWaitY = Math.max(isDesk ? 1080 : 960, BELOW + blendsFsFrame * 0.7);
  const blendsY3 = isDesk ? 600 : 548;
  const markY7 = Math.max(isDesk ? 166 : 215, (navBottomPx + 6 - oy) / u + markFsFrame * 0.62);

  const prodX = isDesk ? [375, 720, 1065] : [76, 195, 314];
  const plinthTop7 = isDesk ? [600, 765, 600] : [620, 712, 620];
  const plinthW = isDesk ? [340, 420, 340] : [148, 184, 148];
  const tinW7 = isDesk ? [290, 320, 290] : [120, 140, 120];
  const keys = ['l', 'm', 'r'];

  const tinAspect = SPRITES.tin_m.h / SPRITES.tin_m.w;
  const lidAspect = SPRITES.lid_m.h / SPRITES.lid_m.w;
  const goneRise = BELOW - Math.min(...plinthTop7) + Math.max(...tinW7) * (tinAspect + 0.45 * lidAspect) + 60;
  const lowRise = (isDesk ? 420 : 300) + Math.max(0, BELOW - H);

  const bigW = isDesk ? 600 : 330;
  const bigTop = isDesk ? 480 : 470;
  const bigLidW = bigW * 0.45;
  const bigLidH = bigLidW * (SPRITES.lid_m.h / SPRITES.lid_m.w);

  const makeProductSet = (idx, yOffset, overrideTin) => {
    const k = keys[idx];
    const pw = plinthW[idx];
    const pSprite = SPRITES[`p_${k}`];
    const ph = pw * (pSprite.h / pSprite.w);
    const pTop = plinthTop7[idx] + yOffset;
    const px = prodX[idx];

    const tw = overrideTin ? overrideTin.w : tinW7[idx];
    const th = tw * (SPRITES[`tin_${k}`].h / SPRITES[`tin_${k}`].w);
    const tTop = overrideTin ? overrideTin.top : (pTop + 6 - th);

    const lw = tw * 0.45;
    const lh = lw * (SPRITES[`lid_${k}`].h / SPRITES[`lid_${k}`].w);
    const lTop = (overrideTin && overrideTin.lidTop !== undefined)
      ? overrideTin.lidTop
      : (tTop + 0.05 * th - lh);

    return {
      p:   { x: px, y: pTop + ph / 2, w: pw, r: 0, o: 1 },
      tin: { x: px, y: tTop + th / 2, w: tw, r: 0, o: 1 },
      lid: { x: px, y: lTop + lh / 2, w: lw, r: 0, o: 1 },
    };
  };

  const states = [];
  for (let s = 0; s <= 7; s++) {
    const st = {
      bgField: (s >= 2 && s <= 4) ? 1 : 0,
      bgProd:  s >= 5 ? 1 : 0,
      hl: { x: hlX, y: s === 0 ? hlY : hlY + down },
      dunesY: s === 0 ? 0 : down,
      flY: s === 0 ? 0 : 1,
      blends: {
        x: W / 2,
        y: s <= 2 ? blendsWaitY : (s === 3 ? blendsY3 : (s === 4 ? blendsY3 + shift4 : blendsY3 + shift5 - 300)),
        o: (s === 3 || s === 4) ? 1 : 0,
      },
      mark: {
        x: W / 2,
        y: s === 7 ? markY7 : markY7 - 18,
        o: s === 7 ? 1 : 0,
      },
      funnel: {
        x: W / 2,
        top: s <= 1 ? BELOW + 60 : (s === 2 ? funTop2 : (s === 3 ? funTop3 : (s === 4 ? funTop3 + shift4 : funTop3 + shift5 - 0.4 * funH))),
      },
      drop: s <= 3
        ? { x: W / 2, y: funTop3 + funH - 0.2 * dropH, w: dropW * 0.35, o: 0 }
        : (s === 4
          ? { x: W / 2, y: funTop3 + funH + shift4 + dropH * 0.5, w: dropW, o: 1 }
          : { x: W / 2, y: bigTop + 0.2 * dropH, w: dropW * 0.8, o: 0 }),
      ingr: {},
      lbl: {},
      p: {},
      tin: {},
      lid: {},
    };

    for (const k of INGR_IDS) {
      if (s === 0) {
        st.ingr[k] = { ...heroIngr[k], o: 1 };
        st.lbl[k] = { x: gridItems[k].x, y: gridItems[k].ly + 24, o: 0 };
      } else if (s === 1) {
        st.ingr[k] = { x: gridItems[k].x, y: gridItems[k].y, w: gridItems[k].w, r: 0, o: 1 };
        st.lbl[k] = { x: gridItems[k].x, y: gridItems[k].ly, o: 1 };
      } else if (s === 2) {
        const g = gatherOffsets[k];
        st.ingr[k] = { x: gatherCenter.x + g.dx, y: gatherCenter.y + g.dy, w: g.w, r: g.r, o: 1 };
        st.lbl[k] = { x: gridItems[k].x, y: gridItems[k].ly - 14, o: 0 };
      } else if (s === 3) {
        st.ingr[k] = { ...funIngr[k], o: 1 };
        st.lbl[k] = { x: gridItems[k].x, y: gridItems[k].ly - 14, o: 0 };
      } else if (s === 4) {
        st.ingr[k] = { ...funIngr[k], y: funIngr[k].y + shift4, o: 1 };
        st.lbl[k] = { x: gridItems[k].x, y: gridItems[k].ly - 14, o: 0 };
      } else {
        st.ingr[k] = { ...funIngr[k], y: funIngr[k].y + shift5 - 200, o: 0 };
        st.lbl[k] = { x: gridItems[k].x, y: gridItems[k].ly - 14, o: 0 };
      }
    }

    const sideOffset = s <= 5 ? goneRise : (s === 6 ? lowRise : 0);
    const sideL = makeProductSet(0, sideOffset);
    const sideR = makeProductSet(2, sideOffset);
    st.p.l = sideL.p; st.tin.l = sideL.tin; st.lid.l = sideL.lid;
    st.p.r = sideR.p; st.tin.r = sideR.tin; st.lid.r = sideR.lid;

    let mid;
    if (s <= 4) {
      mid = makeProductSet(1, goneRise, { w: bigW, top: BELOW + 40, lidTop: ABOVE - bigLidH * 1.05 });
    } else if (s === 5) {
      mid = makeProductSet(1, goneRise, { w: bigW, top: bigTop, lidTop: ABOVE - bigLidH * 1.05 });
    } else if (s === 6) {
      mid = makeProductSet(1, lowRise, { w: bigW, top: bigTop });
    } else {
      mid = makeProductSet(1, 0);
    }
    st.p.m = mid.p; st.tin.m = mid.tin; st.lid.m = mid.lid;

    states.push(st);
  }

  return {
    states,
    metrics: {
      u, ox, oy, sx,
      dunesRestTopPx,
      flLX, flRX, flLRestY, flRRestY, flLeaveY,
      funW,
    },
  };
}
