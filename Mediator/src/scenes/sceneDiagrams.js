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
 * Slide 02 — 2a. Design Pattern Concept (Air Traffic Control Tower + 2 Airplanes)
 * Matches Video 00:32–00:47 with presenter-paced waiting:
 * - Step 0 (enter): Control Tower + 2 Airplanes glide into frame -> WAIT!
 * - Step 1 (Space/→): Draw blue/green radio beams to Tower + red "no direct communication" arc -> WAIT!
 * - Step 2 (Space/→): Illuminate MEDIATOR badge on Tower + radar waves + coordinated signal routing!
 */
export function createConceptScene(slideEl) {
  const pool = new SlideMotionPool();

  const tower = slideEl.querySelector('#c-tower');
  const planeL = slideEl.querySelector('#c-plane-left');
  const planeR = slideEl.querySelector('#c-plane-right');
  const beamL = slideEl.querySelector('#c-beam-left');
  const beamR = slideEl.querySelector('#c-beam-right');
  const arc = slideEl.querySelector('#c-nodirect-arc');
  const cross = slideEl.querySelector('#c-nodirect-cross');
  const noDirectTxt = slideEl.querySelector('#c-nodirect-txt');
  const badge = slideEl.querySelector('#c-mediator-badge');
  const radar1 = slideEl.querySelector('#c-radar-1');
  const radar2 = slideEl.querySelector('#c-radar-2');
  const sigPkt = slideEl.querySelector('#c-sig-pkt');
  const sigInner = slideEl.querySelector('#c-sig-inner');
  const sigBg = slideEl.querySelector('#c-sig-bg');
  const sigTxt1 = slideEl.querySelector('#c-sig-txt-1');
  const sigTxt2 = slideEl.querySelector('#c-sig-txt-2');
  const gL2T = slideEl.querySelector('#c-guide-l2t');
  const gT2R = slideEl.querySelector('#c-guide-t2r');

  let currentStep = 0;

  function resetVisuals() {
    pool.clear();
    planeL.style.opacity = '1';
    planeR.style.opacity = '1';
    hideStrokeInstant(beamL);
    hideStrokeInstant(beamR);
    hideStrokeInstant(arc);
    cross.style.opacity = '0';
    noDirectTxt.style.opacity = '0';
    badge.style.opacity = '0';
    radar1.style.opacity = '0';
    radar2.style.opacity = '0';
    sigPkt.style.opacity = '0';
    sigInner.style.transform = '';
    sigBg.style.fill = '';
    sigBg.setAttribute('fill', '#0B57D0');
    sigTxt1.style.opacity = '1';
    sigTxt1.style.transform = '';
    sigTxt2.style.opacity = '0';
    sigTxt2.style.transform = '';
  }

  function runRadar(circleEl, delayMs) {
    const st = { r: 22, o: 0.85 };
    const loopPulse = () => {
      st.r = 22;
      st.o = 0.85;
      pool.track(
        animate(st, {
          r: 175,
          o: 0,
          duration: 2900,
          ease: EF_EASE,
          onUpdate: () => {
            circleEl.setAttribute('r', st.r.toFixed(1));
            circleEl.style.opacity = st.o.toFixed(2);
          },
          onComplete: () => pool.delay(loopPulse, 900),
        })
      );
    };
    pool.delay(loopPulse, delayMs);
  }

  function runStep(step) {
    currentStep = step;
    resetVisuals();

    if (step === 0) {
      // Frame setup ONLY: Tower rises + planes glide in calmly -> WAIT for command!
      pool.track(animate(tower, { opacity: [0, 1], duration: 860, ease: EF_SNAP }));
      const lSt = { x: 140 };
      pool.track(
        animate(lSt, {
          x: 260,
          duration: 1320,
          ease: EF_MECH,
          onUpdate: () => planeL.setAttribute('transform', `translate(${lSt.x.toFixed(1)}, 326)`),
        })
      );
      const rSt = { x: 1360 };
      pool.track(
        animate(rSt, {
          x: 1200,
          duration: 1320,
          ease: EF_MECH,
          onUpdate: () => planeR.setAttribute('transform', `translate(${rSt.x.toFixed(1)}, 198)`),
        })
      );
      return;
    }

    planeL.setAttribute('transform', 'translate(260, 326)');
    planeR.setAttribute('transform', 'translate(1200, 198)');

    if (step === 1) {
      // Draw progressive dashed radio beams to Tower + "no direct communication" warning arc -> WAIT!
      drawStroke(pool, [beamL, beamR], { duration: 1200, ease: EF_MECH });
      drawStroke(pool, arc, { duration: 1300, delay: 680, ease: EF_MECH });
      pool.track(animate([cross, noDirectTxt], { opacity: [0, 1], duration: 680, delay: 1600, ease: EF_SNAP }));
      return;
    }

    // Step 2: Illuminate MEDIATOR badge + calm radar + seamless SIGNAL -> CLEAR morph right on Tower!
    beamL.style.opacity = '0.68';
    beamR.style.opacity = '0.68';
    arc.style.opacity = '0.32';
    cross.style.opacity = '0.42';
    noDirectTxt.style.opacity = '0.42';
    planeL.style.opacity = '0.9';
    planeR.style.opacity = '0.9';

    pool.track(animate(badge, { opacity: [0, 1], duration: 760, ease: EF_SNAP }));
    runRadar(radar1, 260);
    runRadar(radar2, 1650);

    const routeRadio = () => {
      // Reset packet cleanly to blue SIGNAL state before departing Left Airplane
      sigInner.style.transform = 'scale(1)';
      sigBg.style.fill = '';
      sigBg.setAttribute('fill', '#0B57D0');
      sigTxt1.style.opacity = '1';
      sigTxt1.style.transform = 'translateY(0px)';
      sigTxt2.style.opacity = '0';
      sigTxt2.style.transform = 'translateY(8px)';

      travelAlongPath(pool, sigPkt, gL2T, {
        duration: 1850,
        ease: EF_EASE,
        hideOnEnd: false,
        onArrive: () => {
          // Seamless on-tower transformation: SIGNAL (blue) -> CLEAR (green) WITHOUT disappearing!
          pool.track(
            animate(sigInner, {
              scale: [1, 1.18, 1],
              duration: 640,
              ease: EF_SNAP,
            })
          );
          pool.track(
            animate(sigBg, {
              fill: ['#0B57D0', '#0B6E4F'],
              duration: 580,
              ease: EF_MECH,
            })
          );
          pool.track(
            animate(sigTxt1, {
              opacity: [1, 0],
              translateY: [0, -8],
              duration: 280,
              ease: EF_MECH,
            })
          );
          pool.track(
            animate(sigTxt2, {
              opacity: [0, 1],
              translateY: [8, 0],
              duration: 320,
              delay: 240,
              ease: EF_SNAP,
            })
          );

          // Depart Tower smoothly as green CLEAR packet towards Right Airplane
          pool.delay(() => {
            travelAlongPath(pool, sigPkt, gT2R, {
              duration: 1850,
              ease: EF_EASE,
              hideOnEnd: false,
              onArrive: () => {
                pool.track(
                  animate(sigPkt, {
                    opacity: [1, 0],
                    duration: 340,
                    ease: EF_MECH,
                  })
                );
                pool.delay(routeRadio, 1150);
              },
            });
          }, 680);
        },
      });
    };
    pool.delay(routeRadio, 550);
  }

  return {
    enter: () => runStep(0),
    exit: () => pool.clear(),
    setStep: (s) => runStep(s),
    replay: () => runStep(currentStep),
  };
}

/**
 * Slide 03 — 2b. Formal Description (4 Actors: Mediator, ConcreteMediator, Component, ConcreteComponents)
 * Matches Video 01:29–02:09 with shaft-before-head arrows, gray-filled inheritance heads & fading signal arrows!
 */
export function createStructureScene(slideEl) {
  const pool = new SlideMotionPool();

  const phMed = slideEl.querySelector('#f-ph-med');
  const phCMed = slideEl.querySelector('#f-ph-cmed');
  const phComp = slideEl.querySelector('#f-ph-comp');
  const phC1 = slideEl.querySelector('#f-ph-c1');
  const phC2 = slideEl.querySelector('#f-ph-c2');

  const actorMed = slideEl.querySelector('#f-actor-med');
  const actorCMed = slideEl.querySelector('#f-actor-cmed');
  const actorComp = slideEl.querySelector('#f-actor-comp');
  const actorC1 = slideEl.querySelector('#f-actor-c1');
  const actorC2 = slideEl.querySelector('#f-actor-c2');

  const inhMed = slideEl.querySelector('#f-inh-med');
  const inhMedH = slideEl.querySelector('#f-inh-med-h');
  const refM = slideEl.querySelector('#f-ref-m');
  const refMH = slideEl.querySelector('#f-ref-m-h');
  const inhC1 = slideEl.querySelector('#f-inh-c1');
  const inhC1H = slideEl.querySelector('#f-inh-c1-h');
  const inhC2 = slideEl.querySelector('#f-inh-c2');
  const inhC2H = slideEl.querySelector('#f-inh-c2-h');

  const sigIn = slideEl.querySelector('#f-sig-in');
  const sigInH = slideEl.querySelector('#f-sig-in-h');
  const sigOut = slideEl.querySelector('#f-sig-out');
  const sigOutH = slideEl.querySelector('#f-sig-out-h');

  const gIn = slideEl.querySelector('#f-guide-in');
  const gOut = slideEl.querySelector('#f-guide-out');
  const pillIn = slideEl.querySelector('#f-pill-in');
  const pillOut = slideEl.querySelector('#f-pill-out');
  const cmedHl = slideEl.querySelector('#f-cmed-hl');
  const cmedHl2 = slideEl.querySelector('#f-cmed-hl2');

  let currentStep = 0;

  function runStep(step) {
    currentStep = step;
    pool.clear();

    [phMed, phCMed, phComp, phC1, phC2].forEach((el) => (el.style.opacity = '1'));
    [actorMed, actorCMed, actorComp, actorC1, actorC2, pillIn, pillOut, cmedHl, cmedHl2].forEach(
      (el) => (el.style.opacity = '0')
    );
    hideArrowInstant(inhMed, inhMedH);
    hideArrowInstant(refM, refMH);
    hideArrowInstant(inhC1, inhC1H);
    hideArrowInstant(inhC2, inhC2H);
    hideArrowInstant(sigIn, sigInH);
    hideArrowInstant(sigOut, sigOutH);

    // Step 0: ONLY interface Mediator initializes -> WAIT!
    phMed.style.opacity = '0';
    if (step === 0) {
      pool.track(animate(actorMed, { opacity: [0, 1], translateY: [-14, 0], duration: 680, ease: EF_SNAP }));
      return;
    }
    actorMed.style.opacity = '1';

    // Step 1: ConcreteMediator + gray-filled inheritance arrow -> WAIT!
    phCMed.style.opacity = '0';
    if (step === 1) {
      pool.track(animate(actorCMed, { opacity: [0, 1], translateY: [14, 0], duration: 680, ease: EF_SNAP }));
      drawArrow(pool, inhMed, inhMedH, { duration: 720, delay: 340, ease: EF_MECH });
      return;
    }
    actorCMed.style.opacity = '1';
    showArrowInstant(inhMed, inhMedH);

    // Step 2: Interface Component + dotted reference arrow to Mediator -> WAIT!
    phComp.style.opacity = '0';
    if (step === 2) {
      pool.track(animate(actorComp, { opacity: [0, 1], translateY: [-14, 0], duration: 680, ease: EF_SNAP }));
      drawArrow(pool, refM, refMH, { duration: 760, delay: 360, ease: EF_MECH });
      return;
    }
    actorComp.style.opacity = '1';
    showArrowInstant(refM, refMH);

    // Step 3: ConcreteComponent1 & 2 + gray-filled inheritance arrows -> WAIT!
    phC1.style.opacity = '0';
    phC2.style.opacity = '0';
    if (step === 3) {
      pool.track(animate([actorC1, actorC2], { opacity: [0, 1], translateY: [16, 0], duration: 680, ease: EF_SNAP }));
      drawArrow(pool, inhC1, inhC1H, { duration: 760, delay: 340, ease: EF_MECH });
      drawArrow(pool, inhC2, inhC2H, { duration: 860, delay: 420, ease: EF_MECH });
      return;
    }
    actorC1.style.opacity = '1';
    actorC2.style.opacity = '1';
    showArrowInstant(inhC1, inhC1H);
    showArrowInstant(inhC2, inhC2H);

    // Step 4: ConcreteComponent1 signals ConcreteMediator -> ConcreteMediator notifies ConcreteComponent2 -> arrows fade!
    if (step === 4) {
      pulseBox(pool, slideEl.querySelector('#f-c1-box'), '#EBF2FF', 900);
      drawArrow(pool, sigIn, sigInH, { duration: 760, ease: EF_MECH });
      travelAlongPath(pool, pillIn, gIn, {
        duration: 1650,
        delay: 280,
        ease: EF_EASE,
        hideOnEnd: true,
        arriveAt: 0.78,
        onEnterTarget: () => {
          cmedHl.style.opacity = '1';
          pulseBox(pool, slideEl.querySelector('#f-cmed-box'), '#FFFEE0', 1100);
        },
        onArrive: () => {
          fadeOutArrow(pool, sigIn, sigInH, { duration: 540 });
          cmedHl2.style.opacity = '1';
          drawArrow(pool, sigOut, sigOutH, { duration: 820, delay: 160, ease: EF_MECH });
          travelAlongPath(pool, pillOut, gOut, {
            duration: 1850,
            delay: 380,
            ease: EF_EASE,
            hideOnEnd: true,
            arriveAt: 0.8,
            onEnterTarget: () => pulseBox(pool, slideEl.querySelector('#f-c2-box'), '#FFFA00', 1150),
            onArrive: () => fadeOutArrow(pool, sigOut, sigOutH, { duration: 600, delay: 200 }),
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
 * Slide 08 — 3c. Problem Solution: SmartHomeManager & Devices (Heating -> Manager -> Light)
 * Matches Video 00:48–01:28 with presenter-paced steps + shaft-before-head + fading signal arrows!
 */
export function createSolutionScene(slideEl) {
  const pool = new SlideMotionPool();

  const mgr = slideEl.querySelector('#sol-mgr');
  const shm = slideEl.querySelector('#sol-shm');
  const dev = slideEl.querySelector('#sol-dev');
  const light = slideEl.querySelector('#sol-light');
  const heat = slideEl.querySelector('#sol-heat');
  const ac = slideEl.querySelector('#sol-ac');

  const inhMgr = slideEl.querySelector('#sol-inh-mgr');
  const inhMgrH = slideEl.querySelector('#sol-inh-mgr-h');
  const refM = slideEl.querySelector('#sol-ref-m');
  const refMH = slideEl.querySelector('#sol-ref-m-h');
  const inhL = slideEl.querySelector('#sol-inh-l');
  const inhLH = slideEl.querySelector('#sol-inh-l-h');
  const inhH = slideEl.querySelector('#sol-inh-h');
  const inhHH = slideEl.querySelector('#sol-inh-h-h');
  const inhAc = slideEl.querySelector('#sol-inh-ac');
  const inhAcH = slideEl.querySelector('#sol-inh-ac-h');

  const sigHeat = slideEl.querySelector('#sol-sig-heat');
  const sigHeatH = slideEl.querySelector('#sol-sig-heat-h');
  const sigLight = slideEl.querySelector('#sol-sig-light');
  const sigLightH = slideEl.querySelector('#sol-sig-light-h');

  const gHeat = slideEl.querySelector('#sol-guide-heat');
  const gLight = slideEl.querySelector('#sol-guide-light');
  const pillHeat = slideEl.querySelector('#sol-pill-heat');
  const pillLight = slideEl.querySelector('#sol-pill-light');

  const hlSig = slideEl.querySelector('#sol-hl-sig');
  const hlLight = slideEl.querySelector('#sol-hl-light');
  const hlHeat = slideEl.querySelector('#sol-hl-heat');
  const lightRect = slideEl.querySelector('#sol-light-rect');
  const heatRect = slideEl.querySelector('#sol-heat-rect');

  let currentStep = 0;

  function runStep(step) {
    currentStep = step;
    pool.clear();

    [mgr, shm, dev, light, heat, ac, pillHeat, pillLight, hlSig, hlLight, hlHeat].forEach(
      (el) => (el.style.opacity = '0')
    );
    lightRect.style.fill = '';
    heatRect.style.fill = '';
    hideArrowInstant(inhMgr, inhMgrH);
    hideArrowInstant(refM, refMH);
    hideArrowInstant(inhL, inhLH);
    hideArrowInstant(inhH, inhHH);
    hideArrowInstant(inhAc, inhAcH);
    hideArrowInstant(sigHeat, sigHeatH);
    hideArrowInstant(sigLight, sigLightH);

    // Step 0: ONLY interface Manager -> WAIT!
    if (step === 0) {
      pool.track(animate(mgr, { opacity: [0, 1], translateY: [-14, 0], duration: 680, ease: EF_SNAP }));
      return;
    }
    mgr.style.opacity = '1';

    // Step 1: class SmartHomeManager + gray-filled inheritance arrow -> WAIT!
    if (step === 1) {
      pool.track(animate(shm, { opacity: [0, 1], translateY: [14, 0], duration: 680, ease: EF_SNAP }));
      drawArrow(pool, inhMgr, inhMgrH, { duration: 720, delay: 340, ease: EF_MECH });
      return;
    }
    shm.style.opacity = '1';
    showArrowInstant(inhMgr, inhMgrH);

    // Step 2: interface Device + dotted reference arrow to Manager -> WAIT!
    if (step === 2) {
      pool.track(animate(dev, { opacity: [0, 1], translateY: [-14, 0], duration: 680, ease: EF_SNAP }));
      drawArrow(pool, refM, refMH, { duration: 760, delay: 360, ease: EF_MECH });
      return;
    }
    dev.style.opacity = '1';
    showArrowInstant(refM, refMH);

    // Step 3: Light, Heating, AirCondition + 3 gray-filled inheritance arrows -> WAIT!
    if (step === 3) {
      pool.track(animate([light, heat, ac], { opacity: [0, 1], translateY: [16, 0], duration: 680, ease: EF_SNAP }));
      drawArrow(pool, inhL, inhLH, { duration: 720, delay: 320, ease: EF_MECH });
      drawArrow(pool, inhH, inhHH, { duration: 720, delay: 400, ease: EF_MECH });
      drawArrow(pool, inhAc, inhAcH, { duration: 840, delay: 480, ease: EF_MECH });
      return;
    }
    light.style.opacity = '1';
    heat.style.opacity = '1';
    ac.style.opacity = '1';
    showArrowInstant(inhL, inhLH);
    showArrowInstant(inhH, inhHH);
    showArrowInstant(inhAc, inhAcH);

    // Step 4: Heating signals SmartHomeManager("tempUp") -> SmartHomeManager signals Light("warmerLightOn") -> fade arrows!
    if (step === 4) {
      heatRect.style.fill = '#FFE082';
      drawArrow(pool, sigHeat, sigHeatH, { duration: 940, ease: EF_MECH });
      travelAlongPath(pool, pillHeat, gHeat, {
        duration: 2250,
        delay: 320,
        ease: EF_EASE,
        hideOnEnd: true,
        arriveAt: 0.84,
        onEnterTarget: () => {
          hlSig.style.opacity = '1';
          hlHeat.style.opacity = '1';
          pulseBox(pool, slideEl.querySelector('#sol-shm-rect'), '#FFFEE0', 1100);
        },
        onArrive: () => {
          fadeOutArrow(pool, sigHeat, sigHeatH, { duration: 560 });
          hlLight.style.opacity = '1';
          drawArrow(pool, sigLight, sigLightH, { duration: 860, delay: 180, ease: EF_MECH });
          travelAlongPath(pool, pillLight, gLight, {
            duration: 1950,
            delay: 400,
            ease: EF_EASE,
            hideOnEnd: true,
            arriveAt: 0.8,
            onEnterTarget: () => {
              lightRect.style.fill = '#FFFA00';
              pulseBox(pool, lightRect, '#FFFA00', 1250);
            },
            onArrive: () => {
              lightRect.style.fill = '#FFF3CD';
              fadeOutArrow(pool, sigLight, sigLightH, { duration: 600, delay: 220 });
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
