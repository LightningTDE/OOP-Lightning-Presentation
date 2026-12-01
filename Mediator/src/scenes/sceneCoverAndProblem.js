import {
  SlideMotionPool,
  EF_SNAP,
  EF_MECH,
  EF_EASE,
  animate,
  stagger,
  drawStroke,
  hideStrokeInstant,
  travelAlongPath,
} from './helpers.js';

/**
 * Slide 00 — Anime.js.com-inspired Kinetic Geometric Startup (Mediator Hub)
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
 * Slide 01 — 1. Đặt ra vấn đề (Smart Home Mobile App -> Tangled Mesh -> Central Hub)
 * Matches Video 00:00–00:28 with calm presenter-paced steps:
 * - Step 0 (enter): Smartphone rises, Wi-Fi lights green, 4 device icons activate inside phone -> WAIT!
 * - Step 1 (Space/→): Phone lowers, 4 devices pop out around phone & connect in tangled direct mesh turning RED -> WAIT!
 * - Step 2 (Space/→): Tangled red mesh dissolves, 4 clean green spokes connect straight to Smartphone Hub!
 */
export function createProblemScene(slideEl) {
  const pool = new SlideMotionPool();

  const phone = slideEl.querySelector('#m1-phone');
  const phoneIcons = slideEl.querySelector('#m1-phone-icons');
  const hubLabel = slideEl.querySelector('#m1-hub-label');
  const wifiParts = [
    slideEl.querySelector('#m1-wifi-0'),
    slideEl.querySelector('#m1-wifi-1'),
    slideEl.querySelector('#m1-wifi-2'),
    slideEl.querySelector('#m1-wifi-3'),
  ];
  const piAc = slideEl.querySelector('#m1-pi-ac');
  const piLight = slideEl.querySelector('#m1-pi-light-glow');
  const piHeat = slideEl.querySelector('#m1-pi-heat');
  const piCam = slideEl.querySelector('#m1-pi-cam');

  const devs = [
    slideEl.querySelector('#m1-dev-ac'),
    slideEl.querySelector('#m1-dev-light'),
    slideEl.querySelector('#m1-dev-heat'),
    slideEl.querySelector('#m1-dev-cam'),
  ];
  const meshGroup = slideEl.querySelector('#m1-mesh');
  const meshLines = Array.from(slideEl.querySelectorAll('.m1-mesh-line'));
  const hubLinksGroup = slideEl.querySelector('#m1-hub-links');
  const hubLines = Array.from(slideEl.querySelectorAll('.m1-hub-line'));
  const dot1 = slideEl.querySelector('#m1-dot-1');
  const dot2 = slideEl.querySelector('#m1-dot-2');
  const tagBad = slideEl.querySelector('#m1-tag-bad');
  const tagGood = slideEl.querySelector('#m1-tag-good');

  let currentStep = 0;

  function setWifiColor(col) {
    wifiParts.forEach((p, idx) => {
      if (!p) return;
      if (idx === 0) p.setAttribute('fill', col);
      else p.setAttribute('stroke', col);
    });
  }

  function resetVisuals() {
    pool.clear();
    phone.setAttribute('transform', 'translate(750, 395)');
    phoneIcons.style.opacity = '1';
    hubLabel.style.opacity = '0';
    setWifiColor('#FFFFFF');
    [piAc, piLight, piHeat, piCam].forEach((el) => (el.style.opacity = '0.25'));

    devs.forEach((d) => (d.style.opacity = '0'));
    meshGroup.style.opacity = '0';
    meshLines.forEach((l) => {
      hideStrokeInstant(l);
      l.setAttribute('stroke', '#B3261E');
    });
    hubLinksGroup.style.opacity = '0';
    hubLines.forEach((l) => hideStrokeInstant(l));
    dot1.style.opacity = '0';
    dot2.style.opacity = '0';
    tagBad.style.opacity = '0';
    tagGood.style.opacity = '0';
  }

  function runStep(step) {
    currentStep = step;
    resetVisuals();

    if (step === 0) {
      // Phone rises cleanly -> Wi-Fi turns green -> 4 device icons activate sequentially inside phone
      const pSt = { y: 470 };
      pool.track(
        animate(pSt, {
          y: 395,
          duration: 780,
          ease: EF_SNAP,
          onUpdate: () => phone.setAttribute('transform', `translate(750, ${pSt.y.toFixed(1)})`),
        })
      );

      pool.delay(() => setWifiColor('#00E676'), 650);
      pool.delay(() => pool.track(animate(piLight, { opacity: [0.25, 1], duration: 480, ease: EF_SNAP })), 1000);
      pool.delay(() => pool.track(animate(piHeat, { opacity: [0.25, 1], duration: 480, ease: EF_SNAP })), 1350);
      pool.delay(() => pool.track(animate(piAc, { opacity: [0.25, 1], duration: 480, ease: EF_SNAP })), 1700);
      pool.delay(() => pool.track(animate(piCam, { opacity: [0.25, 1], duration: 480, ease: EF_SNAP })), 2050);
      return;
    }

    if (step === 1) {
      // Phone lowers to bottom-center -> 4 devices pop out -> 6 direct mesh links draw green -> turn WARNING RED!
      setWifiColor('#00E676');
      phoneIcons.style.opacity = '0';
      const pSt = { y: 395 };
      pool.track(
        animate(pSt, {
          y: 665,
          duration: 760,
          ease: EF_MECH,
          onUpdate: () => phone.setAttribute('transform', `translate(750, ${pSt.y.toFixed(1)})`),
        })
      );

      pool.track(
        animate(devs, {
          opacity: [0, 1],
          duration: 620,
          delay: stagger(130, { start: 340 }),
          ease: EF_SNAP,
        })
      );

      pool.delay(() => {
        meshGroup.style.opacity = '1';
        drawStroke(pool, meshLines, { duration: 1150, delay: stagger(95), ease: EF_MECH });
      }, 720);

      pool.delay(() => {
        pool.track(animate(tagBad, { opacity: [0, 1], translateY: [-10, 0], duration: 640, ease: EF_SNAP }));
      }, 1950);
      return;
    }

    if (step === 2) {
      // Clean Central Mediator Hub! Phone at bottom-center with MEDIATOR HUB label + 4 green spokes + calm routing dots!
      phone.setAttribute('transform', 'translate(750, 665)');
      phoneIcons.style.opacity = '0';
      hubLabel.style.opacity = '1';
      setWifiColor('#00E676');
      devs.forEach((d) => (d.style.opacity = '1'));

      hubLinksGroup.style.opacity = '1';
      drawStroke(pool, hubLines, { duration: 1150, delay: stagger(150), ease: EF_MECH });
      pool.track(animate(tagGood, { opacity: [0, 1], translateY: [-10, 0], duration: 660, delay: 560, ease: EF_SNAP }));

      // Continuous calm signal dots routing Device -> Hub -> Device
      const h1 = slideEl.querySelector('#m1-h1');
      const h2 = slideEl.querySelector('#m1-h2');
      const h3 = slideEl.querySelector('#m1-h3');
      const h4 = slideEl.querySelector('#m1-h4');

      let toggle = false;
      const fireSignal = () => {
        toggle = !toggle;
        const srcPath = toggle ? h3 : h1;
        const dstPath = toggle ? h2 : h4;
        travelAlongPath(pool, dot1, srcPath, {
          duration: 1550,
          ease: EF_EASE,
          hideOnEnd: true,
          onArrive: () => {
            travelAlongPath(pool, dot2, dstPath, {
              from: 1,
              to: 0,
              duration: 1550,
              ease: EF_EASE,
              hideOnEnd: true,
            });
          },
        });
        pool.delay(fireSignal, 3900);
      };
      pool.delay(fireSignal, 1350);
    }
  }

  return {
    enter: () => runStep(0),
    exit: () => pool.clear(),
    setStep: (step) => runStep(step),
    replay: () => runStep(currentStep),
  };
}
