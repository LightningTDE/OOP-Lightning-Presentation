import {
  SlideMotionPool,
  EF_SNAP,
  EF_MECH,
  EF_EASE,
  animate,
  stagger,
  drawStroke,
} from './helpers.js';

/**
 * Slide 00 — Anime.js.com-inspired Kinetic Geometric Startup (deliberate, smooth pacing)
 */
export function createCoverScene(slideEl) {
  const pool = new SlideMotionPool();
  const barsGroup = slideEl.querySelector('#cover-bars');

  if (barsGroup && !barsGroup.childElementCount) {
    const ns = 'http://www.w3.org/2000/svg';
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 6; c++) {
        const rect = document.createElementNS(ns, 'rect');
        rect.setAttribute('class', 'k-grid-cell');
        rect.setAttribute('x', String(22 + c * 32));
        rect.setAttribute('y', String(580 + r * 26));
        rect.setAttribute('width', '16');
        rect.setAttribute('height', '9');
        rect.setAttribute('fill', (r + c) % 4 === 0 ? '#FFFA00' : '#141414');
        rect.setAttribute('stroke', '#141414');
        rect.setAttribute('stroke-width', '1.8');
        barsGroup.appendChild(rect);
      }
    }
  }

  function enter() {
    pool.clear();

    const chars = slideEl.querySelectorAll('.cover-char');
    const subs = slideEl.querySelectorAll('.cover-sub-anim');
    const bar = slideEl.querySelector('.cover-bar-anim');
    const drawPaths = slideEl.querySelectorAll('.k-draw');
    const nodes = slideEl.querySelectorAll('.k-node');
    const core = slideEl.querySelector('.k-core');
    const ring1 = slideEl.querySelector('.k-ring');
    const ring2 = slideEl.querySelector('.k-ring-2');
    const cells = slideEl.querySelectorAll('.k-grid-cell');

    drawStroke(pool, Array.from(drawPaths), {
      duration: 1200,
      delay: stagger(110),
      ease: EF_MECH,
    });

    pool.track(
      animate(chars, {
        translateY: [140, 0],
        opacity: [0, 1],
        duration: 820,
        delay: stagger(72, { start: 180 }),
        ease: EF_SNAP,
      })
    );

    pool.track(
      animate(subs, {
        opacity: [0, 1],
        translateX: [-28, 0],
        duration: 680,
        delay: stagger(160, { start: 520 }),
        ease: EF_SNAP,
      })
    );

    if (bar) {
      pool.track(
        animate(bar, {
          scaleX: [0, 1],
          duration: 760,
          delay: 680,
          ease: EF_MECH,
        })
      );
    }

    pool.track(
      animate(nodes, {
        opacity: [0, 1],
        scale: [0.3, 1],
        duration: 620,
        delay: stagger(95, { start: 540 }),
        ease: EF_SNAP,
      })
    );

    if (core) {
      pool.track(
        animate(core, {
          rotate: [45, 0],
          scale: [0.35, 1],
          opacity: [0, 1],
          duration: 780,
          delay: 380,
          ease: EF_MECH,
        })
      );
    }

    pool.track(
      animate(cells, {
        scaleX: [0.25, 1.3, 1],
        opacity: [0, 1, 0.85],
        duration: 1050,
        delay: stagger(48, { grid: [6, 4], from: 'center', start: 340 }),
        ease: EF_SNAP,
      })
    );

    if (ring1) {
      ring1.style.transformOrigin = '1210px 345px';
      pool.track(animate(ring1, { rotate: [0, 360], duration: 38000, loop: true, ease: 'linear' }));
    }
    if (ring2) {
      ring2.style.transformOrigin = '1210px 345px';
      pool.track(animate(ring2, { rotate: [360, 0], duration: 30000, loop: true, ease: 'linear' }));
    }

    const pulse = slideEl.querySelector('.k-pulse');
    if (pulse) {
      const pState = { r: 14, o: 0.85 };
      const firePulse = () => {
        pState.r = 14;
        pState.o = 0.85;
        pool.track(
          animate(pState, {
            r: 190,
            o: 0,
            duration: 2100,
            ease: EF_EASE,
            onUpdate: () => {
              pulse.setAttribute('r', pState.r.toFixed(1));
              pulse.style.opacity = pState.o.toFixed(2);
            },
            onComplete: () => pool.delay(firePulse, 1100),
          })
        );
      };
      pool.delay(firePulse, 1150);
    }
  }

  return { enter, exit: () => pool.clear(), setStep: () => {}, replay: enter };
}

/**
 * Slide 01 — 1. Đặt ra vấn đề (Hero grounded on rocky floor + Raised Panel + Calm readable pacing)
 */
export function createProblemScene(slideEl) {
  const pool = new SlideMotionPool();

  const panel = slideEl.querySelector('.s1-overlay-panel');
  const cardSlow = slideEl.querySelector('#s1-card-slow');
  const cardRage = slideEl.querySelector('#s1-card-rage');
  const pillSlow = slideEl.querySelector('#s1-pill-slow');
  const pillRage = slideEl.querySelector('#s1-pill-rage');

  const bush = slideEl.querySelector('#s1-bush');
  const pumpkin = slideEl.querySelector('#s1-pumpkin');
  const slash = slideEl.querySelector('#s1-slash');
  const heroWrap = slideEl.querySelector('#s1-hero-wrap');
  const heroSprite = slideEl.querySelector('#s1-hero-sprite');
  const hpFill = slideEl.querySelector('#s1-hp-fill');
  const rageAura = slideEl.querySelector('#s1-rage-aura');
  const linkSlow = slideEl.querySelector('#s1-link-slow');
  const linkRage = slideEl.querySelector('#s1-link-rage');

  let currentStep = 0;

  function setHp(percent, color) {
    const w = Math.max(10, Math.round((156 * percent) / 100));
    hpFill.setAttribute('width', `${w}`);
    hpFill.setAttribute('fill', color);
  }

  function resetVisuals() {
    pool.clear();

    cardSlow.className = 'passive-card';
    cardRage.className = 'passive-card';
    pillSlow.textContent = 'STANDBY';
    pillRage.textContent = 'STANDBY';

    bush.style.opacity = '0';
    bush.setAttribute('transform', 'translate(860, 606) scale(0.35)');

    pumpkin.style.opacity = '0';
    pumpkin.setAttribute('transform', 'translate(540, 340)');

    slash.style.opacity = '0';
    // Hero feet solidly planted on rocky platform (y=404 -> feet at y=674!)
    heroWrap.setAttribute('transform', 'translate(1060, 404)');
    heroSprite.style.transform = '';
    setHp(100, '#00E676');

    rageAura.style.opacity = '0';
    linkSlow.style.opacity = '0';
    linkRage.style.opacity = '0';
  }

  function startHeroIdle() {
    pool.track(
      animate(heroSprite, {
        translateY: [0, -4, 0],
        duration: 2400,
        loop: true,
        ease: 'inOutSine',
      })
    );
  }

  function runStep(step) {
    currentStep = step;
    resetVisuals();

    if (step === 0) {
      startHeroIdle();
      if (panel) {
        pool.track(
          animate(panel, {
            opacity: [0, 1],
            translateY: [-18, 0],
            duration: 680,
            ease: EF_SNAP,
          })
        );
      }
      return;
    }

    if (step === 1) {
      // 1. Twilight bush grows solidly on rocky platform (Layer 5 IN FRONT of Hero!)
      const bState = { s: 0.25 };
      bush.style.opacity = '1';
      pool.track(
        animate(bState, {
          s: 1,
          duration: 680,
          ease: EF_SNAP,
          onUpdate: () => {
            bush.setAttribute('transform', `translate(860, 606) scale(${bState.s.toFixed(3)})`);
          },
        })
      );

      // 2. Hero walks smoothly along the stone floor into/behind the bush (y stays grounded at 404!)
      const hState = { x: 1060 };
      pool.track(
        animate(hState, {
          x: 862,
          duration: 1350,
          delay: 420,
          ease: EF_MECH,
          onUpdate: () => {
            heroWrap.setAttribute('transform', `translate(${hState.x.toFixed(1)}, 404)`);
          },
          onComplete: () => {
            cardSlow.className = 'passive-card is-active-slow';
            cardRage.className = 'passive-card is-dimmed';
            pillSlow.textContent = 'ACTIVE';
            pillRage.textContent = 'INACTIVE';

            drawStroke(pool, linkSlow, { duration: 820, keepDash: true });
            startHeroIdle();
          },
        })
      );
      return;
    }

    if (step === 2) {
      // Hero stands grounded on right; Pumpkin swoops in -> strikes -> HP drops -> Rage activates!
      heroWrap.setAttribute('transform', 'translate(1060, 404)');

      const pState = { x: 540, y: 330 };
      pumpkin.style.opacity = '1';
      pool.track(
        animate(pState, {
          x: 875,
          y: 475,
          duration: 1050,
          ease: EF_MECH,
          onUpdate: () => {
            pumpkin.setAttribute('transform', `translate(${pState.x.toFixed(1)}, ${pState.y.toFixed(1)})`);
          },
          onComplete: () => {
            slash.style.opacity = '1';
            pool.track(animate(slash, { opacity: [1, 0], duration: 560, ease: EF_MECH }));

            const hover = { y: 475 };
            pool.track(
              animate(hover, {
                y: [475, 456, 475],
                duration: 2100,
                loop: true,
                ease: 'inOutSine',
                onUpdate: () => {
                  pumpkin.setAttribute('transform', `translate(875, ${hover.y.toFixed(1)})`);
                },
              })
            );

            // Smooth readable HP drop 100% -> 28%
            const hpState = { val: 100 };
            pool.track(
              animate(hpState, {
                val: 28,
                duration: 1200,
                ease: EF_MECH,
                onUpdate: () => {
                  const col =
                    hpState.val > 60 ? '#00E676' : hpState.val > 38 ? '#FFB31F' : '#FF3B30';
                  setHp(hpState.val, col);
                },
                onComplete: () => {
                  cardSlow.className = 'passive-card is-dimmed';
                  cardRage.className = 'passive-card is-active-rage';
                  pillSlow.textContent = 'INACTIVE';
                  pillRage.textContent = 'ACTIVE';

                  rageAura.style.opacity = '1';
                  drawStroke(pool, linkRage, { duration: 820, keepDash: true });
                  startHeroIdle();
                },
              })
            );
          },
        })
      );
    }
  }

  return {
    enter: () => runStep(0),
    exit: () => pool.clear(),
    setStep: (step) => runStep(step),
    replay: () => runStep(currentStep),
  };
}
