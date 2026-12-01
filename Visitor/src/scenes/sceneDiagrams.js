import {
  SlideMotionPool,
  EF_SNAP,
  EF_MECH,
  EF_EASE,
  animate,
  drawStroke,
  hideStrokeInstant,
  drawArrow,
  showArrowInstant,
  hideArrowInstant,
  fadeOutArrow,
  travelAlongPath,
  pulseBox,
} from './helpers.js';

/**
 * Slide 02 — 2a. Design Pattern Concept (Elements Separated from Encapsulated Visitors)
 * Matches Video 00:30–00:53 with calm presenter-paced steps:
 * - Step 0 (enter): Element1 + Action1/2/3 connected via upward arrows -> WAIT!
 * - Step 1 (Space/→): Dotted separation line draws, detaching arrows -> blue `visitor` capsules wrap Action1/2/3 -> WAIT!
 * - Step 2 (Space/→): Element1 slides left, Element2 & Element3 appear, BaseElement rises above with gray inheritance arrows!
 */
export function createConceptScene(slideEl) {
  const pool = new SlideMotionPool();

  const el1 = slideEl.querySelector('#vc-el1');
  const el2 = slideEl.querySelector('#vc-el2');
  const el3 = slideEl.querySelector('#vc-el3');
  const baseEl = slideEl.querySelector('#vc-base');

  const actLinks = [
    [slideEl.querySelector('#vc-al-1'), slideEl.querySelector('#vc-al-1h')],
    [slideEl.querySelector('#vc-al-2'), slideEl.querySelector('#vc-al-2h')],
    [slideEl.querySelector('#vc-al-3'), slideEl.querySelector('#vc-al-3h')],
  ];
  const inhLinks = [
    [slideEl.querySelector('#vc-inh-1'), slideEl.querySelector('#vc-inh-1h')],
    [slideEl.querySelector('#vc-inh-2'), slideEl.querySelector('#vc-inh-2h')],
    [slideEl.querySelector('#vc-inh-3'), slideEl.querySelector('#vc-inh-3h')],
  ];
  const sepLine = slideEl.querySelector('#vc-sep-line');
  const visCaps = Array.from(slideEl.querySelectorAll('.vc-vis-cap'));
  const actCards = Array.from(slideEl.querySelectorAll('.vc-act-card'));

  let currentStep = 0;

  function resetVisuals() {
    pool.clear();
    el1.setAttribute('transform', 'translate(750, 260)');
    el1.style.opacity = '1';
    el2.style.opacity = '0';
    el3.style.opacity = '0';
    baseEl.style.opacity = '0';
    actCards.forEach((c) => (c.style.opacity = '1'));
    visCaps.forEach((c) => (c.style.opacity = '0'));
    hideStrokeInstant(sepLine);
    actLinks.forEach(([s, h]) => hideArrowInstant(s, h));
    inhLinks.forEach(([s, h]) => hideArrowInstant(s, h));
  }

  function runStep(step) {
    currentStep = step;
    resetVisuals();

    if (step === 0) {
      // Frame setup: Element1 + Action1/2/3 + upward arrows -> WAIT!
      pool.track(animate([el1, ...actCards], { opacity: [0, 1], duration: 760, ease: EF_SNAP }));
      actLinks.forEach(([s, h], i) => {
        drawArrow(pool, s, h, { duration: 860, delay: 420 + i * 160, ease: EF_MECH });
      });
      return;
    }

    if (step === 1) {
      // Separate operations from Element1 via dotted line -> wrap Action1..3 inside blue `visitor` capsules!
      actLinks.forEach(([s, h]) => showArrowInstant(s, h));
      pool.delay(() => {
        actLinks.forEach(([s, h]) => fadeOutArrow(pool, s, h, { duration: 540 }));
        drawStroke(pool, sepLine, { duration: 1150, delay: 180, ease: EF_MECH });
      }, 240);

      pool.delay(() => {
        pool.track(
          animate(visCaps, {
            opacity: [0, 1],
            scale: [0.92, 1],
            duration: 740,
            ease: EF_SNAP,
          })
        );
      }, 1150);
      return;
    }

    // Step 2: Structured Element Hierarchy (BaseElement <- Element1, Element2, Element3) above encapsulated Visitors!
    sepLine.style.opacity = '1';
    visCaps.forEach((c) => (c.style.opacity = '1'));

    const e1St = { x: 750 };
    pool.track(
      animate(e1St, {
        x: 370,
        duration: 920,
        ease: EF_MECH,
        onUpdate: () => el1.setAttribute('transform', `translate(${e1St.x.toFixed(1)}, 260)`),
      })
    );

    pool.track(animate([el2, el3], { opacity: [0, 1], duration: 760, delay: 420, ease: EF_SNAP }));
    pool.track(animate(baseEl, { opacity: [0, 1], duration: 820, delay: 820, ease: EF_SNAP }));
    inhLinks.forEach(([s, h], i) => {
      drawArrow(pool, s, h, { duration: 820, delay: 1180 + i * 160, ease: EF_MECH });
    });
  }

  return {
    enter: () => runStep(0),
    exit: () => pool.clear(),
    setStep: (s) => runStep(s),
    replay: () => runStep(currentStep),
  };
}

/**
 * Slide 03 — 2b. Formal Definition (4 Actors: Visitor, ConcreteVisitors, Element, ConcreteElements)
 * Matches Video 01:39–02:10 with shaft-before-head gray inheritance arrows + Double Dispatch call!
 */
export function createStructureScene(slideEl) {
  const pool = new SlideMotionPool();

  const phs = ['#f-ph-vis', '#f-ph-cv1', '#f-ph-cv2', '#f-ph-el', '#f-ph-ce1', '#f-ph-ce2'].map((s) =>
    slideEl.querySelector(s)
  );
  const actorVis = slideEl.querySelector('#f-actor-vis');
  const actorCv1 = slideEl.querySelector('#f-actor-cv1');
  const actorCv2 = slideEl.querySelector('#f-actor-cv2');
  const actorEl = slideEl.querySelector('#f-actor-el');
  const actorCe1 = slideEl.querySelector('#f-actor-ce1');
  const actorCe2 = slideEl.querySelector('#f-actor-ce2');

  const inhCv1 = [slideEl.querySelector('#f-inh-cv1'), slideEl.querySelector('#f-inh-cv1-h')];
  const inhCv2 = [slideEl.querySelector('#f-inh-cv2'), slideEl.querySelector('#f-inh-cv2-h')];
  const inhCe1 = [slideEl.querySelector('#f-inh-ce1'), slideEl.querySelector('#f-inh-ce1-h')];
  const inhCe2 = [slideEl.querySelector('#f-inh-ce2'), slideEl.querySelector('#f-inh-ce2-h')];

  const sigCall = [slideEl.querySelector('#f-sig-call'), slideEl.querySelector('#f-sig-call-h')];
  const guideCall = slideEl.querySelector('#f-guide-call');
  const pillCall = slideEl.querySelector('#f-pill-call');
  const cv1Hl = slideEl.querySelector('#f-cv1-hl');

  let currentStep = 0;

  function runStep(step) {
    currentStep = step;
    pool.clear();

    phs.forEach((el) => (el.style.opacity = '1'));
    [actorVis, actorCv1, actorCv2, actorEl, actorCe1, actorCe2, pillCall, cv1Hl].forEach(
      (el) => (el.style.opacity = '0')
    );
    [inhCv1, inhCv2, inhCe1, inhCe2, sigCall].forEach(([s, h]) => hideArrowInstant(s, h));

    // Step 0: ONLY interface Visitor -> WAIT!
    phs[0].style.opacity = '0';
    if (step === 0) {
      pool.track(animate(actorVis, { opacity: [0, 1], translateY: [-14, 0], duration: 760, ease: EF_SNAP }));
      return;
    }
    actorVis.style.opacity = '1';

    // Step 1: ConcreteVisitor1 & ConcreteVisitor2 + gray inheritance arrows -> WAIT!
    phs[1].style.opacity = '0';
    phs[2].style.opacity = '0';
    if (step === 1) {
      pool.track(animate([actorCv1, actorCv2], { opacity: [0, 1], translateY: [14, 0], duration: 760, ease: EF_SNAP }));
      drawArrow(pool, inhCv1[0], inhCv1[1], { duration: 840, delay: 360, ease: EF_MECH });
      drawArrow(pool, inhCv2[0], inhCv2[1], { duration: 920, delay: 480, ease: EF_MECH });
      return;
    }
    actorCv1.style.opacity = '1';
    actorCv2.style.opacity = '1';
    showArrowInstant(inhCv1[0], inhCv1[1]);
    showArrowInstant(inhCv2[0], inhCv2[1]);

    // Step 2: interface Element -> WAIT!
    phs[3].style.opacity = '0';
    if (step === 2) {
      pool.track(animate(actorEl, { opacity: [0, 1], translateY: [-14, 0], duration: 760, ease: EF_SNAP }));
      return;
    }
    actorEl.style.opacity = '1';

    // Step 3: ConcreteElement1 & ConcreteElement2 + gray inheritance arrows -> WAIT!
    phs[4].style.opacity = '0';
    phs[5].style.opacity = '0';
    if (step === 3) {
      pool.track(animate([actorCe1, actorCe2], { opacity: [0, 1], translateY: [14, 0], duration: 760, ease: EF_SNAP }));
      drawArrow(pool, inhCe1[0], inhCe1[1], { duration: 840, delay: 360, ease: EF_MECH });
      drawArrow(pool, inhCe2[0], inhCe2[1], { duration: 920, delay: 480, ease: EF_MECH });
      return;
    }
    actorCe1.style.opacity = '1';
    actorCe2.style.opacity = '1';
    showArrowInstant(inhCe1[0], inhCe1[1]);
    showArrowInstant(inhCe2[0], inhCe2[1]);

    // Step 4: ConcreteElement1.accept(v) delegates visit(this) to ConcreteVisitor1 -> fade arrow!
    if (step === 4) {
      pulseBox(pool, slideEl.querySelector('#f-ce1-box'), '#EBF2FF', 1000);
      drawArrow(pool, sigCall[0], sigCall[1], { duration: 860, ease: EF_MECH });
      travelAlongPath(pool, pillCall, guideCall, {
        duration: 1850,
        delay: 320,
        ease: EF_EASE,
        hideOnEnd: true,
        arriveAt: 0.8,
        onEnterTarget: () => {
          cv1Hl.style.opacity = '1';
          pulseBox(pool, slideEl.querySelector('#f-cv1-box'), '#FFFA00', 1200);
        },
        onArrive: () => {
          fadeOutArrow(pool, sigCall[0], sigCall[1], { duration: 580, delay: 220 });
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
 * Slide 08 — 3c. Problem Solution: Strategy Game Units (Unit & UnitVisitor + Client Code Overlay)
 * Matches Video 00:54–01:38 & Visitor.pdf Pages 4–5!
 */
export function createSolutionScene(slideEl) {
  const pool = new SlideMotionPool();

  const unitBox = slideEl.querySelector('#sol-unit');
  const unitHl = slideEl.querySelector('#sol-unit-hl');
  const units = [
    slideEl.querySelector('#sol-archer'),
    slideEl.querySelector('#sol-cavalry'),
    slideEl.querySelector('#sol-spearman'),
  ];
  const inhUnits = [
    [slideEl.querySelector('#sol-inh-a'), slideEl.querySelector('#sol-inh-a-h')],
    [slideEl.querySelector('#sol-inh-c'), slideEl.querySelector('#sol-inh-c-h')],
    [slideEl.querySelector('#sol-inh-s'), slideEl.querySelector('#sol-inh-s-h')],
  ];

  const visBox = slideEl.querySelector('#sol-vis');
  const visHl = slideEl.querySelector('#sol-vis-hl');
  const actions = [
    slideEl.querySelector('#sol-atk'),
    slideEl.querySelector('#sol-def'),
    slideEl.querySelector('#sol-mov'),
  ];
  const atkHl = slideEl.querySelector('#sol-atk-hl');
  const inhActs = [
    [slideEl.querySelector('#sol-inh-atk'), slideEl.querySelector('#sol-inh-atk-h')],
    [slideEl.querySelector('#sol-inh-def'), slideEl.querySelector('#sol-inh-def-h')],
    [slideEl.querySelector('#sol-inh-mov'), slideEl.querySelector('#sol-inh-mov-h')],
  ];

  const clientOverlay = slideEl.querySelector('#sol-client-overlay');
  const clientHl = slideEl.querySelector('#sol-client-hl');

  let currentStep = 0;

  function runStep(step) {
    currentStep = step;
    pool.clear();

    [unitBox, unitHl, ...units, visBox, visHl, ...actions, atkHl].forEach((el) => (el.style.opacity = '0'));
    [...inhUnits, ...inhActs].forEach(([s, h]) => hideArrowInstant(s, h));
    clientOverlay.style.opacity = '0';
    if (clientHl) clientHl.classList.remove('is-hl');

    // Step 0: ONLY interface Unit + highlight accept() -> WAIT!
    if (step === 0) {
      pool.track(animate(unitBox, { opacity: [0, 1], translateY: [-14, 0], duration: 760, ease: EF_SNAP }));
      pool.track(animate(unitHl, { opacity: [0, 1], duration: 540, delay: 560, ease: EF_SNAP }));
      return;
    }
    unitBox.style.opacity = '1';
    unitHl.style.opacity = '1';

    // Step 1: Concrete Units (Archer, Cavalry, Spearman) + gray inheritance arrows -> WAIT!
    if (step === 1) {
      pool.track(animate(units, { opacity: [0, 1], translateY: [14, 0], duration: 760, ease: EF_SNAP }));
      inhUnits.forEach(([s, h], i) => {
        drawArrow(pool, s, h, { duration: 840, delay: 320 + i * 160, ease: EF_MECH });
      });
      return;
    }
    units.forEach((el) => (el.style.opacity = '1'));
    inhUnits.forEach(([s, h]) => showArrowInstant(s, h));

    // Step 2: interface UnitVisitor + highlight visit* methods -> WAIT!
    if (step === 2) {
      pool.track(animate(visBox, { opacity: [0, 1], translateY: [-14, 0], duration: 760, ease: EF_SNAP }));
      pool.track(animate(visHl, { opacity: [0, 1], duration: 540, delay: 560, ease: EF_SNAP }));
      return;
    }
    visBox.style.opacity = '1';
    visHl.style.opacity = '1';

    // Step 3: Concrete Visitors (AttackAction, DefendAction, MoveAction) + gray inheritance arrows -> WAIT!
    if (step === 3) {
      pool.track(animate(actions, { opacity: [0, 1], translateY: [14, 0], duration: 760, ease: EF_SNAP }));
      inhActs.forEach(([s, h], i) => {
        drawArrow(pool, s, h, { duration: 840, delay: 320 + i * 160, ease: EF_MECH });
      });
      pool.track(animate(atkHl, { opacity: [0, 1], duration: 580, delay: 1120, ease: EF_SNAP }));
      return;
    }
    actions.forEach((el) => (el.style.opacity = '1'));
    inhActs.forEach(([s, h]) => showArrowInstant(s, h));
    atkHl.style.opacity = '1';

    // Step 4: Client Code Overlay Card (matches Video 01:30–01:38!)
    if (step === 4) {
      pool.track(animate(clientOverlay, { opacity: [0, 1], duration: 680, ease: EF_SNAP }));
      pool.delay(() => {
        if (clientHl) clientHl.classList.add('is-hl');
      }, 620);
    }
  }

  return {
    enter: () => runStep(0),
    exit: () => pool.clear(),
    setStep: (s) => runStep(s),
    replay: () => runStep(currentStep),
  };
}
