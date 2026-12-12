import { MONO, grainPattern, lettering, motion, n1, random } from './lib.mjs';

// Both cuts use the same view of the Han. The phone frames the hill more
// tightly and opens up some sky for the title instead of shrinking the type.
const wide = { x: 0, y: 0, w: 1280, h: 480, left: 64, baseline: 199, size: 152 };
const phone = { x: 534, y: -182, w: 706, h: 662, left: 585, baseline: -12, size: 126 };

function sky() {
  const rand = random(37);
  let stars = '';
  for (let i = 0; i < 144; i++) {
    const x = Math.floor(rand() * 1280), y = Math.floor(rand() * 378 - 182);
    if (x < 800 || y < 64) stars += `M${x} ${y}h.1`;
  }
  return `
    <rect y="-182" width="1280" height="532" fill="url(#sky)"/>
    <path d="${stars}" stroke="#fff1dc" stroke-linecap="round" stroke-width="1.6" opacity=".56"/>
    <path d="M729 57h16m-8-8v16m-4.5-12.5 9 9m-9 0 9-9M1185 6h10m-5-5v10M375 50h9m-4.5-4.5v9" stroke="#ffe4c7" opacity=".8"/>
    <circle cx="1066" cy="215" r="154" fill="url(#aura)"/>
    <circle cx="1066" cy="215" r="87" fill="url(#sun)"/>
    <g fill="#ffaf8b" opacity=".68">
      <path d="M691 171l115-9 30-7 75-1 55-8 105 1-93 6-29 5-120 5zM760 180l76-8h76l-60 3z"/>
      <path d="M1116 129l66-9 47 1 51-11v14l-39-1zM987 213l116-6 40-7 46 1 91-7v6l-125 5-56 7z"/>
    </g>
    <path d="M54 264l125-15 122 1 128-14-72 13-71-2-78 8zM409 255l103-14 40 2 92-11-94 15-51-2zM88 281l180-12 70-9-111 14zM820 118l47-8 69-1-50 4z" fill="#f9928c" opacity=".26"/>
    <g fill="none" stroke="#3c2943" stroke-linecap="round">
      <path stroke-width="2.1" d="M818 161q6 0 10 5 4-7 12-8M857 144q4-2 9 2 2-6 7-7"/>
      <path stroke-width="1.6" d="M849 172q4 0 6 3 3-5 8-5M796 149q4 0 7 3 3-4 7-4"/>
    </g>`;
}

// Short, irregular strokes keep the wooded ridges from looking like polygons.
function ridge(points, color, seed) {
  const rand = random(seed);
  let d = 'M0 344';
  for (let i = 1; i < points.length; i++) {
    const [x0, y0] = points[i - 1], [x1, y1] = points[i];
    for (let x = x0; x < x1; x += 3) {
      const y = y0 + (y1 - y0) * (x - x0) / (x1 - x0);
      d += `L${x} ${Math.round(y - rand() * 4)}`;
    }
  }
  return `<path fill="${color}" d="${d}L1280 ${points.at(-1)[1]}V344Z"/>`;
}

function namsan() {
  return `
    <g transform="translate(963 226)" fill="#32263e">
      <path d="M-6 1l3-95h6l3 95zM-11-97h22l-7 8h-8zM-12-111h24v14h-24zM-8-115H8v4H-8zM-3-137h6v22h-6zM-1-172h2v36h-2z"/>
      <path stroke="#342440" d="M0-181v14M-7-116v-6m14 6v-6m-11-18h8m-8 4h8m-9 4h10"/>
      <path stroke="#ffbe8b" stroke-width="1.8" d="M-12-106h24m-24 6h24m-7 99-3-88M-3-126h6m-6 3h6"/>
      <path d="M-32 0v-8h15v-5h5v13M15 0v-12h10v12m8 0v-5h11v5"/>
      <path d="M-24 0v-39m6 39v-21M19 0v-26" stroke="#38263c" stroke-width="1.4"/>
      <circle class="beacon" cy="-181" r="2.8" fill="#ff544d"/>
    </g>`;
}

// Batch all the windows of one colour into a single path. No external
// textures or filters are needed to paint the buildings at profile width.
function skyline(seed, color, depth, spacing, lights) {
  const rand = random(seed);
  let blocks = '', shade = '', roof = '', amber = '', blue = '';
  for (let x = 0; x < 1280;) {
    const w = Math.floor(spacing * (2 + rand() * 4));
    const group = Math.cos(x / 65) ** 2;
    const y = Math.floor(338 - depth * (.14 + rand() * .52 + group * .34));
    const side = Math.floor(w * .3);
    blocks += `M${x} 345V${y}h${w}V345Z`;
    shade += `M${x} ${y}h${side}V345H${x}Z`;
    if (rand() > .44) {
      const h = Math.round(rand() * 6 + 2);
      blocks += `M${x + side} ${y}v-${h}h${side}v${h}z`;
      if (rand() > .6) roof += `M${x + side} ${y - h}v-6`;
    }
    for (let u = x + side + 2; u < x + w - 2; u += spacing) {
      for (let v = y + 4; v < 342; v += spacing) {
        if (rand() > lights) continue;
        const line = `M${u} ${v}h${spacing - 2}`;
        if (rand() > .32) amber += line;
        else blue += line;
      }
    }
    x += w + Math.floor(rand() * 6);
  }
  return `
    <path fill="${color}" d="${blocks}"/>
    <path fill="#130f31" opacity=".24" d="${shade}"/>
    <path stroke="${color}" d="${roof}"/>
    <g stroke-width="${spacing / 3}">
      <path stroke="#ffcb8b" d="${amber}"/>
      <path stroke="#afbdff" d="${blue}"/>
    </g>`;
}

function city() {
  return ridge([[0,259],[159,229],[285,265],[367,240],[479,266],[620,211],[663,230],
    [690,224],[759,249],[850,211],[900,226],[984,261],[1108,218],[1134,228],
    [1197,201],[1236,206],[1280,180]], '#9a5872', 32)
    + namsan()
    + ridge([[0,266],[119,244],[186,284],[339,260],[416,278],[490,257],[624,282],[696,257],
      [757,264],[859,242],[903,223],[978,221],[1020,231],[1075,257],[1121,265],[1220,231],[1280,226]], '#583c61', 91)
    + ridge([[0,273],[108,279],[280,262],[345,285],[518,271],[694,304],[860,262],
      [914,238],[963,223],[990,227],[1005,242],[1054,256],[1167,277],[1280,249]], '#3e3155', 121)
    + skyline(7, '#49375c', 107, 4, .18)
    + skyline(5, '#282341', 88, 5, .27)
    + skyline(1, '#141633', 47, 6, .28);
}

function river() {
  const rand = random(919);
  let shadows = '', lights = '', reflections = '';
  for (let i = 0; i < 380; i++) {
    const x = Math.floor(rand() * 1280), y = Math.floor(rand() * 136);
    const stroke = `M${x} ${y + 344}h${Math.floor(rand() * (10 + y / 4)) + 3}`;
    if (rand() < .5) shadows += stroke;
    else lights += stroke;
  }
  for (const x of [49,116,300,323,410,587,660,786,945,1010,1067,1108,1234]) {
    for (let i = 0; i < 30; i++) {
      const y = Math.floor(rand() ** 2 * 132);
      const dx = Math.round((rand() - .5) * (20 + y * .36));
      reflections += `M${x + dx} ${345 + y}h${Math.floor(rand() * (5 + y / 9) + 2)}`;
    }
  }
  return `
    <rect y="344" width="1280" height="136" fill="url(#river)"/>
    <path stroke="#101734" stroke-width="2.6" d="${shadows}" opacity=".45"/>
    <path stroke="#dda1ce" stroke-width="1.8" d="${lights}" opacity=".44"/>
    <path stroke="#ffcc8f" stroke-width="2" d="${reflections}" opacity=".72"/>`;
}

function bridge() {
  const cars = Array.from({ length: 6 }, (_, i) => `<use href="#car" x="${i * 110}"/>`).join('');
  return `
    <defs>
      <pattern id="span" width="194" height="100" patternUnits="userSpaceOnUse">
        <path d="M0 10h194v5H0zM77 20h33l-8 15v65H85V35Z" fill="#0e1125"/>
        <path d="M0 16q93 0 93 22 0-22 101-22M0 21h194M0 10l12 10 12-10 12 10 12-10 12 10 12-10 12 10 12-10 12 10 12-10 12 10 12-10 12 10 12-10 12 10 12-10"
          stroke="#0e1125" stroke-width="3" fill="none"/>
        <path d="M103 35v42" stroke="#c07987" opacity=".58"/>
      </pattern>
      <g id="car">
        <rect width="108" height="24" rx="3" fill="#191a32"/>
        <path d="M3 1h102M5 17h98" stroke="#fd8875" stroke-width="2"/>
        <path d="M6 9h7m3 0h7m6 0h9m3 0h9m6 0h7m3 0h7m7 0h8m3 0h10" stroke="#ffd797" stroke-width="7"/>
        <path d="M13 4v11m54-11v11M39 9v2m52-2v4" stroke="#49405b" stroke-width="2"/>
        <path d="M10-1h20m26 0h24" stroke="#29203a" stroke-width="3"/>
      </g>
    </defs>
    <g class="train" transform="translate(354 385)">
      ${cars}
      <path d="M657 0h11q6 0 8 5l8 13v6h-30z" fill="#18172b"/>
      <path d="M657 1h11q6 0 8 5l8 12h-28" stroke="#fe9f7a" stroke-width="2" fill="none"/>
      <path d="M667 5h7l5 8h-12zM683 15l39 6h-39" fill="#ffe9b3"/>
      <circle cx="681" cy="16" r="3" fill="#fff1d2"/>
    </g>
    <path d="M0 408h1280" stroke="#0e1125" stroke-width="6"/>
    <path d="M0 406h1280" stroke="#a56d77" stroke-width="1.8"/>
    <rect y="410" width="1280" height="70" fill="url(#span)"/>`;
}

function title({ x, y, w, h, left, baseline, size }) {
  const first = lettering('Brandon', size, left - 4, baseline);
  const last = lettering('Wie', size, left + first.width + size * .12, baseline, { italic: true });
  const top = y + 58, right = x + w - 24, bottom = y + h - 24;
  return `
    ${first.path}${last.path}
    <circle cx="${left + 8}" cy="${top - 6}" r="7" fill="#ff816d"/>
    <g fill="#ffe5c8" font-family="${MONO}" font-size="18" letter-spacing="3">
      <text x="${left + 30}" y="${top}">SEOUL, KOREA</text>
      <text x="${right - 32}" y="${top}" text-anchor="end">24 FPS</text>
    </g>
    <path d="M${x + 24} ${y + 48}v-24h24M${right - 24} ${y + 24}h24v24M${x + 24} ${bottom - 24}v24h24M${right - 24} ${bottom}h24v-24"
      fill="none" stroke="#fff1df" stroke-width="2" opacity=".8"/>`;
}

function shot(cut) {
  const { x, y, w, h } = cut;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${x} ${y} ${w} ${h}" role="img" aria-labelledby="name scene">
  <title id="name">Brandon Wie</title>
  <desc id="scene">Seoul at dusk. A train crosses the Han River under N Seoul Tower.</desc>
  <defs>
    <clipPath id="frame"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18"/></clipPath>
    <radialGradient id="sky" gradientUnits="userSpaceOnUse" cx="1040" cy="281" r="790" gradientTransform="translate(0 170) scale(1 .395)">
      <stop stop-color="#ffe39d"/><stop offset=".24" stop-color="#ffa26d"/>
      <stop offset=".48" stop-color="#e86974"/><stop offset=".7" stop-color="#794578"/>
      <stop offset=".88" stop-color="#35315e"/><stop offset="1" stop-color="#161931"/>
    </radialGradient>
    <radialGradient id="aura"><stop stop-color="#fffba1"/><stop offset="1" stop-color="#ffb570" stop-opacity="0"/></radialGradient>
    <linearGradient id="sun" x2="0" y2="1"><stop stop-color="#fff5c5"/><stop offset=".8" stop-color="#ffce77"/></linearGradient>
    <radialGradient id="river" cx=".82" cy="0" r="1.1">
      <stop stop-color="#ff986c"/><stop offset=".18" stop-color="#c6677e"/>
      <stop offset=".44" stop-color="#725486"/><stop offset=".81" stop-color="#302d5e"/><stop offset="1" stop-color="#161933"/>
    </radialGradient>
    ${grainPattern('grain', 199)}
    <style>
      @keyframes cross { from { transform:translate(-720px,385px) } to { transform:translate(1300px,385px) } }
      @keyframes blink { 0%,85%,100% { opacity:1 } 90% { opacity:.28 } }
      .train { animation:cross 23s linear -11s infinite }
      .beacon { animation:blink 3s linear infinite }
      ${motion}
    </style>
  </defs>
  <g clip-path="url(#frame)">
${sky()}${city()}${river()}${bridge()}
    <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#grain)" opacity=".36"/>
${title(cut)}
  </g>
</svg>\n`;
}

export const hero = () => shot(wide);
export const heroPhone = () => shot(phone);
