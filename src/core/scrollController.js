import Lenis from 'lenis';
import { clamp, easeOut } from '../utils/math.js';
import { computeFrameLayout } from './states.js';
import { renderFrame } from './renderer.js';

export function initScrollController(dom) {
  let stepPx = Math.max(320, window.innerHeight);
  let lastWidth = window.innerWidth;
  let progress = 0;
  let layout = null;

  const updateTrack = () => {
    dom.track.style.height = `${7 * stepPx + window.innerHeight}px`;
  };

  const refreshLayout = () => {
    const w = window.innerWidth;
    const prevStep = stepPx;
    if (w !== lastWidth) {
      lastWidth = w;
      stepPx = Math.max(320, window.innerHeight);
    }
    updateTrack();
    layout = computeFrameLayout(dom);
    if (prevStep !== stepPx) {
      window.scrollTo(0, progress * stepPx);
    }
    renderFrame(dom, layout, progress);
  };

  window.addEventListener('resize', refreshLayout, { passive: true });
  refreshLayout();

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lenis = reducedMotion
    ? null
    : new Lenis({
        lerp: 0.1,
        smoothWheel: true,
        syncTouch: false,
      });

  let lastScrollY = window.scrollY;
  let scrollDir = 1;
  let settleTimer = null;
  let isTouching = false;
  let isSettling = false;
  let lastWheelTime = 0;

  function cancelSettle() {
    if (settleTimer) {
      clearTimeout(settleTimer);
      settleTimer = null;
    }
    isSettling = false;
  }

  function jumpToState(target) {
    target = clamp(target, 0, 7);
    const targetY = target * stepPx;
    if (reducedMotion || !lenis) {
      window.scrollTo(0, targetY);
      return;
    }
    const dist = Math.abs(target - progress);
    const duration = Math.min(1.6, Math.max(0.35, dist * 1.0));
    isSettling = true;
    lenis.scrollTo(targetY, {
      duration,
      easing: easeOut,
      onComplete: () => {
        isSettling = false;
      },
    });
  }

  function settleToNearest() {
    const i = Math.floor(progress);
    const f = progress - i;
    if (f < 0.001 || f > 0.999) return;

    const target = scrollDir >= 0
      ? (f > 0.12 ? Math.min(7, i + 1) : i)
      : (f < 0.88 ? i : Math.min(7, i + 1));

    const targetY = target * stepPx;
    if (reducedMotion || !lenis) {
      window.scrollTo(0, targetY);
      return;
    }
    const rem = Math.abs(target - progress);
    const duration = Math.max(0.25, rem * 1.0);
    isSettling = true;
    lenis.scrollTo(targetY, {
      duration,
      easing: easeOut,
      onComplete: () => {
        isSettling = false;
      },
    });
  }

  function scheduleSettle() {
    if (settleTimer) clearTimeout(settleTimer);
    settleTimer = setTimeout(() => {
      if (isTouching) return;
      if (performance.now() - lastWheelTime < 135) {
        scheduleSettle();
        return;
      }
      settleToNearest();
    }, 140);
  }

  window.addEventListener('wheel', () => {
    lastWheelTime = performance.now();
    if (isSettling && lenis) {
      lenis.stop();
      lenis.start();
      isSettling = false;
    }
    scheduleSettle();
  }, { passive: true });

  window.addEventListener('touchstart', () => {
    isTouching = true;
    cancelSettle();
    if (lenis) {
      lenis.stop();
      lenis.start();
    }
  }, { passive: true });

  window.addEventListener('touchend', () => {
    isTouching = false;
    scheduleSettle();
  }, { passive: true });

  window.addEventListener('touchcancel', () => {
    isTouching = false;
    scheduleSettle();
  }, { passive: true });

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (Math.abs(y - lastScrollY) > 0.5) {
      scrollDir = y > lastScrollY ? 1 : -1;
      lastScrollY = y;
      if (!isTouching && !isSettling) {
        scheduleSettle();
      }
    }
    progress = clamp(y / stepPx, 0, 7);
    renderFrame(dom, layout, progress);
  }, { passive: true });

  window.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    let target = null;
    if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') {
      target = Math.min(7, Math.floor(progress + 0.02) + 1);
    } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
      target = Math.max(0, Math.ceil(progress - 0.02) - 1);
    } else if (e.key === 'Home') {
      target = 0;
    } else if (e.key === 'End') {
      target = 7;
    }
    if (target !== null) {
      e.preventDefault();
      cancelSettle();
      jumpToState(target);
    }
  });

  function raf(now) {
    if (lenis) lenis.raf(now);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);
}
