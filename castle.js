/*
  The castle illustration on the home page (an inline SVG, 1200 × 760).
  Colours come from styles.css (the "Castle" section), so it follows light/dark mode.
  DOORS sets where each room's door sits; `label` places its name tag.
*/
window.CASTLE = (() => {
  // OX shifts the castle right within the scene (0 = centred in the 1200-wide box).
  const W = 1200, H = 760, OX = 0;

  // Pointed arch shape between x1–x2, from `top` down to `bottom`.
  const arch = (x1, x2, top, bottom) => {
    const m = (x1 + x2) / 2, r = (x2 - x1) / 2;
    return `M${x1} ${bottom} V${top + r} Q${x1} ${top} ${m} ${top} Q${x2} ${top} ${x2} ${top + r} V${bottom}Z`;
  };
  const tower = (x, y, w, h) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" class="stone"/>` +
    `<rect x="${x + w / 2}" y="${y}" width="${w / 2}" height="${h}" class="stone-shade"/>` +
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#bricks)"/>`;
  const roof = (x1, x2, y, apex) => {
    const m = (x1 + x2) / 2;
    return `<path d="M${x1} ${y} L${m} ${apex} L${x2} ${y}Z" class="roof"/><path d="M${m} ${apex} L${x2} ${y} L${m} ${y}Z" class="roof-shade"/>`;
  };
  const band = (x, y, w) => `<rect x="${x - 6}" y="${y}" width="${w + 12}" height="14" class="stone-shade"/>`;
  const merlons = (x1, x2, y, step = 30, w = 18, h = 16) => {
    let s = "";
    for (let x = x1; x + w <= x2 + 0.1; x += step) s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" class="stone"/>`;
    return s;
  };
  const slit = (cx, cy, lit) => `<path d="${arch(cx - 5, cx + 5, cy - 12, cy + 12)}" class="window${lit ? " lit" : ""}"/>`;
  const flag = (x, y, d = 0) =>
    `<line x1="${x}" y1="${y}" x2="${x}" y2="${y - 30}" class="pole"/>` +
    `<path d="M${x} ${y - 30} L${x + 30} ${y - 23} L${x} ${y - 16}Z" class="flag" style="animation-delay:${d}s"/>`;
  const pine = (x, y, s = 1) =>
    `<g class="tree" transform="translate(${x} ${y}) scale(${s})"><path d="M0 -60 L16 -30 H8 L22 -6 H-22 L-8 -30 H-16Z"/><rect x="-3" y="-6" width="6" height="8"/></g>`;

  // Seeded stars so the sky looks the same every visit.
  let seed = 7;
  const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  const stars = Array.from({ length: 46 }, () => {
    const x = 40 + rnd() * 1120, y = 20 + rnd() * 300, r = 0.8 + rnd() * 1.6;
    return `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(1)}" style="animation-delay:${(rnd() * 4).toFixed(2)}s"/>`;
  }).join("");
  const cloud = (x, y, s) =>
    `<g class="cloud" transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="60" ry="20"/><ellipse cx="-28" cy="-12" rx="30" ry="22"/><ellipse cx="20" cy="-18" rx="36" ry="28"/></g>`;

  // Doors: x/y = centre of the door (zoom target), label = name tag position.
  const DOORS = {
    about:       { d: arch(572, 628, 506, 592), x: 600, y: 550, glow: [70, 70], label: { x: 600, y: 626, pos: "below" } },
    experience:  { d: arch(572, 628, 292, 388), x: 600, y: 340, glow: [70, 80], label: { x: 600, y: 282, pos: "above" }, mullion: true },
    skills:      { d: arch(352, 388, 528, 592), x: 370, y: 560, glow: [50, 56], label: { x: 370, y: 518, pos: "above" } },
    projects:    { d: arch(812, 848, 528, 592), x: 830, y: 560, glow: [50, 56], label: { x: 830, y: 518, pos: "above" } },
    credentials: { d: arch(214, 246, 428, 478), x: 230, y: 453, glow: [44, 50], label: { x: 196, y: 453, pos: "left" } },
    contact:     { d: arch(954, 986, 408, 458), x: 970, y: 433, glow: [44, 50], label: { x: 1004, y: 433, pos: "right" } }
  };

  const door = (id, room) => {
    const o = DOORS[id];
    return `<a href="#${id}" class="door" data-room="${id}" aria-label="${room.label}: ${room.place}">
      <ellipse cx="${o.x}" cy="${o.y}" rx="${o.glow[0]}" ry="${o.glow[1]}" class="door-glow"/>
      <path d="${o.d}" class="door-shape"/>
      ${o.mullion ? `<path d="M600 296 V388 M572 346 H628" class="mullion"/>` : ""}
      ${id === "about" ? `<path d="M586 512 V592 M600 508 V592 M614 512 V592 M572 540 H628 M572 566 H628" class="mullion"/>` : ""}
    </a>`;
  };

  function svg(rooms) {
    const R = Object.fromEntries(rooms.map((r) => [r.id, r]));
    const d = (id) => (R[id] ? door(id, R[id]) : "");
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="castle-title" xmlns="http://www.w3.org/2000/svg">
  <title id="castle-title">An illustrated castle. Each door leads to a part of the site.</title>
  <defs>
    <pattern id="bricks" width="40" height="20" patternUnits="userSpaceOnUse">
      <path d="M0 .5H40M0 10.5H40M20 0V10M0 10V20M40 10V20" class="brick"/>
    </pattern>
    <radialGradient id="glow"><stop offset="0" class="glow-1"/><stop offset="1" class="glow-2"/></radialGradient>
    <filter id="blur" x="-30%" y="-200%" width="160%" height="500%"><feGaussianBlur stdDeviation="14"/></filter>
    <filter id="orbblur" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="30"/></filter>
  </defs>

  <!-- Sky -->
  <g class="stars">${stars}</g>
  <g transform="translate(${OX} 0)">
  <circle cx="930" cy="150" r="110" class="orb-halo" filter="url(#orbblur)"/>
  <circle cx="930" cy="150" r="62" class="orb"/>
  <g class="clouds">${cloud(760, 110, 1)}${cloud(1080, 300, .8)}${cloud(420, 210, .7)}</g>

  <!-- Floating island -->
  <path d="M140 600 L1060 600 L1020 628 L960 648 L900 684 L820 706 L740 738 L650 756 L560 742 L470 722 L390 692 L300 664 L220 634Z" class="rock"/>
  <path d="M600 600 L1060 600 L1020 628 L960 648 L900 684 L820 706 L740 738 L650 756 L600 748Z" class="rock-shade"/>
  <path d="M300 640 L420 700 M520 660 L560 740 M760 650 L720 730 M900 640 L860 690 M450 620 L470 680" class="rock-line"/>
  <path d="M140 600 C300 582 900 582 1060 600 C1000 618 200 618 140 600Z" class="grass"/>

  <!-- Keep -->
  ${tower(480, 260, 240, 334)}
  ${merlons(480, 720, 244)}
  ${tower(560, 150, 80, 110)}
  ${band(560, 150, 80)}
  ${roof(548, 652, 150, 40)}
  ${flag(600, 40, 0)}
  ${tower(450, 190, 55, 290)}${roof(440, 515, 190, 98)}${flag(477.5, 98, .6)}
  ${tower(695, 200, 55, 280)}${roof(685, 760, 200, 112)}
  ${slit(477, 250, true)}${slit(477, 330)}${slit(722, 260)}${slit(722, 340, true)}
  ${slit(520, 320)}${slit(680, 320, true)}${slit(520, 420, true)}${slit(680, 420)}${slit(600, 200, true)}
  ${d("experience")}

  <!-- Curtain wall -->
  ${tower(260, 470, 680, 126)}
  ${merlons(262, 940, 454, 34)}
  <rect x="260" y="580" width="680" height="16" class="stone-shade"/>
  ${slit(300, 520)}${slit(460, 520, true)}${slit(740, 520)}${slit(900, 520, true)}

  <!-- Middle towers -->
  ${tower(330, 330, 80, 266)}${band(330, 330, 80)}${roof(318, 422, 330, 214)}${flag(370, 214, 1.2)}
  ${tower(790, 340, 80, 256)}${band(790, 340, 80)}${roof(778, 882, 340, 226)}${flag(830, 226, .3)}
  ${slit(370, 390, true)}${slit(370, 455)}${slit(830, 400)}${slit(830, 465, true)}
  ${d("skills")}${d("projects")}

  <!-- Outer towers -->
  ${tower(190, 390, 80, 210)}${band(190, 390, 80)}${roof(178, 282, 390, 276)}
  ${tower(930, 370, 80, 230)}${band(930, 370, 80)}${roof(918, 1022, 370, 250)}${flag(970, 250, .9)}
  ${slit(230, 530)}${slit(970, 520, true)}
  ${d("credentials")}${d("contact")}

  <!-- Gatehouse -->
  ${tower(535, 440, 130, 156)}
  ${merlons(535, 665, 424, 26, 16)}
  <path d="M548 452 H566 V500 L557 492 L548 500Z M634 452 H652 V500 L643 492 L634 500Z" class="banner"/>
  ${d("about")}

  <!-- Path and trees -->
  <path d="M580 596 H620 L664 616 H536Z" class="path"/>
  ${pine(168, 602, .9)}${pine(1034, 604, 1.05)}${pine(1062, 604, .7)}

  <!-- Mist -->
  <g class="mist" filter="url(#blur)">
    <ellipse cx="600" cy="612" rx="520" ry="22"/>
    <ellipse cx="300" cy="650" rx="200" ry="22"/>
    <ellipse cx="900" cy="656" rx="230" ry="22"/>
  </g>
  </g>
</svg>`;
  }

  return { W, H, OX, DOORS, svg };
})();
