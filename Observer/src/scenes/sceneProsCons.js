import {
  SlideMotionPool,
  EF_SNAP,
  EF_MECH,
  EF_EASE,
  animate,
  drawStroke,
  hideStrokeInstant,
  travelAlongPath,
  pulseBox,
} from './helpers.js';

const TOPICS = [
  {
    id: 0,
    side: 'pro',
    title: 'Cập nhật động',
    en: '[+] DYNAMIC UPDATES',
    short: 'Cập nhật động',
    miniSvg: `<svg viewBox="0 0 220 100"><path d="M41,54 V32 M110,68 V32 M179,54 V32" stroke="#141414" stroke-width="2"/><rect x="35" y="10" width="150" height="22" fill="#FFF" stroke="#141414" stroke-width="2.5"/><text x="110" y="25" text-anchor="middle" font-size="11" font-weight="800" font-family="Saira, sans-serif">Publisher</text><rect x="12" y="54" width="58" height="20" fill="#FFF" stroke="#141414" stroke-width="2"/><rect x="81" y="68" width="58" height="20" fill="#FFF" stroke="#767670" stroke-width="2" opacity="0.4"/><rect x="150" y="54" width="58" height="20" fill="#FFF" stroke="#141414" stroke-width="2"/></svg>`,
  },
  {
    id: 1,
    side: 'pro',
    title: 'Giao tiếp hiệu quả',
    en: '[+] EFFICIENT COMMUNICATION',
    short: 'Giao tiếp hiệu quả',
    miniSvg: `<svg viewBox="0 0 220 100"><path d="M35,23 H14 V62 H28 M185,20 H202 V62 H192 M185,26 H210 V82 H138" fill="none" stroke="#0B57D0" stroke-width="2" stroke-dasharray="4 3"/><rect x="35" y="12" width="150" height="22" fill="#FFF" stroke="#141414" stroke-width="2.5"/><text x="110" y="27" text-anchor="middle" font-size="11" font-weight="800" font-family="Saira, sans-serif">Publisher</text><rect x="28" y="52" width="56" height="20" fill="#EBF2FF" stroke="#0B57D0" stroke-width="2"/><rect x="136" y="52" width="56" height="20" fill="#EBF2FF" stroke="#0B57D0" stroke-width="2"/><rect x="82" y="72" width="56" height="20" fill="#FFF" stroke="#141414" stroke-width="2"/></svg>`,
  },
  {
    id: 2,
    side: 'pro',
    title: 'Tính nhất quán',
    en: '[+] CONSISTENCY',
    short: 'Tính nhất quán',
    miniSvg: `<svg viewBox="0 0 220 100"><path d="M35,23 H14 V70 H22 M185,23 H206 V70 H198" fill="none" stroke="#141414" stroke-width="2" stroke-dasharray="4 3"/><rect x="35" y="12" width="150" height="22" fill="#FFF" stroke="#141414" stroke-width="2.5"/><text x="110" y="27" text-anchor="middle" font-size="11" font-weight="800" font-family="Saira, sans-serif">Publisher</text><rect x="22" y="58" width="76" height="26" fill="#FFF" stroke="#141414" stroke-width="2"/><rect x="122" y="58" width="76" height="26" fill="#FFF" stroke="#141414" stroke-width="2"/><rect x="6" y="36" width="26" height="14" fill="#B84A00"/><rect x="188" y="36" width="26" height="14" fill="#0B57D0"/></svg>`,
  },
  {
    id: 3,
    side: 'con',
    title: 'Độ phức tạp',
    en: '[!] COMPLEXITY',
    short: 'Độ phức tạp',
    miniSvg: `<svg viewBox="0 0 220 100"><path d="M30,20 H10 V80 H35 M190,20 H210 V82 H160 M30,16 H18 V56 H22 M190,16 H202 V56 H132" fill="none" stroke="#B3261E" stroke-width="2" stroke-dasharray="3 2"/><rect x="30" y="10" width="160" height="20" fill="#FDECEC" stroke="#B3261E" stroke-width="2.5"/><rect x="22" y="48" width="52" height="16" fill="#FFF" stroke="#B3261E" stroke-width="2"/><rect x="86" y="48" width="52" height="16" fill="#FFF" stroke="#B3261E" stroke-width="2"/><rect x="40" y="74" width="52" height="16" fill="#FFF" stroke="#B3261E" stroke-width="2"/><rect x="126" y="74" width="52" height="16" fill="#FFF" stroke="#B3261E" stroke-width="2"/></svg>`,
  },
  {
    id: 4,
    side: 'con',
    title: 'Cập nhật dây chuyền',
    en: '[!] UNEXPECTED UPDATES',
    short: 'Cập nhật dây chuyền',
    miniSvg: `<svg viewBox="0 0 220 100"><defs><filter id="mini-t4-blur"><feGaussianBlur stdDeviation="1.8"/></filter></defs><g filter="url(#mini-t4-blur)" opacity="0.48"><rect x="26" y="8" width="168" height="18" fill="#FFF" stroke="#141414" stroke-width="2"/><rect x="26" y="34" width="48" height="14" fill="#FFF" stroke="#141414" stroke-width="1.6"/><rect x="86" y="34" width="48" height="14" fill="#FFF" stroke="#141414" stroke-width="1.6"/><rect x="146" y="34" width="48" height="14" fill="#FFF" stroke="#141414" stroke-width="1.6"/><rect x="26" y="56" width="48" height="14" fill="#FFF" stroke="#0B57D0" stroke-width="1.6"/><rect x="86" y="56" width="48" height="14" fill="#FFF" stroke="#0B57D0" stroke-width="1.6"/><rect x="146" y="56" width="48" height="14" fill="#FFF" stroke="#0B57D0" stroke-width="1.6"/><rect x="26" y="76" width="48" height="14" fill="#FFF" stroke="#0B57D0" stroke-width="1.6"/><rect x="86" y="76" width="48" height="14" fill="#FFF" stroke="#0B57D0" stroke-width="1.6"/><rect x="146" y="76" width="48" height="14" fill="#FFF" stroke="#0B57D0" stroke-width="1.6"/></g><circle cx="110" cy="50" r="38" fill="none" stroke="#B3261E" stroke-width="7.5"/><line x1="83" y1="77" x2="137" y2="23" stroke="#B3261E" stroke-width="7.5"/><text x="110" y="59" text-anchor="middle" font-size="24.5" font-weight="900" letter-spacing="0.4" fill="none" stroke="#FFFFFF" stroke-width="4" font-family="Saira, sans-serif">UNDEBUGGABLE</text><text x="110" y="59" text-anchor="middle" font-size="24.5" font-weight="900" letter-spacing="0.4" fill="#141414" font-family="Saira, sans-serif">UNDEBUGGABLE</text></svg>`,
  },
  {
    id: 5,
    side: 'con',
    title: 'Phụ thuộc thứ tự',
    en: '[!] ORDERING DEPENDENCY',
    short: 'Phụ thuộc thứ tự',
    miniSvg: `<svg viewBox="0 0 220 100"><path d="M35,23 H14 V64 H18 M185,20 H202 V64 H196 M185,26 H210 V78 H138" fill="none" stroke="#141414" stroke-width="2" stroke-dasharray="3 2"/><rect x="35" y="12" width="150" height="22" fill="#FFF" stroke="#141414" stroke-width="2.5"/><text x="110" y="27" text-anchor="middle" font-size="11" font-weight="800" font-family="Saira, sans-serif">Publisher</text><rect x="18" y="54" width="54" height="20" fill="#FFF" stroke="#141414" stroke-width="2"/><rect x="83" y="68" width="54" height="20" fill="#FFF" stroke="#141414" stroke-width="2"/><rect x="148" y="54" width="54" height="20" fill="#FFF" stroke="#141414" stroke-width="2"/></svg>`,
  },
];

/* ==========================================================================
   TOPIC 0 — CẬP NHẬT ĐỘNG (DYNAMIC UPDATES)
   Init: Publisher + Sub 1, 2, 3 (arrows into Publisher), Sub 4 hidden.
   Step 1: Show Sub 4 & Fade Sub 3
   Step 2: Show Sub 3 & Fade Sub 4
   Step 3: Fade Sub 1
   (No bottom green box)
   ========================================================================== */
function buildTopic0(host, pool) {
  host.innerHTML = `
  <svg viewBox="0 0 860 440">
    <!-- LAYER 2: Upward Subscription Arrows cleanly to the RIGHT of INTERFACE badges (zero overlap!) -->
    <g data-layer="2-paths">
      <g id="t0-a1">
        <path d="M 244,222 L 244,152" stroke="#141414" stroke-width="3.2"/>
        <polygon class="uml-head-inherit" points="235,154 244,138 253,154"/>
      </g>
      <g id="t0-a2">
        <path d="M 576,222 L 576,152" stroke="#141414" stroke-width="3.2"/>
        <polygon class="uml-head-inherit" points="567,154 576,138 585,154"/>
      </g>
      <g id="t0-a3">
        <path d="M 368,334 L 368,152" stroke="#141414" stroke-width="3.2"/>
        <polygon class="uml-head-inherit" points="359,154 368,138 377,154"/>
      </g>
      <g id="t0-a4" opacity="0">
        <path d="M 708,334 L 708,152" stroke="#141414" stroke-width="3.2"/>
        <polygon class="uml-head-inherit" points="699,154 708,138 717,154"/>
      </g>
    </g>

    <!-- LAYER 4: Opaque UML Boxes (Widened 246px boxes + snug INTERFACE masks!) -->
    <g data-layer="4-nodes">
      <g id="t0-pub">
        <rect x="96" y="54" width="668" height="84" fill="#FFFFFF" stroke="#141414" stroke-width="3.5"/>
        <rect x="122" y="42" width="68" height="22" fill="#FFFFFF"/>
        <text x="128" y="58" class="uml-stereotype">CLASS</text>
        <text x="430" y="108" text-anchor="middle" class="uml-title" font-size="34">Publisher</text>
      </g>

      <g id="t0-s1">
        <rect x="66" y="222" width="246" height="74" fill="#FFFFFF" stroke="#141414" stroke-width="3"/>
        <rect x="81" y="210" width="86" height="22" fill="#FFFFFF"/>
        <text x="86" y="226" class="uml-stereotype" style="font-size:11.5px; letter-spacing:0.08em;">INTERFACE</text>
        <text x="189" y="269" text-anchor="middle" class="uml-title" font-size="24">Subscriber 1</text>
      </g>

      <g id="t0-s2">
        <rect x="398" y="222" width="246" height="74" fill="#FFFFFF" stroke="#141414" stroke-width="3"/>
        <rect x="413" y="210" width="86" height="22" fill="#FFFFFF"/>
        <text x="418" y="226" class="uml-stereotype" style="font-size:11.5px; letter-spacing:0.08em;">INTERFACE</text>
        <text x="521" y="269" text-anchor="middle" class="uml-title" font-size="24">Subscriber 2</text>
      </g>

      <g id="t0-s3">
        <rect x="232" y="334" width="246" height="74" fill="#FFFFFF" stroke="#141414" stroke-width="3"/>
        <rect x="245" y="322" width="86" height="22" fill="#FFFFFF"/>
        <text x="250" y="338" class="uml-stereotype" style="font-size:11.5px; letter-spacing:0.08em;">INTERFACE</text>
        <text x="355" y="381" text-anchor="middle" class="uml-title" font-size="24">Subscriber 3</text>
      </g>

      <g id="t0-s4" opacity="0">
        <rect x="554" y="334" width="246" height="74" fill="#FFFFFF" stroke="#141414" stroke-width="3"/>
        <rect x="569" y="322" width="86" height="22" fill="#FFFFFF"/>
        <text x="574" y="338" class="uml-stereotype" style="font-size:11.5px; letter-spacing:0.08em;">INTERFACE</text>
        <text x="677" y="381" text-anchor="middle" class="uml-title" font-size="24">Subscriber 4</text>
      </g>
    </g>
  </svg>`;

  const pub = host.querySelector('#t0-pub');
  const s1 = [host.querySelector('#t0-s1'), host.querySelector('#t0-a1')];
  const s2 = [host.querySelector('#t0-s2'), host.querySelector('#t0-a2')];
  const s3 = [host.querySelector('#t0-s3'), host.querySelector('#t0-a3')];
  const s4 = [host.querySelector('#t0-s4'), host.querySelector('#t0-a4')];

  function setGroupOpacity(els, val) {
    els.forEach((el) => {
      el.removeAttribute('opacity');
      el.style.opacity = String(val);
    });
  }

  function runSequence() {
    // Phase 0: Publisher + Sub 1, 2, 3 active; Sub 4 NOT yet appeared (opacity 0)
    setGroupOpacity(s1, 1);
    setGroupOpacity(s2, 1);
    setGroupOpacity(s3, 1);
    setGroupOpacity(s4, 0);

    pool.track(animate([pub, ...s1, ...s2, ...s3], { opacity: [0, 1], duration: 700, ease: EF_SNAP }));

    // Phase 1: Appear Sub 4 + Fade Sub 3
    pool.delay(() => {
      pool.track(animate(s4, { opacity: [0, 1], duration: 850, ease: EF_SNAP }));
      pool.track(animate(s3, { opacity: [1, 0.22], duration: 850, ease: EF_MECH }));
    }, 1500);

    // Phase 2: Show Sub 3 + Fade Sub 4
    pool.delay(() => {
      pool.track(animate(s3, { opacity: [0.22, 1], duration: 850, ease: EF_SNAP }));
      pool.track(animate(s4, { opacity: [1, 0.22], duration: 850, ease: EF_MECH }));
    }, 3600);

    // Phase 3: Fade Sub 1
    pool.delay(() => {
      pool.track(animate(s1, { opacity: [1, 0.22], duration: 850, ease: EF_MECH }));
    }, 5700);

    // Phase 4: Cleanly reset & replay
    pool.delay(() => {
      pool.track(animate(s1, { opacity: [0.22, 1], duration: 650, ease: EF_SNAP }));
      pool.track(animate(s4, { opacity: [0.22, 0], duration: 650, ease: EF_MECH }));
    }, 7900);

    pool.delay(runSequence, 9100);
  }

  runSequence();
}

/* ==========================================================================
   TOPIC 1 — GIAO TIẾP HIỆU QUẢ (EFFICIENT COMMUNICATION)
   Matches Video 02:21–02:31:
   - Dotted paths to ALL 3 Subscribers (including right outer path -> Sub 3!)
   - Event packet enters FROM OUTSIDE TOP into Publisher -> splits to subscribed only
   - Calm, slower sequential waves: (Sub 1 + Sub 2) -> (Sub 3 only) -> (Sub 1 + Sub 3)
   ========================================================================== */
function buildTopic1(host, pool) {
  host.innerHTML = `
  <svg viewBox="0 0 860 440">
    <!-- LAYER 2: Visual Dotted Paths + Upward Arrows + Inner-to-Inner Motion Guides -->
    <g data-layer="2-paths">
      <!-- Top incoming dotted guide into Publisher -->
      <path d="M 430,22 L 430,96" fill="none" stroke="#767670" stroke-width="2.6" stroke-dasharray="6 5"/>
      <!-- Left path: Publisher -> Sub 1 -->
      <path d="M 170,136 L 62,136 L 62,256 L 130,256" fill="none" stroke="#0B57D0" stroke-width="3.2" stroke-dasharray="7 6"/>
      <!-- Right upper path: Publisher -> Sub 2 -->
      <path d="M 690,124 L 784,124 L 784,256 L 730,256" fill="none" stroke="#0B57D0" stroke-width="3.2" stroke-dasharray="7 6"/>
      <!-- Right outer lower path: Publisher -> Sub 3 (just like Video 02:23–02:30!) -->
      <path d="M 690,148 L 818,148 L 818,348 L 535,348" fill="none" stroke="#0B57D0" stroke-width="3.2" stroke-dasharray="7 6"/>

      <!-- Upward subscription arrows -->
      <path d="M 235,222 L 235,190" stroke="#141414" stroke-width="3"/>
      <polygon class="uml-head-inherit" points="227,192 235,178 243,192"/>
      <path d="M 625,222 L 625,190" stroke="#141414" stroke-width="3"/>
      <polygon class="uml-head-inherit" points="617,192 625,178 633,192"/>
      <path d="M 430,314 L 430,190" stroke="#141414" stroke-width="3"/>
      <polygon class="uml-head-inherit" points="422,192 430,178 438,192"/>

      <!-- Motion Guides (Packet enters from ABOVE Publisher -> slides UNDER Publisher -> emerges to Subscribers!) -->
      <path id="t1-gin" d="M 430,8 L 430,136" fill="none" stroke="none"/>
      <path id="t1-g1" d="M 265,136 L 62,136 L 62,256 L 235,256" fill="none" stroke="none"/>
      <path id="t1-g2" d="M 595,124 L 784,124 L 784,256 L 625,256" fill="none" stroke="none"/>
      <path id="t1-g3" d="M 595,148 L 818,148 L 818,348 L 430,348" fill="none" stroke="none"/>
    </g>

    <!-- LAYER 3: Moving Event Pills (STRICTLY UNDER Layer 4 Opaque Boxes!) -->
    <g data-layer="3-packets">
      <g id="t1-evin" opacity="0">
        <rect x="-42" y="-17" width="84" height="34" fill="#0B57D0" stroke="#141414" stroke-width="2.5"/>
        <text x="0" y="6" text-anchor="middle" font-family="Saira, sans-serif" font-size="16" font-weight="800" fill="#FFFFFF">Event</text>
      </g>
      <g id="t1-ev1" opacity="0">
        <rect x="-42" y="-17" width="84" height="34" fill="#0B57D0" stroke="#141414" stroke-width="2.5"/>
        <text x="0" y="6" text-anchor="middle" font-family="Saira, sans-serif" font-size="16" font-weight="800" fill="#FFFFFF">Event</text>
      </g>
      <g id="t1-ev2" opacity="0">
        <rect x="-42" y="-17" width="84" height="34" fill="#0B57D0" stroke="#141414" stroke-width="2.5"/>
        <text x="0" y="6" text-anchor="middle" font-family="Saira, sans-serif" font-size="16" font-weight="800" fill="#FFFFFF">Event</text>
      </g>
      <g id="t1-ev3" opacity="0">
        <rect x="-42" y="-17" width="84" height="34" fill="#0B57D0" stroke="#141414" stroke-width="2.5"/>
        <text x="0" y="6" text-anchor="middle" font-family="Saira, sans-serif" font-size="16" font-weight="800" fill="#FFFFFF">Event</text>
      </g>
    </g>

    <!-- LAYER 4: Opaque Publisher & 3 Subscribers -->
    <g data-layer="4-nodes">
      <rect id="t1-pub" x="170" y="96" width="520" height="80" fill="#FFFFFF" stroke="#141414" stroke-width="3.5"/>
      <rect x="196" y="84" width="76" height="22" fill="#FFFFFF"/>
      <text x="204" y="100" class="uml-stereotype">CLASS</text>
      <text x="430" y="148" text-anchor="middle" class="uml-title" font-size="34">Publisher</text>

      <rect id="t1-b1" x="130" y="222" width="210" height="68" fill="#FFFFFF" stroke="#141414" stroke-width="3"/>
      <text x="235" y="264" text-anchor="middle" class="uml-title" font-size="23">Subscriber 1</text>

      <rect id="t1-b2" x="520" y="222" width="210" height="68" fill="#FFFFFF" stroke="#141414" stroke-width="3"/>
      <text x="625" y="264" text-anchor="middle" class="uml-title" font-size="23">Subscriber 2</text>

      <rect id="t1-b3" x="325" y="314" width="210" height="68" fill="#FFFFFF" stroke="#141414" stroke-width="3"/>
      <text x="430" y="356" text-anchor="middle" class="uml-title" font-size="23">Subscriber 3</text>
    </g>

    <text x="430" y="422" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="18" font-weight="800" fill="#0B6E4F">✓ No unnecessary updates</text>
  </svg>`;

  const gIn = host.querySelector('#t1-gin');
  const g1 = host.querySelector('#t1-g1');
  const g2 = host.querySelector('#t1-g2');
  const g3 = host.querySelector('#t1-g3');
  const evIn = host.querySelector('#t1-evin');
  const ev1 = host.querySelector('#t1-ev1');
  const ev2 = host.querySelector('#t1-ev2');
  const ev3 = host.querySelector('#t1-ev3');
  const pub = host.querySelector('#t1-pub');
  const b1 = host.querySelector('#t1-b1');
  const b2 = host.querySelector('#t1-b2');
  const b3 = host.querySelector('#t1-b3');

  let wave = 0;

  function fireWave() {
    wave = (wave + 1) % 3;
    // Step A: Event flies from OUTSIDE TOP into Publisher
    travelAlongPath(pool, evIn, gIn, {
      duration: 950,
      ease: EF_MECH,
      hideOnEnd: true,
      arriveAt: 0.72,
      onEnterTarget: () => pulseBox(pool, pub, '#EBF2FF', 550),
      onArrive: () => {
        // Step B: Emerge ONLY to subscribed targets in clean sequence
        if (wave === 1) {
          // Wave 1: Sub 1 + Sub 2 (Sub 3 skipped)
          travelAlongPath(pool, ev1, g1, {
            duration: 2150,
            ease: EF_EASE,
            hideOnEnd: true,
            arriveAt: 0.78,
            onEnterTarget: () => pulseBox(pool, b1, '#FFFA00', 880),
          });
          travelAlongPath(pool, ev2, g2, {
            duration: 2150,
            delay: 260,
            ease: EF_EASE,
            hideOnEnd: true,
            arriveAt: 0.78,
            onEnterTarget: () => pulseBox(pool, b2, '#FFFA00', 880),
          });
          pool.delay(fireWave, 3150);
        } else if (wave === 2) {
          // Wave 2: ONLY Sub 3 (along outer right lower path!)
          travelAlongPath(pool, ev3, g3, {
            duration: 2450,
            ease: EF_EASE,
            hideOnEnd: true,
            arriveAt: 0.8,
            onEnterTarget: () => pulseBox(pool, b3, '#FFFA00', 880),
          });
          pool.delay(fireWave, 3250);
        } else {
          // Wave 3: Sub 1 + Sub 3 (Sub 2 skipped)
          travelAlongPath(pool, ev1, g1, {
            duration: 2150,
            ease: EF_EASE,
            hideOnEnd: true,
            arriveAt: 0.78,
            onEnterTarget: () => pulseBox(pool, b1, '#FFFA00', 880),
          });
          travelAlongPath(pool, ev3, g3, {
            duration: 2450,
            delay: 260,
            ease: EF_EASE,
            hideOnEnd: true,
            arriveAt: 0.8,
            onEnterTarget: () => pulseBox(pool, b3, '#FFFA00', 880),
          });
          pool.delay(fireWave, 3450);
        }
      },
    });
  }

  pool.delay(fireWave, 450);
}

/* ==========================================================================
   TOPIC 2 — TÍNH NHẤT QUÁN (CONSISTENCY)
   - Event drops from OUTSIDE TOP into Publisher -> travels calmly & slowly
   - Much slower pacing for crystal-clear projector readability
   ========================================================================== */
function buildTopic2(host, pool) {
  host.innerHTML = `
  <svg viewBox="0 0 860 440">
    <!-- LAYER 2: Paths & Inner-to-Inner Motion Guides -->
    <g data-layer="2-paths">
      <path d="M 430,20 L 430,92" fill="none" stroke="#767670" stroke-width="2.6" stroke-dasharray="6 5"/>
      <path d="M 150,132 L 58,132 L 58,282 L 145,282" fill="none" stroke="#141414" stroke-width="3.2" stroke-dasharray="7 6"/>
      <path d="M 710,132 L 802,132 L 802,282 L 715,282" fill="none" stroke="#141414" stroke-width="3.2" stroke-dasharray="7 6"/>
      <path d="M 270,230 L 270,188" stroke="#141414" stroke-width="3"/>
      <polygon class="uml-head-inherit" points="262,190 270,176 278,190"/>
      <path d="M 590,230 L 590,188" stroke="#141414" stroke-width="3"/>
      <polygon class="uml-head-inherit" points="582,190 590,176 598,190"/>

      <path id="t2-gin" d="M 430,8 L 430,132" fill="none" stroke="none"/>
      <path id="t2-g1" d="M 245,132 L 58,132 L 58,282 L 265,282" fill="none" stroke="none"/>
      <path id="t2-g2" d="M 615,132 L 802,132 L 802,282 L 595,282" fill="none" stroke="none"/>
    </g>

    <!-- LAYER 3: Moving Event Pills (STRICTLY UNDER Layer 4 Opaque Boxes!) -->
    <g data-layer="3-packets">
      <g id="t2-ev-in" opacity="0">
        <rect id="t2-ev-in-r" x="-48" y="-18" width="96" height="36" fill="#B84A00" stroke="#141414" stroke-width="2.5"/>
        <text id="t2-ev-in-t" x="0" y="6" text-anchor="middle" font-family="Saira, sans-serif" font-size="16" font-weight="800" fill="#FFFFFF">Event1</text>
      </g>
      <g id="t2-ev-l" opacity="0">
        <rect id="t2-ev-l-r" x="-48" y="-18" width="96" height="36" fill="#B84A00" stroke="#141414" stroke-width="2.5"/>
        <text id="t2-ev-l-t" x="0" y="6" text-anchor="middle" font-family="Saira, sans-serif" font-size="16" font-weight="800" fill="#FFFFFF">Event1</text>
      </g>
      <g id="t2-ev-r" opacity="0">
        <rect id="t2-ev-r-r" x="-48" y="-18" width="96" height="36" fill="#0B57D0" stroke="#141414" stroke-width="2.5"/>
        <text id="t2-ev-r-t" x="0" y="6" text-anchor="middle" font-family="Saira, sans-serif" font-size="16" font-weight="800" fill="#FFFFFF">Event3</text>
      </g>
    </g>

    <!-- LAYER 4: Opaque Publisher & Subscribers -->
    <g data-layer="4-nodes">
      <rect id="t2-pub" x="150" y="92" width="560" height="82" fill="#FFFFFF" stroke="#141414" stroke-width="3.5"/>
      <rect x="176" y="80" width="76" height="22" fill="#FFFFFF"/>
      <text x="184" y="96" class="uml-stereotype">CLASS</text>
      <text x="430" y="144" text-anchor="middle" class="uml-title" font-size="34">Publisher</text>

      <rect id="t2-b1" x="145" y="230" width="250" height="106" fill="#FFFFFF" stroke="#141414" stroke-width="3"/>
      <text x="270" y="270" text-anchor="middle" class="uml-title" font-size="24">Subscriber 1</text>
      <text x="270" y="300" text-anchor="middle" class="uml-sub" font-size="15">Subscriptions:</text>
      <text x="270" y="322" text-anchor="middle" class="uml-member" font-size="15.5">Event1, Event3</text>

      <rect id="t2-b2" x="465" y="230" width="250" height="106" fill="#FFFFFF" stroke="#141414" stroke-width="3"/>
      <text x="590" y="270" text-anchor="middle" class="uml-title" font-size="24">Subscriber 2</text>
      <text x="590" y="300" text-anchor="middle" class="uml-sub" font-size="15">Subscriptions:</text>
      <text x="590" y="322" text-anchor="middle" class="uml-member" font-size="15.5">Event2, Event3</text>
    </g>

    <text x="430" y="408" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="18" font-weight="800" fill="#0B6E4F">✓ Everything is in sync &amp; consistent</text>
  </svg>`;

  const gIn = host.querySelector('#t2-gin');
  const g1 = host.querySelector('#t2-g1');
  const g2 = host.querySelector('#t2-g2');
  const evIn = host.querySelector('#t2-ev-in');
  const evInR = host.querySelector('#t2-ev-in-r');
  const evInT = host.querySelector('#t2-ev-in-t');
  const evL = host.querySelector('#t2-ev-l');
  const evLR = host.querySelector('#t2-ev-l-r');
  const evLT = host.querySelector('#t2-ev-l-t');
  const evR = host.querySelector('#t2-ev-r');
  const evRR = host.querySelector('#t2-ev-r-r');
  const evRT = host.querySelector('#t2-ev-r-t');
  const pub = host.querySelector('#t2-pub');
  const b1 = host.querySelector('#t2-b1');
  const b2 = host.querySelector('#t2-b2');

  let step = 0;

  function cycle() {
    step = (step + 1) % 3;
    const cfg =
      step === 1
        ? { color: '#B84A00', label: 'Event1', targets: ['L'] }
        : step === 2
        ? { color: '#0B57D0', label: 'Event3', targets: ['L', 'R'] }
        : { color: '#0B6E4F', label: 'Event2', targets: ['R'] };

    evInR.setAttribute('fill', cfg.color);
    evInT.textContent = cfg.label;

    travelAlongPath(pool, evIn, gIn, {
      duration: 980,
      ease: EF_MECH,
      hideOnEnd: true,
      arriveAt: 0.72,
      onEnterTarget: () => pulseBox(pool, pub, '#FFFEE0', 550),
      onArrive: () => {
        if (cfg.targets.includes('L')) {
          evLR.setAttribute('fill', cfg.color);
          evLT.textContent = cfg.label;
          travelAlongPath(pool, evL, g1, {
            duration: 2350,
            ease: EF_EASE,
            hideOnEnd: true,
            arriveAt: 0.78,
            onEnterTarget: () => pulseBox(pool, b1, '#FFFA00', 950),
          });
        }
        if (cfg.targets.includes('R')) {
          evRR.setAttribute('fill', cfg.color);
          evRT.textContent = cfg.label;
          travelAlongPath(pool, evR, g2, {
            duration: 2350,
            ease: EF_EASE,
            hideOnEnd: true,
            arriveAt: 0.78,
            onEnterTarget: () => pulseBox(pool, b2, '#FFFA00', 950),
          });
        }
        pool.delay(cycle, 3450);
      },
    });
  }

  pool.delay(cycle, 450);
}

/* ==========================================================================
   TOPIC 3 — ĐỘ PHỨC TẠP (COMPLEXITY)
   - Wider Subscriber boxes (256px) so text NEVER overflows borders!
   - NO middle path from Publisher -> Sub 3 (clean outer paths only)
   - 4-stage choreographed sequence:
     1. Init Publisher, Sub 1, Sub 2 in BLACK (#141414)
     2. Connect dotted packet paths (Sub 1, Sub 2 + incoming top path into Publisher)
     3. Transmit packets through Publisher -> Sub 1 & Sub 2
     4. Add Sub 3 & Sub 4 + turn ALL frames & paths RED (#B3261E) + stream red packets!
   ========================================================================== */
function buildTopic3(host, pool) {
  host.innerHTML = `
  <svg viewBox="0 0 860 440">
    <!-- LAYER 2: Paths & Upward Subscription Arrows -->
    <g data-layer="2-paths">
      <!-- Top incoming dotted line into Publisher -->
      <path id="t3-p-in" class="t3-path" d="M 430,14 L 430,68" fill="none" stroke="#141414" stroke-width="3" stroke-dasharray="6 5" opacity="0"/>
      <!-- Sub 1 & Sub 2 dotted delivery paths -->
      <path id="t3-p1" class="t3-path" d="M 150,94 L 66,94 L 66,225 L 114,225" fill="none" stroke="#141414" stroke-width="3" stroke-dasharray="6 5" opacity="0"/>
      <path id="t3-p2" class="t3-path" d="M 710,94 L 774,94 L 774,225 L 674,225" fill="none" stroke="#141414" stroke-width="3" stroke-dasharray="6 5" opacity="0"/>
      <!-- Sub 3 & Sub 4 outer dotted delivery paths (NO middle Publisher -> Sub 3 wire!) -->
      <path id="t3-p3" class="t3-path" d="M 150,120 L 36,120 L 36,360 L 150,360" fill="none" stroke="#B3261E" stroke-width="3" stroke-dasharray="6 5" opacity="0"/>
      <path id="t3-p4" class="t3-path" d="M 710,120 L 814,120 L 814,360 L 710,360" fill="none" stroke="#B3261E" stroke-width="3" stroke-dasharray="6 5" opacity="0"/>

      <!-- Upward subscription arrows (zero overlap with boxes!) -->
      <g id="t3-a1">
        <path class="t3-inh-shaft" d="M 242,184 L 242,158" stroke="#141414" stroke-width="2.8"/>
        <polygon class="t3-inh-head" fill="#84847E" stroke="#141414" stroke-width="2" points="235,160 242,146 249,160"/>
      </g>
      <g id="t3-a2">
        <path class="t3-inh-shaft" d="M 546,184 L 546,158" stroke="#141414" stroke-width="2.8"/>
        <polygon class="t3-inh-head" fill="#84847E" stroke="#141414" stroke-width="2" points="539,160 546,146 553,160"/>
      </g>
      <g id="t3-a3" opacity="0">
        <path class="t3-inh-shaft" d="M 392,318 L 392,158" stroke="#B3261E" stroke-width="2.8"/>
        <polygon class="t3-inh-head" fill="#B3261E" stroke="#B3261E" stroke-width="2" points="385,160 392,146 399,160"/>
      </g>
      <g id="t3-a4" opacity="0">
        <path class="t3-inh-shaft" d="M 692,318 L 692,158" stroke="#B3261E" stroke-width="2.8"/>
        <polygon class="t3-inh-head" fill="#B3261E" stroke="#B3261E" stroke-width="2" points="685,160 692,146 699,160"/>
      </g>

      <!-- Inner-to-Inner Motion Guides -->
      <path id="t3-gin" d="M 430,2 L 430,106" fill="none" stroke="none"/>
      <path id="t3-g1" d="M 240,94 L 66,94 L 66,225 L 240,225" fill="none" stroke="none"/>
      <path id="t3-g2" d="M 620,94 L 774,94 L 774,225 L 546,225" fill="none" stroke="none"/>
      <path id="t3-g3" d="M 240,120 L 36,120 L 36,360 L 278,360" fill="none" stroke="none"/>
      <path id="t3-g4" d="M 620,120 L 814,120 L 814,360 L 582,360" fill="none" stroke="none"/>
    </g>

    <!-- LAYER 3: Moving Event Pills (STRICTLY UNDER Layer 4 Opaque Boxes!) -->
    <g data-layer="3-packets">
      <g id="t3-ein" opacity="0">
        <rect id="t3-ein-r" x="-40" y="-15" width="80" height="30" fill="#141414" stroke="#141414" stroke-width="2"/>
        <text id="t3-ein-t" x="0" y="5" text-anchor="middle" font-family="Saira, sans-serif" font-size="14" font-weight="800" fill="#FFF">Event1</text>
      </g>
      <g id="t3-e1" opacity="0">
        <rect class="t3-pill-rect" x="-40" y="-15" width="80" height="30" fill="#141414" stroke="#141414" stroke-width="2"/>
        <text x="0" y="5" text-anchor="middle" font-family="Saira, sans-serif" font-size="14" font-weight="800" fill="#FFF">Event1</text>
      </g>
      <g id="t3-e2" opacity="0">
        <rect class="t3-pill-rect" x="-40" y="-15" width="80" height="30" fill="#141414" stroke="#141414" stroke-width="2"/>
        <text x="0" y="5" text-anchor="middle" font-family="Saira, sans-serif" font-size="14" font-weight="800" fill="#FFF">Event3</text>
      </g>
      <g id="t3-e3" opacity="0">
        <rect class="t3-pill-rect" x="-40" y="-15" width="80" height="30" fill="#B3261E" stroke="#141414" stroke-width="2"/>
        <text x="0" y="5" text-anchor="middle" font-family="Saira, sans-serif" font-size="14" font-weight="800" fill="#FFF">Event4</text>
      </g>
      <g id="t3-e4" opacity="0">
        <rect class="t3-pill-rect" x="-40" y="-15" width="80" height="30" fill="#B3261E" stroke="#141414" stroke-width="2"/>
        <text x="0" y="5" text-anchor="middle" font-family="Saira, sans-serif" font-size="14" font-weight="800" fill="#FFF">Event5</text>
      </g>
    </g>

    <!-- LAYER 4: Opaque Publisher & 4 WIDE Subscribers (256px wide -> zero text overflow!) -->
    <g data-layer="4-nodes">
      <g id="t3-pub">
        <rect id="t3-pub-rect" x="150" y="68" width="560" height="76" fill="#FFFFFF" stroke="#141414" stroke-width="3.5" style="transition: stroke 480ms ease, fill 480ms ease;"/>
        <rect x="176" y="56" width="76" height="20" fill="#FFFFFF"/>
        <text x="184" y="71" class="uml-stereotype" font-size="13">CLASS</text>
        <text id="t3-pub-txt" x="430" y="117" text-anchor="middle" class="uml-title" font-size="32" fill="#141414" style="transition: fill 480ms ease;">Publisher</text>
      </g>

      <g id="t3-s1">
        <rect class="t3-box" x="114" y="184" width="256" height="82" fill="#FFFFFF" stroke="#141414" stroke-width="3" style="transition: stroke 480ms ease;"/>
        <text x="242" y="218" text-anchor="middle" class="uml-title" font-size="22">Subscriber 1</text>
        <text x="242" y="246" text-anchor="middle" class="uml-member" font-size="13.5">Event1, Event2, Event5</text>
      </g>

      <g id="t3-s2">
        <rect class="t3-box" x="418" y="184" width="256" height="82" fill="#FFFFFF" stroke="#141414" stroke-width="3" style="transition: stroke 480ms ease;"/>
        <text x="546" y="218" text-anchor="middle" class="uml-title" font-size="22">Subscriber 2</text>
        <text x="546" y="246" text-anchor="middle" class="uml-member" font-size="13.5">Event2, Event3, Event4</text>
      </g>

      <g id="t3-s3" opacity="0">
        <rect class="t3-box" x="150" y="318" width="256" height="82" fill="#FFFFFF" stroke="#B3261E" stroke-width="3"/>
        <text x="278" y="352" text-anchor="middle" class="uml-title" font-size="22">Subscriber 3</text>
        <text x="278" y="380" text-anchor="middle" class="uml-member" font-size="13.5">Event1, Event4, Event5</text>
      </g>

      <g id="t3-s4" opacity="0">
        <rect class="t3-box" x="454" y="318" width="256" height="82" fill="#FFFFFF" stroke="#B3261E" stroke-width="3"/>
        <text x="582" y="352" text-anchor="middle" class="uml-title" font-size="22">Subscriber 4</text>
        <text x="582" y="380" text-anchor="middle" class="uml-member" font-size="13.5">Event3, Event4, Event5</text>
      </g>
    </g>
  </svg>`;

  const pub = host.querySelector('#t3-pub');
  const pubRect = host.querySelector('#t3-pub-rect');
  const pubTxt = host.querySelector('#t3-pub-txt');
  const s1 = host.querySelector('#t3-s1');
  const s2 = host.querySelector('#t3-s2');
  const s3 = host.querySelector('#t3-s3');
  const s4 = host.querySelector('#t3-s4');
  const a1 = host.querySelector('#t3-a1');
  const a2 = host.querySelector('#t3-a2');
  const a3 = host.querySelector('#t3-a3');
  const a4 = host.querySelector('#t3-a4');

  const pIn = host.querySelector('#t3-p-in');
  const p1 = host.querySelector('#t3-p1');
  const p2 = host.querySelector('#t3-p2');
  const p3 = host.querySelector('#t3-p3');
  const p4 = host.querySelector('#t3-p4');

  const gIn = host.querySelector('#t3-gin');
  const g1 = host.querySelector('#t3-g1');
  const g2 = host.querySelector('#t3-g2');
  const g3 = host.querySelector('#t3-g3');
  const g4 = host.querySelector('#t3-g4');

  const eIn = host.querySelector('#t3-ein');
  const eInR = host.querySelector('#t3-ein-r');
  const eInT = host.querySelector('#t3-ein-t');
  const e1 = host.querySelector('#t3-e1');
  const e2 = host.querySelector('#t3-e2');
  const e3 = host.querySelector('#t3-e3');
  const e4 = host.querySelector('#t3-e4');

  const boxes = Array.from(host.querySelectorAll('.t3-box'));
  const paths = Array.from(host.querySelectorAll('.t3-path'));
  const shafts = Array.from(host.querySelectorAll('.t3-inh-shaft'));
  const heads = Array.from(host.querySelectorAll('.t3-inh-head'));
  const pillRects = Array.from(host.querySelectorAll('.t3-pill-rect'));

  // Stage 1: Init Publisher, Sub 1, Sub 2 in BLACK
  pool.track(animate([pub, s1, s2, a1, a2], { opacity: [0, 1], duration: 680, ease: EF_SNAP }));

  // Stage 2: Draw dotted paths connecting Sub 1, Sub 2 & incoming path into Publisher
  pool.delay(() => {
    drawStroke(pool, [pIn, p1, p2], { duration: 820, ease: EF_MECH });
  }, 900);

  // Stage 3: Transmit initial packets through Publisher -> Sub 1 & Sub 2 (still black!)
  pool.delay(() => {
    eInR.setAttribute('fill', '#141414');
    eInT.textContent = 'Event1';
    travelAlongPath(pool, eIn, gIn, {
      duration: 850,
      ease: EF_MECH,
      hideOnEnd: true,
      onArrive: () => {
        travelAlongPath(pool, e1, g1, { duration: 1850, ease: EF_EASE, hideOnEnd: true });
        travelAlongPath(pool, e2, g2, { duration: 1950, delay: 220, ease: EF_EASE, hideOnEnd: true });
      },
    });
  }, 1900);

  // Stage 4: Add Sub 3 & Sub 4 + turn ALL frames/paths RED + stream red packets!
  pool.delay(() => {
    // Turn existing frames & paths RED
    pubRect.setAttribute('stroke', '#B3261E');
    pubRect.setAttribute('fill', '#FDECEC');
    pubTxt.setAttribute('fill', '#B3261E');
    boxes.forEach((b) => b.setAttribute('stroke', '#B3261E'));
    paths.forEach((p) => p.setAttribute('stroke', '#B3261E'));
    shafts.forEach((s) => s.setAttribute('stroke', '#B3261E'));
    heads.forEach((h) => {
      h.setAttribute('fill', '#B3261E');
      h.setAttribute('stroke', '#B3261E');
    });
    pillRects.forEach((r) => r.setAttribute('fill', '#B3261E'));
    eInR.setAttribute('fill', '#B3261E');

    // Reveal Sub 3 & Sub 4 + their upward arrows + outer delivery paths
    pool.track(animate([s3, s4, a3, a4], { opacity: [0, 1], translateY: [14, 0], duration: 740, ease: EF_SNAP }));
    drawStroke(pool, [p3, p4], { duration: 880, delay: 200, ease: EF_MECH });

    // Continuous red packet chaos entering Publisher and fanning out to all 4 Subscribers
    const redLabels = ['Event1', 'Event3', 'Event4', 'Event5'];
    let tick = 0;
    const fireChaos = () => {
      eInT.textContent = redLabels[tick % redLabels.length];
      tick++;
      travelAlongPath(pool, eIn, gIn, {
        duration: 820,
        ease: EF_MECH,
        hideOnEnd: true,
        onArrive: () => {
          travelAlongPath(pool, e1, g1, { duration: 2200, delay: 0, ease: EF_EASE, hideOnEnd: true });
          travelAlongPath(pool, e2, g2, { duration: 2350, delay: 260, ease: EF_EASE, hideOnEnd: true });
          travelAlongPath(pool, e3, g3, { duration: 2550, delay: 480, ease: EF_EASE, hideOnEnd: true });
          travelAlongPath(pool, e4, g4, { duration: 2450, delay: 720, ease: EF_EASE, hideOnEnd: true });
        },
      });
      pool.delay(fireChaos, 3700);
    };
    pool.delay(fireChaos, 950);
  }, 4700);
}

/* ==========================================================================
   TOPIC 4 — CẬP NHẬT DÂY CHUYỀN (UNEXPECTED UPDATES)
   2-Step Presenter-Controlled Flow (NO backwards 'e' bug!):
   - Phase 0 (enter Topic 4): Init wide Publisher + Sub 1/2/3 (zero INTERFACE overlap!) + 6 LOGIC
     -> Send 1 purple 'e' FROM RIGHT into Publisher -> Sub 3 -> draw purple wire -> WAIT!
   - Phase 1 (next Space/→): Send 3 RED 'e's simultaneously into Publisher -> Sub 1, 2, 3
     -> draw red/blue/orange cascading LOGIC wires -> dim scene -> stamp ONLY "UNDEBUGGABLE"!
   ========================================================================== */
function buildTopic4(host, pool, phase = 0) {
  host.innerHTML = `
  <svg viewBox="0 0 860 440">
    <!-- Entire underlying scene wrapper (dims & blurs cleanly when UNDEBUGGABLE stamps!) -->
    <g id="t4-scene" style="transition: opacity 420ms ease, filter 420ms ease;">
      <!-- LAYER 2: Upward Arrows (well to the RIGHT of INTERFACE badges!) + Cascading Wires -->
      <g data-layer="2-paths">
        <g id="t4-links">
          <!-- Sub 1 (x=78..294): INTERFACE mask ends x=204 -> arrow at x=236, dots at x=260 -->
          <path d="M 236,146 L 236,118" stroke="#141414" stroke-width="3"/>
          <polygon class="uml-head-inherit" points="228,120 236,106 244,120"/>
          <circle cx="260" cy="120" r="3" fill="#767670"/><circle cx="260" cy="134" r="3" fill="#767670"/>

          <!-- Sub 2 (x=322..538): INTERFACE mask ends x=448 -> arrow at x=480, dots at x=504 -->
          <path d="M 480,146 L 480,118" stroke="#141414" stroke-width="3"/>
          <polygon class="uml-head-inherit" points="472,120 480,106 488,120"/>
          <circle cx="504" cy="120" r="3" fill="#767670"/><circle cx="504" cy="134" r="3" fill="#767670"/>

          <!-- Sub 3 (x=566..782): INTERFACE mask ends x=692 -> arrow at x=724, dots at x=748 -->
          <path d="M 724,146 L 724,118" stroke="#141414" stroke-width="3"/>
          <polygon class="uml-head-inherit" points="716,120 724,106 732,120"/>
          <circle cx="748" cy="120" r="3" fill="#767670"/><circle cx="748" cy="134" r="3" fill="#767670"/>
        </g>

        <!-- Cascading orthogonal wires from Subscribers -> LOGIC boxes (hidden at start!) -->
        <path id="t4-w-purple" d="M 674,198 L 674,366 L 430,366 L 430,272 L 186,272" fill="none" stroke="#6A1B9A" stroke-width="5.5" stroke-linejoin="miter" opacity="0"/>
        <path id="t4-w-red1" d="M 186,198 L 186,366 L 430,366 L 430,272" fill="none" stroke="#B3261E" stroke-width="5.5" stroke-linejoin="miter" opacity="0"/>
        <path id="t4-w-red2" d="M 430,198 L 430,222 L 642,222 L 642,366 L 520,366" fill="none" stroke="#0B57D0" stroke-width="5.5" stroke-linejoin="miter" opacity="0"/>
        <path id="t4-w-red3" d="M 702,198 L 702,272 L 500,272 L 500,366 L 260,366" fill="none" stroke="#D97706" stroke-width="5.5" stroke-linejoin="miter" opacity="0"/>

        <!-- Motion Guides: 'e' ALWAYS enters FROM RIGHT into Publisher -> down to Subscriber(s)! -->
        <path id="t4-ge-purple" d="M 838,70 L 674,70 L 674,173" fill="none" stroke="none"/>
        <path id="t4-ge-r1" d="M 838,56 L 186,56 L 186,173" fill="none" stroke="none"/>
        <path id="t4-ge-r2" d="M 838,70 L 430,70 L 430,173" fill="none" stroke="none"/>
        <path id="t4-ge-r3" d="M 838,84 L 674,84 L 674,173" fill="none" stroke="none"/>
      </g>

      <!-- LAYER 3: Event tokens 'e' (STRICTLY UNDER Layer 4 Opaque Boxes!) -->
      <g data-layer="3-packets">
        <g id="t4-e-purple" opacity="0">
          <rect x="-20" y="-16" width="40" height="32" fill="#FFFFFF" stroke="#6A1B9A" stroke-width="3.5"/>
          <text x="0" y="6" text-anchor="middle" font-family="Saira, sans-serif" font-size="19" font-weight="800" fill="#6A1B9A">e</text>
        </g>
        <g id="t4-er1" opacity="0">
          <rect x="-20" y="-16" width="40" height="32" fill="#FDECEC" stroke="#B3261E" stroke-width="3.5"/>
          <text x="0" y="6" text-anchor="middle" font-family="Saira, sans-serif" font-size="19" font-weight="800" fill="#B3261E">e</text>
        </g>
        <g id="t4-er2" opacity="0">
          <rect x="-20" y="-16" width="40" height="32" fill="#FDECEC" stroke="#B3261E" stroke-width="3.5"/>
          <text x="0" y="6" text-anchor="middle" font-family="Saira, sans-serif" font-size="19" font-weight="800" fill="#B3261E">e</text>
        </g>
        <g id="t4-er3" opacity="0">
          <rect x="-20" y="-16" width="40" height="32" fill="#FDECEC" stroke="#B3261E" stroke-width="3.5"/>
          <text x="0" y="6" text-anchor="middle" font-family="Saira, sans-serif" font-size="19" font-weight="800" fill="#B3261E">e</text>
        </g>
      </g>

      <!-- LAYER 4: Wide Opaque Publisher, 3 Wide Subscribers (216px -> snug INTERFACE masks!) & 3x2 LOGIC Grid -->
      <g data-layer="4-nodes">
        <rect x="78" y="34" width="704" height="72" fill="#FFFFFF" stroke="#141414" stroke-width="3.5"/>
        <rect x="104" y="22" width="60" height="20" fill="#FFFFFF"/>
        <text x="110" y="37" class="uml-stereotype" style="font-size:12.5px;">CLASS</text>
        <text x="380" y="81" text-anchor="middle" class="uml-title" font-size="33">Publisher</text>
        <text x="676" y="79" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="18" font-weight="600" font-style="italic" fill="#767670">e = event</text>

        <rect id="t4-s1" x="78" y="146" width="216" height="54" fill="#FFFFFF" stroke="#141414" stroke-width="3"/>
        <rect x="90" y="135" width="86" height="20" fill="#FFFFFF"/>
        <text x="95" y="149" class="uml-stereotype" style="font-size:11.5px; letter-spacing:0.08em;">INTERFACE</text>
        <text x="186" y="182" text-anchor="middle" class="uml-title" font-size="21">Subscriber 1</text>

        <rect id="t4-s2" x="322" y="146" width="216" height="54" fill="#FFFFFF" stroke="#141414" stroke-width="3"/>
        <rect x="334" y="135" width="86" height="20" fill="#FFFFFF"/>
        <text x="339" y="149" class="uml-stereotype" style="font-size:11.5px; letter-spacing:0.08em;">INTERFACE</text>
        <text x="430" y="182" text-anchor="middle" class="uml-title" font-size="21">Subscriber 2</text>

        <rect id="t4-s3" x="566" y="146" width="216" height="54" fill="#FFFFFF" stroke="#141414" stroke-width="3"/>
        <rect x="578" y="135" width="86" height="20" fill="#FFFFFF"/>
        <text x="583" y="149" class="uml-stereotype" style="font-size:11.5px; letter-spacing:0.08em;">INTERFACE</text>
        <text x="674" y="182" text-anchor="middle" class="uml-title" font-size="21">Subscriber 3</text>

        <rect id="t4-l1" x="78" y="244" width="216" height="56" fill="#FFFFFF" stroke="#0B57D0" stroke-width="3.5"/>
        <text x="186" y="280" text-anchor="middle" font-family="Saira, sans-serif" font-size="22" font-weight="800" fill="#0B57D0">LOGIC</text>
        <rect id="t4-l2" x="322" y="244" width="216" height="56" fill="#FFFFFF" stroke="#0B57D0" stroke-width="3.5"/>
        <text x="430" y="280" text-anchor="middle" font-family="Saira, sans-serif" font-size="22" font-weight="800" fill="#0B57D0">LOGIC</text>
        <rect id="t4-l3" x="566" y="244" width="216" height="56" fill="#FFFFFF" stroke="#0B57D0" stroke-width="3.5"/>
        <text x="674" y="280" text-anchor="middle" font-family="Saira, sans-serif" font-size="22" font-weight="800" fill="#0B57D0">LOGIC</text>

        <rect id="t4-l4" x="78" y="338" width="216" height="56" fill="#FFFFFF" stroke="#0B57D0" stroke-width="3.5"/>
        <text x="186" y="374" text-anchor="middle" font-family="Saira, sans-serif" font-size="22" font-weight="800" fill="#0B57D0">LOGIC</text>
        <rect id="t4-l5" x="322" y="338" width="216" height="56" fill="#FFFFFF" stroke="#0B57D0" stroke-width="3.5"/>
        <text x="430" y="374" text-anchor="middle" font-family="Saira, sans-serif" font-size="22" font-weight="800" fill="#0B57D0">LOGIC</text>
        <rect id="t4-l6" x="566" y="338" width="216" height="56" fill="#FFFFFF" stroke="#0B57D0" stroke-width="3.5"/>
        <text x="674" y="374" text-anchor="middle" font-family="Saira, sans-serif" font-size="22" font-weight="800" fill="#0B57D0">LOGIC</text>
      </g>
    </g>

    <!-- LAYER 5: Clean UNDEBUGGABLE Stamp ONLY (NO extra text, NO outer box!) -->
    <g data-layer="5-overlays">
      <g id="t4-stamp" opacity="0">
        <circle cx="430" cy="222" r="158" fill="none" stroke="#B3261E" stroke-width="24"/>
        <line x1="318" y1="334" x2="542" y2="110" stroke="#B3261E" stroke-width="24"/>
        <text x="430" y="248" text-anchor="middle" font-family="Saira, sans-serif" font-size="84" font-weight="900" letter-spacing="2.5" fill="none" stroke="#FFFFFF" stroke-width="10" aria-hidden="true">UNDEBUGGABLE</text>
        <text x="430" y="248" text-anchor="middle" font-family="Saira, sans-serif" font-size="84" font-weight="900" letter-spacing="2.5" fill="#141414">UNDEBUGGABLE</text>
      </g>
    </g>
  </svg>`;

  const scene = host.querySelector('#t4-scene');
  const wPurple = host.querySelector('#t4-w-purple');
  const wRed1 = host.querySelector('#t4-w-red1');
  const wRed2 = host.querySelector('#t4-w-red2');
  const wRed3 = host.querySelector('#t4-w-red3');
  const gePurple = host.querySelector('#t4-ge-purple');
  const geR1 = host.querySelector('#t4-ge-r1');
  const geR2 = host.querySelector('#t4-ge-r2');
  const geR3 = host.querySelector('#t4-ge-r3');
  const ePurple = host.querySelector('#t4-e-purple');
  const er1 = host.querySelector('#t4-er1');
  const er2 = host.querySelector('#t4-er2');
  const er3 = host.querySelector('#t4-er3');
  const stamp = host.querySelector('#t4-stamp');

  function runPhase0() {
    // Phase 0: Send 1 purple 'e' into Publisher -> Sub 3 -> draw purple wire -> WAIT for command!
    scene.style.opacity = '1';
    scene.style.filter = 'none';
    stamp.style.opacity = '0';
    [ePurple, er1, er2, er3].forEach((el) => (el.style.opacity = '0'));
    [wPurple, wRed1, wRed2, wRed3].forEach((w) => hideStrokeInstant(w));

    pool.delay(() => {
      travelAlongPath(pool, ePurple, gePurple, {
        duration: 1450,
        ease: EF_MECH,
        hideOnEnd: true,
        arriveAt: 0.85,
        onEnterTarget: () => pulseBox(pool, host.querySelector('#t4-s3'), '#F3E8FF', 750),
        onArrive: () => {
          drawStroke(pool, wPurple, { duration: 1350, ease: EF_MECH });
          pool.delay(() => pulseBox(pool, host.querySelector('#t4-l3'), '#F3E8FF', 750), 220);
          pool.delay(() => pulseBox(pool, host.querySelector('#t4-l6'), '#F3E8FF', 750), 540);
          pool.delay(() => pulseBox(pool, host.querySelector('#t4-l5'), '#F3E8FF', 750), 840);
          pool.delay(() => pulseBox(pool, host.querySelector('#t4-l2'), '#F3E8FF', 750), 1080);
          pool.delay(() => pulseBox(pool, host.querySelector('#t4-l1'), '#F3E8FF', 750), 1260);
        },
      });
    }, 650);
  }

  function runPhase1() {
    // Phase 1 (after presenter command): Keep purple wire -> fire 3 RED 'e's simultaneously
    // into Publisher -> all 3 Subscribers -> draw cascading LOGIC wires -> stamp UNDEBUGGABLE!
    scene.style.opacity = '1';
    scene.style.filter = 'none';
    stamp.style.opacity = '0';
    wPurple.style.opacity = '1';
    wPurple.style.strokeDasharray = '';
    wPurple.style.strokeDashoffset = '';
    [wRed1, wRed2, wRed3].forEach((w) => hideStrokeInstant(w));

    // Fire 3 red 'e' packets simultaneously from outside right -> Publisher -> Sub 1, Sub 2, Sub 3!
    travelAlongPath(pool, er1, geR1, {
      duration: 1550,
      ease: EF_MECH,
      hideOnEnd: true,
      arriveAt: 0.85,
      onEnterTarget: () => pulseBox(pool, host.querySelector('#t4-s1'), '#FDECEC', 780),
      onArrive: () => {
        drawStroke(pool, wRed1, { duration: 1200, ease: EF_MECH });
        pool.delay(() => pulseBox(pool, host.querySelector('#t4-l1'), '#FDECEC', 700), 180);
        pool.delay(() => pulseBox(pool, host.querySelector('#t4-l4'), '#FDECEC', 700), 480);
      },
    });
    travelAlongPath(pool, er2, geR2, {
      duration: 1450,
      delay: 120,
      ease: EF_MECH,
      hideOnEnd: true,
      arriveAt: 0.85,
      onEnterTarget: () => pulseBox(pool, host.querySelector('#t4-s2'), '#EBF2FF', 780),
      onArrive: () => {
        drawStroke(pool, wRed2, { duration: 1200, ease: EF_MECH });
        pool.delay(() => pulseBox(pool, host.querySelector('#t4-l2'), '#EBF2FF', 700), 220);
        pool.delay(() => pulseBox(pool, host.querySelector('#t4-l5'), '#EBF2FF', 700), 560);
      },
    });
    travelAlongPath(pool, er3, geR3, {
      duration: 1350,
      delay: 240,
      ease: EF_MECH,
      hideOnEnd: true,
      arriveAt: 0.85,
      onEnterTarget: () => pulseBox(pool, host.querySelector('#t4-s3'), '#FEF3C7', 780),
      onArrive: () => {
        drawStroke(pool, wRed3, { duration: 1200, ease: EF_MECH });
        pool.delay(() => pulseBox(pool, host.querySelector('#t4-l3'), '#FEF3C7', 700), 200);
        pool.delay(() => pulseBox(pool, host.querySelector('#t4-l6'), '#FEF3C7', 700), 520);
      },
    });

    // Stamp ONLY "UNDEBUGGABLE" once cascading wires finish drawing!
    pool.delay(() => {
      scene.style.opacity = '0.32';
      scene.style.filter = 'blur(3px)';
      stamp.style.opacity = '1';
      pool.track(animate(stamp, { opacity: [0, 1], duration: 520, ease: EF_SNAP }));
    }, 3250);
  }

  if (phase === 1) runPhase1();
  else runPhase0();
}

/* ==========================================================================
   TOPIC 5 — PHỤ THUỘC THỨ TỰ (ORDERING DEPENDENCY)
   - Event drops FROM OUTSIDE TOP into Publisher -> emerges to Subscribers
   - Slower, calm pacing for both Expectation and Reality phases
   ========================================================================== */
function buildTopic5(host, pool) {
  host.innerHTML = `
  <svg viewBox="0 0 860 440">
    <!-- LAYER 2: Visual Dotted Paths + Upward Arrows + Inner-to-Inner Motion Guides -->
    <g data-layer="2-paths">
      <path d="M 430,14 L 430,82" fill="none" stroke="#767670" stroke-width="2.6" stroke-dasharray="6 5"/>
      <path d="M 160,122 L 54,122 L 54,252 L 125,252" fill="none" stroke="#141414" stroke-width="3.2" stroke-dasharray="7 6"/>
      <path d="M 700,112 L 792,112 L 792,252 L 735,252" fill="none" stroke="#141414" stroke-width="3.2" stroke-dasharray="7 6"/>
      <path d="M 700,136 L 824,136 L 824,348 L 535,348" fill="none" stroke="#141414" stroke-width="3.2" stroke-dasharray="7 6"/>

      <path d="M 230,218 L 230,178" stroke="#141414" stroke-width="3"/>
      <polygon class="uml-head-inherit" points="222,180 230,166 238,180"/>
      <path d="M 630,218 L 630,178" stroke="#141414" stroke-width="3"/>
      <polygon class="uml-head-inherit" points="622,180 630,166 638,180"/>
      <path d="M 430,314 L 430,178" stroke="#141414" stroke-width="3"/>
      <polygon class="uml-head-inherit" points="422,180 430,166 438,180"/>

      <!-- Inner-to-Inner Motion Guides (Including Top -> Publisher entry!) -->
      <path id="t5-gin" d="M 430,4 L 430,122" fill="none" stroke="none"/>
      <path id="t5-g1" d="M 250,122 L 54,122 L 54,252 L 230,252" fill="none" stroke="none"/>
      <path id="t5-g2" d="M 610,112 L 792,112 L 792,252 L 630,252" fill="none" stroke="none"/>
      <path id="t5-g3" d="M 610,136 L 824,136 L 824,348 L 430,348" fill="none" stroke="none"/>
    </g>

    <!-- LAYER 3: Event Pills (STRICTLY UNDER Layer 4 Opaque Boxes!) -->
    <g data-layer="3-packets">
      <g id="t5-ein" opacity="0"><rect x="-40" y="-16" width="80" height="32" fill="#0B57D0" stroke="#141414" stroke-width="2.5"/><text x="0" y="6" text-anchor="middle" font-family="Saira, sans-serif" font-size="15" font-weight="800" fill="#FFF">Event</text></g>
      <g id="t5-e1" opacity="0"><rect x="-40" y="-16" width="80" height="32" fill="#0B57D0" stroke="#141414" stroke-width="2.5"/><text x="0" y="6" text-anchor="middle" font-family="Saira, sans-serif" font-size="15" font-weight="800" fill="#FFF">Event</text></g>
      <g id="t5-e2" opacity="0"><rect x="-40" y="-16" width="80" height="32" fill="#0B57D0" stroke="#141414" stroke-width="2.5"/><text x="0" y="6" text-anchor="middle" font-family="Saira, sans-serif" font-size="15" font-weight="800" fill="#FFF">Event</text></g>
      <g id="t5-e3" opacity="0"><rect x="-40" y="-16" width="80" height="32" fill="#0B57D0" stroke="#141414" stroke-width="2.5"/><text x="0" y="6" text-anchor="middle" font-family="Saira, sans-serif" font-size="15" font-weight="800" fill="#FFF">Event</text></g>
    </g>

    <!-- LAYER 4: Opaque Publisher & 3 Subscribers -->
    <g data-layer="4-nodes">
      <rect id="t5-pub" x="160" y="82" width="540" height="82" fill="#FFFFFF" stroke="#141414" stroke-width="3.5"/>
      <rect x="186" y="70" width="76" height="20" fill="#FFFFFF"/>
      <text x="194" y="85" class="uml-stereotype" font-size="13">CLASS</text>
      <text x="430" y="134" text-anchor="middle" class="uml-title" font-size="34">Publisher</text>

      <rect id="t5-b1" x="125" y="218" width="210" height="68" fill="#FFFFFF" stroke="#141414" stroke-width="3"/>
      <text x="230" y="260" text-anchor="middle" class="uml-title" font-size="23">Subscriber 1</text>

      <rect id="t5-b2" x="525" y="218" width="210" height="68" fill="#FFFFFF" stroke="#141414" stroke-width="3"/>
      <text x="630" y="260" text-anchor="middle" class="uml-title" font-size="23">Subscriber 2</text>

      <rect id="t5-b3" x="325" y="314" width="210" height="68" fill="#FFFFFF" stroke="#141414" stroke-width="3"/>
      <text x="430" y="356" text-anchor="middle" class="uml-title" font-size="23">Subscriber 3</text>
    </g>

    <rect id="t5-banner-bg" x="95" y="396" width="670" height="36" fill="#EBF2FF" stroke="#0B57D0" stroke-width="2.5"/>
    <text id="t5-banner-txt" x="430" y="420" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="18" font-weight="800" fill="#0B57D0">
      Kỳ vọng: Tự sắp thứ tự ưu tiên (1 → 2 → 3)
    </text>
  </svg>`;

  const gIn = host.querySelector('#t5-gin');
  const g1 = host.querySelector('#t5-g1');
  const g2 = host.querySelector('#t5-g2');
  const g3 = host.querySelector('#t5-g3');
  const eIn = host.querySelector('#t5-ein');
  const e1 = host.querySelector('#t5-e1');
  const e2 = host.querySelector('#t5-e2');
  const e3 = host.querySelector('#t5-e3');
  const pub = host.querySelector('#t5-pub');
  const b1 = host.querySelector('#t5-b1');
  const b2 = host.querySelector('#t5-b2');
  const b3 = host.querySelector('#t5-b3');
  const bg = host.querySelector('#t5-banner-bg');
  const txt = host.querySelector('#t5-banner-txt');

  function setPillColor(color, label) {
    [eIn, e1, e2, e3].forEach((g) => {
      g.querySelector('rect').setAttribute('fill', color);
      g.querySelector('text').textContent = label;
    });
  }

  let reality = true;

  function cycle() {
    reality = !reality;
    if (!reality) {
      bg.setAttribute('fill', '#EBF2FF');
      bg.setAttribute('stroke', '#0B57D0');
      txt.setAttribute('fill', '#0B57D0');
      txt.textContent = 'Kỳ vọng: Tự sắp thứ tự ưu tiên (1 → 2 → 3)';
      setPillColor('#0B57D0', 'Event');

      // Enter Publisher -> dispatch strictly in order 1 -> 2 -> 3 at calm slower pace!
      travelAlongPath(pool, eIn, gIn, {
        duration: 1050,
        ease: EF_MECH,
        hideOnEnd: true,
        arriveAt: 0.72,
        onEnterTarget: () => pulseBox(pool, pub, '#EBF2FF', 550),
        onArrive: () => {
          travelAlongPath(pool, e1, g1, {
            duration: 2200,
            ease: EF_EASE,
            hideOnEnd: true,
            arriveAt: 0.78,
            onEnterTarget: () => pulseBox(pool, b1, '#EBF2FF', 900),
            onArrive: () => {
              travelAlongPath(pool, e2, g2, {
                duration: 2200,
                delay: 360,
                ease: EF_EASE,
                hideOnEnd: true,
                arriveAt: 0.78,
                onEnterTarget: () => pulseBox(pool, b2, '#EBF2FF', 900),
                onArrive: () => {
                  travelAlongPath(pool, e3, g3, {
                    duration: 2450,
                    delay: 360,
                    ease: EF_EASE,
                    hideOnEnd: true,
                    arriveAt: 0.8,
                    onEnterTarget: () => pulseBox(pool, b3, '#EBF2FF', 900),
                    onArrive: () => pool.delay(cycle, 1800),
                  });
                },
              });
            },
          });
        },
      });
    } else {
      bg.setAttribute('fill', '#FDECEC');
      bg.setAttribute('stroke', '#B3261E');
      txt.setAttribute('fill', '#B3261E');
      txt.textContent = 'Thực tế: Không biết cách ưu tiên thứ tự (? / ? / ?)';
      setPillColor('#B3261E', 'Event ?');

      travelAlongPath(pool, eIn, gIn, {
        duration: 1050,
        ease: EF_MECH,
        hideOnEnd: true,
        arriveAt: 0.72,
        onEnterTarget: () => pulseBox(pool, pub, '#FDECEC', 550),
        onArrive: () => {
          travelAlongPath(pool, e1, g1, { duration: 2650, hideOnEnd: true, arriveAt: 0.78, onEnterTarget: () => pulseBox(pool, b1, '#FDECEC', 950) });
          travelAlongPath(pool, e2, g2, { duration: 2450, delay: 280, hideOnEnd: true, arriveAt: 0.78, onEnterTarget: () => pulseBox(pool, b2, '#FDECEC', 950) });
          travelAlongPath(pool, e3, g3, { duration: 2900, delay: 140, hideOnEnd: true, arriveAt: 0.8, onEnterTarget: () => pulseBox(pool, b3, '#FDECEC', 950) });
          pool.delay(cycle, 4600);
        },
      });
    }
  }

  pool.delay(cycle, 450);
}

const BUILDERS = [buildTopic0, buildTopic1, buildTopic2, buildTopic3, buildTopic4, buildTopic5];

/* ==========================================================================
   SLIDE 09 CONTROLLER — 3-COLUMN STAGE + TRUE CARD-ZOOM FLIP DOCKING
   - Clones the real middle card and smoothly zooms it into the dock slot
   - Bulletproof cleanup on exit / back-navigation (never gets stuck!)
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
  let activeSubPhase = 0;
  let prevStep = 0;
  let isSlideActive = false;

  // Map Reveal fragment step (0..6) -> { topicIdx (0..5), subPhase (0|1) }
  // Step 4 = Topic 4 Phase 0 (1 purple 'e' -> wait), Step 5 = Topic 4 Phase 1 (3 red 'e' -> UNDEBUGGABLE), Step 6 = Topic 5
  function stepToState(step) {
    if (step <= 3) return { topicIdx: step, subPhase: 0 };
    if (step === 4) return { topicIdx: 4, subPhase: 0 };
    if (step === 5) return { topicIdx: 4, subPhase: 1 };
    return { topicIdx: 5, subPhase: 0 };
  }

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
      if (isFilled) {
        if (t.side === 'pro') pros++;
        else cons++;
        slot.innerHTML = `
          <div class="dock-card-sub">${t.side === 'pro' ? '[+] ƯU ĐIỂM' : '[!] NHƯỢC ĐIỂM'} 0${(i % 3) + 1}</div>
          <div class="dock-card-title">${t.short}</div>
          <div class="dock-mini-svg">${t.miniSvg}</div>
        `;
      } else {
        slot.innerHTML = `<span class="dock-slot-empty">0${(i % 3) + 1} // CHỜ</span>`;
      }
    });
    proCnt.textContent = `${pros}/3`;
    conCnt.textContent = `${cons}/3`;
  }

  /**
   * True Video-Style Card Zoom FLIP:
   * Captures the actual middle card HTML snapshot (title + SVG diagram) and smoothly
   * zooms/shrinks it directly into the target Advantages/Disadvantages dock slot!
   */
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

    // Strip IDs from cloned SVG snapshot so they never collide with the live stage SVG
    flyer.innerHTML = snapshotHtml.replace(/\sid="[^"]*"/g, '');
    flyer.style.left = `${x0}px`;
    flyer.style.top = `${y0}px`;
    flyer.style.width = `${w0}px`;
    flyer.style.height = `${h0}px`;
    flyer.style.transformOrigin = '0 0';
    flyer.style.transform = 'none';
    flyer.style.visibility = 'visible';
    flyer.style.opacity = '1';

    // Temporarily keep destination slot subtle until zoomed card locks in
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

  function showTopic(idx, withDockFrom = null, subPhase = 0) {
    // Capture current middle card BEFORE replacing it so we can zoom the real card into dock!
    const snapshotHtml =
      withDockFrom !== null && withDockFrom >= 0 && withDockFrom < idx && mainCard
        ? mainCard.innerHTML
        : null;

    stagePool.clear();
    if (!snapshotHtml) hideFlyer();

    const sameTopicPhaseAdvance = idx === activeIdx && subPhase !== activeSubPhase && idx === 4;
    activeIdx = idx;
    activeSubPhase = subPhase;
    const t = TOPICS[idx];

    const highestDock = idx === TOPICS.length - 1 ? TOPICS.length - 1 : idx - 1;
    renderDockSlots(highestDock, idx === TOPICS.length - 1 ? 5 : -1);

    if (snapshotHtml) {
      animateCardZoomToDock(withDockFrom, snapshotHtml);
    }

    titleEl.textContent = t.title;
    enBadge.textContent = t.en;
    enBadge.className = `stage-card-en ${t.side === 'pro' ? 'is-pro' : 'is-con'}`;

    BUILDERS[idx](svgHost, stagePool, subPhase);

    if (!sameTopicPhaseAdvance) {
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
      BUILDERS[i](svgHost, stagePool, i === 4 ? 1 : 0);
    });
  });

  return {
    enter: () => {
      isSlideActive = true;
      prevStep = 0;
      activeSubPhase = 0;
      hideFlyer();
      showTopic(0, null, 0);
    },
    exit: () => {
      isSlideActive = false;
      stagePool.clear();
      hideFlyer();
    },
    setStep: (step) => {
      const next = stepToState(step);
      // If arriving on Slide 9 from another slide (e.g. Slide 10 -> Slide 9 backwards),
      // NEVER trigger a dock-zoom fly animation and ALWAYS clear any stale flyer!
      if (!isSlideActive) {
        isSlideActive = true;
        prevStep = step;
        hideFlyer();
        showTopic(next.topicIdx, null, next.subPhase);
        return;
      }
      const prev = stepToState(prevStep);
      const from = next.topicIdx > prev.topicIdx ? prev.topicIdx : null;
      prevStep = step;
      showTopic(next.topicIdx, from, next.subPhase);
    },
    replay: () => {
      hideFlyer();
      showTopic(activeIdx, null, activeSubPhase);
    },
  };
}
