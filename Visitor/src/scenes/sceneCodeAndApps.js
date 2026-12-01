import {
  SlideMotionPool,
  EF_SNAP,
  EF_MECH,
  animate,
  stagger,
  drawStroke,
  travelAlongPath,
  pulseBox,
} from './helpers.js';

/**
 * Shared highlight helper for code slides (Slides 04, 05, 06).
 * Preserves full opacity for lines with data-no-dim="true" (class headers, closing braces).
 */
function highlightCodeStep(slideEl, step, cardMap) {
  const cards = slideEl.querySelectorAll('.code-card');
  const lines = slideEl.querySelectorAll('.code-line');

  cards.forEach((c) => c.classList.remove('is-focus'));
  lines.forEach((l) => l.classList.remove('is-hl', 'is-dim'));

  if (step <= 0) return;

  const activeCardId = cardMap[step];
  if (activeCardId) {
    const active = slideEl.querySelector(`#${activeCardId}`);
    if (active) active.classList.add('is-focus');
  }

  lines.forEach((line) => {
    const targetSteps = (line.dataset.hl || '')
      .split(',')
      .map((s) => Number(s.trim()))
      .filter((n) => !Number.isNaN(n) && n > 0);
    if (targetSteps.includes(step)) {
      line.classList.add('is-hl');
    } else if (line.dataset.noDim !== 'true') {
      line.classList.add('is-dim');
    }
  });
}

/**
 * Slide 04 — 3a (1/3): AnimalVisitor & Animal Interfaces
 * Step 0: Clean unhighlighted frames + UML strip -> Step 1: AnimalVisitor -> Step 2: Animal
 */
export function createJavaInterfacesScene(slideEl) {
  const pool = new SlideMotionPool();
  const cards = slideEl.querySelectorAll('.code-card');
  const umlVis = slideEl.querySelector('#s4-uml-vis');
  const umlAni = slideEl.querySelector('#s4-uml-ani');
  let currentStep = 0;

  function applyStep(step) {
    currentStep = step;
    pool.clear();
    highlightCodeStep(slideEl, step, { 1: 'card-vis', 2: 'card-ani' });
    if (umlVis) umlVis.style.fill = step === 1 ? '#FFFA00' : '#FFFFFF';
    if (umlAni) umlAni.style.fill = step === 2 ? '#FFFA00' : '#FFFFFF';
  }

  function enter() {
    applyStep(0);
    pool.track(
      animate(cards, {
        opacity: [0, 1],
        translateY: [22, 0],
        duration: 720,
        delay: stagger(160),
        ease: EF_SNAP,
      })
    );
  }

  return { enter, exit: () => pool.clear(), setStep: applyStep, replay: () => applyStep(currentStep) };
}

/**
 * Slide 05 — 3a (2/3): Concrete Visitors (Feeding/Exercising) & Concrete Elements (Lion/Tiger/Elephant)
 * Step 0: Clean frames -> Step 1: FeedingVisitor -> Step 2: ExercisingVisitor -> Step 3: accept -> visit(this)
 */
export function createJavaConcreteScene(slideEl) {
  const pool = new SlideMotionPool();
  const cards = slideEl.querySelectorAll('.code-card');
  let currentStep = 0;

  function applyStep(step) {
    currentStep = step;
    pool.clear();
    highlightCodeStep(slideEl, step, {
      1: 'card-cvis',
      2: 'card-cvis',
      3: 'card-cel',
    });
  }

  function enter() {
    applyStep(0);
    pool.track(
      animate(cards, {
        opacity: [0, 1],
        translateY: [22, 0],
        duration: 720,
        delay: stagger(180),
        ease: EF_SNAP,
      })
    );
  }

  return { enter, exit: () => pool.clear(), setStep: applyStep, replay: () => applyStep(currentStep) };
}

/**
 * Slide 06 — 3a (3/3): ZooVisitorDemo.java Execution + Memory Diagram + Console Output
 * Step 0: Clean frames (no highlight) -> Step 1: animals[] -> Step 2: Visitors -> Step 3: Feeding loop -> Step 4: Exercise loop
 */
export function createJavaDemoScene(slideEl) {
  const pool = new SlideMotionPool();

  const memAnimals = [
    slideEl.querySelector('#mem-lion'),
    slideEl.querySelector('#mem-tiger'),
    slideEl.querySelector('#mem-ele'),
  ];
  const memFeed = slideEl.querySelector('#mem-feed');
  const memExer = slideEl.querySelector('#mem-exer');
  const feedLinks = [
    slideEl.querySelector('#mem-fl-1'),
    slideEl.querySelector('#mem-fl-2'),
    slideEl.querySelector('#mem-fl-3'),
  ];
  const exerLinks = [
    slideEl.querySelector('#mem-el-1'),
    slideEl.querySelector('#mem-el-2'),
    slideEl.querySelector('#mem-el-3'),
  ];
  const outFeed = Array.from(slideEl.querySelectorAll('.out-feed'));
  const outExer = Array.from(slideEl.querySelectorAll('.out-exer'));

  let currentStep = 0;

  function resetMemory() {
    pool.clear();
    [...memAnimals, memFeed, memExer, ...feedLinks, ...exerLinks].forEach((el) => {
      if (el) el.style.opacity = '0';
    });
    [...outFeed, ...outExer].forEach((el) => {
      el.style.opacity = '0';
      el.style.transform = 'translateX(-10px)';
    });
  }

  function applyStep(step) {
    currentStep = step;
    resetMemory();
    highlightCodeStep(slideEl, step, { 1: 'card-demo', 2: 'card-demo', 3: 'card-demo', 4: 'card-demo' });

    if (step === 0) return;

    if (step >= 1) {
      if (step === 1) {
        pool.track(animate(memAnimals, { opacity: [0, 1], duration: 640, delay: stagger(140), ease: EF_SNAP }));
      } else {
        memAnimals.forEach((el) => (el.style.opacity = '1'));
      }
    }

    if (step >= 2) {
      if (step === 2) {
        pool.track(animate([memFeed, memExer], { opacity: [0, 1], duration: 640, delay: stagger(180), ease: EF_SNAP }));
      } else {
        memFeed.style.opacity = '1';
        memExer.style.opacity = '1';
      }
    }

    if (step >= 3) {
      if (step === 3) {
        drawStroke(pool, feedLinks, { duration: 760, delay: stagger(160), ease: EF_MECH });
        memAnimals.forEach((box, idx) => {
          pool.delay(() => pulseBox(pool, box.querySelector('rect'), '#FFFA00', 820), 420 + idx * 240);
        });
        pool.track(
          animate(outFeed, {
            opacity: [0, 1],
            translateX: [-12, 0],
            duration: 540,
            delay: stagger(200, { start: 320 }),
            ease: EF_SNAP,
          })
        );
      } else {
        feedLinks.forEach((l) => (l.style.opacity = '0.32'));
        outFeed.forEach((el) => {
          el.style.opacity = '1';
          el.style.transform = 'translateX(0)';
        });
      }
    }

    if (step >= 4) {
      drawStroke(pool, exerLinks, { duration: 760, delay: stagger(160), ease: EF_MECH });
      memAnimals.forEach((box, idx) => {
        pool.delay(() => pulseBox(pool, box.querySelector('rect'), '#E9F7F1', 880), 420 + idx * 240);
      });
      pool.track(
        animate(outExer, {
          opacity: [0, 1],
          translateX: [-12, 0],
          duration: 540,
          delay: stagger(200, { start: 320 }),
          ease: EF_SNAP,
        })
      );
    }
  }

  return { enter: () => applyStep(0), exit: () => pool.clear(), setStep: applyStep, replay: () => applyStep(currentStep) };
}

/**
 * Slide 07 — 3b. Real-World Applications (ONLY slide keeping full Vietnamese text)
 */
export function createRealWorldScene(slideEl) {
  const pool = new SlideMotionPool();

  function enter() {
    pool.clear();
    const cards = slideEl.querySelectorAll('.rw-card');
    pool.track(
      animate(cards, {
        opacity: [0, 1],
        translateY: [24, 0],
        duration: 720,
        delay: stagger(150),
        ease: EF_SNAP,
      })
    );

    const dots = slideEl.querySelectorAll('.rw-dot');
    dots.forEach((dot, idx) => {
      const pathId = dot.dataset.path;
      const pEl = slideEl.querySelector(`#${pathId}`);
      if (!pEl) return;
      travelAlongPath(pool, dot, pEl, {
        duration: 1900 + (idx % 3) * 260,
        delay: 480 + (idx % 4) * 240,
        ease: 'linear',
        loop: true,
      });
    });
  }

  return { enter, exit: () => pool.clear(), setStep: () => {}, replay: enter };
}

/**
 * Slide 10 — Pure Thank You Closing Slide (No.08 // VISITOR)
 */
export function createThanksScene(slideEl) {
  const pool = new SlideMotionPool();

  function enter() {
    pool.clear();
    const chars = slideEl.querySelectorAll('.th-char');
    const fades = slideEl.querySelectorAll('.th-fade');
    const draws = slideEl.querySelectorAll('.th-draw');
    const ring1 = slideEl.querySelector('.th-ring');
    const ring2 = slideEl.querySelector('.th-ring-2');

    drawStroke(pool, Array.from(draws), { duration: 1200, delay: stagger(120), ease: EF_MECH });

    pool.track(
      animate(chars, {
        translateY: [90, 0],
        opacity: [0, 1],
        duration: 840,
        delay: stagger(62, { start: 180 }),
        ease: EF_SNAP,
      })
    );

    pool.track(
      animate(fades, {
        opacity: [0, 1],
        translateY: [18, 0],
        duration: 740,
        delay: stagger(180, { start: 680 }),
        ease: EF_SNAP,
      })
    );

    if (ring1) {
      ring1.style.transformOrigin = '760px 380px';
      pool.track(animate(ring1, { rotate: [0, 360], duration: 48000, loop: true, ease: 'linear' }));
    }
    if (ring2) {
      ring2.style.transformOrigin = '760px 380px';
      pool.track(animate(ring2, { rotate: [360, 0], duration: 36000, loop: true, ease: 'linear' }));
    }
  }

  return { enter, exit: () => pool.clear(), setStep: () => {}, replay: enter };
}
