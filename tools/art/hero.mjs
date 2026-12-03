import { C, MONO, grainPattern, mix, n1, pose, silhouette, skeleton, smooth, sprockets, textPath } from './lib.mjs';

const WIDE = Object.freeze({
  W: 1280, H: 560, top: 50, bot: 510, gy: 436, x0: 70, x1: 1192, dx: 20.4,
  name: { size: 140, x: 60, y: 196 },
  tag: { lines: ['From moving pictures to machines that understand them.'], size: 39, x: 66, y: 250, lead: 0 },
  edge: { size: 12, x: 64 },
  label: { size: 15, lead: 0 },
  marks: [[0.0, '2004', ['FILM SCHOOL']], [0.27, '2019', ['FIRST CODE']], [0.5, '2021', ['FRONTEND']], [0.72, '2024', ['BACKEND + INFRA']], [0.955, '2026', ['AI']]],
});

const PHONE = Object.freeze({
  W: 640, H: 680, top: 50, bot: 630, gy: 508, x0: 58, x1: 530.5, dx: 20.54,
  name: { size: 128, x: 44, y: 182 },
  tag: { lines: ['From moving pictures', 'to machines that understand them.'], size: 37, x: 48, y: 234, lead: 44 },
  edge: { size: 12, x: 44 },
  label: { size: 19, lead: 24 },
  marks: [[0.0, '2004', ['FILM', 'SCHOOL']], [0.25, '2019', ['FIRST', 'CODE']], [0.47, '2021', ['FRONTEND']], [0.73, '2024', ['BACKEND', '+ INFRA']], [0.955, '2026', ['AI']]],
});

function strip(L) {
  const { W, H, top, bot, gy, x0, x1, dx } = L;
  const name = textPath('InstrumentSerif-Regular.ttf', 'Brandon Wie', L.name.size, -4);
  const tag = L.tag.lines.map((line) => textPath('InstrumentSerif-Italic.ttf', line, L.tag.size, 3));
  const h = 168, stride = 0.86 * h;
  const N = Math.floor((x1 - x0) / dx) + 1;
  const p0 = 0.24 - (((N - 1) * dx) / stride) % 1;
  const T = 15;
  let css = '', sil = '', skel = '';
  for (let i = 0; i < N; i++) {
    const t = i / (N - 1), x = x0 + i * dx, ps = pose(p0 + 1 + (i * dx) / stride, h);
    const last = i === N - 1;
    const s = 5 + t * 30;
    css += '@keyframes e' + i + '{0%,' + n1(s) + '%{opacity:0}' + n1(s + 0.5) + '%,91%{opacity:1}96%,100%{opacity:0}}.e' + i + '{animation:e' + i + ' ' + T + 's linear -6s infinite}';
    const solid = i % 4 === 0 && t < 0.6;
    const sA = solid ? 0.95 * (1 - smooth(0.2, 0.6, t)) : 0.07 * (1 - smooth(0.05, 0.42, t));
    if (sA > 0.012) {
      const col = mix(C.cream, C.rose, smooth(0.1, 0.55, t));
      sil += '<g opacity="' + sA.toFixed(3) + '"><g class="e' + i + '">' + silhouette(ps, x, gy, col) + '</g></g>';
    }
    const kA = last ? 1 : 0.62 * smooth(0.16, 0.86, t);
    if (kA > 0.015) {
      const inside = solid && sA > 0.3;
      const col = inside ? C.ink : mix(C.rose, C.foam, smooth(0.3, 0.8, t));
      const far = inside ? C.ink : mix(C.rose, C.iris, smooth(0.3, 0.8, t));
      const o = last
        ? { near: C.foam, far: C.iris, farOpacity: 0.85, width: 3.2, joint: C.cream, jointSize: 8, ring: true }
        : { near: col, far, farOpacity: 0.6, width: inside ? 2.4 : 1.7, joint: t > 0.55 || inside ? col : null, jointSize: inside ? 5 : 4.2, ring: inside || i % 4 === 0 };
      skel += '<g opacity="' + (inside ? Math.min(0.9, kA * 3.2) : kA).toFixed(3) + '"><g class="e' + i + '">' + skeleton(ps, x, gy, o) + '</g></g>';
    }
  }
  const lx = x0 + (N - 1) * dx;
  const bx = [lx - 62, gy - h - 16, lx + 66, gy + 12];
  const k = 16;
  const box = 'M' + bx[0] + ' ' + (bx[1] + k) + 'V' + bx[1] + 'h' + k + 'M' + (bx[2] - k) + ' ' + bx[1] + 'h' + k + 'v' + k + 'M' + bx[2] + ' ' + (bx[3] - k) + 'V' + bx[3] + 'h-' + k + 'M' + (bx[0] + k) + ' ' + bx[3] + 'h-' + k + 'v-' + k;
  css += '@keyframes det{0%,37%{opacity:0}39%,91%{opacity:1}96%,100%{opacity:0}}.det{animation:det ' + T + 's linear -6s infinite}';
  css += '@keyframes scan{0%,5%{transform:translateX(0);opacity:0}6%{opacity:.5}35%{transform:translateX(' + n1(x1 - x0) + 'px);opacity:.5}37%,100%{transform:translateX(' + n1(x1 - x0) + 'px);opacity:0}}.scan{animation:scan ' + T + 's linear -6s infinite}';
  css = css.replace('6%{opacity:.5}35%{transform:translateX(' + n1(x1 - x0) + 'px);opacity:.5}', '6%{opacity:.9}35%{transform:translateX(' + n1(x1 - x0) + 'px);opacity:.9}');
  css += '@media (prefers-reduced-motion:reduce){*{animation:none!important}.scan{opacity:0}}';

  const sp = sprockets(W, [16, H - 33]);
  let ruler = '';
  for (let i = 0; i * 21 < x1 - x0 + 40; i++) if (i % 2 === 0) ruler += '<rect x="' + n1(x0 - 20 + i * 21) + '" y="' + (gy + 16) + '" width="21" height="4"/>';
  let labels = '';
  for (const [t, year, what] of L.marks) {
    const x = x0 - 20 + t * (x1 - x0 + 20);
    const end = t > 0.9;
    const at = '<text x="' + n1(end ? x + 62 : x) + '" y="';
    const anchor = end ? ' text-anchor="end"' : '';
    labels += '<path d="M' + n1(end ? x + 62 : x) + ' ' + (gy + 10) + 'v16" stroke="' + C.gold + '" stroke-width="1.5" opacity=".8"/>';
    labels += L.label.lead
      ? at + (gy + 52) + '"' + anchor + ' fill="' + C.gold + '">' + year + '</text>' + what.map((line, k) => at + (gy + 52 + L.label.lead * (k + 1)) + '"' + anchor + ' fill="' + C.muted + '">' + line + '</text>').join('')
      : at + (gy + 48) + '"' + anchor + '><tspan fill="' + C.gold + '">' + year + '</tspan><tspan fill="' + C.muted + '" dx="9">' + what[0] + '</tspan></text>';
  }

  return '<svg xmlns="http://www.w3.org/2000/svg" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-labelledby="t d">'
    + '<title id="t">Brandon Wie</title>'
    + '<desc id="d">A strip of film. A walking figure crosses it as repeated exposures: solid at first, like an early motion study, then drawn as joints and lines, and at the end tracked inside a detection frame. A scale below reads 2004 film school, 2019 first code, 2021 frontend, 2024 backend and infrastructure, 2026 AI.</desc>'
    + '<defs>'
    + '<linearGradient id="plate" x2="1"><stop stop-color="' + C.inkWarm + '"/><stop offset=".5" stop-color="' + C.ink + '"/><stop offset="1" stop-color="' + C.inkCool + '"/></linearGradient>'
    + '<radialGradient id="warm" cx=".12" cy=".72" r=".5"><stop stop-color="' + C.gold + '" stop-opacity=".2"/><stop offset="1" stop-color="' + C.gold + '" stop-opacity="0"/></radialGradient>'
    + '<radialGradient id="cool" cx=".93" cy=".62" r=".42"><stop stop-color="' + C.foam + '" stop-opacity=".16"/><stop offset="1" stop-color="' + C.foam + '" stop-opacity="0"/></radialGradient>'
    + '<radialGradient id="vig" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-opacity="0"/><stop offset="1" stop-opacity=".5"/></radialGradient>'
    + '<linearGradient id="beam" x2="1"><stop stop-color="' + C.cream + '" stop-opacity="0"/><stop offset="1" stop-color="' + C.cream + '" stop-opacity=".2"/></linearGradient>'
    + '<linearGradient id="gate" x2="0" y2="1"><stop stop-color="' + C.cream + '" stop-opacity="0"/><stop offset=".2" stop-color="' + C.cream + '"/><stop offset=".8" stop-color="' + C.cream + '"/><stop offset="1" stop-color="' + C.cream + '" stop-opacity="0"/></linearGradient>'
    + grainPattern('grain', 11)
    + '<mask id="film"><rect width="' + W + '" height="' + H + '" rx="10" fill="#fff"/><g fill="#000">' + sp.holes + '</g></mask>'
    + '<style>' + css + '</style>'
    + '</defs>'
    + '<g mask="url(#film)">'
    + '<rect width="' + W + '" height="' + H + '" fill="' + C.base + '"/>'
    + '<rect y="' + top + '" width="' + W + '" height="' + (bot - top) + '" fill="url(#plate)"/>'
    + '<rect y="' + top + '" width="' + W + '" height="' + (bot - top) + '" fill="url(#warm)"/>'
    + '<rect y="' + top + '" width="' + W + '" height="' + (bot - top) + '" fill="url(#cool)"/>'
    + '<g font-family="' + MONO + '" font-size="' + L.edge.size + '" letter-spacing="3" fill="' + C.gold + '" opacity=".62">'
    + '<text x="' + L.edge.x + '" y="46">B. WIE · SAFETY FILM</text><text x="' + (W - L.edge.x) + '" y="46" text-anchor="end">SEOUL ▸ 01</text>'
    + '<text x="' + L.edge.x + '" y="' + (H - 39) + '">▸ 1A</text><text x="' + (W / 2) + '" y="' + (H - 39) + '" text-anchor="middle">▸ 2A</text><text x="' + (W - L.edge.x) + '" y="' + (H - 39) + '" text-anchor="end">▸ 3A</text></g>'
    + '<path fill="' + C.cream + '" transform="translate(' + L.name.x + ' ' + L.name.y + ')" d="' + name.d + '"/>'
    + tag.map((line, k) => '<path fill="' + C.gold + '" opacity=".92" transform="translate(' + L.tag.x + ' ' + (L.tag.y + k * L.tag.lead) + ')" d="' + line.d + '"/>').join('')
    + '<path d="M' + (x0 - 20) + ' ' + (gy + 13) + 'H' + (x1 + 44) + '" stroke="' + C.faint + '" stroke-width="1" opacity=".55"/>'
    + '<g fill="' + C.faint + '" opacity=".5">' + ruler + '</g>'
    + '<g font-family="' + MONO + '" font-size="' + L.label.size + '" letter-spacing="1.5">' + labels + '</g>'
    + sil + skel
    + '<g class="det"><path d="' + box + '" fill="none" stroke="' + C.gold + '" stroke-width="2"/>'
    + '<text x="' + bx[2] + '" y="' + (bx[1] - 9) + '" text-anchor="end" font-family="' + MONO + '" font-size="12" letter-spacing="1.5" fill="' + C.gold + '">ID 01 · WALK</text></g>'
    + '<g class="scan" opacity="0"><rect x="' + (x0 - 44) + '" y="' + (gy - h - 6) + '" width="44" height="' + (h + 12) + '" fill="url(#beam)"/><rect x="' + (x0 - 1.5) + '" y="' + (gy - h - 22) + '" width="1.5" height="' + (h + 44) + '" fill="url(#gate)"/></g>'
    + '<rect y="' + top + '" width="' + W + '" height="' + (bot - top) + '" fill="url(#vig)"/>'
    + '<rect width="' + W + '" height="' + H + '" fill="url(#grain)"/>'
    + '<path d="M0 ' + top + '.5H' + W + 'M0 ' + (bot - 0.5) + 'H' + W + '" stroke="#000" stroke-opacity=".6"/>'
    + '</g>'
    + '<g fill="none" stroke="' + C.faint + '" stroke-opacity=".35">' + sp.lips + '<rect x=".5" y=".5" width="' + (W - 1) + '" height="' + (H - 1) + '" rx="10"/></g>'
    + '</svg>\n';
}

export const hero = () => strip(WIDE);
export const heroPhone = () => strip(PHONE);
