import {
  SlideMotionPool,
  EF_SNAP,
  EF_MECH,
  EF_EASE,
  animate,
  stagger,
  drawStroke,
  drawArrow,
  showArrowInstant,
  hideArrowInstant,
  travelAlongPath,
  pulseBox,
} from './helpers.js';

export function createJava1Scene(slideEl) {
  const pool = new SlideMotionPool();
  const cards = [
    slideEl.querySelector('#j1-card-sub'),
    slideEl.querySelector('#j1-card-obs'),
    slideEl.querySelector('#j1-card-msg'),
  ];
  const umlBoxes = [
    slideEl.querySelector('#j1-uml-sub'),
    slideEl.querySelector('#j1-uml-obs'),
    slideEl.querySelector('#j1-uml-msg'),
  ];
  const allLines = slideEl.querySelectorAll('.code-line');

  let currentStep = 0;

  function applyStep(step) {
    currentStep = step;
    pool.clear();

    // Step 0: Default clean frame (NO yellow highlight, NO fade!)
    if (step === 0) {
      cards.forEach((c) => c.classList.remove('is-focus'));
      umlBoxes.forEach((b) => b && b.setAttribute('fill', '#FFFFFF'));
      allLines.forEach((ln) => {
        ln.classList.remove('is-hl');
        ln.classList.remove('is-dim');
      });
      return;
    }

    // Steps 1, 2, 3: Focus Subject (1) -> Observer (2) -> Message (3)
    const activeIdx = step - 1;
    const targetTag = String(step);
    cards.forEach((c, i) => c.classList.toggle('is-focus', i === activeIdx));
    umlBoxes.forEach((b, i) => {
      if (b) b.setAttribute('fill', i === activeIdx ? '#FFFA00' : '#FFFFFF');
    });

    allLines.forEach((ln) => {
      const tag = ln.getAttribute('data-j1');
      if (!tag) {
        ln.classList.remove('is-hl');
        ln.classList.remove('is-dim');
        return;
      }
      const match = tag === targetTag;
      ln.classList.toggle('is-hl', match);
      ln.classList.toggle('is-dim', !match);
    });
  }

  return {
    enter: () => {
      applyStep(0);
      pool.track(
        animate(cards, {
          opacity: [0, 1],
          translateY: [20, 0],
          duration: 620,
          delay: stagger(130),
          ease: EF_SNAP,
        })
      );
    },
    exit: () => pool.clear(),
    setStep: (s) => applyStep(s),
    replay: () => applyStep(currentStep),
  };
}

export function createJava2Scene(slideEl) {
  const pool = new SlideMotionPool();
  const cardSub = slideEl.querySelector('#j2-card-sub');
  const cardObs = slideEl.querySelector('#j2-card-obs');
  const lines = slideEl.querySelectorAll('.code-line');

  let currentStep = 0;

  function applyStep(step) {
    currentStep = step;
    pool.clear();

    // Step 0: Default clean frame (NO yellow highlight, NO fade!)
    if (step === 0) {
      cardSub.classList.remove('is-focus');
      cardObs.classList.remove('is-focus');
      lines.forEach((ln) => {
        ln.classList.remove('is-hl');
        ln.classList.remove('is-dim');
      });
      return;
    }

    const key = String(step);
    cardSub.classList.toggle('is-focus', step === 1 || step === 2);
    cardObs.classList.toggle('is-focus', step === 2);

    lines.forEach((ln) => {
      const noDim = ln.getAttribute('data-no-dim') === 'true';
      const match = ln.getAttribute('data-j2') === key;
      ln.classList.toggle('is-hl', match);
      ln.classList.toggle('is-dim', !match && !noDim && ln.textContent.trim().length > 0);
    });
  }

  return {
    enter: () => applyStep(0),
    exit: () => pool.clear(),
    setStep: (s) => applyStep(s),
    replay: () => applyStep(currentStep),
  };
}

export function createJava3Scene(slideEl) {
  const pool = new SlideMotionPool();
  const lines = slideEl.querySelectorAll('.code-line');

  const sub = slideEl.querySelector('#j3-sub');
  const o1 = slideEl.querySelector('#j3-o1');
  const o2 = slideEl.querySelector('#j3-o2');
  const o1Rect = slideEl.querySelector('#j3-o1-rect');
  const o2Rect = slideEl.querySelector('#j3-o2-rect');
  const slot1 = slideEl.querySelector('#j3-slot-1');
  const slot2 = slideEl.querySelector('#j3-slot-2');
  const slot1T = slideEl.querySelector('#j3-slot-1-t');
  const slot2T = slideEl.querySelector('#j3-slot-2-t');
  const link1 = slideEl.querySelector('#j3-link-1');
  const head1 = slideEl.querySelector('#j3-head-1');
  const link2 = slideEl.querySelector('#j3-link-2');
  const head2 = slideEl.querySelector('#j3-head-2');
  const guide1 = slideEl.querySelector('#j3-guide-1');
  const guide2 = slideEl.querySelector('#j3-guide-2');
  const msg1 = slideEl.querySelector('#j3-msg-1');
  const msg2 = slideEl.querySelector('#j3-msg-2');
  const out1 = slideEl.querySelector('#j3-out-1');
  const out2 = slideEl.querySelector('#j3-out-2');

  let currentStep = 0;

  function highlightCode(step) {
    if (step === 0) {
      lines.forEach((ln) => {
        ln.classList.remove('is-hl');
        ln.classList.remove('is-dim');
      });
      return;
    }
    const key = String(step);
    lines.forEach((ln) => {
      const match = ln.getAttribute('data-j3') === key;
      ln.classList.toggle('is-hl', match);
      ln.classList.toggle('is-dim', !match && ln.hasAttribute('data-j3'));
    });
  }

  function runStep(step) {
    currentStep = step;
    pool.clear();
    highlightCode(step);

    [sub, o1, o2, slot1T, slot2T, msg1, msg2, out1, out2].forEach((el) => (el.style.opacity = '0'));
    hideArrowInstant(link1, head1);
    hideArrowInstant(link2, head2);
    [slot1, slot2].forEach((s) => {
      s.setAttribute('fill', '#F5F5F0');
      s.setAttribute('stroke-dasharray', '6 4');
      s.setAttribute('stroke', '#767670');
    });

    // Step 0: Clean frame only (NO highlight, subject NOT initialized yet) -> WAIT!
    if (step === 0) {
      return;
    }

    // Step 1: Initialize subject
    if (step === 1) {
      pool.track(animate(sub, { opacity: [0, 1], translateX: [-18, 0], duration: 640, ease: EF_SNAP }));
      return;
    }
    sub.style.opacity = '1';

    // Step 2: Initialize observer1 & observer2
    if (step === 2) {
      pool.track(animate([o1, o2], { opacity: [0, 1], translateX: [18, 0], duration: 640, delay: stagger(180), ease: EF_SNAP }));
      return;
    }

    o1.style.opacity = '1';
    o2.style.opacity = '1';

    // Step 3: Attach observers to subject
    if (step === 3) {
      [slot1, slot2].forEach((s) => {
        s.setAttribute('fill', '#FFFA00');
        s.setAttribute('stroke-dasharray', '');
        s.setAttribute('stroke', '#141414');
      });
      pool.track(animate([slot1T, slot2T], { opacity: [0, 1], duration: 480, delay: stagger(200), ease: EF_SNAP }));
      drawArrow(pool, link1, head1, { duration: 780, delay: 180, ease: EF_MECH });
      drawArrow(pool, link2, head2, { duration: 780, delay: 320, ease: EF_MECH });
      return;
    }

    // Step 4: notifyUpdate -> MSG packets emerge FROM behind subject & slide COMPLETELY INSIDE observers!
    [slot1, slot2].forEach((s) => {
      s.setAttribute('fill', '#FFFA00');
      s.setAttribute('stroke-dasharray', '');
      s.setAttribute('stroke', '#141414');
    });
    slot1T.style.opacity = '1';
    slot2T.style.opacity = '1';
    showArrowInstant(link1, head1);
    showArrowInstant(link2, head2);

    travelAlongPath(pool, msg1, guide1, {
      duration: 1320,
      ease: EF_EASE,
      hideOnEnd: true,
      arriveAt: 0.78,
      onEnterTarget: () => {
        pulseBox(pool, o1Rect, '#FFFA00', 880);
        pool.track(animate(out1, { opacity: [0, 1], translateX: [-12, 0], duration: 460, ease: EF_SNAP }));
      },
    });
    travelAlongPath(pool, msg2, guide2, {
      duration: 1380,
      delay: 260,
      ease: EF_EASE,
      hideOnEnd: true,
      arriveAt: 0.78,
      onEnterTarget: () => {
        pulseBox(pool, o2Rect, '#FFFA00', 880);
        pool.track(animate(out2, { opacity: [0, 1], translateX: [-12, 0], duration: 460, ease: EF_SNAP }));
      },
    });
  }

  return {
    enter: () => runStep(0),
    exit: () => pool.clear(),
    setStep: (s) => runStep(s),
    replay: () => runStep(currentStep),
  };
}

export function createRealWorldScene(slideEl) {
  const pool = new SlideMotionPool();

  function enter() {
    pool.clear();
    const cards = slideEl.querySelectorAll('.rw-card');
    pool.track(
      animate(cards, {
        opacity: [0, 1],
        translateY: [20, 0],
        duration: 640,
        delay: stagger(130),
        ease: EF_SNAP,
      })
    );

    // Layer 3 dots glide calmly underneath Layer 4 opaque boxes!
    const dots = slideEl.querySelectorAll('.rw-dot');
    dots.forEach((dot, idx) => {
      const pathId = dot.getAttribute('data-path');
      /** @type {SVGGeometryElement | null} */
      const pathEl = slideEl.querySelector(`#${pathId}`);
      if (!pathEl) return;
      const total = pathEl.getTotalLength();
      const st = { p: 0 };
      const place = (frac) => {
        const pt = pathEl.getPointAtLength(frac * total);
        dot.setAttribute('cx', pt.x.toFixed(1));
        dot.setAttribute('cy', pt.y.toFixed(1));
      };
      place(0);
      pool.track(
        animate(st, {
          p: [0, 1],
          duration: 2400,
          delay: (idx % 3) * 420,
          loop: true,
          ease: 'inOutQuad',
          onUpdate: () => place(st.p),
        })
      );
    });
  }

  return {
    enter,
    exit: () => pool.clear(),
    setStep: () => {},
    replay: enter,
  };
}

export function createThanksScene(slideEl) {
  const pool = new SlideMotionPool();

  function enter() {
    pool.clear();
    const chars = slideEl.querySelectorAll('.th-char');
    const fades = slideEl.querySelectorAll('.th-fade');
    const draws = slideEl.querySelectorAll('.th-draw');
    const ring1 = slideEl.querySelector('.th-ring');
    const ring2 = slideEl.querySelector('.th-ring-2');

    drawStroke(pool, Array.from(draws), { duration: 900, ease: EF_MECH });

    pool.track(
      animate(chars, {
        translateY: [80, 0],
        opacity: [0, 1],
        duration: 780,
        delay: stagger(68, { start: 120 }),
        ease: EF_SNAP,
      })
    );

    pool.track(
      animate(fades, {
        opacity: [0, 1],
        translateY: [22, 0],
        duration: 680,
        delay: stagger(180, { start: 540 }),
        ease: EF_SNAP,
      })
    );

    if (ring1) {
      ring1.style.transformOrigin = '760px 380px';
      pool.track(animate(ring1, { rotate: [0, 360], duration: 38000, loop: true, ease: 'linear' }));
    }
    if (ring2) {
      ring2.style.transformOrigin = '760px 380px';
      pool.track(animate(ring2, { rotate: [360, 0], duration: 30000, loop: true, ease: 'linear' }));
    }
  }

  return { enter, exit: () => pool.clear(), setStep: () => {}, replay: enter };
}
