import { MONO, grainPattern, lettering, motion, random } from './lib.mjs';

// A shared night sky for the project links. Keep the title and illustration
// side by side so two projects fit comfortably across a narrow column.
function poster({ title, label, desc, sky, glow, accent, drawing, css }) {
  const rand = random(34 + title.length);
  let stars = '';
  for (let i = 0; i < 82; i++) {
    stars += `M${Math.round(rand() * 560)} ${Math.round(rand() * 190)}h.1`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="560" height="190" viewBox="0 0 560 190" role="img" aria-labelledby="name scene">
  <title id="name">${title}</title>
  <desc id="scene">${desc}</desc>
  <defs>
    <clipPath id="frame"><rect width="560" height="190" rx="18"/></clipPath>
    <radialGradient id="sky" cx=".86" cy=".15" r=".81">
      <stop stop-color="${glow}"/><stop offset=".65" stop-color="${sky}"/><stop offset="1" stop-color="#14172f"/>
    </radialGradient>
    <linearGradient id="fade">
      <stop stop-color="#101329" stop-opacity=".66"/><stop offset=".7" stop-color="#101329" stop-opacity="0"/>
    </linearGradient>
    ${grainPattern('grain', 193)}
    <style>${css}
      ${motion}
    </style>
  </defs>
  <g clip-path="url(#frame)">
    <rect width="560" height="190" fill="url(#sky)"/>
    <path d="${stars}" stroke="#ffeadb" stroke-width="1.7" stroke-linecap="round" opacity=".6"/>
    <g stroke-linejoin="round" stroke-linecap="round" fill="none">${drawing}</g>
    <rect width="560" height="190" fill="url(#fade)"/>
    <rect width="560" height="190" fill="url(#grain)" opacity=".44"/>
    <text x="33" y="57" font-family="${MONO}" fill="${accent}" font-size="22" letter-spacing="2.5">${label}</text>
    ${lettering(title, 76, 30, 143).path}
    <path d="M514 167l22-22m-19 0h19v19" fill="none" stroke="${accent}" stroke-width="3.5"/>
  </g>
</svg>\n`;
}

export function b3() {
  const route = 'M30 125L76 86 148 124 228 54 293 111 365 70 424 90';
  const nodes = [[76,86],[148,124],[228,54],[293,111],[365,70]];
  return poster({
    title: 'B3', label: 'AGENT MEMORY', desc: 'A path through a constellation of connected stars.',
    sky: '#3c3065', glow: '#895fa0', accent: '#edbaff',
    drawing: `<g transform="translate(248 24) scale(.76)">
      <path d="M-6 44L76 86 108 13 148 124 204 170 293 111 315 17 365 70 435 13M14 169L76 86 64-2M108 13L228 54 196 175M228 54L315 17 407 148 365 70M148 124L14 169M108 13L-10 56M293 111L390 144" stroke="#eac8fb" stroke-width="1.6" opacity=".6"/>
      <path d="${route}" stroke="#ffd688" stroke-width="3"/>
      <path class="trace" d="${route}" stroke="#fffbe6" stroke-width="5" pathLength="100" stroke-dasharray="12 88"/>
      ${nodes.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#261a47" stroke="#ffd88e" stroke-width="3"/>`).join('')}
      <path d="M228 27l5 22 22 5-22 5-5 22-5-22-22-5 22-5z" fill="#fff2c5"/>
      <path d="M14 169h.1M108 13h.1M315 17h.1M407 148h.1M204 170h.1" stroke="#ffe7e6" stroke-width="10"/></g>`,
    css: '@keyframes travel{to{stroke-dashoffset:-100}}.trace{animation:travel 6s linear infinite}',
  });
}

export function crucio() {
  const colors = ['#ff876f','#ffbb71','#ffe9a0','#a4f5d7','#a8caff'];
  return poster({
    title: 'Crucio', label: 'HYBRID SEARCH', desc: 'A beam of light splits into five paths through a glass prism.',
    sky: '#6d3457', glow: '#d86960', accent: '#ffac83',
    drawing: `<g transform="translate(239 13) scale(.85)">
      <path d="M195 22l80 126H115z" stroke="#ffe6ce" stroke-width="3" fill="#ffeac1" fill-opacity=".09"/>
      <path d="M195 22l-15 101 95 25M180 123l-65 25" stroke="#ffdec8" stroke-width="2" opacity=".65"/>
      <path d="M25 117L156 84l85 11" stroke="#ffefca" stroke-width="4"/>
      <path d="M195 22l-15 101-65 25z" fill="#ffdfc2" opacity=".18"/>
      ${colors.map((c, i) => `<path d="M241 95L435 ${28 + i * 30}" stroke="${c}" stroke-width="7"/>`).join('')}
      <circle class="glint" cx="241" cy="95" r="16" fill="#fffad9" opacity=".35"/>
      <path d="M241 74l4 17 17 4-17 4-4 17-4-17-17-4 17-4z" fill="#fffce3"/></g>`,
    css: '@keyframes flare{50%{opacity:.08}}.glint{animation:flare 4s ease-in-out infinite}',
  });
}

export function hud() {
  return poster({
    title: 'Codex HUD', label: 'TERMINAL', desc: 'A terminal with a command prompt and a one-line workspace display.',
    sky: '#223964', glow: '#388d9d', accent: '#8ae5e1',
    drawing: `<g transform="translate(305 23) scale(.63 .74)">
      <rect x="61" y="22" width="298" height="128" rx="13" fill="#141933" stroke="#a6f5ee" stroke-width="2.6"/>
      <path d="M62 53h296" stroke="#81c2d8" opacity=".6"/>
      <path d="M80 38h.1" stroke="#ff9078" stroke-width="10"/>
      <path d="M96 38h.1" stroke="#ffce88" stroke-width="10"/>
      <path d="M112 38h.1" stroke="#9be8e6" stroke-width="10"/>
      <path d="M84 72l15 11-15 11" stroke="#fff4d4" stroke-width="6"/>
      <path class="cursor" d="M112 95h21" stroke="#96f4ed" stroke-width="5"/>
      <path d="M80 124h73m12 0h36" stroke="#98e6ed" stroke-width="9"/>
      <path d="M233 124h64" stroke="#ffbe8f" stroke-width="10" stroke-linecap="butt" stroke-dasharray="8 4"/>
      <path d="M305 124h34" stroke="#495e7c" stroke-width="10" stroke-linecap="butt" stroke-dasharray="8 4"/></g>`,
    css: '@keyframes blink{50%{opacity:.22}}.cursor{animation:blink 2.6s ease-in-out infinite}',
  });
}

export function wire() {
  // Two turns echo the feed's two days, with noon at the bottom.
  const point = t => {
    const angle = t * 2 * Math.PI, radius = 80 - 32 * t;
    return [Math.round(406 + Math.sin(angle) * radius), Math.round(91 - Math.cos(angle) * radius)];
  };
  const spiral = Array.from({ length: 161 }, (_, i) => point(i / 80).join(' ')).join(' ');
  const events = [.06, .17, .34, .4, .59, .7, .88, 1.12, 1.27, 1.54, 1.79].map((t, i) => {
    const [x, y] = point(t);
    const color = ['#ffba7a', '#ff8583', '#a7ddff'][i % 3];
    return `<circle cx="${x}" cy="${y}" r="${i % 4 === 0 ? 7 : 4}" fill="${color}"/>`;
  });
  return poster({
    title: 'AI wire', label: 'LIVE FEED', desc: 'Two days of stories plotted along a spiral.',
    sky: '#453161', glow: '#ae5972', accent: '#ffb9ae',
    drawing: `
      <path d="M406 11v159M326 91h160M350 35l112 112M350 147l112-112" stroke="#f5bfcd" opacity=".36"/>
      <path d="M${spiral}" stroke="#ffd5d3" stroke-width="2.4"/>
      <path class="sweep" d="M${spiral}" pathLength="100" stroke="#fff2ba" stroke-width="4" stroke-dasharray="8 92"/>
      ${events.join('')}`,
    css: '@keyframes day{to{stroke-dashoffset:100}}.sweep{animation:day 12s linear infinite}',
  });
}
