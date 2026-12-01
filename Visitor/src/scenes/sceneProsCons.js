import {
  SlideMotionPool,
  EF_SNAP,
  EF_MECH,
  animate,
  stagger,
  drawStroke,
  hideStrokeInstant,
  drawArrow,
  showArrowInstant,
  hideArrowInstant,
  fadeOutArrow,
} from './helpers.js';

const TOPICS = [
  {
    id: 0,
    side: 'pro',
    title: 'Tách biệt mối quan tâm',
    en: '[+] SEPARATION OF CONCERNS',
    short: 'Tách biệt mối quan tâm',
    miniSvg: `<svg viewBox="0 0 220 100"><rect x="78" y="10" width="64" height="22" fill="#FFF" stroke="#141414" stroke-width="2"/><text x="110" y="25" text-anchor="middle" font-size="9" font-weight="800" fill="#141414" font-family="Saira, sans-serif">Element1</text><line x1="20" y1="44" x2="200" y2="44" stroke="#141414" stroke-width="2" stroke-dasharray="3 3"/><rect x="16" y="54" width="56" height="34" fill="#EBF2FF" stroke="#0B57D0" stroke-width="2"/><rect x="82" y="54" width="56" height="34" fill="#EBF2FF" stroke="#0B57D0" stroke-width="2"/><rect x="148" y="54" width="56" height="34" fill="#EBF2FF" stroke="#0B57D0" stroke-width="2"/><text x="44" y="75" text-anchor="middle" font-size="8" font-weight="800" fill="#0B57D0" font-family="Saira, sans-serif">Action1</text><text x="110" y="75" text-anchor="middle" font-size="8" font-weight="800" fill="#0B57D0" font-family="Saira, sans-serif">Action2</text><text x="176" y="75" text-anchor="middle" font-size="8" font-weight="800" fill="#0B57D0" font-family="Saira, sans-serif">Action3</text></svg>`,
  },
  {
    id: 1,
    side: 'pro',
    title: 'Nguyên lý Mở / Đóng',
    en: '[+] OPEN-CLOSED PRINCIPLE',
    short: 'Nguyên lý Mở / Đóng',
    miniSvg: `<svg viewBox="0 0 220 100"><rect x="24" y="10" width="34" height="30" fill="#FFF" stroke="#141414" stroke-width="2"/><rect x="68" y="10" width="34" height="30" fill="#FFF" stroke="#141414" stroke-width="2"/><rect x="112" y="10" width="34" height="30" fill="#FFF" stroke="#141414" stroke-width="2"/><rect x="156" y="10" width="38" height="30" fill="#E9F7F1" stroke="#0B6E4F" stroke-width="2.5"/><line x1="16" y1="50" x2="204" y2="50" stroke="#141414" stroke-width="1.8" stroke-dasharray="3 3"/><rect x="16" y="60" width="42" height="26" fill="#FFF" stroke="#141414" stroke-width="2"/><rect x="64" y="60" width="42" height="26" fill="#FFF" stroke="#141414" stroke-width="2"/><rect x="112" y="60" width="42" height="26" fill="#FFF" stroke="#141414" stroke-width="2"/><rect x="160" y="60" width="44" height="26" fill="#E9F7F1" stroke="#0B6E4F" stroke-width="2.5"/></svg>`,
  },
  {
    id: 2,
    side: 'pro',
    title: 'Hỗ trợ điều phối kép',
    en: '[+] DOUBLE DISPATCH',
    short: 'Điều phối kép',
    miniSvg: `<svg viewBox="0 0 220 100"><rect x="78" y="8" width="64" height="20" fill="#FFF" stroke="#141414" stroke-width="2"/><text x="110" y="21" text-anchor="middle" font-size="9" font-weight="800" fill="#141414" font-family="Saira, sans-serif">Archer</text><text x="110" y="47" text-anchor="middle" font-size="8.5" font-weight="700" fill="#141414" font-family="JetBrains Mono, monospace">visitor.visitArcher(this)</text><rect x="14" y="64" width="54" height="24" fill="#FFF4E5" stroke="#B84A00" stroke-width="2"/><text x="41" y="79" text-anchor="middle" font-size="8.5" font-weight="800" fill="#B84A00" font-family="Saira, sans-serif">Attack</text><rect x="76" y="64" width="68" height="24" fill="#E9F7F1" stroke="#0B6E4F" stroke-width="2"/><text x="110" y="79" text-anchor="middle" font-size="8" font-weight="800" fill="#0B6E4F" font-family="JetBrains Mono, monospace">visit()</text><rect x="152" y="64" width="54" height="24" fill="#F3E8FF" stroke="#6A1B9A" stroke-width="2"/><text x="179" y="79" text-anchor="middle" font-size="8.5" font-weight="800" fill="#6A1B9A" font-family="Saira, sans-serif">Archer</text></svg>`,
  },
  {
    id: 3,
    side: 'con',
    title: 'Tăng độ phức tạp',
    en: '[!] COMPLEXITY',
    short: 'Độ phức tạp',
    miniSvg: `<svg viewBox="0 0 220 100"><g fill="#FFF" stroke="#B3261E" stroke-width="1.8"><rect x="18" y="14" width="44" height="24"/><rect x="60" y="14" width="16" height="24"/><rect x="76" y="14" width="16" height="24"/><rect x="92" y="14" width="16" height="24"/><rect x="114" y="14" width="16" height="24"/><rect x="130" y="14" width="16" height="24"/><rect x="146" y="14" width="56" height="24"/></g><line x1="18" y1="50" x2="202" y2="50" stroke="#141414" stroke-width="2" stroke-dasharray="3 3"/><g fill="#FDECEC" stroke="#B3261E" stroke-width="1.8"><rect x="18" y="62" width="44" height="24"/><rect x="60" y="62" width="16" height="24"/><rect x="76" y="62" width="16" height="24"/><rect x="92" y="62" width="16" height="24"/><rect x="114" y="62" width="16" height="24"/><rect x="130" y="62" width="16" height="24"/><rect x="146" y="62" width="56" height="24"/></g></svg>`,
  },
  {
    id: 4,
    side: 'con',
    title: 'Trùng lặp mã nguồn',
    en: '[!] CODE DUPLICATION',
    short: 'Trùng lặp mã nguồn',
    miniSvg: `<svg viewBox="0 0 220 100"><rect x="22" y="10" width="176" height="34" fill="#FFF" stroke="#141414" stroke-width="2"/><text x="110" y="23" text-anchor="middle" font-size="8.5" font-weight="800" fill="#141414" font-family="Saira, sans-serif">ConcreteVisitor1</text><rect x="34" y="28" width="152" height="11" fill="#FDECEC" stroke="#B3261E" stroke-width="1.4"/><rect x="22" y="54" width="176" height="34" fill="#FFF" stroke="#141414" stroke-width="2"/><text x="110" y="67" text-anchor="middle" font-size="8.5" font-weight="800" fill="#141414" font-family="Saira, sans-serif">ConcreteVisitor2</text><rect x="34" y="72" width="152" height="11" fill="#FDECEC" stroke="#B3261E" stroke-width="1.4"/></svg>`,
  },
  {
    id: 5,
    side: 'con',
    title: 'Phạm vi áp dụng giới hạn',
    en: '[!] LIMITED APPLICABILITY',
    short: 'Phạm vi giới hạn',
    miniSvg: `<svg viewBox="0 0 220 100"><rect x="12" y="14" width="94" height="68" fill="#FDECEC" stroke="#B3261E" stroke-width="2.2"/><rect x="20" y="22" width="36" height="16" fill="#FFF" stroke="#141414" stroke-width="1.4"/><rect x="62" y="22" width="36" height="16" fill="#FFF" stroke="#141414" stroke-width="1.4"/><rect x="20" y="54" width="36" height="20" fill="#EBF2FF" stroke="#0B57D0" stroke-width="1.4"/><rect x="62" y="54" width="36" height="20" fill="#EBF2FF" stroke="#0B57D0" stroke-width="1.4"/><rect x="116" y="14" width="92" height="68" fill="#E9F7F1" stroke="#0B6E4F" stroke-width="2.2"/><rect x="132" y="22" width="60" height="52" fill="#FFF" stroke="#141414" stroke-width="1.8"/><rect x="140" y="34" width="44" height="14" fill="#E9E9E4" stroke="#141414" stroke-width="1.2"/><rect x="140" y="53" width="44" height="14" fill="#E9E9E4" stroke="#141414" stroke-width="1.2"/></svg>`,
  },
];

/* ==========================================================================
   TOPIC 0 — TÁCH BIỆT MỐI QUAN TÂM (Video 02:13–02:21)
   ========================================================================== */
function buildTopic0(host, pool) {
  host.innerHTML = `
  <svg viewBox="0 0 860 440">
    <g data-layer="2-paths">
      <path id="t0-a1" d="M 190,290 L 190,152 L 330,152" fill="none" stroke="#141414" stroke-width="3.4"/>
      <polygon id="t0-a1h" fill="#141414" points="326,144 342,152 326,160"/>
      <path id="t0-a2" d="M 430,290 L 430,196" fill="none" stroke="#141414" stroke-width="3.4"/>
      <polygon id="t0-a2h" fill="#141414" points="422,200 430,184 438,200"/>
      <path id="t0-a3" d="M 670,290 L 670,152 L 530,152" fill="none" stroke="#141414" stroke-width="3.4"/>
      <polygon id="t0-a3h" fill="#141414" points="534,144 518,152 534,160"/>

      <path id="t0-sep" d="M 80,236 L 780,236" fill="none" stroke="#141414" stroke-width="4" stroke-dasharray="8 9" opacity="0"/>
    </g>

    <g data-layer="4-nodes">
      <rect x="342" y="114" width="176" height="68" fill="#FFFFFF" stroke="#141414" stroke-width="3.5"/>
      <text x="430" y="156" text-anchor="middle" class="uml-title" style="font-size:24px;">Element1</text>

      <!-- Blue visitor capsules around Action1..3 -->
      <g class="t0-cap" opacity="0">
        <rect x="94" y="274" width="192" height="106" fill="#EBF2FF" stroke="#0B57D0" stroke-width="3.5"/>
        <text x="190" y="366" text-anchor="middle" font-family="Saira, sans-serif" font-size="16" font-weight="800" fill="#0B57D0">visitor</text>
      </g>
      <g class="t0-cap" opacity="0">
        <rect x="334" y="274" width="192" height="106" fill="#EBF2FF" stroke="#0B57D0" stroke-width="3.5"/>
        <text x="430" y="366" text-anchor="middle" font-family="Saira, sans-serif" font-size="16" font-weight="800" fill="#0B57D0">visitor</text>
      </g>
      <g class="t0-cap" opacity="0">
        <rect x="574" y="274" width="192" height="106" fill="#EBF2FF" stroke="#0B57D0" stroke-width="3.5"/>
        <text x="670" y="366" text-anchor="middle" font-family="Saira, sans-serif" font-size="16" font-weight="800" fill="#0B57D0">visitor</text>
      </g>

      <rect x="118" y="290" width="144" height="52" fill="#FFFFFF" stroke="#141414" stroke-width="3"/>
      <text x="190" y="323" text-anchor="middle" class="uml-title" style="font-size:21px;">Action1</text>
      <rect x="358" y="290" width="144" height="52" fill="#FFFFFF" stroke="#141414" stroke-width="3"/>
      <text x="430" y="323" text-anchor="middle" class="uml-title" style="font-size:21px;">Action2</text>
      <rect x="598" y="290" width="144" height="52" fill="#FFFFFF" stroke="#141414" stroke-width="3"/>
      <text x="670" y="323" text-anchor="middle" class="uml-title" style="font-size:21px;">Action3</text>
    </g>
  </svg>`;

  const arrows = [
    [host.querySelector('#t0-a1'), host.querySelector('#t0-a1h')],
    [host.querySelector('#t0-a2'), host.querySelector('#t0-a2h')],
    [host.querySelector('#t0-a3'), host.querySelector('#t0-a3h')],
  ];
  const sep = host.querySelector('#t0-sep');
  const caps = Array.from(host.querySelectorAll('.t0-cap'));

  function runCycle() {
    hideStrokeInstant(sep);
    caps.forEach((c) => (c.style.opacity = '0'));
    arrows.forEach(([s, h]) => showArrowInstant(s, h));

    pool.delay(() => {
      arrows.forEach(([s, h]) => fadeOutArrow(pool, s, h, { duration: 540 }));
      drawStroke(pool, sep, { duration: 1050, delay: 160, ease: EF_MECH });
    }, 1450);

    pool.delay(() => {
      pool.track(animate(caps, { opacity: [0, 1], duration: 720, delay: stagger(150), ease: EF_SNAP }));
    }, 2550);

    pool.delay(runCycle, 6800);
  }
  runCycle();
}

/* ==========================================================================
   TOPIC 1 — NGUYÊN LÝ MỞ / ĐÓNG (Video 02:22–02:35)
   ========================================================================== */
function buildTopic1(host, pool) {
  const lockSvg = (x, y) => `
    <g class="t1-lock" transform="translate(${x}, ${y})" opacity="0">
      <rect x="-11" y="-4" width="22" height="17" fill="#B3261E" stroke="#141414" stroke-width="2"/>
      <path d="M -6,-4 L -6,-10 A 6,6 0 0,1 6,-10 L 6,-4" fill="none" stroke="#B3261E" stroke-width="3"/>
      <circle cx="0" cy="4.5" r="2.2" fill="#FFFFFF"/>
    </g>`;

  host.innerHTML = `
  <svg viewBox="0 0 860 440">
    <g data-layer="2-paths">
      <path d="M 60,232 L 800,232" fill="none" stroke="#141414" stroke-width="3.5" stroke-dasharray="8 8"/>
      <text x="430" y="216" text-anchor="middle" font-family="Saira, sans-serif" font-size="14" font-weight="800" letter-spacing="2" fill="#3A3A3A">UNITS (CLOSED FOR MODIFICATION)</text>
      <text x="430" y="408" text-anchor="middle" font-family="Saira, sans-serif" font-size="14" font-weight="800" letter-spacing="2" fill="#0B6E4F">VISITORS / ACTIONS (OPEN FOR EXTENSION)</text>
    </g>

    <g data-layer="4-nodes">
      <!-- 3 Existing Units -->
      <rect x="82" y="64" width="150" height="122" fill="#FFFFFF" stroke="#141414" stroke-width="3"/>
      <text x="157" y="132" text-anchor="middle" class="uml-title" style="font-size:21px;">Cavalry</text>
      ${lockSvg(232, 64)}

      <rect x="262" y="64" width="150" height="122" fill="#FFFFFF" stroke="#141414" stroke-width="3"/>
      <text x="337" y="132" text-anchor="middle" class="uml-title" style="font-size:21px;">Archer</text>
      ${lockSvg(412, 64)}

      <rect x="442" y="64" width="150" height="122" fill="#FFFFFF" stroke="#141414" stroke-width="3"/>
      <text x="517" y="132" text-anchor="middle" class="uml-title" style="font-size:21px;">Spearman</text>
      ${lockSvg(592, 64)}

      <!-- 4th New Unit (Battleship) -->
      <g id="t1-new-u" opacity="0">
        <rect x="622" y="64" width="156" height="122" fill="#E9F7F1" stroke="#0B6E4F" stroke-width="3.8"/>
        <text x="700" y="118" text-anchor="middle" font-family="Saira, sans-serif" font-size="12" font-weight="800" fill="#0B6E4F">+ NEW UNIT</text>
        <text x="700" y="148" text-anchor="middle" class="uml-title" style="font-size:21px; fill:#0B6E4F;">Battleship</text>
      </g>

      <!-- 3 Existing Actions -->
      <rect x="82" y="272" width="150" height="92" fill="#FFFFFF" stroke="#141414" stroke-width="3"/>
      <text x="157" y="326" text-anchor="middle" class="uml-title" style="font-size:20px;">ATTACK</text>
      ${lockSvg(232, 272)}

      <rect x="262" y="272" width="150" height="92" fill="#FFFFFF" stroke="#141414" stroke-width="3"/>
      <text x="337" y="326" text-anchor="middle" class="uml-title" style="font-size:20px;">DEFEND</text>
      ${lockSvg(412, 272)}

      <rect x="442" y="272" width="150" height="92" fill="#FFFFFF" stroke="#141414" stroke-width="3"/>
      <text x="517" y="326" text-anchor="middle" class="uml-title" style="font-size:20px;">MOVE</text>
      ${lockSvg(592, 272)}

      <!-- 4th New Action (SPEED UP) -->
      <g id="t1-new-a" opacity="0">
        <rect x="622" y="272" width="156" height="92" fill="#E9F7F1" stroke="#0B6E4F" stroke-width="3.8"/>
        <text x="700" y="308" text-anchor="middle" font-family="Saira, sans-serif" font-size="12" font-weight="800" fill="#0B6E4F">+ NEW VISITOR</text>
        <text x="700" y="338" text-anchor="middle" class="uml-title" style="font-size:20px; fill:#0B6E4F;">SPEED UP</text>
      </g>
    </g>
  </svg>`;

  const locks = Array.from(host.querySelectorAll('.t1-lock'));
  const newU = host.querySelector('#t1-new-u');
  const newA = host.querySelector('#t1-new-a');

  function runCycle() {
    locks.forEach((l) => (l.style.opacity = '0'));
    newU.style.opacity = '0';
    newA.style.opacity = '0';

    pool.delay(() => {
      pool.track(animate(locks, { opacity: [0, 1], duration: 540, delay: stagger(90), ease: EF_SNAP }));
    }, 650);

    pool.delay(() => {
      pool.track(animate(newU, { opacity: [0, 1], translateX: [22, 0], duration: 760, ease: EF_SNAP }));
      pool.track(animate(newA, { opacity: [0, 1], translateX: [22, 0], duration: 760, delay: 320, ease: EF_SNAP }));
    }, 2000);

    pool.delay(runCycle, 6800);
  }
  runCycle();
}

/* ==========================================================================
   TOPIC 2 — HỖ TRỢ ĐIỀU PHỐI KÉP (DOUBLE DISPATCH — Video 02:37–02:45)
   ========================================================================== */
function buildTopic2(host, pool) {
  host.innerHTML = `
  <svg viewBox="0 0 860 440">
    <g data-layer="2-paths">
      <path id="t2-top-a" d="M 430,118 L 430,164" fill="none" stroke="#141414" stroke-width="3.2" stroke-dasharray="6 6" opacity="0"/>
      <polygon id="t2-top-ah" fill="#141414" points="422,160 430,174 438,160" opacity="0"/>

      <!-- 3 color-coded Double Dispatch pointers -->
      <path id="t2-d1" d="M 155,282 L 155,232 L 302,232 L 302,216" fill="none" stroke="#B84A00" stroke-width="3.8" opacity="0"/>
      <polygon id="t2-d1h" fill="#B84A00" points="294,220 302,206 310,220" opacity="0"/>

      <path id="t2-d2" d="M 430,282 L 430,216" fill="none" stroke="#0B6E4F" stroke-width="3.8" opacity="0"/>
      <polygon id="t2-d2h" fill="#0B6E4F" points="422,220 430,206 438,220" opacity="0"/>

      <path id="t2-d3" d="M 705,282 L 705,232 L 570,232 L 570,216" fill="none" stroke="#6A1B9A" stroke-width="3.8" opacity="0"/>
      <polygon id="t2-d3h" fill="#6A1B9A" points="562,220 570,206 578,220" opacity="0"/>
    </g>

    <g data-layer="4-nodes">
      <!-- Top Archer Box -->
      <rect x="330" y="54" width="200" height="64" fill="#FFFFFF" stroke="#141414" stroke-width="3.5"/>
      <text x="430" y="95" text-anchor="middle" class="uml-title" style="font-size:25px;">Archer</text>

      <!-- Call statement -->
      <g id="t2-call" opacity="0">
        <rect x="190" y="176" width="480" height="44" fill="#F5F5F0" stroke="#141414" stroke-width="2.5"/>
        <text x="430" y="205" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="21" font-weight="800" fill="#141414">
          <tspan fill="#B84A00">this.visitor</tspan>.<tspan fill="#0B6E4F">visitArcher</tspan>(<tspan fill="#6A1B9A">this</tspan>);
        </text>
      </g>

      <!-- 3 Bottom Target Boxes -->
      <g id="t2-b1" opacity="0">
        <rect x="52" y="282" width="206" height="96" fill="#FFF4E5" stroke="#B84A00" stroke-width="3.8"/>
        <text x="155" y="316" text-anchor="middle" font-family="Saira, sans-serif" font-size="13" font-weight="800" fill="#B84A00">CONCRETE VISITOR</text>
        <text x="155" y="352" text-anchor="middle" class="uml-title" style="font-size:26px; fill:#B84A00;">Attack</text>
      </g>

      <g id="t2-b2" opacity="0">
        <rect x="282" y="282" width="296" height="96" fill="#E9F7F1" stroke="#0B6E4F" stroke-width="3.8"/>
        <text x="430" y="316" text-anchor="middle" font-family="Saira, sans-serif" font-size="13" font-weight="800" fill="#0B6E4F">EXACT OVERLOAD RESOLVED</text>
        <text x="430" y="348" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="15.5" font-weight="800" fill="#0B6E4F">visitArcher(archer: Archer)</text>
      </g>

      <g id="t2-b3" opacity="0">
        <rect x="602" y="282" width="206" height="96" fill="#F3E8FF" stroke="#6A1B9A" stroke-width="3.8"/>
        <text x="705" y="316" text-anchor="middle" font-family="Saira, sans-serif" font-size="13" font-weight="800" fill="#6A1B9A">CONCRETE ELEMENT</text>
        <text x="705" y="352" text-anchor="middle" class="uml-title" style="font-size:26px; fill:#6A1B9A;">Archer</text>
      </g>
    </g>
  </svg>`;

  const topA = [host.querySelector('#t2-top-a'), host.querySelector('#t2-top-ah')];
  const callBox = host.querySelector('#t2-call');
  const d1 = [host.querySelector('#t2-d1'), host.querySelector('#t2-d1h')];
  const d2 = [host.querySelector('#t2-d2'), host.querySelector('#t2-d2h')];
  const d3 = [host.querySelector('#t2-d3'), host.querySelector('#t2-d3h')];
  const b1 = host.querySelector('#t2-b1');
  const b2 = host.querySelector('#t2-b2');
  const b3 = host.querySelector('#t2-b3');

  function runCycle() {
    [topA, d1, d2, d3].forEach(([s, h]) => hideArrowInstant(s, h));
    [callBox, b1, b2, b3].forEach((el) => (el.style.opacity = '0'));

    pool.delay(() => {
      drawArrow(pool, topA[0], topA[1], { duration: 640, ease: EF_MECH });
      pool.track(animate(callBox, { opacity: [0, 1], duration: 600, delay: 420, ease: EF_SNAP }));
    }, 550);

    pool.delay(() => {
      pool.track(animate([b1, b2, b3], { opacity: [0, 1], translateY: [14, 0], duration: 680, delay: stagger(200), ease: EF_SNAP }));
      drawArrow(pool, d1[0], d1[1], { duration: 760, delay: 240, ease: EF_MECH });
      drawArrow(pool, d2[0], d2[1], { duration: 760, delay: 460, ease: EF_MECH });
      drawArrow(pool, d3[0], d3[1], { duration: 760, delay: 680, ease: EF_MECH });
    }, 1700);

    pool.delay(runCycle, 7000);
  }
  runCycle();
}

/* ==========================================================================
   TOPIC 3 — TĂNG ĐỘ PHỨC TẠP (Video 02:47–02:53)
   4 Elements + 4 Visitors -> multiplies & compresses into dense RED crowd!
   ========================================================================== */
function buildTopic3(host, pool) {
  let crowdedEls = '';
  let crowdedVis = '';
  const xs = [64, 150, 198, 246, 294, 342, 412, 460, 508, 556, 616];
  xs.forEach((x, i) => {
    const isEnd = i === 0 || i === xs.length - 1;
    const w = isEnd ? 180 : 118;
    crowdedEls += `<rect x="${x}" y="82" width="${w}" height="82" fill="#FFFFFF" stroke="#B3261E" stroke-width="3.2"/>
      <text x="${x + w / 2}" y="131" text-anchor="middle" class="uml-title" style="font-size:21px; fill:#141414;">Element</text>`;
    crowdedVis += `<rect x="${x}" y="274" width="${w}" height="82" fill="#FDECEC" stroke="#B3261E" stroke-width="3.2"/>
      <text x="${x + w / 2}" y="323" text-anchor="middle" class="uml-title" style="font-size:21px; fill:#B3261E;">Visitor</text>`;
  });

  host.innerHTML = `
  <svg viewBox="0 0 860 440">
    <path d="M 64,218 L 796,218" fill="none" stroke="#141414" stroke-width="4" stroke-dasharray="8 8"/>

    <!-- Stage 1: Calm 4 Elements + 4 Visitors -->
    <g id="t3-calm">
      <rect x="86" y="82" width="154" height="82" fill="#FFFFFF" stroke="#141414" stroke-width="3.4"/>
      <text x="163" y="131" text-anchor="middle" class="uml-title" style="font-size:22px;">Element</text>
      <rect x="262" y="82" width="154" height="82" fill="#FFFFFF" stroke="#141414" stroke-width="3.4"/>
      <text x="339" y="131" text-anchor="middle" class="uml-title" style="font-size:22px;">Element</text>
      <rect x="438" y="82" width="154" height="82" fill="#FFFFFF" stroke="#141414" stroke-width="3.4"/>
      <text x="515" y="131" text-anchor="middle" class="uml-title" style="font-size:22px;">Element</text>
      <rect x="614" y="82" width="154" height="82" fill="#FFFFFF" stroke="#141414" stroke-width="3.4"/>
      <text x="691" y="131" text-anchor="middle" class="uml-title" style="font-size:22px;">Element</text>

      <rect x="86" y="274" width="154" height="82" fill="#FFFFFF" stroke="#141414" stroke-width="3.4"/>
      <text x="163" y="323" text-anchor="middle" class="uml-title" style="font-size:22px;">Visitor</text>
      <rect x="262" y="274" width="154" height="82" fill="#FFFFFF" stroke="#141414" stroke-width="3.4"/>
      <text x="339" y="323" text-anchor="middle" class="uml-title" style="font-size:22px;">Visitor</text>
      <rect x="438" y="274" width="154" height="82" fill="#FFFFFF" stroke="#141414" stroke-width="3.4"/>
      <text x="515" y="323" text-anchor="middle" class="uml-title" style="font-size:22px;">Visitor</text>
      <rect x="614" y="274" width="154" height="82" fill="#FFFFFF" stroke="#141414" stroke-width="3.4"/>
      <text x="691" y="323" text-anchor="middle" class="uml-title" style="font-size:22px;">Visitor</text>
    </g>

    <!-- Stage 2: Crowded N×M Matrix Overflow (RED!) -->
    <g id="t3-crowd" opacity="0">
      ${crowdedEls}
      ${crowdedVis}
      <rect x="145" y="388" width="570" height="36" fill="#FDECEC" stroke="#B3261E" stroke-width="2.5"/>
      <text x="430" y="412" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="16.5" font-weight="800" fill="#B3261E">Mỗi khi thêm 1 Element mới → phải cập nhật toàn bộ M Visitors!</text>
    </g>
  </svg>`;

  const calm = host.querySelector('#t3-calm');
  const crowd = host.querySelector('#t3-crowd');

  function runCycle() {
    calm.style.opacity = '1';
    crowd.style.opacity = '0';

    pool.delay(() => {
      pool.track(animate(calm, { opacity: [1, 0], duration: 540, ease: EF_MECH }));
      pool.track(animate(crowd, { opacity: [0, 1], duration: 760, delay: 180, ease: EF_SNAP }));
    }, 1600);

    pool.delay(runCycle, 6800);
  }
  runCycle();
}

/* ==========================================================================
   TOPIC 4 — TRÙNG LẶP MÃ NGUỒN (CODE DUPLICATION — Video 02:54–03:03)
   ========================================================================== */
function buildTopic4(host, pool) {
  host.innerHTML = `
  <svg viewBox="0 0 860 440">
    <!-- ConcreteVisitor1 -->
    <g>
      <rect x="76" y="42" width="708" height="154" fill="#FFFFFF" stroke="#141414" stroke-width="3.4"/>
      <rect x="98" y="31" width="74" height="22" fill="#FFFFFF"/>
      <text x="105" y="47" class="uml-stereotype" style="font-size:13px;">CLASS</text>
      <text x="430" y="82" text-anchor="middle" class="uml-title" style="font-size:24px;">ConcreteVisitor1</text>
      <rect id="t4-dup-1" x="104" y="102" width="652" height="72" fill="#FDECEC" stroke="#B3261E" stroke-width="2.8" opacity="0"/>
      <text x="122" y="128" font-family="JetBrains Mono, monospace" font-size="15.5" font-weight="700" fill="#0B57D0">visitConcreteElement1(el: ConcreteElement1): void {</text>
      <text id="t4-c1" x="148" y="156" font-family="JetBrains Mono, monospace" font-size="15.5" font-weight="800" fill="#767670">// Possible code duplication across visitors</text>
      <text x="122" y="172" font-family="JetBrains Mono, monospace" font-size="15" font-weight="700" fill="#141414">}</text>
    </g>

    <!-- ConcreteVisitor2 -->
    <g>
      <rect x="76" y="232" width="708" height="154" fill="#FFFFFF" stroke="#141414" stroke-width="3.4"/>
      <rect x="98" y="221" width="74" height="22" fill="#FFFFFF"/>
      <text x="105" y="237" class="uml-stereotype" style="font-size:13px;">CLASS</text>
      <text x="430" y="272" text-anchor="middle" class="uml-title" style="font-size:24px;">ConcreteVisitor2</text>
      <rect id="t4-dup-2" x="104" y="292" width="652" height="72" fill="#FDECEC" stroke="#B3261E" stroke-width="2.8" opacity="0"/>
      <text x="122" y="318" font-family="JetBrains Mono, monospace" font-size="15.5" font-weight="700" fill="#0B57D0">visitConcreteElement1(el: ConcreteElement1): void {</text>
      <text id="t4-c2" x="148" y="346" font-family="JetBrains Mono, monospace" font-size="15.5" font-weight="800" fill="#767670">// Possible code duplication across visitors</text>
      <text x="122" y="362" font-family="JetBrains Mono, monospace" font-size="15" font-weight="700" fill="#141414">}</text>
    </g>
  </svg>`;

  const d1 = host.querySelector('#t4-dup-1');
  const d2 = host.querySelector('#t4-dup-2');
  const c1 = host.querySelector('#t4-c1');
  const c2 = host.querySelector('#t4-c2');

  function runCycle() {
    d1.style.opacity = '0';
    d2.style.opacity = '0';
    c1.setAttribute('fill', '#767670');
    c2.setAttribute('fill', '#767670');

    pool.delay(() => {
      c1.setAttribute('fill', '#B3261E');
      c2.setAttribute('fill', '#B3261E');
      pool.track(animate([d1, d2], { opacity: [0, 1], duration: 760, delay: stagger(240), ease: EF_SNAP }));
    }, 1200);

    pool.delay(runCycle, 6200);
  }
  runCycle();
}

/* ==========================================================================
   TOPIC 5 — PHẠM VI ÁP DỤNG GIỚI HẠN (Video 03:04–03:14)
   Left: Visitor Pattern (RED: "may be excessive") vs Right: Simple Class (GREEN: "more suitable")
   ========================================================================== */
function buildTopic5(host, pool) {
  host.innerHTML = `
  <svg viewBox="0 0 860 440">
    <!-- Left Panel: Visitor Pattern (Excessive for simple tasks) -->
    <g>
      <rect id="t5-red-frame" x="48" y="42" width="380" height="316" fill="#FDECEC" stroke="#B3261E" stroke-width="4" opacity="0"/>
      <rect x="74" y="76" width="150" height="58" fill="#FFFFFF" stroke="#141414" stroke-width="3"/>
      <text x="149" y="113" text-anchor="middle" class="uml-title" style="font-size:21px;">Element1</text>
      <rect x="250" y="76" width="150" height="58" fill="#FFFFFF" stroke="#141414" stroke-width="3"/>
      <text x="325" y="113" text-anchor="middle" class="uml-title" style="font-size:21px;">Element2</text>

      <line x1="74" y1="168" x2="400" y2="168" stroke="#141414" stroke-width="3.2" stroke-dasharray="7 7"/>

      <rect x="74" y="198" width="150" height="106" fill="#EBF2FF" stroke="#0B57D0" stroke-width="3"/>
      <rect x="92" y="214" width="114" height="46" fill="#FFFFFF" stroke="#141414" stroke-width="2.5"/>
      <text x="149" y="244" text-anchor="middle" class="uml-title" style="font-size:19px;">Action1</text>
      <text x="149" y="288" text-anchor="middle" font-family="Saira, sans-serif" font-size="14" font-weight="800" fill="#0B57D0">visitor</text>

      <rect x="250" y="198" width="150" height="106" fill="#EBF2FF" stroke="#0B57D0" stroke-width="3"/>
      <rect x="268" y="214" width="114" height="46" fill="#FFFFFF" stroke="#141414" stroke-width="2.5"/>
      <text x="325" y="244" text-anchor="middle" class="uml-title" style="font-size:19px;">Action2</text>
      <text x="325" y="288" text-anchor="middle" font-family="Saira, sans-serif" font-size="14" font-weight="800" fill="#0B57D0">visitor</text>

      <text id="t5-red-lbl" x="238" y="394" text-anchor="middle" font-family="Saira, sans-serif" font-size="20" font-weight="800" fill="#B3261E" opacity="0">may be excessive</text>
    </g>

    <!-- Right Panel: Direct Methods inside Element (Suitable for simple scenarios) -->
    <g>
      <rect id="t5-grn-frame" x="470" y="42" width="342" height="316" fill="#E9F7F1" stroke="#0B6E4F" stroke-width="4" opacity="0"/>
      <rect x="518" y="72" width="246" height="256" fill="#FFFFFF" stroke="#141414" stroke-width="3.5"/>
      <text x="641" y="122" text-anchor="middle" class="uml-title" style="font-size:26px;">Element</text>
      <rect x="556" y="156" width="170" height="58" fill="#F5F5F0" stroke="#141414" stroke-width="2.8"/>
      <text x="641" y="193" text-anchor="middle" class="uml-title" style="font-size:21px;">Action1</text>
      <rect x="556" y="236" width="170" height="58" fill="#F5F5F0" stroke="#141414" stroke-width="2.8"/>
      <text x="641" y="273" text-anchor="middle" class="uml-title" style="font-size:21px;">Action2</text>

      <text id="t5-grn-lbl" x="641" y="394" text-anchor="middle" font-family="Saira, sans-serif" font-size="20" font-weight="800" fill="#0B6E4F" opacity="0">more suitable in simple cases</text>
    </g>
  </svg>`;

  const redF = host.querySelector('#t5-red-frame');
  const redL = host.querySelector('#t5-red-lbl');
  const grnF = host.querySelector('#t5-grn-frame');
  const grnL = host.querySelector('#t5-grn-lbl');

  function runCycle() {
    [redF, redL, grnF, grnL].forEach((el) => (el.style.opacity = '0'));

    pool.delay(() => {
      pool.track(animate([redF, redL], { opacity: [0, 1], duration: 760, ease: EF_SNAP }));
    }, 1100);

    pool.delay(() => {
      pool.track(animate([grnF, grnL], { opacity: [0, 1], duration: 760, ease: EF_SNAP }));
    }, 2400);

    pool.delay(runCycle, 6800);
  }
  runCycle();
}

const BUILDERS = [buildTopic0, buildTopic1, buildTopic2, buildTopic3, buildTopic4, buildTopic5];

/* ==========================================================================
   SLIDE 09 CONTROLLER — 3 PROS + 3 CONS DOCK + TRUE CARD-ZOOM FLIP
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
      const localNum = t.side === 'pro' ? i + 1 : i - 2;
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
    proCnt.textContent = `${pros}/3`;
    conCnt.textContent = `${cons}/3`;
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
        duration: 780,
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
        duration: 540,
        delay: snapshotHtml ? 140 : 0,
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
