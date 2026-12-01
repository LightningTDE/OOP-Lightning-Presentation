import 'reveal.js/reset.css';
import 'reveal.js/reveal.css';
import '@fontsource/be-vietnam-pro/400.css';
import '@fontsource/be-vietnam-pro/500.css';
import '@fontsource/be-vietnam-pro/600.css';
import '@fontsource/be-vietnam-pro/700.css';
import '@fontsource/be-vietnam-pro/800.css';
import '@fontsource/jetbrains-mono/500.css';
import '@fontsource/jetbrains-mono/600.css';
import '@fontsource/jetbrains-mono/700.css';

import './styles/tokens.css';
import './styles/endfield-projector.css';

import Reveal from 'reveal.js';

import { createCoverScene, createProblemScene } from './scenes/sceneCoverAndProblem.js';
import { createConceptScene, createStructureScene, createSolutionScene } from './scenes/sceneDiagrams.js';
import {
  createJavaInterfacesScene,
  createJavaConcreteScene,
  createJavaDemoScene,
  createRealWorldScene,
  createThanksScene,
} from './scenes/sceneCodeAndApps.js';
import { createProsConsScene } from './scenes/sceneProsCons.js';

const SCENE_FACTORIES = {
  cover: createCoverScene,
  problem: createProblemScene,
  concept: createConceptScene,
  structure: createStructureScene,
  'java-interfaces': createJavaInterfacesScene,
  'java-concrete': createJavaConcreteScene,
  'java-demo': createJavaDemoScene,
  realworld: createRealWorldScene,
  solution: createSolutionScene,
  proscons: createProsConsScene,
  thanks: createThanksScene,
};

const controllers = new Map();

function initControllers() {
  document.querySelectorAll('.reveal .slides section[data-scene]').forEach((section) => {
    const key = section.getAttribute('data-scene');
    const factory = SCENE_FACTORIES[key];
    if (!factory) return;
    const ctrl = factory(section);
    controllers.set(section, ctrl);

    const btn = section.querySelector('.js-replay');
    if (btn) {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        ctrl.replay();
      });
    }
  });
}

function getVisibleFragmentStep(section) {
  if (!section) return 0;
  return section.querySelectorAll('.anim-trigger.fragment.visible').length;
}

// Initialize Reveal.js — Clean slide transition (NO black overlay bar!), F11-safe centering
const deck = new Reveal({
  width: 1600,
  height: 900,
  margin: 0.04,
  minScale: 0.2,
  maxScale: 2.0,
  hash: true,
  history: true,
  controls: false,
  progress: true,
  slideNumber: 'c/t',
  center: true,
  transition: 'slide',
  transitionSpeed: 'default',
  backgroundTransition: 'none',
  keyboard: true,
  overview: true,
  touch: true,
});

initControllers();

// F11 Fullscreen / Resize Relayout Guard:
// Chrome animates toolbar/address bar asynchronously on F11 exit, so Reveal's
// single resize tick reads stale height and stays zoomed-in. Re-run deck.layout()
// across settled frames so the slide ALWAYS fits cleanly at 100% viewport.
let relayoutTimers = [];
function scheduleStableRelayout() {
  relayoutTimers.forEach((id) => window.clearTimeout(id));
  relayoutTimers = [];
  window.requestAnimationFrame(() => deck.layout());
  for (const ms of [120, 320, 600]) {
    relayoutTimers.push(window.setTimeout(() => deck.layout(), ms));
  }
}

window.addEventListener('resize', scheduleStableRelayout, { passive: true });
document.addEventListener('fullscreenchange', scheduleStableRelayout);
document.addEventListener('webkitfullscreenchange', scheduleStableRelayout);
if (window.visualViewport) {
  window.visualViewport.addEventListener('resize', scheduleStableRelayout, { passive: true });
}

void deck.initialize().then(() => {
  scheduleStableRelayout();
  const current = deck.getCurrentSlide();
  const ctrl = controllers.get(current);
  if (ctrl) {
    const step = getVisibleFragmentStep(current);
    if (step > 0) ctrl.setStep(step);
    else ctrl.enter();
  }
});

deck.on('slidechanged', (event) => {
  const prevCtrl = controllers.get(event.previousSlide);
  if (prevCtrl) prevCtrl.exit();

  const curCtrl = controllers.get(event.currentSlide);
  if (curCtrl) {
    const step = getVisibleFragmentStep(event.currentSlide);
    if (step > 0) curCtrl.setStep(step);
    else curCtrl.enter();
  }
});

deck.on('fragmentshown', () => {
  const cur = deck.getCurrentSlide();
  const ctrl = controllers.get(cur);
  if (ctrl) ctrl.setStep(getVisibleFragmentStep(cur));
});

deck.on('fragmenthidden', () => {
  const cur = deck.getCurrentSlide();
  const ctrl = controllers.get(cur);
  if (ctrl) ctrl.setStep(getVisibleFragmentStep(cur));
});

// Press R to replay active slide/step animation
window.addEventListener('keydown', (e) => {
  if (!e.ctrlKey && !e.metaKey && !e.altKey && (e.key === 'r' || e.key === 'R')) {
    const ctrl = controllers.get(deck.getCurrentSlide());
    if (ctrl) ctrl.replay();
  }
});
