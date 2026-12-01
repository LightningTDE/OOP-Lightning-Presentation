import { animate, cubicBezier, stagger } from 'animejs';

// Endfield UI mechanical easing curves (from endfield-ui/assets/tokens.json)
export const EF_SNAP = cubicBezier(0.16, 1, 0.3, 1);
export const EF_MECH = cubicBezier(0.7, 0, 0.2, 1);
export const EF_EASE = cubicBezier(0.25, 0.72, 0.2, 1);

/**
 * Tracks active Anime.js animations/timers for a slide so leaving or stepping
 * backwards cancels everything cleanly with zero leaked loops.
 */
export class SlideMotionPool {
  constructor() {
    this.items = [];
    this.timeouts = [];
  }

  track(anim) {
    if (anim) this.items.push(anim);
    return anim;
  }

  delay(fn, ms) {
    const id = window.setTimeout(fn, ms);
    this.timeouts.push(id);
    return id;
  }

  clear() {
    for (const id of this.timeouts) window.clearTimeout(id);
    this.timeouts = [];
    for (const item of this.items) {
      try {
        if (typeof item.pause === 'function') item.pause();
        if (typeof item.cancel === 'function') item.cancel();
      } catch {
        // ignore already-finished animations
      }
    }
    this.items = [];
  }
}

/** @param {SVGGeometryElement} el */
function prepStroke(el) {
  if (!el || typeof el.getTotalLength !== 'function') return 0;
  const len = el.getTotalLength();
  el.style.strokeDasharray = `${len}`;
  el.style.strokeDashoffset = `${len}`;
  return len;
}

export function showStrokeInstant(el) {
  if (!el) return;
  el.style.strokeDasharray = '';
  el.style.strokeDashoffset = '';
  el.style.opacity = '1';
}

export function hideStrokeInstant(el) {
  if (!el) return;
  el.style.strokeDasharray = '';
  el.style.strokeDashoffset = '';
  el.style.opacity = '0';
}

/**
 * Draw one or more SVG stroke elements cleanly with Anime.js v4.
 */
export function drawStroke(pool, els, opts = {}) {
  const list = Array.isArray(els) ? els.filter(Boolean) : [els].filter(Boolean);
  if (!list.length) return null;

  const lengths = list.map((el) => {
    el.removeAttribute('opacity');
    el.style.opacity = '1';
    return prepStroke(el);
  });

  const anim = animate(list, {
    strokeDashoffset: [(_, i) => lengths[i], 0],
    duration: opts.duration ?? 760,
    delay: opts.delay ?? 0,
    ease: opts.ease ?? EF_MECH,
    onComplete: () => {
      if (!opts.keepDash) {
        list.forEach((el) => {
          el.style.strokeDasharray = '';
          el.style.strokeDashoffset = '';
        });
      }
      if (opts.onComplete) opts.onComplete();
    },
  });
  return pool.track(anim);
}

/**
 * Draw an arrow shaft first, and reveal its separate arrowhead polygon ONLY
 * when the shaft tip reaches the arrowhead (fixes SVG marker-end premature pop-in!).
 */
export function drawArrow(pool, shaftEl, headEl, opts = {}) {
  if (!shaftEl) return null;
  const dur = opts.duration ?? 720;
  const del = opts.delay ?? 0;

  if (headEl) {
    headEl.removeAttribute('opacity');
    headEl.style.opacity = '0';
  }

  return drawStroke(pool, shaftEl, {
    duration: dur,
    delay: del,
    ease: opts.ease ?? EF_MECH,
    keepDash: opts.keepDash ?? false,
    onComplete: () => {
      if (headEl) {
        pool.track(
          animate(headEl, {
            opacity: [0, 1],
            duration: 180,
            ease: EF_SNAP,
          })
        );
      }
      if (opts.onComplete) opts.onComplete();
    },
  });
}

export function showArrowInstant(shaftEl, headEl) {
  showStrokeInstant(shaftEl);
  if (headEl) {
    headEl.removeAttribute('opacity');
    headEl.style.opacity = '1';
  }
}

export function hideArrowInstant(shaftEl, headEl) {
  hideStrokeInstant(shaftEl);
  if (headEl) {
    headEl.style.opacity = '0';
  }
}

export function fadeOutArrow(pool, shaftEl, headEl, opts = {}) {
  const targets = [shaftEl, headEl].filter(Boolean);
  if (!targets.length) return null;
  return pool.track(
    animate(targets, {
      opacity: [1, 0],
      duration: opts.duration ?? 480,
      delay: opts.delay ?? 0,
      ease: opts.ease ?? EF_MECH,
    })
  );
}

/**
 * Travel an SVG <g> element along an SVG <path> in pure viewBox coordinates.
 * Place packet in Layer 3 (below Layer 4 opaque boxes) and extend guide path
 * inside both Source & Target boxes so packets smoothly emerge and slide inside!
 * @param {SlideMotionPool} pool
 * @param {SVGElement} pillEl
 * @param {SVGGeometryElement} pathEl
 * @param {object} [opts]
 */
export function travelAlongPath(pool, pillEl, pathEl, opts = {}) {
  if (!pillEl || !pathEl || typeof pathEl.getTotalLength !== 'function') return null;

  const totalLen = pathEl.getTotalLength();
  const startFrac = opts.from ?? 0;
  const endFrac = opts.to ?? 1;
  const placeAt = (frac) => {
    const pt = pathEl.getPointAtLength(Math.max(0, Math.min(1, frac)) * totalLen);
    pillEl.setAttribute('transform', `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})`);
  };

  const state = { p: startFrac };
  placeAt(startFrac);
  pillEl.removeAttribute('opacity');
  pillEl.style.opacity = opts.delay ? '0' : '1';

  let arriveFired = false;
  const arriveThreshold = opts.arriveAt ?? 0.86;

  const anim = animate(state, {
    p: endFrac,
    duration: opts.duration ?? 1350,
    delay: opts.delay ?? 0,
    ease: opts.ease ?? EF_EASE,
    loop: opts.loop ?? false,
    onBegin: () => {
      arriveFired = false;
      pillEl.style.opacity = '1';
    },
    onUpdate: () => {
      placeAt(state.p);
      if (!arriveFired && opts.onEnterTarget && state.p >= arriveThreshold) {
        arriveFired = true;
        opts.onEnterTarget();
      }
    },
    onLoop: () => {
      arriveFired = false;
    },
    onComplete: () => {
      if (opts.hideOnEnd) pillEl.style.opacity = '0';
      if (opts.onArrive) opts.onArrive();
    },
  });
  return pool.track(anim);
}

/**
 * High-contrast Endfield pulse highlight on an SVG box when an event arrives.
 * Uses inline style so it cleanly overrides CSS class `.uml-box { fill: #FFFFFF }`.
 */
export function pulseBox(pool, rectEl, color = '#FFFA00', holdMs = 760) {
  if (!rectEl) return;
  rectEl.style.transition = 'fill 180ms ease, stroke-width 180ms ease';
  rectEl.style.fill = color;
  rectEl.style.strokeWidth = '4.8';
  pool.delay(() => {
    rectEl.style.fill = '';
    rectEl.style.strokeWidth = '';
  }, holdMs);
}

export { animate, stagger };
