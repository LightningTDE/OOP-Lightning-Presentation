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

/**
 * Parse an SVG element's native stroke-dasharray (attribute or computed CSS)
 * into an even-length array of positive numbers, or null if solid.
 * @param {SVGGeometryElement} el
 */
function getDashPattern(el) {
  if (!el) return null;
  const rawAttr = el.getAttribute('stroke-dasharray');
  const raw = rawAttr || window.getComputedStyle(el).strokeDasharray;
  if (!raw || raw === 'none') return null;
  const nums = raw
    .split(/[\s,]+/)
    .map((v) => Number.parseFloat(v))
    .filter((n) => Number.isFinite(n) && n > 0);
  if (!nums.length) return null;
  return nums.length % 2 === 1 ? [...nums, ...nums] : nums;
}

/**
 * Build an exact progressive dasharray string revealing `revealed` pixels of `pattern`,
 * followed by a large gap hiding the remaining path length — ZERO solid-to-dashed snap!
 */
function buildProgressiveDash(pattern, totalLen, revealed) {
  const hideGap = Math.ceil(totalLen + 24);
  if (revealed <= 0.15) return `0 ${hideGap}`;
  const out = [];
  let acc = 0;
  let idx = 0;
  while (acc < revealed) {
    const seg = pattern[idx % pattern.length];
    const isDash = idx % 2 === 0;
    if (acc + seg <= revealed) {
      out.push(seg);
      acc += seg;
    } else {
      if (isDash) {
        out.push(Number((revealed - acc).toFixed(1)));
      }
      break;
    }
    idx++;
  }
  if (out.length % 2 === 0) out.push(0);
  out.push(hideGap);
  return out.join(' ');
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
 * Automatically preserves dashed patterns from frame 0 (progressive dash reveal)
 * so dashed lines NEVER draw solid and snap to dashed!
 */
export function drawStroke(pool, els, opts = {}) {
  const list = Array.isArray(els) ? els.filter(Boolean) : [els].filter(Boolean);
  if (!list.length) return null;

  const states = list.map((el) => {
    // Clear any stale inline dash style first so getDashPattern reads the native pattern
    el.style.strokeDasharray = '';
    el.style.strokeDashoffset = '';
    const len = typeof el.getTotalLength === 'function' ? el.getTotalLength() : 0;
    const pattern = getDashPattern(el);
    el.removeAttribute('opacity');
    el.style.opacity = '1';
    if (pattern) {
      el.style.strokeDasharray = buildProgressiveDash(pattern, len, 0);
      el.style.strokeDashoffset = '0';
    } else {
      el.style.strokeDasharray = `${len}`;
      el.style.strokeDashoffset = `${len}`;
    }
    return { el, len, pattern, p: 0 };
  });

  const anim = animate(states, {
    p: (_, i) => states[i].len,
    duration: opts.duration ?? 760,
    delay: opts.delay ?? 0,
    ease: opts.ease ?? EF_MECH,
    onUpdate: () => {
      for (const s of states) {
        if (s.pattern) {
          s.el.style.strokeDasharray = buildProgressiveDash(s.pattern, s.len, s.p);
        } else {
          s.el.style.strokeDashoffset = `${Math.max(0, s.len - s.p).toFixed(1)}`;
        }
      }
    },
    onComplete: () => {
      if (!opts.keepDash) {
        for (const s of states) {
          s.el.style.strokeDasharray = '';
          s.el.style.strokeDashoffset = '';
        }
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
