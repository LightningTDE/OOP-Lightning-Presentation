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
 * Slide 00 — Anime.js.com-inspired Kinetic Geometric Startup (Visitor Traversal)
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
    const beacon = slideEl.querySelector('#k-visitor-beacon');
    const trackPath = slideEl.querySelector('#k-visit-track');

    drawStroke(pool, Array.from(drawPaths), {
      duration: 1350,
      delay: stagger(110),
      ease: EF_MECH,
    });

    pool.track(
      animate(chars, {
        translateY: [140, 0],
        opacity: [0, 1],
        duration: 860,
        delay: stagger(72, { start: 180 }),
        ease: EF_SNAP,
      })
    );

    pool.track(
      animate(subs, {
        opacity: [0, 1],
        translateX: [-28, 0],
        duration: 720,
        delay: stagger(160, { start: 540 }),
        ease: EF_SNAP,
      })
    );

    if (bar) {
      pool.track(
        animate(bar, {
          scaleX: [0, 1],
          duration: 820,
          delay: 680,
          ease: EF_MECH,
        })
      );
    }

    pool.track(
      animate(nodes, {
        opacity: [0, 1],
        scale: [0.35, 1],
        duration: 680,
        delay: stagger(110, { start: 520 }),
        ease: EF_SNAP,
      })
    );

    if (core) {
      pool.track(
        animate(core, {
          scale: [0.4, 1],
          opacity: [0, 1],
          duration: 800,
          delay: 380,
          ease: EF_MECH,
        })
      );
    }

    pool.track(
      animate(cells, {
        scaleX: [0.25, 1.3, 1],
        opacity: [0, 1, 0.85],
        duration: 1100,
        delay: stagger(48, { grid: [6, 4], from: 'center', start: 340 }),
        ease: EF_SNAP,
      })
    );

    if (ring1) {
      ring1.style.transformOrigin = '1210px 345px';
      pool.track(animate(ring1, { rotate: [0, 360], duration: 42000, loop: true, ease: 'linear' }));
    }
    if (ring2) {
      ring2.style.transformOrigin = '1210px 345px';
      pool.track(animate(ring2, { rotate: [360, 0], duration: 34000, loop: true, ease: 'linear' }));
    }

    if (beacon && trackPath) {
      travelAlongPath(pool, beacon, trackPath, {
        duration: 4600,
        delay: 1100,
        ease: 'linear',
        loop: true,
      });
    }
  }

  return { enter, exit: () => pool.clear(), setStep: () => {}, replay: enter };
}

/**
 * Slide 01 — 1. Đặt ra vấn đề (Strategy Game Units & Encapsulated Actions)
 * Matches Video 00:00–00:26 with calm presenter-paced steps:
 * - Step 0 (enter): 3 Units (Cavalry, Archer, Spearman) appear and calmly cycle actions (attack / defend / move) -> WAIT!
 * - Step 1 (Space/→): Units shift up, dotted divider draws, ATTACK / DEFEND / MOVE separate cleanly below with red padlocks -> WAIT!
 * - Step 2 (Space/→): Seamless extension! 4th Unit (Battleship) & 4th Action (SPEED UP) slide in cleanly without modifying existing classes!
 */
export function createProblemScene(slideEl) {
  const pool = new SlideMotionPool();

  const unitRow = slideEl.querySelector('#v1-units-row');
  const uCav = slideEl.querySelector('#v1-u-cav');
  const uArc = slideEl.querySelector('#v1-u-arc');
  const uSpe = slideEl.querySelector('#v1-u-spe');
  const uBat = slideEl.querySelector('#v1-u-bat');
  const subTxts = Array.from(slideEl.querySelectorAll('.v1-unit-sub'));
  const shields = Array.from(slideEl.querySelectorAll('.v1-shield-fx'));

  const divider = slideEl.querySelector('#v1-divider');
  const actRow = slideEl.querySelector('#v1-actions-row');
  const aAtk = slideEl.querySelector('#v1-a-atk');
  const aDef = slideEl.querySelector('#v1-a-def');
  const aMov = slideEl.querySelector('#v1-a-mov');
  const aSpd = slideEl.querySelector('#v1-a-spd');
  const locks = Array.from(slideEl.querySelectorAll('.v1-lock'));
  const tagBanner = slideEl.querySelector('#v1-banner');
  const tagText = slideEl.querySelector('#v1-banner-txt');

  let currentStep = 0;

  function resetVisuals() {
    pool.clear();
    unitRow.setAttribute('transform', 'translate(0, 105)');
    [uCav, uArc, uSpe].forEach((el) => {
      el.style.opacity = '1';
      el.style.transform = '';
    });
    uCav.setAttribute('transform', 'translate(410, 210)');
    uArc.setAttribute('transform', 'translate(750, 210)');
    uSpe.setAttribute('transform', 'translate(1090, 210)');
    uBat.setAttribute('transform', 'translate(1265, 210)');
    uBat.style.opacity = '0';

    subTxts.forEach((t) => {
      t.textContent = '';
      t.style.opacity = '0';
    });
    shields.forEach((s) => (s.style.opacity = '0'));

    hideStrokeInstant(divider);
    actRow.style.opacity = '0';
    aAtk.setAttribute('transform', 'translate(350, 525)');
    aDef.setAttribute('transform', 'translate(750, 525)');
    aMov.setAttribute('transform', 'translate(1150, 525)');
    aSpd.setAttribute('transform', 'translate(1265, 525)');
    [aAtk, aDef, aMov].forEach((el) => (el.style.opacity = '1'));
    aSpd.style.opacity = '0';
    locks.forEach((l) => (l.style.opacity = '0'));
    tagBanner.style.opacity = '0';
  }

  function runStep(step) {
    currentStep = step;
    resetVisuals();

    if (step === 0) {
      // 3 Units enter cleanly, then calmly cycle inline actions (attack) -> (defend) -> (move)
      pool.track(
        animate([uCav, uArc, uSpe], {
          opacity: [0, 1],
          duration: 780,
          delay: stagger(160),
          ease: EF_SNAP,
        })
      );

      const phases = [
        { label: '(attack)', shield: 0, color: '#B3261E' },
        { label: '(defend)', shield: 0.24, color: '#0B57D0' },
        { label: '(move)', shield: 0, color: '#0B6E4F' },
      ];
      let pIdx = -1;
      const cycleInline = () => {
        pIdx = (pIdx + 1) % phases.length;
        const p = phases[pIdx];
        subTxts.forEach((t) => {
          t.textContent = p.label;
          t.setAttribute('fill', p.color);
        });
        pool.track(animate(subTxts, { opacity: [0, 1], duration: 520, ease: EF_SNAP }));
        pool.track(animate(shields, { opacity: p.shield, duration: 520, ease: EF_MECH }));
        pool.delay(cycleInline, 2200);
      };
      pool.delay(cycleInline, 950);
      return;
    }

    if (step === 1) {
      // Units rise to top row -> dotted separation line draws -> ATTACK / DEFEND / MOVE encapsulated with red padlocks
      const rowSt = { y: 105 };
      pool.track(
        animate(rowSt, {
          y: 0,
          duration: 840,
          ease: EF_MECH,
          onUpdate: () => unitRow.setAttribute('transform', `translate(0, ${rowSt.y.toFixed(1)})`),
        })
      );

      pool.delay(() => {
        drawStroke(pool, divider, { duration: 1050, ease: EF_MECH });
        actRow.style.opacity = '1';
        pool.track(
          animate([aAtk, aDef, aMov], {
            opacity: [0, 1],
            duration: 720,
            delay: stagger(160, { start: 260 }),
            ease: EF_SNAP,
          })
        );
      }, 620);

      pool.delay(() => {
        const baseLocks = locks.slice(0, 3);
        pool.track(animate(baseLocks, { opacity: [0, 1], duration: 560, delay: stagger(140), ease: EF_SNAP }));
        tagText.textContent = 'LOGIC ĐÓNG GÓI RIÊNG // KHÔNG SỬA LỚP UNIT';
        pool.track(animate(tagBanner, { opacity: [0, 1], duration: 600, delay: 220, ease: EF_SNAP }));
      }, 1780);
      return;
    }

    // Step 2: Seamless extension — 4th Unit (Battleship) & 4th Action (SPEED UP) slide into 4-column layout!
    unitRow.setAttribute('transform', 'translate(0, 0)');
    divider.style.opacity = '1';
    actRow.style.opacity = '1';
    locks.slice(0, 3).forEach((l) => (l.style.opacity = '1'));

    const uPos = { x1: 410, x2: 750, x3: 1090 };
    pool.track(
      animate(uPos, {
        x1: 235,
        x2: 575,
        x3: 915,
        duration: 900,
        ease: EF_MECH,
        onUpdate: () => {
          uCav.setAttribute('transform', `translate(${uPos.x1.toFixed(1)}, 210)`);
          uArc.setAttribute('transform', `translate(${uPos.x2.toFixed(1)}, 210)`);
          uSpe.setAttribute('transform', `translate(${uPos.x3.toFixed(1)}, 210)`);
        },
      })
    );

    const aPos = { x1: 350, x2: 750, x3: 1150 };
    pool.track(
      animate(aPos, {
        x1: 235,
        x2: 575,
        x3: 915,
        duration: 900,
        ease: EF_MECH,
        onUpdate: () => {
          aAtk.setAttribute('transform', `translate(${aPos.x1.toFixed(1)}, 525)`);
          aDef.setAttribute('transform', `translate(${aPos.x2.toFixed(1)}, 525)`);
          aMov.setAttribute('transform', `translate(${aPos.x3.toFixed(1)}, 525)`);
        },
      })
    );

    pool.delay(() => {
      const batSt = { x: 1380 };
      uBat.style.opacity = '1';
      pool.track(
        animate(batSt, {
          x: 1255,
          duration: 820,
          ease: EF_SNAP,
          onUpdate: () => uBat.setAttribute('transform', `translate(${batSt.x.toFixed(1)}, 210)`),
        })
      );

      const spdSt = { x: 1380 };
      aSpd.style.opacity = '1';
      pool.track(
        animate(spdSt, {
          x: 1255,
          duration: 820,
          delay: 240,
          ease: EF_SNAP,
          onUpdate: () => aSpd.setAttribute('transform', `translate(${spdSt.x.toFixed(1)}, 525)`),
        })
      );

      pool.track(animate(locks[3], { opacity: [0, 1], duration: 520, delay: 980, ease: EF_SNAP }));
      tagText.textContent = 'MỞ RỘNG LIỀN MẠCH // THÊM BATTLESHIP & SPEED UP';
      pool.track(animate(tagBanner, { opacity: [0, 1], duration: 600, delay: 560, ease: EF_SNAP }));
    }, 520);
  }

  return {
    enter: () => runStep(0),
    exit: () => pool.clear(),
    setStep: (step) => runStep(step),
    replay: () => runStep(currentStep),
  };
}
