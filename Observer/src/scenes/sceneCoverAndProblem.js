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
  const slashA = slideEl.querySelector('#s1-slash-a');
  const slashB = slideEl.querySelector('#s1-slash-b');
  const hitRing = slideEl.querySelector('#s1-hit-ring');
  const heroWrap = slideEl.querySelector('#s1-hero-wrap');
  const heroSprite = slideEl.querySelector('#s1-hero-sprite');
  const hpFill = slideEl.querySelector('#s1-hp-fill');
  const rageAura = slideEl.querySelector('#s1-rage-aura');
  const rageFx = slideEl.querySelector('#s1-rage-fx');
  const rageBadge = slideEl.querySelector('#s1-rage-badge');
  const flameOuter = slideEl.querySelector('#s1-flame-outer');
  const flameMid = slideEl.querySelector('#s1-flame-mid');
  const flameCore = slideEl.querySelector('#s1-flame-core');
  const rageGround = slideEl.querySelector('#s1-rage-ground');
  const embers = Array.from(slideEl.querySelectorAll('.s1-ember'));
  const buffArrows = Array.from(slideEl.querySelectorAll('.s1-buff-arrow'));
  const linkSlow = slideEl.querySelector('#s1-link-slow');
  const linkRage = slideEl.querySelector('#s1-link-rage');

  const HERO_GROUND_Y = 378; // feet at y = 378 + 270 = 648, cleanly ON TOP of stone ledge (y=646)
  const BUSH_GROUND_Y = 580; // base at y = 580 + 72 = 652, right on stone floor in front of Hero legs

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
    bush.setAttribute('transform', `translate(860, ${BUSH_GROUND_Y}) scale(0.35)`);

    pumpkin.style.opacity = '0';
    pumpkin.setAttribute('transform', 'translate(540, 320)');

    slash.style.opacity = '0';
    if (slashA) slashA.style.opacity = '0';
    if (slashB) slashB.style.opacity = '0';
    if (hitRing) {
      hitRing.style.opacity = '0';
      hitRing.setAttribute('r', '22');
    }

    heroWrap.setAttribute('transform', `translate(1060, ${HERO_GROUND_Y})`);
    heroSprite.style.transform = '';
    heroSprite.removeAttribute('filter');
    setHp(100, '#00E676');

    rageAura.style.opacity = '0';
    if (rageFx) rageFx.style.opacity = '0';
    [flameOuter, flameMid, flameCore, rageGround].forEach((el) => {
      if (el) el.style.transform = '';
    });
    embers.forEach((em) => {
      em.style.transform = '';
      em.style.opacity = '0';
    });
    buffArrows.forEach((ar) => {
      ar.style.opacity = '0';
    });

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

  function playCenteredSlash() {
    slash.style.opacity = '1';
    if (slashA) {
      slashA.style.transformOrigin = '0px 0px';
      pool.track(
        animate(slashA, {
          opacity: [0, 1, 1, 0],
          scale: [0.35, 1.08, 1.0, 0.95],
          duration: 520,
          ease: EF_SNAP,
        })
      );
    }
    if (slashB) {
      slashB.style.transformOrigin = '0px 0px';
      pool.track(
        animate(slashB, {
          opacity: [0, 1, 1, 0],
          scale: [0.35, 1.08, 1.0, 0.95],
          duration: 520,
          delay: 90,
          ease: EF_SNAP,
        })
      );
    }
    if (hitRing) {
      const rState = { r: 18, o: 0.95 };
      pool.track(
        animate(rState, {
          r: 108,
          o: 0,
          duration: 480,
          ease: EF_EASE,
          onUpdate: () => {
            hitRing.setAttribute('r', rState.r.toFixed(1));
            hitRing.style.opacity = rState.o.toFixed(2);
          },
        })
      );
    }
    // Brief impact knockback recoil on Hero
    pool.track(
      animate(heroSprite, {
        translateX: [0, 14, -6, 0],
        duration: 360,
        ease: EF_MECH,
      })
    );
  }

  function activateRageBuffFX() {
    heroSprite.setAttribute('filter', 'url(#hero-rage-glow)');

    // Fade in aura & foreground buff visuals
    pool.track(animate(rageAura, { opacity: [0, 1], duration: 520, ease: EF_SNAP }));
    if (rageFx) {
      pool.track(animate(rageFx, { opacity: [0, 1], duration: 520, ease: EF_SNAP }));
    }
    if (rageBadge) {
      pool.track(
        animate(rageBadge, {
          opacity: [0, 1],
          translateY: [14, 0],
          duration: 540,
          ease: EF_SNAP,
        })
      );
    }

    // Continuous fiery flame breathing loops (origin anchored at ground y=268)
    if (flameOuter) {
      flameOuter.style.transformOrigin = '0px 268px';
      pool.track(
        animate(flameOuter, {
          scaleY: [0.92, 1.08, 0.96, 1.05, 0.92],
          scaleX: [0.96, 1.05, 0.98, 1.03, 0.96],
          duration: 1450,
          loop: true,
          ease: 'inOutSine',
        })
      );
    }
    if (flameMid) {
      flameMid.style.transformOrigin = '0px 268px';
      pool.track(
        animate(flameMid, {
          scaleY: [1.06, 0.9, 1.1, 0.95, 1.06],
          scaleX: [1.04, 0.94, 1.03, 0.97, 1.04],
          duration: 1120,
          loop: true,
          ease: 'inOutSine',
        })
      );
    }
    if (flameCore) {
      flameCore.style.transformOrigin = '0px 268px';
      pool.track(
        animate(flameCore, {
          scaleY: [0.88, 1.14, 0.92],
          opacity: [0.65, 1, 0.65],
          duration: 880,
          loop: true,
          ease: 'inOutSine',
        })
      );
    }
    if (rageGround) {
      rageGround.style.transformOrigin = '0px 268px';
      pool.track(
        animate(rageGround, {
          scaleX: [0.94, 1.08, 0.94],
          opacity: [0.7, 1, 0.7],
          duration: 1300,
          loop: true,
          ease: 'inOutSine',
        })
      );
    }

    // Rising embers
    embers.forEach((em, idx) => {
      pool.track(
        animate(em, {
          translateY: [10, -155 - (idx % 3) * 28],
          translateX: [0, (idx % 2 === 0 ? -1 : 1) * (10 + (idx % 3) * 6)],
          opacity: [0, 1, 0.85, 0],
          scale: [0.6, 1.15, 0.4],
          duration: 1550 + (idx % 4) * 260,
          delay: idx * 210,
          loop: true,
          ease: EF_EASE,
        })
      );
    });

    // Upward buff arrows on Hero flanks
    buffArrows.forEach((ar, idx) => {
      const baseX = idx === 0 ? -96 : 96;
      const baseY = idx === 0 ? 175 : 165;
      const st = { dy: 24, o: 0 };
      pool.track(
        animate(st, {
          dy: [28, -56],
          o: [0, 1, 1, 0],
          duration: 1650,
          delay: idx * 420,
          loop: true,
          ease: EF_EASE,
          onUpdate: () => {
            ar.setAttribute('transform', `translate(${baseX}, ${(baseY + st.dy).toFixed(1)})`);
            ar.style.opacity = st.o.toFixed(2);
          },
        })
      );
    });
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
      // 1. Twilight bush grows solidly on stone ledge (Layer 5 IN FRONT of Hero's legs!)
      const bState = { s: 0.25 };
      bush.style.opacity = '1';
      pool.track(
        animate(bState, {
          s: 1,
          duration: 680,
          ease: EF_SNAP,
          onUpdate: () => {
            bush.setAttribute('transform', `translate(860, ${BUSH_GROUND_Y}) scale(${bState.s.toFixed(3)})`);
          },
        })
      );

      // 2. Hero walks smoothly along the stone floor into/behind the bush (y stays grounded at 378!)
      const hState = { x: 1060 };
      pool.track(
        animate(hState, {
          x: 862,
          duration: 1350,
          delay: 420,
          ease: EF_MECH,
          onUpdate: () => {
            heroWrap.setAttribute('transform', `translate(${hState.x.toFixed(1)}, ${HERO_GROUND_Y})`);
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
      // Hero stands grounded on stone floor; Pumpkin swoops in -> centered X-slash -> HP drops -> Rich Rage FX!
      heroWrap.setAttribute('transform', `translate(1060, ${HERO_GROUND_Y})`);

      const pState = { x: 540, y: 315 };
      pumpkin.style.opacity = '1';
      pool.track(
        animate(pState, {
          x: 878,
          y: 448,
          duration: 1050,
          ease: EF_MECH,
          onUpdate: () => {
            pumpkin.setAttribute('transform', `translate(${pState.x.toFixed(1)}, ${pState.y.toFixed(1)})`);
          },
          onComplete: () => {
            playCenteredSlash();

            const hover = { y: 448 };
            pool.track(
              animate(hover, {
                y: [448, 430, 448],
                duration: 2100,
                loop: true,
                ease: 'inOutSine',
                onUpdate: () => {
                  pumpkin.setAttribute('transform', `translate(878, ${hover.y.toFixed(1)})`);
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

                  activateRageBuffFX();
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
