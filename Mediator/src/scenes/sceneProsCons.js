import {
  SlideMotionPool,
  EF_SNAP,
  EF_MECH,
  EF_EASE,
  animate,
  drawStroke,
  hideStrokeInstant,
  travelAlongPath,
} from './helpers.js';

const TOPICS = [
  {
    id: 0,
    side: 'pro',
    title: 'Tách biệt & Điều khiển tập trung',
    en: '[+] DECOUPLING & CONTROL',
    short: 'Tách biệt & Tập trung',
    miniSvg: `<svg viewBox="0 0 220 100"><path d="M56,28 L110,50 L164,28 M56,72 L110,50 L164,72" stroke="#0B6E4F" stroke-width="2.5" stroke-dasharray="4 3" fill="none"/><rect x="94" y="34" width="32" height="32" fill="#2A2B30" stroke="#0B6E4F" stroke-width="2.5"/><circle cx="110" cy="54" r="3" fill="#00E676"/><rect x="38" y="14" width="34" height="28" fill="#2A2B30" stroke="#141414" stroke-width="2"/><rect x="148" y="14" width="34" height="28" fill="#2A2B30" stroke="#141414" stroke-width="2"/><rect x="38" y="58" width="34" height="28" fill="#2A2B30" stroke="#141414" stroke-width="2"/><rect x="148" y="58" width="34" height="28" fill="#2A2B30" stroke="#141414" stroke-width="2"/></svg>`,
  },
  {
    id: 1,
    side: 'pro',
    title: 'Dễ dàng mở rộng',
    en: '[+] ENHANCED EXTENSIBILITY',
    short: 'Dễ dàng mở rộng',
    miniSvg: `<svg viewBox="0 0 220 100"><path d="M110,18 L110,50 M56,34 L110,50 L164,34 M66,76 L110,50 L154,76" stroke="#0B6E4F" stroke-width="2.2" stroke-dasharray="4 3" fill="none"/><rect x="94" y="36" width="32" height="28" fill="#2A2B30" stroke="#0B6E4F" stroke-width="2.5"/><rect x="96" y="6" width="28" height="20" fill="#2A2B30" stroke="#141414" stroke-width="2"/><rect x="42" y="24" width="28" height="20" fill="#2A2B30" stroke="#141414" stroke-width="2"/><rect x="150" y="24" width="28" height="20" fill="#2A2B30" stroke="#141414" stroke-width="2"/><rect x="52" y="68" width="28" height="20" fill="#2A2B30" stroke="#767670" stroke-width="1.5" opacity="0.3"/><rect x="140" y="68" width="28" height="20" fill="#FFFA00" stroke="#141414" stroke-width="2"/></svg>`,
  },
  {
    id: 2,
    side: 'con',
    title: 'Độ phức tạp tăng thêm',
    en: '[!] COMPLEXITY',
    short: 'Độ phức tạp',
    miniSvg: `<svg viewBox="0 0 220 100"><path d="M56,22 C110,6 110,6 164,22 M36,49 C110,36 110,62 184,49 M36,74 C110,88 110,88 184,74" fill="none" stroke="#B3261E" stroke-width="2"/><rect x="24" y="14" width="66" height="15" fill="#FDECEC" stroke="#B3261E" stroke-width="2"/><rect x="130" y="14" width="66" height="15" fill="#FDECEC" stroke="#B3261E" stroke-width="2"/><rect x="18" y="42" width="76" height="14" fill="#FFF" stroke="#B3261E" stroke-width="1.8"/><rect x="126" y="42" width="76" height="14" fill="#FFF" stroke="#B3261E" stroke-width="1.8"/><rect x="18" y="66" width="76" height="14" fill="#FFF" stroke="#B3261E" stroke-width="1.8"/><rect x="126" y="66" width="76" height="14" fill="#FFF" stroke="#B3261E" stroke-width="1.8"/></svg>`,
  },
  {
    id: 3,
    side: 'con',
    title: 'Điểm lỗi duy nhất',
    en: '[!] SINGLE POINT OF FAILURE',
    short: 'Điểm lỗi duy nhất',
    miniSvg: `<svg viewBox="0 0 220 100"><path d="M110,18 L110,50 M56,36 L110,50 L164,36 M66,76 L110,50 L154,76" stroke="#B3261E" stroke-width="2" stroke-dasharray="3 3" fill="none"/><rect x="92" y="34" width="36" height="32" fill="#2A2B30" stroke="#B3261E" stroke-width="3"/><path d="M112,34 L104,50 L114,52 L106,66" fill="none" stroke="#FFFFFF" stroke-width="3"/><rect x="96" y="6" width="28" height="20" fill="#2A2B30"/><rect x="42" y="26" width="28" height="20" fill="#2A2B30"/><rect x="150" y="26" width="28" height="20" fill="#2A2B30"/><rect x="52" y="68" width="28" height="20" fill="#2A2B30"/><rect x="140" y="68" width="28" height="20" fill="#2A2B30"/></svg>`,
  },
  {
    id: 4,
    side: 'con',
    title: 'Hạn chế tính độc lập',
    en: '[!] LIMITED INDEPENDENCE',
    short: 'Hạn chế độc lập',
    miniSvg: `<svg viewBox="0 0 220 100"><path d="M66,76 L154,76" stroke="#0B6E4F" stroke-width="3.5" fill="none"/><path d="M66,76 L110,50 L154,76" stroke="#B3261E" stroke-width="1.8" stroke-dasharray="3 3" fill="none" opacity="0.4"/><rect x="94" y="36" width="32" height="28" fill="#2A2B30" opacity="0.25"/><rect x="52" y="64" width="30" height="24" fill="#2A2B30" stroke="#141414" stroke-width="2"/><rect x="138" y="64" width="30" height="24" fill="#2A2B30" stroke="#141414" stroke-width="2"/></svg>`,
  },
  {
    id: 5,
    side: 'con',
    title: 'Chi phí hiệu năng',
    en: '[!] PERFORMANCE OVERHEAD',
    short: 'Chi phí hiệu năng',
    miniSvg: `<svg viewBox="0 0 220 100"><path d="M148,26 L148,74" stroke="#0B6E4F" stroke-width="3.5"/><path d="M148,26 C110,36 110,64 148,74" fill="none" stroke="#B3261E" stroke-width="2.5"/><rect x="78" y="36" width="28" height="28" fill="#2A2B30" stroke="#0B6E4F" stroke-width="2"/><rect x="134" y="14" width="28" height="20" fill="#2A2B30"/><rect x="134" y="66" width="28" height="20" fill="#2A2B30"/><text x="188" y="42" text-anchor="middle" font-size="11" font-weight="800" fill="#0B6E4F" font-family="Saira, sans-serif">50ms</text><text x="188" y="68" text-anchor="middle" font-size="11" font-weight="800" fill="#B3261E" font-family="Saira, sans-serif">75ms</text></svg>`,
  },
];

/* Reusable crisp vector Smart Home device icons inside an 88x82 dark tactical tile */
function deviceTile(id, x, y, type, opacity = 1) {
  let inner = '';
  if (type === 'ac') {
    inner = `<rect x="-28" y="-22" width="56" height="26" fill="none" stroke="#FFFFFF" stroke-width="3"/>
      <line x1="-22" y1="-10" x2="22" y2="-10" stroke="#FFFFFF" stroke-width="2.5"/>
      <path d="M -14,12 Q -17,19 -11,24 M 0,12 Q -3,19 3,24 M 14,12 Q 11,19 17,24" fill="none" stroke="#38BDF8" stroke-width="2.8"/>`;
  } else if (type === 'light') {
    inner = `<path d="M 0,-25 L 0,-30 M -14,-19 L -18,-23 M 14,-19 L 18,-23 M -20,-6 L -26,-6 M 20,-6 L 26,-6" stroke="#FFFA00" stroke-width="2.6" stroke-linecap="square"/>
      <path d="M -11.5,2 A 15,15 0 1,1 11.5,2 C 9,5.5 7.5,9 7.5,14 L -7.5,14 C -7.5,9 -9,5.5 -11.5,2 Z" fill="#FFFA00" fill-opacity="0.16" stroke="#FFFFFF" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M -3,14 L -3.5,-2 L 0,-6 L 3.5,-2 L 3,14" fill="none" stroke="#FFFA00" stroke-width="2"/>
      <rect x="-7" y="14" width="14" height="10" fill="#3A3A3A" stroke="#FFFFFF" stroke-width="2.4"/>
      <line x1="-7" y1="19" x2="7" y2="19" stroke="#FFFFFF" stroke-width="2"/>
      <polygon points="-4,24 -2.5,28 2.5,28 4,24" fill="#FFFFFF"/>`;
  } else if (type === 'heat') {
    inner = `<polygon points="0,-26 -28,-2 -22,-2 -22,22 22,22 22,-2 28,-2" fill="none" stroke="#FFFFFF" stroke-width="3"/>
      <circle cx="0" cy="8" r="7.5" fill="none" stroke="#FFB31F" stroke-width="3"/>`;
  } else if (type === 'cam') {
    inner = `<rect x="-22" y="-11" width="38" height="20" fill="none" stroke="#FFFFFF" stroke-width="3" transform="rotate(-18)"/>
      <circle cx="-20" cy="-13" r="5" fill="#FF3B30"/>
      <path d="M 8,6 L 20,22 L 30,22" fill="none" stroke="#FFFFFF" stroke-width="3"/>`;
  } else if (type === 'tv') {
    inner = `<rect x="-26" y="-20" width="52" height="32" fill="none" stroke="#FFFFFF" stroke-width="3"/>
      <line x1="-12" y1="20" x2="12" y2="20" stroke="#FFFFFF" stroke-width="3"/>
      <line x1="0" y1="12" x2="0" y2="20" stroke="#FFFFFF" stroke-width="3"/>`;
  } else if (type === 'hub') {
    inner = `<path d="M -24,-6 A 34,34 0 0,1 24,-6" fill="none" stroke="#00E676" stroke-width="3.8"/>
      <path d="M -15,4 A 21,21 0 0,1 15,4" fill="none" stroke="#00E676" stroke-width="3.8"/>
      <circle cx="0" cy="18" r="4.5" fill="#00E676"/>`;
  }
  return `<g id="${id}" transform="translate(${x}, ${y})" opacity="${opacity}">
    <rect x="-44" y="-40" width="88" height="80" fill="#2A2B30" stroke="#141414" stroke-width="3.5"/>
    <rect x="-38" y="-34" width="76" height="68" fill="none" stroke="#767670" stroke-width="1.6"/>
    ${inner}
  </g>`;
}

/* ==========================================================================
   TOPIC 0 — TÁCH BIỆT & ĐIỀU KHIỂN TẬP TRUNG (Video 02:12–02:25)
   ========================================================================== */
function buildTopic0(host, pool) {
  host.innerHTML = `
  <svg viewBox="0 0 860 440">
    <g data-layer="2-paths">
      <g id="t0-mesh" opacity="0">
        <path class="t0-m" d="M 270,118 L 590,118" stroke="#B3261E" stroke-width="4" stroke-dasharray="8 8" fill="none"/>
        <path class="t0-m" d="M 270,322 L 590,322" stroke="#B3261E" stroke-width="4" stroke-dasharray="8 8" fill="none"/>
        <path class="t0-m" d="M 270,118 L 270,322" stroke="#B3261E" stroke-width="4" stroke-dasharray="8 8" fill="none"/>
        <path class="t0-m" d="M 590,118 L 590,322" stroke="#B3261E" stroke-width="4" stroke-dasharray="8 8" fill="none"/>
        <path class="t0-m" d="M 270,118 L 590,322" stroke="#B3261E" stroke-width="4" stroke-dasharray="8 8" fill="none"/>
        <path class="t0-m" d="M 270,322 L 590,118" stroke="#B3261E" stroke-width="4" stroke-dasharray="8 8" fill="none"/>
      </g>

      <g id="t0-spokes" opacity="0">
        <path class="t0-s" d="M 270,118 L 430,220" stroke="#0B6E4F" stroke-width="4.5" stroke-dasharray="8 7" fill="none"/>
        <path class="t0-s" d="M 590,118 L 430,220" stroke="#0B6E4F" stroke-width="4.5" stroke-dasharray="8 7" fill="none"/>
        <path class="t0-s" d="M 270,322 L 430,220" stroke="#0B6E4F" stroke-width="4.5" stroke-dasharray="8 7" fill="none"/>
        <path class="t0-s" d="M 590,322 L 430,220" stroke="#0B6E4F" stroke-width="4.5" stroke-dasharray="8 7" fill="none"/>
      </g>
    </g>

    <g data-layer="4-nodes">
      ${deviceTile('t0-d1', 270, 118, 'ac')}
      ${deviceTile('t0-d2', 590, 118, 'light')}
      ${deviceTile('t0-d3', 270, 322, 'heat')}
      ${deviceTile('t0-d4', 590, 322, 'cam')}
      ${deviceTile('t0-hub', 430, 220, 'hub', 0)}
    </g>
  </svg>`;

  const mesh = host.querySelector('#t0-mesh');
  const meshLines = Array.from(host.querySelectorAll('.t0-m'));
  const spokes = host.querySelector('#t0-spokes');
  const spokeLines = Array.from(host.querySelectorAll('.t0-s'));
  const hub = host.querySelector('#t0-hub');

  function runCycle() {
    mesh.style.opacity = '1';
    spokes.style.opacity = '0';
    hub.style.opacity = '0';
    drawStroke(pool, meshLines, { duration: 1200, ease: EF_MECH });

    pool.delay(() => {
      pool.track(animate(mesh, { opacity: [1, 0], duration: 680, ease: EF_MECH }));
      pool.track(animate(hub, { opacity: [0, 1], duration: 760, delay: 380, ease: EF_SNAP }));
      pool.delay(() => {
        spokes.style.opacity = '1';
        drawStroke(pool, spokeLines, { duration: 1100, ease: EF_MECH });
      }, 760);
    }, 2800);

    pool.delay(runCycle, 7600);
  }
  runCycle();
}

/* ==========================================================================
   TOPIC 1 — DỄ DÀNG MỞ RỘNG (Video 02:26–02:35)
   ========================================================================== */
function buildTopic1(host, pool) {
  host.innerHTML = `
  <svg viewBox="0 0 860 440">
    <g data-layer="2-paths">
      <path d="M 430,84 L 430,224" stroke="#0B6E4F" stroke-width="4.2" stroke-dasharray="8 7" fill="none"/>
      <path d="M 228,162 L 430,224" stroke="#0B6E4F" stroke-width="4.2" stroke-dasharray="8 7" fill="none"/>
      <path d="M 632,162 L 430,224" stroke="#0B6E4F" stroke-width="4.2" stroke-dasharray="8 7" fill="none"/>
      <path id="t1-l-cam" d="M 284,344 L 430,224" stroke="#0B6E4F" stroke-width="4.2" stroke-dasharray="8 7" fill="none"/>
      <path id="t1-l-tv" d="M 576,344 L 430,224" stroke="#0B6E4F" stroke-width="4.2" stroke-dasharray="8 7" fill="none" opacity="0"/>
    </g>

    <g data-layer="4-nodes">
      ${deviceTile('t1-ac', 430, 84, 'ac')}
      ${deviceTile('t1-heat', 228, 162, 'heat')}
      ${deviceTile('t1-light', 632, 162, 'light')}
      ${deviceTile('t1-cam', 284, 344, 'cam')}
      ${deviceTile('t1-tv', 576, 344, 'tv', 0)}
      ${deviceTile('t1-hub', 430, 224, 'hub')}
    </g>
  </svg>`;

  const tv = host.querySelector('#t1-tv');
  const lTv = host.querySelector('#t1-l-tv');
  const cam = [host.querySelector('#t1-cam'), host.querySelector('#t1-l-cam')];

  function runCycle() {
    tv.style.opacity = '0';
    hideStrokeInstant(lTv);
    cam.forEach((el) => (el.style.opacity = '1'));

    // Add Smart TV seamlessly via 1 link to Hub
    pool.delay(() => {
      pool.track(animate(tv, { opacity: [0, 1], duration: 720, ease: EF_SNAP }));
      drawStroke(pool, lTv, { duration: 740, delay: 200, ease: EF_MECH });
    }, 1200);

    // Detach / fade Camera without disturbing any other device
    pool.delay(() => {
      pool.track(animate(cam, { opacity: [1, 0.2], duration: 760, ease: EF_MECH }));
    }, 3400);

    // Re-attach Camera
    pool.delay(() => {
      pool.track(animate(cam, { opacity: [0.2, 1], duration: 720, ease: EF_SNAP }));
    }, 5600);

    pool.delay(runCycle, 7600);
  }
  runCycle();
}

/* ==========================================================================
   TOPIC 2 — ĐỘ PHỨC TẠP TĂNG THÊM (Video 02:37–02:45)
   Starts BLACK (Mediator + ConcreteMediator1 + Component + ConcreteComponent1)
   -> Adds ConcreteMediator 2/3 & ConcreteComponent 2/3 -> Turns RED with tangled web!
   ========================================================================== */
function buildTopic2(host, pool) {
  host.innerHTML = `
  <svg viewBox="0 0 860 440">
    <g data-layer="2-paths">
      <!-- Upward inheritance arrows -->
      <path id="t2-i-m1" class="t2-line" d="M 225,180 L 225,122" stroke="#141414" stroke-width="3"/>
      <polygon class="t2-head" fill="#84847E" stroke="#141414" stroke-width="2" points="218,124 225,110 232,124"/>

      <path id="t2-i-c1" class="t2-line" d="M 635,180 L 635,122" stroke="#141414" stroke-width="3"/>
      <polygon class="t2-head" fill="#84847E" stroke="#141414" stroke-width="2" points="628,124 635,110 642,124"/>

      <!-- Tangled Red Cross-Reference Web (hidden until Stage 2!) -->
      <g id="t2-web" opacity="0">
        <path class="t2-w" d="M 225,52 C 330,12 530,12 635,52" fill="none" stroke="#B3261E" stroke-width="3"/>
        <path class="t2-w" d="M 368,204 L 492,204" fill="none" stroke="#B3261E" stroke-width="3"/>
        <path class="t2-w" d="M 368,288 C 430,248 430,248 492,204" fill="none" stroke="#B3261E" stroke-width="3"/>
        <path class="t2-w" d="M 368,204 C 430,288 430,288 492,372" fill="none" stroke="#B3261E" stroke-width="3"/>
        <path class="t2-w" d="M 368,372 L 492,288" fill="none" stroke="#B3261E" stroke-width="3"/>
        <path class="t2-w" d="M 82,288 C 42,210 42,130 120,82" fill="none" stroke="#B3261E" stroke-width="3"/>
        <path class="t2-w" d="M 82,372 C 20,270 20,110 120,76" fill="none" stroke="#B3261E" stroke-width="3"/>
        <path class="t2-w" d="M 778,288 C 818,210 818,130 740,82" fill="none" stroke="#B3261E" stroke-width="3"/>
        <path class="t2-w" d="M 778,372 C 840,270 840,110 740,76" fill="none" stroke="#B3261E" stroke-width="3"/>
      </g>
    </g>

    <g data-layer="4-nodes">
      <!-- Top Interfaces -->
      <rect class="t2-box" x="120" y="52" width="210" height="58" fill="#FFFFFF" stroke="#141414" stroke-width="3"/>
      <rect x="132" y="42" width="86" height="18" fill="#FFFFFF"/>
      <text x="137" y="55" class="uml-stereotype" style="font-size:11px; letter-spacing:0.08em;">INTERFACE</text>
      <text x="225" y="90" text-anchor="middle" class="uml-title" style="font-size:21px;">Mediator</text>

      <rect class="t2-box" x="530" y="52" width="210" height="58" fill="#FFFFFF" stroke="#141414" stroke-width="3"/>
      <rect x="542" y="42" width="86" height="18" fill="#FFFFFF"/>
      <text x="547" y="55" class="uml-stereotype" style="font-size:11px; letter-spacing:0.08em;">INTERFACE</text>
      <text x="635" y="90" text-anchor="middle" class="uml-title" style="font-size:21px;">Component</text>

      <!-- Row 1 Concrete -->
      <rect class="t2-box" x="82" y="180" width="286" height="54" fill="#FFFFFF" stroke="#141414" stroke-width="3"/>
      <text x="225" y="213" text-anchor="middle" class="uml-title" style="font-size:18px;">ConcreteMediator1</text>

      <rect class="t2-box" x="492" y="180" width="286" height="54" fill="#FFFFFF" stroke="#141414" stroke-width="3"/>
      <text x="635" y="213" text-anchor="middle" class="uml-title" style="font-size:18px;">ConcreteComponent1</text>

      <!-- Row 2 & 3 Concrete (added in Stage 2!) -->
      <g id="t2-extra" opacity="0">
        <rect class="t2-box" x="82" y="262" width="286" height="54" fill="#FFFFFF" stroke="#B3261E" stroke-width="3"/>
        <text x="225" y="295" text-anchor="middle" class="uml-title" style="font-size:18px;">ConcreteMediator2</text>

        <rect class="t2-box" x="492" y="262" width="286" height="54" fill="#FFFFFF" stroke="#B3261E" stroke-width="3"/>
        <text x="635" y="295" text-anchor="middle" class="uml-title" style="font-size:18px;">ConcreteComponent2</text>

        <rect class="t2-box" x="82" y="344" width="286" height="54" fill="#FFFFFF" stroke="#B3261E" stroke-width="3"/>
        <text x="225" y="377" text-anchor="middle" class="uml-title" style="font-size:18px;">ConcreteMediator3</text>

        <rect class="t2-box" x="492" y="344" width="286" height="54" fill="#FFFFFF" stroke="#B3261E" stroke-width="3"/>
        <text x="635" y="377" text-anchor="middle" class="uml-title" style="font-size:18px;">ConcreteComponent3</text>
      </g>
    </g>
  </svg>`;

  const boxes = Array.from(host.querySelectorAll('.t2-box'));
  const lines = Array.from(host.querySelectorAll('.t2-line'));
  const heads = Array.from(host.querySelectorAll('.t2-head'));
  const extra = host.querySelector('#t2-extra');
  const web = host.querySelector('#t2-web');
  const webLines = Array.from(host.querySelectorAll('.t2-w'));

  // Stage 1: Clean black initial classes -> Stage 2: Smoothly transition to RED & expand tangled web!
  pool.delay(() => {
    pool.track(animate([...boxes, ...lines], { stroke: '#B3261E', duration: 480, ease: EF_MECH }));
    pool.track(animate(heads, { fill: '#B3261E', stroke: '#B3261E', duration: 480, ease: EF_MECH }));
    pool.track(animate(extra, { opacity: [0, 1], translateY: [14, 0], duration: 720, ease: EF_SNAP }));
    pool.delay(() => {
      web.style.opacity = '1';
      drawStroke(pool, webLines, { duration: 1150, ease: EF_MECH });
    }, 520);
  }, 1500);
}

/* ==========================================================================
   TOPIC 3 — ĐIỂM LỖI DUY NHẤT / NGHẼN CỔ CHAI (Video 02:46–02:54)
   ========================================================================== */
function buildTopic3(host, pool) {
  host.innerHTML = `
  <svg viewBox="0 0 860 440">
    <g data-layer="2-paths">
      <path id="t3-l1" class="t3-sp" d="M 430,84 L 430,224" stroke="#0B6E4F" stroke-width="4.5" stroke-dasharray="8 7" fill="none"/>
      <path id="t3-l2" class="t3-sp" d="M 228,162 L 430,224" stroke="#0B6E4F" stroke-width="4.5" stroke-dasharray="8 7" fill="none"/>
      <path id="t3-l3" class="t3-sp" d="M 632,162 L 430,224" stroke="#0B6E4F" stroke-width="4.5" stroke-dasharray="8 7" fill="none"/>
      <path id="t3-l4" class="t3-sp" d="M 284,344 L 430,224" stroke="#0B6E4F" stroke-width="4.5" stroke-dasharray="8 7" fill="none"/>
      <path id="t3-l5" class="t3-sp" d="M 576,344 L 430,224" stroke="#0B6E4F" stroke-width="4.5" stroke-dasharray="8 7" fill="none"/>
    </g>

    <g data-layer="3-packets">
      <circle id="t3-d1" r="8" fill="#B3261E" opacity="0"/>
      <circle id="t3-d2" r="8" fill="#B3261E" opacity="0"/>
      <circle id="t3-d3" r="8" fill="#B3261E" opacity="0"/>
    </g>

    <g data-layer="4-nodes">
      ${deviceTile('t3-ac', 430, 84, 'ac')}
      ${deviceTile('t3-heat', 228, 162, 'heat')}
      ${deviceTile('t3-light', 632, 162, 'light')}
      ${deviceTile('t3-cam', 284, 344, 'cam')}
      ${deviceTile('t3-tv', 576, 344, 'tv')}
      ${deviceTile('t3-hub', 430, 224, 'hub')}

      <!-- Jagged failure crack over central Hub -->
      <g id="t3-crack" transform="translate(430, 224)" opacity="0">
        <rect x="-46" y="-42" width="92" height="84" fill="#2A2B30" stroke="#B3261E" stroke-width="5"/>
        <path d="M 6,-42 L -14,2 L 10,6 L -12,42" fill="none" stroke="#FFFFFF" stroke-width="6.5" stroke-linecap="square"/>
        <path d="M 6,-42 L -14,2 L 10,6 L -12,42" fill="none" stroke="#B3261E" stroke-width="2.5" stroke-linecap="square"/>
      </g>
    </g>

    <rect id="t3-bar-bg" x="70" y="396" width="720" height="36" fill="#FDECEC" stroke="#B3261E" stroke-width="2.5" opacity="0"/>
    <text id="t3-bar-txt" x="430" y="420" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="16.5" font-weight="800" fill="#B3261E" opacity="0">Mediator hỏng → toàn bộ hệ thống ngừng kết nối!</text>
  </svg>`;

  const spokes = Array.from(host.querySelectorAll('.t3-sp'));
  const crack = host.querySelector('#t3-crack');
  const barBg = host.querySelector('#t3-bar-bg');
  const barTxt = host.querySelector('#t3-bar-txt');
  const d1 = host.querySelector('#t3-d1');
  const d2 = host.querySelector('#t3-d2');
  const d3 = host.querySelector('#t3-d3');

  function runCycle() {
    crack.style.opacity = '0';
    barBg.style.opacity = '0';
    barTxt.style.opacity = '0';
    spokes.forEach((s) => {
      s.style.stroke = '';
      s.setAttribute('stroke', '#0B6E4F');
    });

    // Phase 1: Hub cracks -> Single Point of Failure!
    pool.delay(() => {
      pool.track(animate(spokes, { stroke: '#B3261E', duration: 420, ease: EF_MECH }));
      pool.track(animate(crack, { opacity: [0, 1], duration: 420, ease: EF_SNAP }));
      barTxt.textContent = 'Single Point of Failure: Mediator lỗi → toàn hệ thống tê liệt';
      pool.track(animate([barBg, barTxt], { opacity: [0, 1], duration: 480, ease: EF_SNAP }));
    }, 1300);

    // Phase 2: Bottleneck congestion (all devices flooding Mediator!)
    pool.delay(() => {
      crack.style.opacity = '0';
      barTxt.textContent = 'Performance Bottleneck: Mọi tín hiệu đều nghẽn tại trung tâm';
      travelAlongPath(pool, d1, host.querySelector('#t3-l1'), { duration: 1500, hideOnEnd: true });
      travelAlongPath(pool, d2, host.querySelector('#t3-l2'), { duration: 1500, delay: 180, hideOnEnd: true });
      travelAlongPath(pool, d3, host.querySelector('#t3-l3'), { duration: 1500, delay: 340, hideOnEnd: true });
    }, 4200);

    pool.delay(runCycle, 7000);
  }
  runCycle();
}

/* ==========================================================================
   TOPIC 4 — HẠN CHẾ TÍNH ĐỘC LẬP (Video 02:55–03:04)
   ========================================================================== */
function buildTopic4(host, pool) {
  host.innerHTML = `
  <svg viewBox="0 0 860 440">
    <g data-layer="2-paths">
      <g id="t4-hub-spokes">
        <path d="M 430,84 L 430,220" stroke="#767670" stroke-width="3.5" stroke-dasharray="7 7" fill="none"/>
        <path d="M 228,160 L 430,220" stroke="#767670" stroke-width="3.5" stroke-dasharray="7 7" fill="none"/>
        <path d="M 632,160 L 430,220" stroke="#767670" stroke-width="3.5" stroke-dasharray="7 7" fill="none"/>
        <path id="t4-detour" d="M 284,334 L 430,220 L 576,334" stroke="#B3261E" stroke-width="4.5" stroke-dasharray="8 6" fill="none"/>
      </g>
      <!-- Direct green shortcut Camera <-> TV -->
      <path id="t4-direct" d="M 284,334 L 576,334" stroke="#0B6E4F" stroke-width="5.5" fill="none" opacity="0"/>
    </g>

    <g data-layer="3-packets">
      <circle id="t4-p-red" r="9" fill="#B3261E" stroke="#141414" stroke-width="2" opacity="0"/>
      <circle id="t4-p-green" r="9" fill="#0B6E4F" stroke="#141414" stroke-width="2" opacity="0"/>
    </g>

    <g data-layer="4-nodes">
      ${deviceTile('t4-ac', 430, 84, 'ac')}
      ${deviceTile('t4-heat', 228, 160, 'heat')}
      ${deviceTile('t4-light', 632, 160, 'light')}
      ${deviceTile('t4-cam', 284, 334, 'cam')}
      ${deviceTile('t4-tv', 576, 334, 'tv')}
      ${deviceTile('t4-hub', 430, 220, 'hub')}
    </g>

    <text id="t4-note" x="430" y="418" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="18" font-weight="800" fill="#0B6E4F" opacity="0">
      straight communication may be more effective
    </text>
  </svg>`;

  const hubSpokes = host.querySelector('#t4-hub-spokes');
  const hub = host.querySelector('#t4-hub');
  const detour = host.querySelector('#t4-detour');
  const direct = host.querySelector('#t4-direct');
  const pRed = host.querySelector('#t4-p-red');
  const pGreen = host.querySelector('#t4-p-green');
  const note = host.querySelector('#t4-note');

  function runCycle() {
    hubSpokes.style.opacity = '1';
    hub.style.opacity = '1';
    hideStrokeInstant(direct);
    note.style.opacity = '0';

    // Forced red detour Camera -> Hub -> TV
    travelAlongPath(pool, pRed, detour, {
      duration: 2100,
      ease: EF_MECH,
      hideOnEnd: true,
      onArrive: () => {
        // Fade out Hub & reveal direct green communication Camera <-> TV!
        pool.track(animate([hub, hubSpokes], { opacity: [1, 0.18], duration: 680, ease: EF_MECH }));
        drawStroke(pool, direct, { duration: 760, delay: 200, ease: EF_SNAP });
        pool.track(animate(note, { opacity: [0, 1], duration: 540, delay: 420, ease: EF_SNAP }));
        travelAlongPath(pool, pGreen, direct, { duration: 1150, delay: 780, ease: EF_EASE, hideOnEnd: true });
        pool.delay(runCycle, 3400);
      },
    });
  }
  runCycle();
}

/* ==========================================================================
   TOPIC 5 — CHI PHÍ HIỆU NĂNG: ~50ms DIRECT vs ~75ms MEDIATOR (Video 03:05–03:14)
   ========================================================================== */
function buildTopic5(host, pool) {
  host.innerHTML = `
  <svg viewBox="0 0 860 440">
    <g data-layer="2-paths">
      <path d="M 380,86 L 380,222 M 192,162 L 380,222 M 242,340 L 380,222" stroke="#767670" stroke-width="3.2" stroke-dasharray="6 6" fill="none"/>
      <!-- Red Mediator detour: Light -> Hub -> TV (~75ms) -->
      <path id="t5-p-med" d="M 555,152 L 380,222 L 555,332" stroke="#B3261E" stroke-width="4.5" fill="none"/>
      <!-- Green Direct line: Light -> TV (~50ms) -->
      <path id="t5-p-dir" d="M 555,152 L 555,332" stroke="#0B6E4F" stroke-width="5" fill="none"/>
    </g>

    <g data-layer="3-packets">
      <circle id="t5-dot-dir" r="9.5" fill="#0B6E4F" stroke="#141414" stroke-width="2.5" opacity="0"/>
      <circle id="t5-dot-med" r="9.5" fill="#B3261E" stroke="#141414" stroke-width="2.5" opacity="0"/>
    </g>

    <g data-layer="4-nodes">
      ${deviceTile('t5-ac', 380, 86, 'ac')}
      ${deviceTile('t5-heat', 192, 162, 'heat')}
      ${deviceTile('t5-cam', 242, 340, 'cam')}
      ${deviceTile('t5-hub', 380, 222, 'hub')}
      ${deviceTile('t5-light', 555, 152, 'light')}
      ${deviceTile('t5-tv', 555, 332, 'tv')}
    </g>

    <!-- Crisp Latency Comparison Readout (right side, matches Video 03:11!) -->
    <g id="t5-metrics" transform="translate(722, 198)">
      <rect x="-102" y="-56" width="204" height="68" fill="#E9F7F1" stroke="#0B6E4F" stroke-width="3"/>
      <text x="0" y="-30" text-anchor="middle" font-family="Saira, sans-serif" font-size="16" font-weight="800" fill="#0B6E4F">STRAIGHT</text>
      <text x="0" y="0" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="24" font-weight="800" fill="#0B6E4F">~50 ms</text>

      <rect x="-102" y="28" width="204" height="68" fill="#FDECEC" stroke="#B3261E" stroke-width="3"/>
      <text x="0" y="54" text-anchor="middle" font-family="Saira, sans-serif" font-size="16" font-weight="800" fill="#B3261E">WITH MEDIATOR</text>
      <text x="0" y="84" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="24" font-weight="800" fill="#B3261E">~75 ms</text>
    </g>
  </svg>`;

  const pDir = host.querySelector('#t5-p-dir');
  const pMed = host.querySelector('#t5-p-med');
  const dotDir = host.querySelector('#t5-dot-dir');
  const dotMed = host.querySelector('#t5-dot-med');

  function runRace() {
    travelAlongPath(pool, dotDir, pDir, { duration: 1850, ease: 'linear', hideOnEnd: true });
    travelAlongPath(pool, dotMed, pMed, { duration: 2850, ease: 'linear', hideOnEnd: true });
    pool.delay(runRace, 3900);
  }
  pool.delay(runRace, 450);
}

const BUILDERS = [buildTopic0, buildTopic1, buildTopic2, buildTopic3, buildTopic4, buildTopic5];

/* ==========================================================================
   SLIDE 09 CONTROLLER — 2 PROS + 4 CONS DOCK + TRUE CARD-ZOOM FLIP
   ========================================================================== */
export function createProsConsScene(slideEl) {
  const stagePool = new SlideMotionPool();
  const flyPool = new SlideMotionPool();

  const layout = slideEl.querySelector('#pc-layout');
  const mainCard = slideEl.querySelector('#pc-main-card');
  const titleEl = slideEl.querySelector('#pc-title');
  const enBadge = slideEl.querySelector('#pc-en-badge');
  const svgHost = slideEl.querySelector('#pc-svg-host');
  const flyer = slideEl.querySelector('#pc-flyer');
  const proCnt = slideEl.querySelector('#pc-pro-cnt');
  const conCnt = slideEl.querySelector('#pc-con-cnt');

  const slots = TOPICS.map((t) => slideEl.querySelector(`#pc-slot-${t.id}`));

  let activeIdx = 0;
  let prevStep = 0;
  let isSlideActive = false;

  function hideFlyer() {
    flyPool.clear();
    if (!flyer) return;
    flyer.style.opacity = '0';
    flyer.style.visibility = 'hidden';
    flyer.style.transform = 'none';
    flyer.innerHTML = '';
    slots.forEach((s) => {
      if (s) s.style.opacity = '';
    });
  }

  function renderDockSlots(highestDockedIdx, selectedIdx) {
    let pros = 0;
    let cons = 0;
    TOPICS.forEach((t, i) => {
      const slot = slots[i];
      const isFilled = i <= highestDockedIdx;
      slot.classList.toggle('is-filled', isFilled);
      slot.classList.toggle('is-selected', i === selectedIdx && isFilled);
      const localNum = t.side === 'pro' ? i + 1 : i - 1;
      if (isFilled) {
        if (t.side === 'pro') pros++;
        else cons++;
        slot.innerHTML = `
          <div class="dock-card-sub">${t.side === 'pro' ? '[+] ƯU ĐIỂM' : '[!] NHƯỢC ĐIỂM'} 0${localNum}</div>
          <div class="dock-card-title">${t.short}</div>
          <div class="dock-mini-svg">${t.miniSvg}</div>
        `;
      } else {
        slot.innerHTML = `<span class="dock-slot-empty">0${localNum} // CHỜ</span>`;
      }
    });
    proCnt.textContent = `${pros}/2`;
    conCnt.textContent = `${cons}/4`;
  }

  function animateCardZoomToDock(fromTopicIdx, snapshotHtml) {
    const slot = slots[fromTopicIdx];
    if (!slot || !mainCard || !layout || !flyer) return;

    hideFlyer();

    const layoutRect = layout.getBoundingClientRect();
    const srcRect = mainCard.getBoundingClientRect();
    const dstRect = slot.getBoundingClientRect();
    if (!layoutRect.width || !srcRect.width || !dstRect.width) return;

    const scaleX = layout.offsetWidth / layoutRect.width;
    const scaleY = layout.offsetHeight / layoutRect.height;

    const x0 = (srcRect.left - layoutRect.left) * scaleX;
    const y0 = (srcRect.top - layoutRect.top) * scaleY;
    const w0 = srcRect.width * scaleX;
    const h0 = srcRect.height * scaleY;

    const x1 = (dstRect.left - layoutRect.left) * scaleX;
    const y1 = (dstRect.top - layoutRect.top) * scaleY;
    const w1 = dstRect.width * scaleX;
    const h1 = dstRect.height * scaleY;

    flyer.innerHTML = snapshotHtml.replace(/\sid="[^"]*"/g, '');
    flyer.style.left = `${x0}px`;
    flyer.style.top = `${y0}px`;
    flyer.style.width = `${w0}px`;
    flyer.style.height = `${h0}px`;
    flyer.style.transformOrigin = '0 0';
    flyer.style.transform = 'none';
    flyer.style.visibility = 'visible';
    flyer.style.opacity = '1';

    slot.style.opacity = '0.15';

    const dx = x1 - x0;
    const dy = y1 - y0;
    const sx = w1 / w0;
    const sy = h1 / h0;

    flyPool.track(
      animate(flyer, {
        translateX: [0, dx],
        translateY: [0, dy],
        scaleX: [1, sx],
        scaleY: [1, sy],
        opacity: [1, 1, 0],
        duration: 720,
        ease: EF_MECH,
        onComplete: () => {
          slot.style.opacity = '';
          hideFlyer();
        },
      })
    );
  }

  function showTopic(idx, withDockFrom = null) {
    const snapshotHtml =
      withDockFrom !== null && withDockFrom >= 0 && withDockFrom < idx && mainCard
        ? mainCard.innerHTML
        : null;

    stagePool.clear();
    if (!snapshotHtml) hideFlyer();

    activeIdx = idx;
    const t = TOPICS[idx];

    const highestDock = idx === TOPICS.length - 1 ? TOPICS.length - 1 : idx - 1;
    renderDockSlots(highestDock, idx === TOPICS.length - 1 ? 5 : -1);

    if (snapshotHtml) {
      animateCardZoomToDock(withDockFrom, snapshotHtml);
    }

    titleEl.textContent = t.title;
    enBadge.textContent = t.en;
    enBadge.className = `stage-card-en ${t.side === 'pro' ? 'is-pro' : 'is-con'}`;

    BUILDERS[idx](svgHost, stagePool);

    stagePool.track(
      animate(mainCard, {
        opacity: [0.25, 1],
        scale: [0.96, 1],
        duration: 500,
        delay: snapshotHtml ? 120 : 0,
        ease: EF_SNAP,
      })
    );
  }

  slots.forEach((slot, i) => {
    slot.addEventListener('click', () => {
      if (!slot.classList.contains('is-filled')) return;
      hideFlyer();
      stagePool.clear();
      const t = TOPICS[i];
      titleEl.textContent = t.title;
      enBadge.textContent = t.en;
      enBadge.className = `stage-card-en ${t.side === 'pro' ? 'is-pro' : 'is-con'}`;
      slots.forEach((s, j) => s.classList.toggle('is-selected', j === i));
      BUILDERS[i](svgHost, stagePool);
    });
  });

  return {
    enter: () => {
      isSlideActive = true;
      prevStep = 0;
      hideFlyer();
      showTopic(0, null);
    },
    exit: () => {
      isSlideActive = false;
      stagePool.clear();
      hideFlyer();
    },
    setStep: (step) => {
      if (!isSlideActive) {
        isSlideActive = true;
        prevStep = step;
        hideFlyer();
        showTopic(step, null);
        return;
      }
      const from = step > prevStep ? prevStep : null;
      prevStep = step;
      showTopic(step, from);
    },
    replay: () => {
      hideFlyer();
      showTopic(activeIdx, null);
    },
  };
}
