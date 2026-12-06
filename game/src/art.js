// Painted SVG scenes for The Lighthouse Keeper's Last Lamp.
// Each painter returns one 1280x720 scene with named hotspots the engine binds.

function hotspot(id, label, body, tagX, tagY) {
  return `<g class="hotspot" data-hotspot="${id}" tabindex="0" role="button" aria-label="${label}">
    ${body}
    <g class="tag"><rect x="${tagX - 70}" y="${tagY - 30}" width="140" height="26" rx="13" fill="#0a0e1a" opacity="0.85"/>
    <text x="${tagX}" y="${tagY - 12}" text-anchor="middle" font-size="15" fill="#ffcf6e" font-family="Georgia,serif">${label}</text></g>
  </g>`;
}

export function maraFigure() {
  return `<svg viewBox="0 0 54 92" width="54" height="92" aria-hidden="true">
    <ellipse cx="27" cy="88" rx="16" ry="4" fill="#000" opacity="0.35"/>
    <path d="M14 88 L20 46 L34 46 L40 88 Z" fill="#7a3b2e"/>
    <path d="M20 46 L34 46 L36 62 L18 62 Z" fill="#93503c"/>
    <rect x="21" y="30" width="12" height="18" rx="4" fill="#c98a4b"/>
    <circle cx="27" cy="20" r="11" fill="#e8b98a"/>
    <path d="M15 18 Q27 4 39 18 L40 24 Q27 16 14 24 Z" fill="#3c4a6b"/>
    <rect x="13" y="22" width="28" height="4" rx="2" fill="#2c3852"/>
    <path d="M20 34 L10 52" stroke="#c98a4b" stroke-width="5" stroke-linecap="round"/>
    <path d="M34 34 L44 50" stroke="#c98a4b" stroke-width="5" stroke-linecap="round"/>
    <circle cx="45" cy="54" r="5" fill="#ffcf6e" class="flicker"/>
    <path d="M40 50 L45 54" stroke="#5a4632" stroke-width="2"/>
  </svg>`;
}

export function itemIcon(id) {
  const icons = {
    oil: `<svg viewBox="0 0 32 32" width="26" height="26"><path d="M10 26 L12 12 L20 12 L22 26 Z" fill="#b08a3e"/><path d="M20 12 L27 6" stroke="#8a6a2e" stroke-width="3" stroke-linecap="round"/><rect x="11" y="8" width="10" height="4" rx="2" fill="#6e5526"/></svg>`,
    rag: `<svg viewBox="0 0 32 32" width="26" height="26"><path d="M6 10 Q16 4 26 10 L24 24 Q16 28 8 24 Z" fill="#7fa3c9"/><path d="M9 14 Q16 11 23 14" stroke="#5b7fa6" stroke-width="2" fill="none"/></svg>`,
    crank: `<svg viewBox="0 0 32 32" width="26" height="26"><circle cx="10" cy="22" r="4" fill="#8a8f9a"/><path d="M10 22 L22 10" stroke="#a8adb8" stroke-width="4" stroke-linecap="round"/><path d="M22 10 L26 16" stroke="#c98a4b" stroke-width="4" stroke-linecap="round"/></svg>`,
  };
  return icons[id] || '';
}

export function cottageScene(state) {
  const oilOnShelf = state.inventory.includes('oil') ? '' : `
    <g><path d="M196 210 L202 168 L222 168 L228 210 Z" fill="#b08a3e"/>
    <path d="M222 168 L238 154" stroke="#8a6a2e" stroke-width="5" stroke-linecap="round"/>
    <rect x="200" y="160" width="24" height="8" rx="3" fill="#6e5526"/></g>`;
  const ragOnSink = state.inventory.includes('rag') ? '' : `
    <path d="M1010 300 Q1040 284 1072 300 L1066 330 Q1040 340 1016 330 Z" fill="#7fa3c9"/>`;
  return `<svg viewBox="0 0 1280 720" role="img" aria-label="Keeper's cottage">
  <defs>
    <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#4a3a52"/><stop offset="1" stop-color="#2e2438"/>
    </linearGradient>
    <radialGradient id="stoveGlow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#ffb35c" stop-opacity="0.85"/><stop offset="1" stop-color="#ffb35c" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="nightSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#101c3a"/><stop offset="1" stop-color="#27406e"/>
    </linearGradient>
  </defs>
  <rect width="1280" height="720" fill="url(#wall)"/>
  <rect y="520" width="1280" height="200" fill="#3a2c22"/>
  <path d="M0 520 L1280 520 L1280 536 L0 536 Z" fill="#54402e"/>
  ${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${i * 220}" y="540" width="200" height="8" fill="#2c2016" opacity="0.6"/>`).join('')}
  <rect x="520" y="90" width="240" height="210" rx="10" fill="url(#nightSky)" stroke="#1d1626" stroke-width="10"/>
  <circle cx="700" cy="140" r="26" fill="#f4ead8"/>
  <path d="M520 250 Q640 210 760 250 L760 300 L520 300 Z" fill="#16263f"/>
  <g class="wave-drift"><path d="M540 268 Q580 256 620 268 Q660 280 700 268" stroke="#7fa3c9" stroke-width="4" fill="none"/></g>
  <rect x="632" y="90" width="14" height="210" fill="#1d1626"/>
  <rect x="520" y="188" width="240" height="12" fill="#1d1626"/>
  <ellipse cx="330" cy="470" rx="330" ry="190" fill="url(#stoveGlow)"/>
  ${hotspot('stove', 'Wood stove', `
    <rect x="250" y="330" width="150" height="190" rx="14" fill="#23232c"/>
    <rect x="282" y="240" width="26" height="100" fill="#23232c"/>
    <rect x="278" y="392" width="94" height="86" rx="10" fill="#3a2a1c"/>
    <path class="flicker" d="M300 470 Q325 410 350 470 Q325 452 300 470 Z" fill="#ff9c3c"/>
    <path class="flicker" d="M312 470 Q325 434 338 470 Q325 458 312 470 Z" fill="#ffd76e"/>
    <rect class="glow" x="240" y="320" width="170" height="210" rx="16" fill="#ffcf6e"/>`, 325, 300)}
  ${hotspot('shelf', 'Shelf', `
    <rect x="120" y="212" width="210" height="14" fill="#54402e"/>
    <rect x="140" y="176" width="34" height="36" rx="4" fill="#6b7fa6"/>
    <rect x="252" y="180" width="28" height="32" rx="4" fill="#8a5a3c"/>
    ${oilOnShelf}
    <rect class="glow" x="110" y="140" width="230" height="90" rx="12" fill="#ffcf6e"/>`, 225, 130)}
  ${hotspot('table', 'Table note', `
    <rect x="470" y="430" width="300" height="18" fill="#6b4c30"/>
    <rect x="500" y="448" width="16" height="90" fill="#4a3421"/>
    <rect x="724" y="448" width="16" height="90" fill="#4a3421"/>
    <rect x="560" y="398" width="110" height="36" rx="3" fill="#f4ead8" transform="rotate(-3 615 416)"/>
    <path d="M574 410 L656 406 M574 420 L640 417" stroke="#8a7a5c" stroke-width="3"/>
    <circle cx="700" cy="414" r="12" fill="#a33f2e"/>
    <rect class="glow" x="460" y="390" width="320" height="70" rx="12" fill="#ffcf6e"/>`, 615, 380)}
  ${hotspot('cat', 'Biscuit the cat', `
    <ellipse cx="880" cy="512" rx="58" ry="26" fill="#c97e3c"/>
    <circle cx="928" cy="488" r="22" fill="#d98f47"/>
    <path d="M914 472 L910 456 L924 466 M936 470 L944 456 L946 472" fill="#d98f47"/>
    <circle cx="922" cy="488" r="3" fill="#241a12"/><circle cx="936" cy="488" r="3" fill="#241a12"/>
    <g class="tail-wag"><path d="M826 508 Q792 492 800 464" stroke="#c97e3c" stroke-width="10" fill="none" stroke-linecap="round"/></g>
    <ellipse class="glow" cx="880" cy="500" rx="84" ry="44" fill="#ffcf6e"/>`, 880, 440)}
  ${hotspot('sink', 'Sink', `
    <rect x="980" y="330" width="170" height="26" rx="8" fill="#5b7fa6"/>
    <rect x="1000" y="356" width="130" height="120" fill="#46617f"/>
    <path d="M1040 330 L1040 292 Q1040 276 1058 276 L1076 276" stroke="#a8adb8" stroke-width="8" fill="none"/>
    ${ragOnSink}
    <rect class="glow" x="970" y="268" width="190" height="120" rx="12" fill="#ffcf6e"/>`, 1065, 256)}
  ${hotspot('door', 'Door to garden', `
    <rect x="1140" y="300" width="110" height="240" rx="8" fill="#4a3421"/>
    <rect x="1156" y="320" width="78" height="90" fill="#27406e"/>
    <circle cx="1230" cy="430" r="7" fill="#ffcf6e"/>
    <rect class="glow" x="1132" y="292" width="126" height="256" rx="10" fill="#ffcf6e"/>`, 1195, 282)}
  <text x="640" y="676" text-anchor="middle" font-size="17" fill="#c9b896" font-family="Georgia,serif" font-style="italic">The keeper's cottage — rain on the roof, tea gone cold.</text>
</svg>`;
}

export function gardenScene(state) {
  const gate = state.gateOpen
    ? `<g transform="rotate(-38 940 470)"><rect x="940" y="300" width="14" height="180" fill="#3c4a5a"/>${[0, 1, 2, 3].map((i) => `<rect x="${958 + i * 34}" y="300" width="10" height="180" fill="#3c4a5a"/>`).join('')}</g>`
    : `<rect x="940" y="300" width="14" height="180" fill="#5a4632"/>${[0, 1, 2, 3].map((i) => `<rect x="${958 + i * 34}" y="300" width="10" height="180" fill="#5a4632"/>`).join('')}<rect x="940" y="336" width="150" height="12" fill="#6e5526"/><rect x="940" y="430" width="150" height="12" fill="#6e5526"/>`;
  const crankVisible = state.gateOpen && !state.inventory.includes('crank');
  const crank = crankVisible ? `
    <g><circle cx="1120" cy="516" r="10" fill="#8a8f9a"/><path d="M1120 516 L1152 488" stroke="#a8adb8" stroke-width="8" stroke-linecap="round"/><path d="M1152 488 L1164 502" stroke="#c98a4b" stroke-width="8" stroke-linecap="round"/></g>` : '';
  return `<svg viewBox="0 0 1280 720" role="img" aria-label="Cliff garden">
  <defs>
    <linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#1b2a52"/><stop offset="0.6" stop-color="#3a4a7a"/><stop offset="1" stop-color="#6e5a7a"/>
    </linearGradient>
    <radialGradient id="lampHint" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#ffcf6e" stop-opacity="0.5"/><stop offset="1" stop-color="#ffcf6e" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1280" height="720" fill="url(#dusk)"/>
  <circle cx="180" cy="110" r="34" fill="#f4ead8" opacity="0.9"/>
  ${[120, 300, 520, 760, 1010].map((x, i) => `<circle cx="${x}" cy="${60 + (i % 3) * 34}" r="3" fill="#f4ead8" opacity="0.8"/>`).join('')}
  <path d="M0 470 Q320 420 640 460 Q960 500 1280 450 L1280 720 L0 720 Z" fill="#24382c"/>
  <path d="M0 560 Q400 520 1280 570 L1280 720 L0 720 Z" fill="#1a2c21"/>
  <path d="M60 700 Q300 580 620 560 Q900 545 1150 600 L1180 700 Z" fill="#4a4238" opacity="0.85"/>
  <ellipse cx="1130" cy="180" rx="260" ry="170" fill="url(#lampHint)"/>
  <g>
    <path d="M1080 470 L1100 210 L1180 210 L1200 470 Z" fill="#e8e2d4"/>
    <path d="M1088 380 L1192 380 L1186 320 L1094 320 Z" fill="#a33f2e"/>
    <path d="M1096 280 L1184 280 L1180 240 L1100 240 Z" fill="#a33f2e"/>
    <rect x="1112" y="160" width="56" height="54" fill="#2c3852"/>
    <rect x="1122" y="170" width="36" height="34" fill="${state.lit ? '#ffd76e' : '#5a6a8a'}" class="${state.lit ? 'flicker' : ''}"/>
    <path d="M1104 160 L1140 128 L1176 160 Z" fill="#23232c"/>
  </g>
  ${hotspot('barrel', 'Rain barrel', `
    <path d="M210 480 L222 400 L300 400 L312 480 Z" fill="#5a4632"/>
    <ellipse cx="261" cy="402" rx="40" ry="8" fill="#27406e"/>
    <rect x="216" y="428" width="92" height="8" fill="#3c2c1c"/>
    <rect class="glow" x="200" y="390" width="122" height="100" rx="12" fill="#ffcf6e"/>`, 261, 380)}
  ${hotspot('sign', 'Cliff sign', `
    <rect x="452" y="420" width="12" height="90" fill="#4a3421"/>
    <rect x="400" y="396" width="120" height="34" rx="6" fill="#6b4c30"/>
    <text x="460" y="418" text-anchor="middle" font-size="15" fill="#f4ead8" font-family="Georgia,serif">MIND THE GULL</text>
    <rect class="glow" x="392" y="388" width="136" height="50" rx="10" fill="#ffcf6e"/>`, 460, 378)}
  ${hotspot('gull', 'Gull', `
    <ellipse cx="640" cy="452" rx="30" ry="16" fill="#e8e2d4"/>
    <circle cx="668" cy="440" r="11" fill="#f4ead8"/>
    <path d="M678 440 L692 444 L678 448 Z" fill="#e8a33c"/>
    <path d="M612 446 Q640 430 664 446" stroke="#b9c2cc" stroke-width="5" fill="none"/>
    <ellipse class="glow" cx="640" cy="450" rx="48" ry="30" fill="#ffcf6e"/>`, 640, 420)}
  ${hotspot('gate', state.gateOpen ? 'Open gate' : 'Rusty gate', `
    <rect x="920" y="282" width="20" height="210" fill="#3c2c1c"/>
    ${gate}
    <rect class="glow" x="912" y="274" width="196" height="224" rx="12" fill="#ffcf6e"/>`, 1010, 262)}
  ${crankVisible ? hotspot('crank', 'Crank handle', `${crank}<rect class="glow" x="1096" y="472" width="86" height="62" rx="10" fill="#ffcf6e"/>`, 1140, 462) : ''}
  ${hotspot('lighthouseDoor', 'Lighthouse door', `
    <rect x="1118" y="396" width="46" height="76" rx="6" fill="#3c2c1c"/>
    <circle cx="1154" cy="436" r="4" fill="#ffcf6e"/>
    <rect class="glow" x="1110" y="388" width="62" height="92" rx="10" fill="#ffcf6e"/>`, 1141, 378)}
  ${hotspot('cottageDoor', 'Back to cottage', `
    <rect x="30" y="330" width="96" height="170" rx="8" fill="#4a3421"/>
    <rect x="46" y="348" width="64" height="60" fill="#ffd76e" opacity="0.85"/>
    <rect class="glow" x="22" y="322" width="112" height="186" rx="10" fill="#ffcf6e"/>`, 78, 312)}
  <text x="640" y="692" text-anchor="middle" font-size="17" fill="#c9b896" font-family="Georgia,serif" font-style="italic">The cliff garden — wind, wet grass, and one very rusty gate.</text>
</svg>`;
}

export function lampScene(state) {
  const beam = state.lit ? `
    <g class="beam-sweep"><path d="M640 210 L1240 60 L1240 360 Z" fill="#ffd76e" opacity="0.35"/>
    <path d="M640 210 L40 60 L40 360 Z" fill="#ffd76e" opacity="0.22"/></g>` : '';
  const lensFill = state.lensClean ? '#ffe9a8' : '#8a7a5c';
  const oilLevel = state.lampOiled ? 46 : 10;
  const crankFitted = state.crankFitted ? `
    <g><circle cx="828" cy="430" r="12" fill="#8a8f9a"/><path d="M828 430 L868 398" stroke="#a8adb8" stroke-width="9" stroke-linecap="round"/><path d="M868 398 L882 414" stroke="#c98a4b" stroke-width="9" stroke-linecap="round"/></g>` : '';
  return `<svg viewBox="0 0 1280 720" role="img" aria-label="Lamp room">
  <defs>
    <linearGradient id="glass" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#16263f"/><stop offset="1" stop-color="#27406e"/>
    </linearGradient>
    <radialGradient id="lampCore" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#fff3c4"/><stop offset="0.5" stop-color="#ffd76e"/><stop offset="1" stop-color="#ff9c3c" stop-opacity="0.2"/>
    </radialGradient>
  </defs>
  <rect width="1280" height="720" fill="#1d2436"/>
  <rect x="60" y="60" width="1160" height="330" rx="16" fill="url(#glass)"/>
  <g class="wave-drift"><path d="M120 330 Q260 300 400 330 Q540 360 680 330 Q820 300 960 330 Q1100 360 1180 330" stroke="#7fa3c9" stroke-width="5" fill="none"/></g>
  <g>
    <path d="M980 318 L1030 318 L1022 334 L988 334 Z" fill="#e8e2d4"/>
    <rect x="998" y="300" width="16" height="18" fill="#a33f2e"/>
    <circle cx="1006" cy="294" r="4" fill="#ffd76e" class="flicker"/>
  </g>
  ${[200, 420, 640, 860, 1080].map((x) => `<rect x="${x}" y="60" width="12" height="330" fill="#10182c"/>`).join('')}
  <rect y="520" width="1280" height="200" fill="#2c2c38"/>
  <path d="M0 520 L1280 520 L1280 534 L0 534 Z" fill="#3c3c4c"/>
  ${beam}
  ${hotspot('lens', 'Great lens', `
    <circle cx="640" cy="210" r="96" fill="#2c3852"/>
    <circle cx="640" cy="210" r="78" fill="${lensFill}"/>
    <circle cx="640" cy="210" r="52" fill="${state.lit ? 'url(#lampCore)' : '#c9b896'}" class="${state.lit ? 'flicker' : ''}"/>
    <path d="M584 160 Q640 130 696 160 M574 210 Q640 180 706 210 M584 260 Q640 290 696 260" stroke="#8a6a2e" stroke-width="5" fill="none"/>
    ${state.lensClean ? '' : '<path d="M590 170 Q640 150 690 180 Q660 230 600 220 Q580 200 590 170 Z" fill="#5c5240" opacity="0.55"/>'}
    <circle class="glow" cx="640" cy="210" r="104" fill="#ffcf6e"/>`, 640, 96)}
  <rect x="560" y="306" width="160" height="180" fill="#3c3c4c"/>
  <rect x="540" y="486" width="200" height="20" fill="#23232c"/>
  ${hotspot('reservoir', 'Oil reservoir', `
    <rect x="588" y="356" width="104" height="110" rx="10" fill="#46617f"/>
    <rect x="596" y="${466 - oilLevel}" width="88" height="${oilLevel}" fill="#e8a33c"/>
    <rect x="626" y="336" width="28" height="22" fill="#8a8f9a"/>
    <rect class="glow" x="580" y="328" width="120" height="146" rx="12" fill="#ffcf6e"/>`, 640, 320)}
  ${hotspot('crankSocket', 'Crank socket', `
    <rect x="760" y="392" width="120" height="90" rx="10" fill="#3c3c4c"/>
    <circle cx="820" cy="437" r="16" fill="#10182c"/>
    ${crankFitted}
    <rect class="glow" x="752" y="384" width="136" height="106" rx="12" fill="#ffcf6e"/>`, 820, 374)}
  ${hotspot('lever', 'Ignition lever', `
    <rect x="330" y="420" width="90" height="70" rx="10" fill="#3c3c4c"/>
    <path d="M375 455 L${state.lit ? '345 400' : '405 402'}" stroke="#a33f2e" stroke-width="10" stroke-linecap="round"/>
    <circle cx="${state.lit ? '345' : '405'}" cy="${state.lit ? '398' : '400'}" r="12" fill="#e8e2d4"/>
    <rect class="glow" x="322" y="386" width="106" height="112" rx="12" fill="#ffcf6e"/>`, 375, 378)}
  ${hotspot('logbook', 'Logbook', `
    <rect x="980" y="452" width="150" height="18" fill="#6b4c30"/>
    <rect x="1000" y="470" width="14" height="60" fill="#4a3421"/>
    <rect x="1100" y="470" width="14" height="60" fill="#4a3421"/>
    <rect x="1016" y="422" width="84" height="32" rx="4" fill="#7a3b2e"/>
    <rect x="1026" y="430" width="64" height="5" fill="#f4ead8"/>
    <rect class="glow" x="1008" y="414" width="100" height="48" rx="10" fill="#ffcf6e"/>`, 1058, 406)}
  ${hotspot('stairs', 'Stairs down', `
    <path d="M90 530 L230 530 L230 506 L190 506 L190 482 L150 482 L150 458 L110 458 L110 434 L90 434 Z" fill="#3c3c4c"/>
    <rect class="glow" x="82" y="426" width="156" height="112" rx="12" fill="#ffcf6e"/>`, 160, 418)}
  <text x="640" y="676" text-anchor="middle" font-size="17" fill="#c9b896" font-family="Georgia,serif" font-style="italic">${state.lit ? 'The beam turns. The mail boat turns with it — safe.' : 'The lamp room — the mail boat is counting the dark.'}</text>
</svg>`;
}
