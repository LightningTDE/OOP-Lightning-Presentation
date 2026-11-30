import {
  SlideMotionPool,
  EF_SNAP,
  EF_MECH,
  EF_EASE,
  animate,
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
    miniSvg: `<svg viewBox="0 0 220 100"><path d="M41,54 V32 M110,68 V32 M179,54 V32" stroke="#141414" stroke-width="2"/><rect x="35" y="10" width="150" height="22" fill="#FFF" stroke="#141414" stroke-width="2.5"/><text x="110" y="25" text-anchor="middle" font-size="11" font-weight="800" font-family="Saira">Publisher</text><rect x="12" y="54" width="58" height="20" fill="#FFF" stroke="#141414" stroke-width="2"/><rect x="81" y="68" width="58" height="20" fill="#FFFA00" stroke="#141414" stroke-width="2"/><rect x="150" y="54" width="58" height="20" fill="#FFF" stroke="#767670" stroke-width="2" stroke-dasharray="4 3"/></svg>`,
  },
  {
    id: 1,
    side: 'pro',
    title: 'Giao tiếp hiệu quả',
    en: '[+] EFFICIENT COMMUNICATION',
    short: 'Giao tiếp hiệu quả',
    miniSvg: `<svg viewBox="0 0 220 100"><path d="M35,23 H16 V66 H34 M185,23 H204 V66 H186" fill="none" stroke="#0B57D0" stroke-width="2.5" stroke-dasharray="4 3"/><rect x="35" y="12" width="150" height="22" fill="#FFF" stroke="#141414" stroke-width="2.5"/><text x="110" y="27" text-anchor="middle" font-size="11" font-weight="800" font-family="Saira">Publisher</text><rect x="28" y="56" width="56" height="20" fill="#EBF2FF" stroke="#0B57D0" stroke-width="2"/><rect x="136" y="56" width="56" height="20" fill="#EBF2FF" stroke="#0B57D0" stroke-width="2"/><rect x="82" y="74" width="56" height="18" fill="#F5F5F0" stroke="#767670" stroke-width="1.5"/></svg>`,
  },
  {
    id: 2,
    side: 'pro',
    title: 'Tính nhất quán',
    en: '[+] CONSISTENCY',
    short: 'Tính nhất quán',
    miniSvg: `<svg viewBox="0 0 220 100"><rect x="35" y="12" width="150" height="22" fill="#FFF" stroke="#141414" stroke-width="2.5"/><text x="110" y="27" text-anchor="middle" font-size="11" font-weight="800" font-family="Saira">Publisher</text><rect x="22" y="58" width="76" height="26" fill="#FFF" stroke="#141414" stroke-width="2"/><rect x="122" y="58" width="76" height="26" fill="#FFF" stroke="#141414" stroke-width="2"/><rect x="8" y="34" width="26" height="14" fill="#B84A00"/><rect x="186" y="34" width="26" height="14" fill="#0B57D0"/><rect x="97" y="38" width="26" height="14" fill="#0B6E4F"/></svg>`,
  },
  {
    id: 3,
    side: 'con',
    title: 'Độ phức tạp',
    en: '[!] COMPLEXITY',
    short: 'Độ phức tạp',
    miniSvg: `<svg viewBox="0 0 220 100"><path d="M30,20 H10 V80 H35 M190,20 H210 V82 H160 M60,30 V62 M155,30 V74 M110,30 V50 H185" fill="none" stroke="#B3261E" stroke-width="2" stroke-dasharray="3 2"/><rect x="30" y="10" width="160" height="20" fill="#FDECEC" stroke="#B3261E" stroke-width="2.5"/><rect x="20" y="48" width="46" height="16" fill="#FFF" stroke="#B3261E" stroke-width="2"/><rect x="86" y="44" width="46" height="16" fill="#FFF" stroke="#B3261E" stroke-width="2"/><rect x="44" y="74" width="46" height="16" fill="#FFF" stroke="#B3261E" stroke-width="2"/><rect x="134" y="70" width="46" height="16" fill="#FFF" stroke="#B3261E" stroke-width="2"/></svg>`,
  },
  {
    id: 4,
    side: 'con',
    title: 'Cập nhật dây chuyền',
    en: '[!] UNEXPECTED UPDATES',
    short: 'Cập nhật dây chuyền',
    miniSvg: `<svg viewBox="0 0 220 100"><rect x="35" y="6" width="150" height="16" fill="#FFF" stroke="#141414" stroke-width="2"/><rect x="24" y="30" width="48" height="14" fill="#EBF2FF" stroke="#0B57D0" stroke-width="1.5"/><rect x="86" y="30" width="48" height="14" fill="#EBF2FF" stroke="#0B57D0" stroke-width="1.5"/><rect x="148" y="30" width="48" height="14" fill="#EBF2FF" stroke="#0B57D0" stroke-width="1.5"/><circle cx="110" cy="46" r="19" fill="none" stroke="#B3261E" stroke-width="3.5"/><line x1="96" y1="32" x2="124" y2="60" stroke="#B3261E" stroke-width="3.5"/><text x="110" y="90" text-anchor="middle" font-size="11" font-weight="800" fill="#B3261E" font-family="Saira">UNDEBUGGABLE</text></svg>`,
  },
  {
    id: 5,
    side: 'con',
    title: 'Phụ thuộc thứ tự',
    en: '[!] ORDERING DEPENDENCY',
    short: 'Phụ thuộc thứ tự',
    miniSvg: `<svg viewBox="0 0 220 100"><rect x="35" y="12" width="150" height="22" fill="#FFF" stroke="#141414" stroke-width="2.5"/><text x="110" y="27" text-anchor="middle" font-size="11" font-weight="800" font-family="Saira">Publisher</text><rect x="14" y="54" width="54" height="20" fill="#FFF" stroke="#141414" stroke-width="2"/><rect x="83" y="68" width="54" height="20" fill="#FFF" stroke="#141414" stroke-width="2"/><rect x="152" y="54" width="54" height="20" fill="#FFF" stroke="#141414" stroke-width="2"/><rect x="8" y="32" width="24" height="14" fill="#B3261E"/><rect x="188" y="32" width="24" height="14" fill="#B3261E"/><rect x="98" y="42" width="24" height="14" fill="#B3261E"/></svg>`,
  },
];

/* ==========================================================================
   6 STAGE SVG BUILDERS — STRICT 5-LAYER STANDARD (PACKETS ALWAYS UNDER BOXES
   AND SLIDE COMPLETELY INSIDE TARGET SUBSCRIBERS!) + READABLE PACING
   ========================================================================== */

function buildTopic0(host, pool) {
  host.innerHTML = `
  <svg viewBox="0 0 860 440">
    <!-- LAYER 2: Connection Arrows -->
    <g data-layer="2-paths">
      <g id="t0-a1">
        <path d="M 190,214 L 190,136" stroke="#141414" stroke-width="3.2"/>
        <polygon class="uml-head-solid" points="182,140 190,126 198,140"/>
      </g>
      <g id="t0-a2">
        <path d="M 520,214 L 520,136" stroke="#141414" stroke-width="3.2"/>
        <polygon class="uml-head-solid" points="512,140 520,126 528,140"/>
      </g>
      <g id="t0-a3">
        <path d="M 355,320 L 355,136" stroke="#141414" stroke-width="3.2"/>
        <polygon class="uml-head-solid" points="347,140 355,126 363,140"/>
      </g>
      <g id="t0-a4" opacity="0.16">
        <path d="M 675,320 L 675,136" stroke="#0B6E4F" stroke-width="3.5"/>
        <polygon fill="#0B6E4F" points="667,140 675,126 683,140"/>
      </g>
    </g>

    <!-- LAYER 4: Opaque UML Boxes -->
    <g data-layer="4-nodes">
      <rect x="120" y="42" width="620" height="84" fill="#FFFFFF" stroke="#141414" stroke-width="3.5"/>
      <rect x="148" y="30" width="76" height="22" fill="#FFFFFF"/>
      <text x="156" y="46" class="uml-stereotype">CLASS</text>
      <text x="430" y="96" text-anchor="middle" class="uml-title" font-size="34">Publisher</text>

      <g id="t0-s1">
        <rect x="75" y="214" width="230" height="72" fill="#FFFFFF" stroke="#141414" stroke-width="3"/>
        <text x="190" y="259" text-anchor="middle" class="uml-title" font-size="24">Subscriber 1</text>
      </g>
      <g id="t0-s2">
        <rect x="405" y="214" width="230" height="72" fill="#FFFFFF" stroke="#141414" stroke-width="3"/>
        <text x="520" y="259" text-anchor="middle" class="uml-title" font-size="24">Subscriber 2</text>
      </g>
      <g id="t0-s3">
        <rect x="240" y="320" width="230" height="72" fill="#FFFFFF" stroke="#141414" stroke-width="3"/>
        <text x="355" y="365" text-anchor="middle" class="uml-title" font-size="24">Subscriber 3</text>
      </g>
      <g id="t0-s4" opacity="0.16">
        <rect x="560" y="320" width="230" height="72" fill="#FFFA00" stroke="#141414" stroke-width="3.5"/>
        <text x="675" y="365" text-anchor="middle" class="uml-title" font-size="24">Subscriber 4</text>
      </g>
    </g>

    <rect x="235" y="404" width="390" height="30" fill="#E9F7F1" stroke="#0B6E4F" stroke-width="2"/>
    <text id="t0-log" x="430" y="425" text-anchor="middle" font-family="Saira, sans-serif" font-size="16" font-weight="800" fill="#0B6E4F">RUNTIME: ATTACH / DETACH LINH HOẠT</text>
  </svg>`;

  const s1 = [host.querySelector('#t0-s1'), host.querySelector('#t0-a1')];
  const s3 = [host.querySelector('#t0-s3'), host.querySelector('#t0-a3')];
  const s4 = [host.querySelector('#t0-s4'), host.querySelector('#t0-a4')];
  const log = host.querySelector('#t0-log');

  let phase = 0;
  function cycle() {
    phase = (phase + 1) % 4;
    if (phase === 1) {
      log.textContent = '+ attach(Subscriber 4)';
      pool.track(animate(s4, { opacity: [0.16, 1], duration: 720, ease: EF_SNAP }));
    } else if (phase === 2) {
      log.textContent = '− detach(Subscriber 3)';
      pool.track(animate(s3, { opacity: [1, 0.18], duration: 700, ease: EF_MECH }));
    } else if (phase === 3) {
      log.textContent = '+ attach(Sub 3)  |  − detach(Sub 1)';
      pool.track(animate(s3, { opacity: [0.18, 1], duration: 700, ease: EF_SNAP }));
      pool.track(animate(s1, { opacity: [1, 0.18], duration: 700, ease: EF_MECH }));
    } else {
      log.textContent = '+ attach(Sub 1)  |  − detach(Sub 4)';
      pool.track(animate(s1, { opacity: [0.18, 1], duration: 700, ease: EF_SNAP }));
      pool.track(animate(s4, { opacity: [1, 0.16], duration: 700, ease: EF_MECH }));
    }
    pool.delay(cycle, 2500);
  }
  pool.delay(cycle, 900);
}

function buildTopic1(host, pool) {
  host.innerHTML = `
  <svg viewBox="0 0 860 440">
    <!-- LAYER 2: Visual Dotted Paths + Inner-to-Inner Motion Guides -->
    <g data-layer="2-paths">
      <path d="M 170,120 L 58,120 L 58,248 L 140,248" fill="none" stroke="#0B57D0" stroke-width="3.5" stroke-dasharray="7 6"/>
      <path d="M 690,120 L 802,120 L 802,248 L 720,248" fill="none" stroke="#0B57D0" stroke-width="3.5" stroke-dasharray="7 6"/>
      <!-- Subscription upward lines -->
      <path d="M 245,214 L 245,172" stroke="#141414" stroke-width="3"/>
      <polygon class="uml-head-solid" points="237,176 245,162 253,176"/>
      <path d="M 615,214 L 615,172" stroke="#141414" stroke-width="3"/>
      <polygon class="uml-head-solid" points="607,176 615,162 623,176"/>
      <path d="M 430,312 L 430,172" stroke="#767670" stroke-width="2.5" stroke-dasharray="6 4"/>
      <polygon fill="#767670" points="422,176 430,162 438,176"/>

      <!-- Motion Guides: start DEEP INSIDE Publisher (x=265 / 595) -> end DEEP INSIDE Sub1/Sub2 (x=245 / 615)! -->
      <path id="t1-g1" d="M 265,120 L 58,120 L 58,248 L 245,248" fill="none" stroke="none"/>
      <path id="t1-g2" d="M 595,120 L 802,120 L 802,248 L 615,248" fill="none" stroke="none"/>
    </g>

    <!-- LAYER 3: Moving Event Pills (STRICTLY UNDER Layer 4 Opaque Boxes!) -->
    <g data-layer="3-packets">
      <g id="t1-ev1" opacity="0">
        <rect x="-42" y="-18" width="84" height="36" fill="#0B57D0" stroke="#141414" stroke-width="2.5"/>
        <text x="0" y="6" text-anchor="middle" font-family="Saira" font-size="16" font-weight="800" fill="#FFFFFF">Event</text>
      </g>
      <g id="t1-ev2" opacity="0">
        <rect x="-42" y="-18" width="84" height="36" fill="#0B57D0" stroke="#141414" stroke-width="2.5"/>
        <text x="0" y="6" text-anchor="middle" font-family="Saira" font-size="16" font-weight="800" fill="#FFFFFF">Event</text>
      </g>
    </g>

    <!-- LAYER 4: Opaque Publisher & Subscriber Nodes -->
    <g data-layer="4-nodes">
      <rect x="170" y="76" width="520" height="86" fill="#FFFFFF" stroke="#141414" stroke-width="3.5"/>
      <text x="430" y="130" text-anchor="middle" class="uml-title" font-size="34">Publisher</text>

      <rect id="t1-b1" x="140" y="214" width="210" height="68" fill="#FFFFFF" stroke="#141414" stroke-width="3"/>
      <text x="245" y="257" text-anchor="middle" class="uml-title" font-size="23">Subscriber 1</text>

      <rect id="t1-b2" x="510" y="214" width="210" height="68" fill="#FFFFFF" stroke="#141414" stroke-width="3"/>
      <text x="615" y="257" text-anchor="middle" class="uml-title" font-size="23">Subscriber 2</text>

      <rect x="325" y="312" width="210" height="68" fill="#F5F5F0" stroke="#767670" stroke-width="2.5"/>
      <text x="430" y="352" text-anchor="middle" class="uml-title" font-size="22" fill="#5C5C5C">Subscriber 3</text>
    </g>

    <text x="430" y="422" text-anchor="middle" font-family="Be Vietnam Pro" font-size="18" font-weight="800" fill="#0B6E4F">✓ No unnecessary updates</text>
  </svg>`;

  const g1 = host.querySelector('#t1-g1');
  const g2 = host.querySelector('#t1-g2');
  const ev1 = host.querySelector('#t1-ev1');
  const ev2 = host.querySelector('#t1-ev2');
  const b1 = host.querySelector('#t1-b1');
  const b2 = host.querySelector('#t1-b2');

  function fire() {
    travelAlongPath(pool, ev1, g1, {
      duration: 1650,
      ease: EF_EASE,
      hideOnEnd: true,
      arriveAt: 0.78,
      onEnterTarget: () => pulseBox(pool, b1, '#FFFA00', 820),
    });
    travelAlongPath(pool, ev2, g2, {
      duration: 1650,
      delay: 320,
      ease: EF_EASE,
      hideOnEnd: true,
      arriveAt: 0.78,
      onEnterTarget: () => pulseBox(pool, b2, '#FFFA00', 820),
    });
    pool.delay(fire, 3000);
  }
  fire();
}

function buildTopic2(host, pool) {
  host.innerHTML = `
  <svg viewBox="0 0 860 440">
    <!-- LAYER 2: Paths & Inner-to-Inner Motion Guides -->
    <g data-layer="2-paths">
      <path d="M 150,118 L 58,118 L 58,278 L 145,278" fill="none" stroke="#141414" stroke-width="3.2" stroke-dasharray="7 6"/>
      <path d="M 710,118 L 802,118 L 802,278 L 715,278" fill="none" stroke="#141414" stroke-width="3.2" stroke-dasharray="7 6"/>
      <path d="M 270,226 L 270,172" stroke="#141414" stroke-width="3"/>
      <polygon class="uml-head-solid" points="262,176 270,162 278,176"/>
      <path d="M 590,226 L 590,172" stroke="#141414" stroke-width="3"/>
      <polygon class="uml-head-solid" points="582,176 590,162 598,176"/>

      <path id="t2-g1" d="M 245,118 L 58,118 L 58,278 L 265,278" fill="none" stroke="none"/>
      <path id="t2-g2" d="M 615,118 L 802,118 L 802,278 L 595,278" fill="none" stroke="none"/>
    </g>

    <!-- LAYER 3: Moving Event Pills (STRICTLY UNDER Layer 4 Opaque Boxes!) -->
    <g data-layer="3-packets">
      <g id="t2-ev-l" opacity="0">
        <rect id="t2-ev-l-r" x="-48" y="-19" width="96" height="38" fill="#B84A00" stroke="#141414" stroke-width="2.5"/>
        <text id="t2-ev-l-t" x="0" y="6" text-anchor="middle" font-family="Saira" font-size="16" font-weight="800" fill="#FFFFFF">Event1</text>
      </g>
      <g id="t2-ev-r" opacity="0">
        <rect id="t2-ev-r-r" x="-48" y="-19" width="96" height="38" fill="#0B57D0" stroke="#141414" stroke-width="2.5"/>
        <text id="t2-ev-r-t" x="0" y="6" text-anchor="middle" font-family="Saira" font-size="16" font-weight="800" fill="#FFFFFF">Event3</text>
      </g>
    </g>

    <!-- LAYER 4: Opaque Publisher & Subscribers -->
    <g data-layer="4-nodes">
      <rect x="150" y="74" width="560" height="86" fill="#FFFFFF" stroke="#141414" stroke-width="3.5"/>
      <text x="430" y="128" text-anchor="middle" class="uml-title" font-size="34">Publisher</text>

      <rect id="t2-b1" x="145" y="226" width="250" height="106" fill="#FFFFFF" stroke="#141414" stroke-width="3"/>
      <text x="270" y="266" text-anchor="middle" class="uml-title" font-size="24">Subscriber 1</text>
      <text x="270" y="296" text-anchor="middle" class="uml-sub" font-size="15">Subscriptions:</text>
      <text x="270" y="318" text-anchor="middle" class="uml-member" font-size="15.5">Event1, Event3</text>

      <rect id="t2-b2" x="465" y="226" width="250" height="106" fill="#FFFFFF" stroke="#141414" stroke-width="3"/>
      <text x="590" y="266" text-anchor="middle" class="uml-title" font-size="24">Subscriber 2</text>
      <text x="590" y="296" text-anchor="middle" class="uml-sub" font-size="15">Subscriptions:</text>
      <text x="590" y="318" text-anchor="middle" class="uml-member" font-size="15.5">Event2, Event3</text>
    </g>

    <text x="430" y="405" text-anchor="middle" font-family="Be Vietnam Pro" font-size="18" font-weight="800" fill="#0B6E4F">✓ Everything is in sync &amp; consistent</text>
  </svg>`;

  const g1 = host.querySelector('#t2-g1');
  const g2 = host.querySelector('#t2-g2');
  const evL = host.querySelector('#t2-ev-l');
  const evLR = host.querySelector('#t2-ev-l-r');
  const evLT = host.querySelector('#t2-ev-l-t');
  const evR = host.querySelector('#t2-ev-r');
  const evRR = host.querySelector('#t2-ev-r-r');
  const evRT = host.querySelector('#t2-ev-r-t');
  const b1 = host.querySelector('#t2-b1');
  const b2 = host.querySelector('#t2-b2');

  let step = 0;
  function cycle() {
    step = (step + 1) % 3;
    if (step === 1) {
      evLR.setAttribute('fill', '#B84A00');
      evLT.textContent = 'Event1';
      travelAlongPath(pool, evL, g1, {
        duration: 1550,
        hideOnEnd: true,
        arriveAt: 0.78,
        onEnterTarget: () => pulseBox(pool, b1, '#FFFA00', 800),
      });
    } else if (step === 2) {
      evLR.setAttribute('fill', '#0B57D0');
      evLT.textContent = 'Event3';
      evRR.setAttribute('fill', '#0B57D0');
      evRT.textContent = 'Event3';
      travelAlongPath(pool, evL, g1, {
        duration: 1600,
        hideOnEnd: true,
        arriveAt: 0.78,
        onEnterTarget: () => pulseBox(pool, b1, '#EBF2FF', 800),
      });
      travelAlongPath(pool, evR, g2, {
        duration: 1600,
        hideOnEnd: true,
        arriveAt: 0.78,
        onEnterTarget: () => pulseBox(pool, b2, '#EBF2FF', 800),
      });
    } else {
      evRR.setAttribute('fill', '#0B6E4F');
      evRT.textContent = 'Event2';
      travelAlongPath(pool, evR, g2, {
        duration: 1550,
        hideOnEnd: true,
        arriveAt: 0.78,
        onEnterTarget: () => pulseBox(pool, b2, '#E9F7F1', 800),
      });
    }
    pool.delay(cycle, 2550);
  }
  cycle();
}

function buildTopic3(host, pool) {
  host.innerHTML = `
  <svg viewBox="0 0 860 440">
    <!-- LAYER 2: Tangled Red Dotted Web + Inner-to-Inner Motion Guides -->
    <g data-layer="2-paths">
      <path d="M 150,92 L 50,92 L 50,224 L 122,224" fill="none" stroke="#B3261E" stroke-width="3" stroke-dasharray="6 5"/>
      <path d="M 710,92 L 810,92 L 810,224 L 575,224" fill="none" stroke="#B3261E" stroke-width="3" stroke-dasharray="6 5"/>
      <path d="M 150,122 L 32,122 L 32,354 L 195,354" fill="none" stroke="#B3261E" stroke-width="3" stroke-dasharray="6 5"/>
      <path d="M 710,122 L 828,122 L 828,354 L 665,354" fill="none" stroke="#B3261E" stroke-width="3" stroke-dasharray="6 5"/>
      <path d="M 430,140 L 430,285 L 285,285 L 285,314" fill="none" stroke="#B3261E" stroke-width="2.5" stroke-dasharray="5 5"/>

      <path id="t3-g1" d="M 240,92 L 50,92 L 50,224 L 220,224" fill="none" stroke="none"/>
      <path id="t3-g2" d="M 620,92 L 810,92 L 810,224 L 470,224" fill="none" stroke="none"/>
      <path id="t3-g3" d="M 240,122 L 32,122 L 32,354 L 295,354" fill="none" stroke="none"/>
      <path id="t3-g4" d="M 620,122 L 828,122 L 828,354 L 560,354" fill="none" stroke="none"/>
    </g>

    <!-- LAYER 3: 4 Simultaneous Red Event Pills (STRICTLY UNDER Layer 4 Opaque Boxes!) -->
    <g data-layer="3-packets">
      <g id="t3-e1"><rect x="-40" y="-15" width="80" height="30" fill="#B3261E" stroke="#141414" stroke-width="2"/><text x="0" y="5" text-anchor="middle" font-family="Saira" font-size="14" font-weight="800" fill="#FFF">Event1</text></g>
      <g id="t3-e2"><rect x="-40" y="-15" width="80" height="30" fill="#B3261E" stroke="#141414" stroke-width="2"/><text x="0" y="5" text-anchor="middle" font-family="Saira" font-size="14" font-weight="800" fill="#FFF">Event3</text></g>
      <g id="t3-e3"><rect x="-40" y="-15" width="80" height="30" fill="#B3261E" stroke="#141414" stroke-width="2"/><text x="0" y="5" text-anchor="middle" font-family="Saira" font-size="14" font-weight="800" fill="#FFF">Event4</text></g>
      <g id="t3-e4"><rect x="-40" y="-15" width="80" height="30" fill="#B3261E" stroke="#141414" stroke-width="2"/><text x="0" y="5" text-anchor="middle" font-family="Saira" font-size="14" font-weight="800" fill="#FFF">Event5</text></g>
    </g>

    <!-- LAYER 4: Opaque Publisher & 4 Tangled Subscribers -->
    <g data-layer="4-nodes">
      <rect x="150" y="54" width="560" height="84" fill="#FDECEC" stroke="#B3261E" stroke-width="3.5"/>
      <text x="430" y="108" text-anchor="middle" class="uml-title" font-size="34" fill="#B3261E">Publisher</text>

      <rect x="122" y="184" width="210" height="78" fill="#FFFFFF" stroke="#B3261E" stroke-width="3"/>
      <text x="227" y="218" text-anchor="middle" class="uml-title" font-size="21">Subscriber 1</text>
      <text x="227" y="244" text-anchor="middle" class="uml-member" font-size="13.5">Event1, Event2, Event5</text>

      <rect x="365" y="184" width="210" height="78" fill="#FFFFFF" stroke="#B3261E" stroke-width="3"/>
      <text x="470" y="218" text-anchor="middle" class="uml-title" font-size="21">Subscriber 2</text>
      <text x="470" y="244" text-anchor="middle" class="uml-member" font-size="13.5">Event2, Event3, Event4</text>

      <rect x="195" y="314" width="210" height="78" fill="#FFFFFF" stroke="#B3261E" stroke-width="3"/>
      <text x="300" y="348" text-anchor="middle" class="uml-title" font-size="21">Subscriber 3</text>
      <text x="300" y="374" text-anchor="middle" class="uml-member" font-size="13.5">Event1, Event4, Event5</text>

      <rect x="455" y="314" width="210" height="78" fill="#FFFFFF" stroke="#B3261E" stroke-width="3"/>
      <text x="560" y="348" text-anchor="middle" class="uml-title" font-size="21">Subscriber 4</text>
      <text x="560" y="374" text-anchor="middle" class="uml-member" font-size="13.5">Event3, Event4, Event5</text>
    </g>
  </svg>`;

  const pairs = [
    ['#t3-e1', '#t3-g1', 2100, 0],
    ['#t3-e2', '#t3-g2', 2350, 420],
    ['#t3-e3', '#t3-g3', 2600, 820],
    ['#t3-e4', '#t3-g4', 2250, 1150],
  ];
  pairs.forEach(([eid, gid, dur, del]) => {
    travelAlongPath(pool, host.querySelector(eid), host.querySelector(gid), {
      duration: dur,
      delay: del,
      loop: true,
      ease: 'linear',
    });
  });
}

function buildTopic4(host, pool) {
  host.innerHTML = `
  <svg viewBox="0 0 860 440">
    <!-- LAYER 2: Cascading Chain Path -->
    <g data-layer="2-paths">
      <path id="t4-chain" d="M 638,70 L 638,260 L 638,354 L 430,354 L 430,260 L 222,260 L 222,354 L 78,354 L 78,70 L 200,70" fill="none" stroke="#6A1B9A" stroke-width="4.5" opacity="0.3"/>
    </g>

    <!-- LAYER 3: Cascading Event Token (STRICTLY UNDER Layer 4 Opaque Boxes!) -->
    <g data-layer="3-packets">
      <g id="t4-dot" opacity="0">
        <rect x="-22" y="-18" width="44" height="36" fill="#6A1B9A" stroke="#141414" stroke-width="2.5"/>
        <text x="0" y="6" text-anchor="middle" font-family="Saira" font-size="18" font-weight="800" fill="#FFFFFF">e</text>
      </g>
    </g>

    <!-- LAYER 4: Opaque Publisher, Subscribers & 3x2 LOGIC Grid -->
    <g data-layer="4-nodes">
      <rect x="130" y="34" width="600" height="72" fill="#FFFFFF" stroke="#141414" stroke-width="3.5"/>
      <text x="340" y="80" text-anchor="middle" class="uml-title" font-size="32">Publisher</text>
      <text x="595" y="78" text-anchor="middle" font-family="JetBrains Mono" font-size="18" font-weight="700" fill="#6A1B9A">e = event</text>

      <rect id="t4-s1" x="130" y="138" width="184" height="54" fill="#FFFFFF" stroke="#141414" stroke-width="3"/>
      <text x="222" y="173" text-anchor="middle" class="uml-title" font-size="21">Subscriber 1</text>

      <rect id="t4-s2" x="338" y="138" width="184" height="54" fill="#FFFFFF" stroke="#141414" stroke-width="3"/>
      <text x="430" y="173" text-anchor="middle" class="uml-title" font-size="21">Subscriber 2</text>

      <rect id="t4-s3" x="546" y="138" width="184" height="54" fill="#FFFFFF" stroke="#141414" stroke-width="3"/>
      <text x="638" y="173" text-anchor="middle" class="uml-title" font-size="21">Subscriber 3</text>

      <rect id="t4-l1" x="130" y="232" width="184" height="58" fill="#EBF2FF" stroke="#0B57D0" stroke-width="3"/>
      <text x="222" y="269" text-anchor="middle" font-family="Saira" font-size="22" font-weight="800" fill="#0B57D0">LOGIC</text>
      <rect id="t4-l2" x="338" y="232" width="184" height="58" fill="#EBF2FF" stroke="#0B57D0" stroke-width="3"/>
      <text x="430" y="269" text-anchor="middle" font-family="Saira" font-size="22" font-weight="800" fill="#0B57D0">LOGIC</text>
      <rect id="t4-l3" x="546" y="232" width="184" height="58" fill="#EBF2FF" stroke="#0B57D0" stroke-width="3"/>
      <text x="638" y="269" text-anchor="middle" font-family="Saira" font-size="22" font-weight="800" fill="#0B57D0">LOGIC</text>
      <rect id="t4-l4" x="130" y="324" width="184" height="58" fill="#EBF2FF" stroke="#0B57D0" stroke-width="3"/>
      <text x="222" y="361" text-anchor="middle" font-family="Saira" font-size="22" font-weight="800" fill="#0B57D0">LOGIC</text>
      <rect id="t4-l5" x="338" y="324" width="184" height="58" fill="#EBF2FF" stroke="#0B57D0" stroke-width="3"/>
      <text x="430" y="361" text-anchor="middle" font-family="Saira" font-size="22" font-weight="800" fill="#0B57D0">LOGIC</text>
      <rect id="t4-l6" x="546" y="324" width="184" height="58" fill="#EBF2FF" stroke="#0B57D0" stroke-width="3"/>
      <text x="638" y="361" text-anchor="middle" font-family="Saira" font-size="22" font-weight="800" fill="#0B57D0">LOGIC</text>
    </g>

    <!-- LAYER 5: UNDEBUGGABLE Stamp Overlay -->
    <g data-layer="5-overlays">
      <g id="t4-stamp" opacity="0">
        <rect x="110" y="130" width="640" height="200" fill="rgba(255,255,255,0.9)" stroke="#B3261E" stroke-width="4"/>
        <circle cx="430" cy="230" r="82" fill="none" stroke="#B3261E" stroke-width="14"/>
        <line x1="372" y1="172" x2="488" y2="288" stroke="#B3261E" stroke-width="14"/>
        <text x="430" y="232" text-anchor="middle" font-family="Saira, sans-serif" font-size="52" font-weight="900" fill="#141414" stroke="#FFFFFF" stroke-width="6" paint-order="stroke">UNDEBUGGABLE</text>
        <text x="430" y="268" text-anchor="middle" font-family="Be Vietnam Pro" font-size="20" font-weight="800" fill="#B3261E">KHÓ GỠ LỖI</text>
      </g>
    </g>
  </svg>`;

  const chain = host.querySelector('#t4-chain');
  const dot = host.querySelector('#t4-dot');
  const stamp = host.querySelector('#t4-stamp');
  const logicIds = ['#t4-l3', '#t4-l6', '#t4-l5', '#t4-l2', '#t4-l1', '#t4-l4'];

  function runCascade() {
    stamp.style.opacity = '0';
    chain.style.opacity = '0.88';
    logicIds.forEach((id, i) => {
      pool.delay(() => pulseBox(pool, host.querySelector(id), '#FFFA00', 850), 380 + i * 360);
    });
    travelAlongPath(pool, dot, chain, {
      duration: 2950,
      ease: 'linear',
      hideOnEnd: true,
      onArrive: () => {
        stamp.style.opacity = '1';
        pool.track(animate(stamp, { opacity: [0, 1], duration: 380, ease: EF_MECH }));
        pool.delay(runCascade, 3600);
      },
    });
  }
  runCascade();
}

function buildTopic5(host, pool) {
  host.innerHTML = `
  <svg viewBox="0 0 860 440">
    <!-- LAYER 2: Visual Dotted Paths + Inner-to-Inner Motion Guides -->
    <g data-layer="2-paths">
      <path d="M 160,108 L 54,108 L 54,248 L 125,248" fill="none" stroke="#141414" stroke-width="3.2" stroke-dasharray="7 6"/>
      <path d="M 700,108 L 798,108 L 798,248 L 735,248" fill="none" stroke="#141414" stroke-width="3.2" stroke-dasharray="7 6"/>
      <path d="M 700,132 L 824,132 L 824,344 L 535,344" fill="none" stroke="#141414" stroke-width="3.2" stroke-dasharray="7 6"/>

      <path d="M 230,214 L 230,160" stroke="#141414" stroke-width="3"/>
      <polygon class="uml-head-solid" points="222,164 230,150 238,164"/>
      <path d="M 630,214 L 630,160" stroke="#141414" stroke-width="3"/>
      <polygon class="uml-head-solid" points="622,164 630,150 638,164"/>
      <path d="M 430,310 L 430,160" stroke="#141414" stroke-width="3"/>
      <polygon class="uml-head-solid" points="422,164 430,150 438,164"/>

      <!-- Inner-to-Inner Motion Guides -->
      <path id="t5-g1" d="M 250,108 L 54,108 L 54,248 L 230,248" fill="none" stroke="none"/>
      <path id="t5-g2" d="M 610,108 L 798,108 L 798,248 L 630,248" fill="none" stroke="none"/>
      <path id="t5-g3" d="M 610,132 L 824,132 L 824,344 L 430,344" fill="none" stroke="none"/>
    </g>

    <!-- LAYER 3: 3 Event Pills (STRICTLY UNDER Layer 4 Opaque Boxes!) -->
    <g data-layer="3-packets">
      <g id="t5-e1" opacity="0"><rect x="-40" y="-17" width="80" height="34" fill="#0B57D0" stroke="#141414" stroke-width="2.5"/><text x="0" y="6" text-anchor="middle" font-family="Saira" font-size="15" font-weight="800" fill="#FFF">Event</text></g>
      <g id="t5-e2" opacity="0"><rect x="-40" y="-17" width="80" height="34" fill="#0B57D0" stroke="#141414" stroke-width="2.5"/><text x="0" y="6" text-anchor="middle" font-family="Saira" font-size="15" font-weight="800" fill="#FFF">Event</text></g>
      <g id="t5-e3" opacity="0"><rect x="-40" y="-17" width="80" height="34" fill="#0B57D0" stroke="#141414" stroke-width="2.5"/><text x="0" y="6" text-anchor="middle" font-family="Saira" font-size="15" font-weight="800" fill="#FFF">Event</text></g>
    </g>

    <!-- LAYER 4: Opaque Publisher & 3 Subscribers -->
    <g data-layer="4-nodes">
      <rect x="160" y="64" width="540" height="84" fill="#FFFFFF" stroke="#141414" stroke-width="3.5"/>
      <text x="430" y="118" text-anchor="middle" class="uml-title" font-size="34">Publisher</text>

      <rect id="t5-b1" x="125" y="214" width="210" height="68" fill="#FFFFFF" stroke="#141414" stroke-width="3"/>
      <text x="230" y="256" text-anchor="middle" class="uml-title" font-size="23">Subscriber 1</text>

      <rect id="t5-b2" x="525" y="214" width="210" height="68" fill="#FFFFFF" stroke="#141414" stroke-width="3"/>
      <text x="630" y="256" text-anchor="middle" class="uml-title" font-size="23">Subscriber 2</text>

      <rect id="t5-b3" x="325" y="310" width="210" height="68" fill="#FFFFFF" stroke="#141414" stroke-width="3"/>
      <text x="430" y="352" text-anchor="middle" class="uml-title" font-size="23">Subscriber 3</text>
    </g>

    <rect id="t5-banner-bg" x="95" y="394" width="670" height="36" fill="#EBF2FF" stroke="#0B57D0" stroke-width="2.5"/>
    <text id="t5-banner-txt" x="430" y="418" text-anchor="middle" font-family="Be Vietnam Pro" font-size="18" font-weight="800" fill="#0B57D0">
      Expectation: Publisher self-determines priority (1 → 2 → 3)
    </text>
  </svg>`;

  const g1 = host.querySelector('#t5-g1');
  const g2 = host.querySelector('#t5-g2');
  const g3 = host.querySelector('#t5-g3');
  const e1 = host.querySelector('#t5-e1');
  const e2 = host.querySelector('#t5-e2');
  const e3 = host.querySelector('#t5-e3');
  const b1 = host.querySelector('#t5-b1');
  const b2 = host.querySelector('#t5-b2');
  const b3 = host.querySelector('#t5-b3');
  const bg = host.querySelector('#t5-banner-bg');
  const txt = host.querySelector('#t5-banner-txt');

  function setPillColor(color, label) {
    [e1, e2, e3].forEach((g) => {
      g.querySelector('rect').setAttribute('fill', color);
      g.querySelector('text').textContent = label;
    });
  }

  let reality = false;
  function cycle() {
    reality = !reality;
    if (!reality) {
      bg.setAttribute('fill', '#EBF2FF');
      bg.setAttribute('stroke', '#0B57D0');
      txt.setAttribute('fill', '#0B57D0');
      txt.textContent = 'Kỳ vọng: Tự sắp thứ tự ưu tiên (1 → 2 → 3)';
      setPillColor('#0B57D0', 'Event');

      travelAlongPath(pool, e2, g2, {
        duration: 1180,
        hideOnEnd: true,
        arriveAt: 0.78,
        onEnterTarget: () => pulseBox(pool, b2, '#EBF2FF', 760),
        onArrive: () => {
          travelAlongPath(pool, e1, g1, {
            duration: 1180,
            hideOnEnd: true,
            arriveAt: 0.78,
            onEnterTarget: () => pulseBox(pool, b1, '#EBF2FF', 760),
            onArrive: () => {
              travelAlongPath(pool, e3, g3, {
                duration: 1320,
                hideOnEnd: true,
                arriveAt: 0.8,
                onEnterTarget: () => pulseBox(pool, b3, '#EBF2FF', 760),
              });
            },
          });
        },
      });
      pool.delay(cycle, 4400);
    } else {
      bg.setAttribute('fill', '#FDECEC');
      bg.setAttribute('stroke', '#B3261E');
      txt.setAttribute('fill', '#B3261E');
      txt.textContent = 'Thực tế: Không biết cách ưu tiên thứ tự (? / ? / ?)';
      setPillColor('#B3261E', 'Event ?');

      travelAlongPath(pool, e1, g1, { duration: 1450, hideOnEnd: true, arriveAt: 0.78, onEnterTarget: () => pulseBox(pool, b1, '#FDECEC', 820) });
      travelAlongPath(pool, e2, g2, { duration: 1280, delay: 180, hideOnEnd: true, arriveAt: 0.78, onEnterTarget: () => pulseBox(pool, b2, '#FDECEC', 820) });
      travelAlongPath(pool, e3, g3, { duration: 1580, delay: 90, hideOnEnd: true, arriveAt: 0.8, onEnterTarget: () => pulseBox(pool, b3, '#FDECEC', 820) });
      pool.delay(cycle, 3400);
    }
  }
  cycle();
}

const BUILDERS = [buildTopic0, buildTopic1, buildTopic2, buildTopic3, buildTopic4, buildTopic5];

/* ==========================================================================
   SLIDE 09 CONTROLLER — 3-COLUMN STAGE + SMOOTH ANIME.JS FLIP DOCKING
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

  function animateDockFly(fromTopicIdx) {
    const slot = slots[fromTopicIdx];
    if (!slot || !mainCard || !layout) return;

    flyPool.clear();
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

    const t = TOPICS[fromTopicIdx];
    flyer.textContent = t.short;
    flyer.style.background = t.side === 'pro' ? '#FFFA00' : '#FDECEC';
    flyer.style.borderColor = t.side === 'pro' ? '#141414' : '#B3261E';
    flyer.style.left = `${x0}px`;
    flyer.style.top = `${y0}px`;
    flyer.style.width = `${w0}px`;
    flyer.style.height = `${h0}px`;
    flyer.style.opacity = '0.92';
    flyer.style.transform = 'none';

    const dx = x1 - x0 + (w1 - w0) / 2;
    const dy = y1 - y0 + (h1 - h0) / 2;
    const sx = w1 / w0;
    const sy = h1 / h0;

    flyPool.track(
      animate(flyer, {
        translateX: [0, dx],
        translateY: [0, dy],
        scaleX: [1, sx],
        scaleY: [1, sy],
        opacity: [0.92, 0],
        duration: 740,
        ease: EF_MECH,
      })
    );
  }

  function showTopic(idx, withDockFrom = null) {
    stagePool.clear();
    activeIdx = idx;
    const t = TOPICS[idx];

    const highestDock = idx === TOPICS.length - 1 ? TOPICS.length - 1 : idx - 1;
    renderDockSlots(highestDock, idx === TOPICS.length - 1 ? 5 : -1);

    if (withDockFrom !== null && withDockFrom >= 0 && withDockFrom < idx) {
      animateDockFly(withDockFrom);
    }

    titleEl.textContent = t.title;
    enBadge.textContent = t.en;
    enBadge.className = `stage-card-en ${t.side === 'pro' ? 'is-pro' : 'is-con'}`;

    BUILDERS[idx](svgHost, stagePool);

    stagePool.track(
      animate(mainCard, {
        opacity: [0.45, 1],
        translateY: [12, 0],
        duration: 460,
        ease: EF_SNAP,
      })
    );
  }

  slots.forEach((slot, i) => {
    slot.addEventListener('click', () => {
      if (!slot.classList.contains('is-filled')) return;
      stagePool.clear();
      const t = TOPICS[i];
      titleEl.textContent = t.title;
      enBadge.textContent = t.en;
      enBadge.className = `stage-card-en ${t.side === 'pro' ? 'is-pro' : 'is-con'}`;
      slots.forEach((s, j) => s.classList.toggle('is-selected', j === i));
      BUILDERS[i](svgHost, stagePool);
    });
  });

  let prevStep = 0;

  return {
    enter: () => {
      prevStep = 0;
      showTopic(0, null);
    },
    exit: () => {
      stagePool.clear();
      flyPool.clear();
    },
    setStep: (step) => {
      const from = step > prevStep ? prevStep : null;
      prevStep = step;
      showTopic(step, from);
    },
    replay: () => showTopic(activeIdx, null),
  };
}
