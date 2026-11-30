import {
  SlideMotionPool,
  EF_SNAP,
  EF_MECH,
  EF_EASE,
  animate,
  drawStroke,
  drawArrow,
  showStrokeInstant,
  showArrowInstant,
  hideArrowInstant,
  travelAlongPath,
  pulseBox,
} from './helpers.js';

/**
 * Slide 02 — 2a. Design Pattern Concept
 * Step 0 (enter): Draw trunk + 3 branches (shaft BEFORE head) -> run Movement ONCE -> WAIT!
 * Step 1 (Space/→): Run Attack ONCE -> WAIT!
 * Step 2 (Space/→): Run Jump ONCE -> WAIT!
 */
export function createConceptScene(slideEl) {
  const pool = new SlideMotionPool();

  const trunk = slideEl.querySelector('#c-trunk');
  const br1 = slideEl.querySelector('#c-br-1');
  const br2 = slideEl.querySelector('#c-br-2');
  const br3 = slideEl.querySelector('#c-br-3');
  const h1 = slideEl.querySelector('#c-head-1');
  const h2 = slideEl.querySelector('#c-head-2');
  const h3 = slideEl.querySelector('#c-head-3');

  const gTrunk = slideEl.querySelector('#c-guide-trunk');
  const g1 = slideEl.querySelector('#c-guide-1');
  const g2 = slideEl.querySelector('#c-guide-2');
  const g3 = slideEl.querySelector('#c-guide-3');

  const pillTrunk = slideEl.querySelector('#c-pill-trunk');
  const pillTrunkTxt = slideEl.querySelector('#c-pill-trunk-txt');
  const pill1 = slideEl.querySelector('#c-pill-1');
  const pill1Txt = slideEl.querySelector('#c-pill-1-txt');
  const pill2 = slideEl.querySelector('#c-pill-2');
  const pill2Txt = slideEl.querySelector('#c-pill-2-txt');
  const pill3 = slideEl.querySelector('#c-pill-3');
  const pill3Txt = slideEl.querySelector('#c-pill-3-txt');

  const subRect = slideEl.querySelector('#c-sub-rect');
  const obs1Rect = slideEl.querySelector('#c-obs1-rect');
  const obs2Rect = slideEl.querySelector('#c-obs2-rect');
  const obs3Rect = slideEl.querySelector('#c-obs3-rect');

  const evBtns = Array.from(slideEl.querySelectorAll('.js-c-ev'));

  const ROUTES = {
    Movement: [1, 2],
    Attack: [1, 2, 3],
    Jump: [3],
  };

  let currentStep = 0;

  function hideAllPills() {
    [pillTrunk, pill1, pill2, pill3].forEach((p) => {
      if (p) p.style.opacity = '0';
    });
  }

  function resetBoxes() {
    [subRect, obs1Rect, obs2Rect, obs3Rect].forEach((r) => {
      if (!r) return;
      r.style.fill = '';
      r.style.strokeWidth = '';
    });
  }

  function highlightBtn(evName) {
    evBtns.forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-ev') === evName));
  }

  function emitSingleEvent(evName) {
    hideAllPills();
    highlightBtn(evName);
    pillTrunkTxt.textContent = evName;
    pill1Txt.textContent = evName;
    pill2Txt.textContent = evName;
    pill3Txt.textContent = evName;

    pulseBox(pool, subRect, '#FFFEE0', 620);

    // Phase 1: Single pill emerges cleanly FROM underneath Subject -> glides to fork (x=735)
    travelAlongPath(pool, pillTrunk, gTrunk, {
      duration: 1120,
      ease: EF_MECH,
      hideOnEnd: true,
      onArrive: () => {
        // Phase 2: Splits ONLY to subscribed branches & slides COMPLETELY INSIDE target Observer boxes!
        const targets = ROUTES[evName] || [];
        if (targets.includes(1)) {
          travelAlongPath(pool, pill1, g1, {
            duration: 1380,
            ease: EF_EASE,
            hideOnEnd: true,
            arriveAt: 0.78,
            onEnterTarget: () => pulseBox(pool, obs1Rect, '#FFFA00', 920),
          });
        }
        if (targets.includes(2)) {
          travelAlongPath(pool, pill2, g2, {
            duration: 1180,
            ease: EF_EASE,
            hideOnEnd: true,
            arriveAt: 0.76,
            onEnterTarget: () => pulseBox(pool, obs2Rect, '#FFFA00', 920),
          });
        }
        if (targets.includes(3)) {
          travelAlongPath(pool, pill3, g3, {
            duration: 1380,
            ease: EF_EASE,
            hideOnEnd: true,
            arriveAt: 0.78,
            onEnterTarget: () => pulseBox(pool, obs3Rect, '#FFFA00', 920),
          });
        }
      },
    });
  }

  function runStep(step) {
    currentStep = step;
    pool.clear();
    hideAllPills();
    resetBoxes();

    if (step === 0) {
      // Draw trunk -> draw 3 branches with shaft BEFORE arrowhead -> run Movement ONCE -> WAIT!
      highlightBtn('');
      hideArrowInstant(br1, h1);
      hideArrowInstant(br2, h2);
      hideArrowInstant(br3, h3);

      drawStroke(pool, trunk, {
        duration: 560,
        ease: EF_MECH,
        onComplete: () => {
          drawArrow(pool, br1, h1, { duration: 760, ease: EF_MECH });
          drawArrow(pool, br2, h2, { duration: 640, ease: EF_MECH });
          drawArrow(pool, br3, h3, {
            duration: 760,
            ease: EF_MECH,
            onComplete: () => {
              pool.delay(() => emitSingleEvent('Movement'), 380);
            },
          });
        },
      });
      return;
    }

    // Steps 1 & 2: Ensure arrows already drawn, then fire ONLY the requested event once!
    showStrokeInstant(trunk);
    showArrowInstant(br1, h1);
    showArrowInstant(br2, h2);
    showArrowInstant(br3, h3);

    if (step === 1) emitSingleEvent('Attack');
    else if (step === 2) emitSingleEvent('Jump');
  }

  evBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      pool.clear();
      showStrokeInstant(trunk);
      showArrowInstant(br1, h1);
      showArrowInstant(br2, h2);
      showArrowInstant(br3, h3);
      resetBoxes();
      emitSingleEvent(btn.getAttribute('data-ev'));
    });
  });

  return {
    enter: () => runStep(0),
    exit: () => pool.clear(),
    setStep: (s) => runStep(s),
    replay: () => runStep(currentStep),
  };
}

/**
 * Slide 03 — 2b. Formal Definition (Shaft-before-Head Arrows + Packets UNDER Boxes + Smooth Pacing)
 */
export function createStructureScene(slideEl) {
  const pool = new SlideMotionPool();

  const phSub = slideEl.querySelector('#f-ph-sub');
  const phObs = slideEl.querySelector('#f-ph-obs');
  const phC1 = slideEl.querySelector('#f-ph-c1');
  const phC2 = slideEl.querySelector('#f-ph-c2');

  const actorSub = slideEl.querySelector('#f-actor-sub');
  const callout = slideEl.querySelector('#f-callout');
  const actorObs = slideEl.querySelector('#f-actor-obs');
  const actorC1 = slideEl.querySelector('#f-actor-c1');
  const actorC2 = slideEl.querySelector('#f-actor-c2');

  const inh1 = slideEl.querySelector('#f-inh-1');
  const inhH1 = slideEl.querySelector('#f-inh-h1');
  const inh2 = slideEl.querySelector('#f-inh-2');
  const inhH2 = slideEl.querySelector('#f-inh-h2');

  const evIn = slideEl.querySelector('#f-ev-in');
  const evInH = slideEl.querySelector('#f-ev-in-h');
  const evOut1 = slideEl.querySelector('#f-ev-out1');
  const evOut1H = slideEl.querySelector('#f-ev-out1-h');
  const evOut2 = slideEl.querySelector('#f-ev-out2');
  const evOut2H = slideEl.querySelector('#f-ev-out2-h');

  const gIn = slideEl.querySelector('#f-guide-in');
  const gO1 = slideEl.querySelector('#f-guide-o1');
  const gO2 = slideEl.querySelector('#f-guide-o2');

  const codeHl = slideEl.querySelector('#f-code-hl');
  const c1Hl = slideEl.querySelector('#f-c1-hl');
  const c2Hl = slideEl.querySelector('#f-c2-hl');

  const pillIn = slideEl.querySelector('#f-pill-in');
  const pillO1 = slideEl.querySelector('#f-pill-o1');
  const pillO2 = slideEl.querySelector('#f-pill-o2');

  let currentStep = 0;

  function runStep(step) {
    currentStep = step;
    pool.clear();

    [phSub, phObs, phC1, phC2].forEach((el) => (el.style.opacity = '1'));
    [actorSub, callout, actorObs, actorC1, actorC2, codeHl, c1Hl, c2Hl, pillIn, pillO1, pillO2].forEach(
      (el) => (el.style.opacity = '0')
    );
    hideArrowInstant(inh1, inhH1);
    hideArrowInstant(inh2, inhH2);
    hideArrowInstant(evIn, evInH);
    hideArrowInstant(evOut1, evOut1H);
    hideArrowInstant(evOut2, evOut2H);

    phSub.style.opacity = '0';
    if (step === 0) {
      pool.track(animate(actorSub, { opacity: [0, 1], translateY: [-14, 0], duration: 680, ease: EF_SNAP }));
      pool.track(animate(callout, { opacity: [0, 1], translateY: [-12, 0], duration: 680, delay: 360, ease: EF_MECH }));
      return;
    }

    actorSub.style.opacity = '1';
    callout.style.opacity = '1';

    phObs.style.opacity = '0';
    if (step === 1) {
      pool.track(animate(actorObs, { opacity: [0, 1], translateY: [-14, 0], duration: 680, ease: EF_SNAP }));
      return;
    }
    actorObs.style.opacity = '1';

    phC1.style.opacity = '0';
    phC2.style.opacity = '0';
    if (step === 2) {
      pool.track(animate([actorC1, actorC2], { opacity: [0, 1], translateY: [16, 0], duration: 680, ease: EF_SNAP }));
      // Draw shaft first, then reveal hollow inheritance triangle cleanly at tip!
      drawArrow(pool, inh1, inhH1, { duration: 760, delay: 360, ease: EF_MECH });
      drawArrow(pool, inh2, inhH2, { duration: 860, delay: 440, ease: EF_MECH });
      return;
    }
    actorC1.style.opacity = '1';
    actorC2.style.opacity = '1';
    showArrowInstant(inh1, inhH1);
    showArrowInstant(inh2, inhH2);

    if (step === 3) {
      drawArrow(pool, evIn, evInH, { duration: 540, keepDash: true });
      // Pill rises FROM bottom and slides cleanly INTO underneath notify() callout!
      travelAlongPath(pool, pillIn, gIn, {
        duration: 1050,
        delay: 180,
        ease: EF_MECH,
        hideOnEnd: true,
        onArrive: () => {
          codeHl.style.opacity = '1';
          drawArrow(pool, evOut1, evOut1H, { duration: 620, keepDash: true });
          drawArrow(pool, evOut2, evOut2H, { duration: 740, keepDash: true });

          // Outgoing pills emerge FROM behind code callout and slide completely INSIDE ConcreteObservers!
          travelAlongPath(pool, pillO1, gO1, {
            duration: 1320,
            delay: 260,
            ease: EF_EASE,
            hideOnEnd: true,
            arriveAt: 0.78,
            onEnterTarget: () => {
              c1Hl.style.opacity = '1';
              pulseBox(pool, slideEl.querySelector('#f-c1-box'), '#FFFEE0', 920);
            },
          });
          travelAlongPath(pool, pillO2, gO2, {
            duration: 1580,
            delay: 340,
            ease: EF_EASE,
            hideOnEnd: true,
            arriveAt: 0.8,
            onEnterTarget: () => {
              c2Hl.style.opacity = '1';
              pulseBox(pool, slideEl.querySelector('#f-c2-box'), '#FFFEE0', 920);
            },
          });
        },
      });
    }
  }

  return {
    enter: () => runStep(0),
    exit: () => pool.clear(),
    setStep: (s) => runStep(s),
    replay: () => runStep(currentStep),
  };
}

/**
 * Slide 08 — 3c. GameEventManager & PassiveSkill (Shaft-before-Head + Packets UNDER Boxes + Smooth Pacing)
 */
export function createSolutionScene(slideEl) {
  const pool = new SlideMotionPool();

  const gem = slideEl.querySelector('#sol-gem');
  const callout = slideEl.querySelector('#sol-callout');
  const iface = slideEl.querySelector('#sol-iface');
  const slow = slideEl.querySelector('#sol-slow');
  const rage = slideEl.querySelector('#sol-rage');

  const inh1 = slideEl.querySelector('#sol-inh-1');
  const inhH1 = slideEl.querySelector('#sol-inh-h1');
  const inh2 = slideEl.querySelector('#sol-inh-2');
  const inhH2 = slideEl.querySelector('#sol-inh-h2');

  const evIn = slideEl.querySelector('#sol-ev-in');
  const evInH = slideEl.querySelector('#sol-ev-in-h');
  const evSlow = slideEl.querySelector('#sol-ev-slow');
  const evSlowH = slideEl.querySelector('#sol-ev-slow-h');
  const evRage = slideEl.querySelector('#sol-ev-rage');
  const evRageH = slideEl.querySelector('#sol-ev-rage-h');

  const gIn = slideEl.querySelector('#sol-guide-in');
  const gSlow = slideEl.querySelector('#sol-guide-slow');
  const gRage = slideEl.querySelector('#sol-guide-rage');

  const codeHl = slideEl.querySelector('#sol-code-hl');
  const slowHl1 = slideEl.querySelector('#sol-slow-hl1');
  const slowHl2 = slideEl.querySelector('#sol-slow-hl2');
  const rageHl = slideEl.querySelector('#sol-rage-hl');

  const pillIn = slideEl.querySelector('#sol-pill-in');
  const pillO1 = slideEl.querySelector('#sol-pill-o1');
  const pillO2 = slideEl.querySelector('#sol-pill-o2');
  const pillInTxt = slideEl.querySelector('#sol-pill-in-txt');
  const pillO1Txt = slideEl.querySelector('#sol-pill-o1-txt');
  const pillO2Txt = slideEl.querySelector('#sol-pill-o2-txt');

  let currentStep = 0;

  function runStep(step) {
    currentStep = step;
    pool.clear();

    [callout, iface, slow, rage, codeHl, slowHl1, slowHl2, rageHl, pillIn, pillO1, pillO2].forEach(
      (el) => (el.style.opacity = '0')
    );
    hideArrowInstant(inh1, inhH1);
    hideArrowInstant(inh2, inhH2);
    hideArrowInstant(evIn, evInH);
    hideArrowInstant(evSlow, evSlowH);
    hideArrowInstant(evRage, evRageH);
    gem.style.opacity = '1';

    if (step === 0) {
      pool.track(animate(gem, { opacity: [0, 1], translateY: [-14, 0], duration: 680, ease: EF_SNAP }));
      return;
    }

    if (step === 1) {
      pool.track(animate(callout, { opacity: [0, 1], translateY: [-14, 0], duration: 680, ease: EF_MECH }));
      return;
    }
    callout.style.opacity = '1';

    if (step === 2) {
      pool.track(animate(iface, { opacity: [0, 1], translateY: [-12, 0], duration: 620, ease: EF_SNAP }));
      pool.track(animate([slow, rage], { opacity: [0, 1], translateY: [16, 0], duration: 680, delay: 280, ease: EF_SNAP }));
      drawArrow(pool, inh1, inhH1, { duration: 760, delay: 500, ease: EF_MECH });
      drawArrow(pool, inh2, inhH2, { duration: 860, delay: 580, ease: EF_MECH });
      return;
    }

    iface.style.opacity = '1';
    slow.style.opacity = '1';
    rage.style.opacity = '1';
    showArrowInstant(inh1, inhH1);
    showArrowInstant(inh2, inhH2);

    if (step === 3) {
      pillInTxt.textContent = 'Movement';
      pillO1Txt.textContent = 'Movement';

      drawArrow(pool, evIn, evInH, { duration: 540, keepDash: true });
      travelAlongPath(pool, pillIn, gIn, {
        duration: 1050,
        delay: 180,
        ease: EF_MECH,
        hideOnEnd: true,
        onArrive: () => {
          codeHl.style.opacity = '1';
          drawArrow(pool, evSlow, evSlowH, { duration: 620, keepDash: true });
          travelAlongPath(pool, pillO1, gSlow, {
            duration: 1320,
            delay: 260,
            ease: EF_EASE,
            hideOnEnd: true,
            arriveAt: 0.78,
            onEnterTarget: () => {
              slowHl1.style.opacity = '1';
              pulseBox(pool, slideEl.querySelector('#sol-slow-rect'), '#FFFEE0', 920);
            },
          });
        },
      });
      return;
    }

    if (step === 4) {
      pillInTxt.textContent = 'HealthChange';
      pillO1Txt.textContent = 'HealthChange';
      pillO2Txt.textContent = 'HealthChange';

      drawArrow(pool, evIn, evInH, { duration: 540, keepDash: true });
      travelAlongPath(pool, pillIn, gIn, {
        duration: 1050,
        delay: 180,
        ease: EF_MECH,
        hideOnEnd: true,
        onArrive: () => {
          codeHl.style.opacity = '1';
          drawArrow(pool, evSlow, evSlowH, { duration: 620, keepDash: true });
          drawArrow(pool, evRage, evRageH, { duration: 740, keepDash: true });
          travelAlongPath(pool, pillO1, gSlow, {
            duration: 1320,
            delay: 260,
            ease: EF_EASE,
            hideOnEnd: true,
            arriveAt: 0.78,
            onEnterTarget: () => {
              slowHl2.style.opacity = '1';
              pulseBox(pool, slideEl.querySelector('#sol-slow-rect'), '#FFFEE0', 920);
            },
          });
          travelAlongPath(pool, pillO2, gRage, {
            duration: 1580,
            delay: 340,
            ease: EF_EASE,
            hideOnEnd: true,
            arriveAt: 0.8,
            onEnterTarget: () => {
              rageHl.style.opacity = '1';
              pulseBox(pool, slideEl.querySelector('#sol-rage-rect'), '#FFFEE0', 920);
            },
          });
        },
      });
    }
  }

  return {
    enter: () => runStep(0),
    exit: () => pool.clear(),
    setStep: (s) => runStep(s),
    replay: () => runStep(currentStep),
  };
}
