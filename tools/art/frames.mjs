import { C, MONO, grainPattern, n1, sprockets, textPath } from './lib.mjs';

function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** One 4:3 film frame: sprocket rows, edge code, a title set in the display face, and the art drawn by the caller. */
function frame(id, code, title, desc, art, css) {
  const W = 416, H = 312, top = 34, bot = 278;
  const sp = sprockets(W, [10, H - 23], { w: 20, h: 13, pitch: 37, r: 3 });
  const tp = textPath('InstrumentSerif-Regular.ttf', title, 52, -1);
  const motion = '@media (prefers-reduced-motion:reduce){*{animation:none!important}}';
  return '<svg xmlns="http://www.w3.org/2000/svg" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-labelledby="' + id + 't ' + id + 'd">'
    + '<title id="' + id + 't">' + title + '</title><desc id="' + id + 'd">' + desc + '</desc>'
    + '<defs>'
    + '<linearGradient id="' + id + 'p" x2="1" y2="1"><stop stop-color="' + C.inkWarm + '"/><stop offset=".55" stop-color="' + C.ink + '"/><stop offset="1" stop-color="' + C.inkCool + '"/></linearGradient>'
    + '<radialGradient id="' + id + 'v" cx=".5" cy=".45" r=".8"><stop offset=".5" stop-opacity="0"/><stop offset="1" stop-opacity=".55"/></radialGradient>'
    + grainPattern(id + 'g', id.charCodeAt(0) + 3)
    + '<mask id="' + id + 'm"><rect width="' + W + '" height="' + H + '" rx="7" fill="#fff"/><g fill="#000">' + sp.holes + '</g></mask>'
    + '<style>' + css + motion + '</style>'
    + '</defs>'
    + '<g mask="url(#' + id + 'm)">'
    + '<rect width="' + W + '" height="' + H + '" fill="' + C.base + '"/>'
    + '<rect y="' + top + '" width="' + W + '" height="' + (bot - top) + '" fill="url(#' + id + 'p)"/>'
    + art
    + '<rect y="' + top + '" width="' + W + '" height="' + (bot - top) + '" fill="url(#' + id + 'v)"/>'
    + '<path fill="' + C.cream + '" transform="translate(22 258)" d="' + tp.d + '"/>'
    + '<rect width="' + W + '" height="' + H + '" fill="url(#' + id + 'g)"/>'
    + '<text x="' + (W - 22) + '" y="258" text-anchor="end" font-family="' + MONO + '" font-size="12" letter-spacing="2.5" fill="' + C.gold + '" opacity=".75">' + code + '</text>'
    + '<path d="M0 ' + top + '.5H' + W + 'M0 ' + (bot - 0.5) + 'H' + W + '" stroke="#000" stroke-opacity=".6"/>'
    + '</g>'
    + '<g fill="none" stroke="' + C.faint + '" stroke-opacity=".35">' + sp.lips + '<rect x=".5" y=".5" width="' + (W - 1) + '" height="' + (H - 1) + '" rx="7"/></g>'
    + '</svg>\n';
}

export function b3() {
  const rand = rng(20261203);
  const counts = [8, 12, 10, 13, 9, 11];
  const layers = counts.map((c, k) => Array.from({ length: c }, (_, i) => {
    const x = 30 + ((i + 0.5) / c) * 356 + (rand() - 0.5) * 20;
    return [x, 58 + k * 27 + (rand() - 0.5) * 9];
  }));
  const near = (pt, row, n) => row.map((q, j) => [Math.abs(q[0] - pt[0]), j]).sort((a, b) => a[0] - b[0]).slice(0, n).map((e) => e[1]);
  let edges = '';
  for (let k = 0; k < layers.length - 1; k++) for (const pt of layers[k]) for (const j of near(pt, layers[k + 1], rand() < 0.45 ? 2 : 1)) {
    const q = layers[k + 1][j];
    edges += 'M' + n1(pt[0]) + ' ' + n1(pt[1]) + 'L' + n1(q[0]) + ' ' + n1(q[1]);
  }
  const chain = [layers[0][5]];
  for (let k = 1; k < layers.length; k++) {
    const options = near(chain[k - 1], layers[k], 3);
    chain.push(layers[k][options[k % 2 === 0 ? 0 : options.length - 1]]);
  }
  const chainD = chain.map((pt, i) => (i ? 'L' : 'M') + n1(pt[0]) + ' ' + n1(pt[1])).join('');
  const dots = layers.flat().map((pt) => 'M' + n1(pt[0]) + ' ' + n1(pt[1]) + 'h0').join('');
  const accents = [layers[1][2], layers[3][10], layers[4][1], layers[2][8]].map((pt) => 'M' + n1(pt[0]) + ' ' + n1(pt[1]) + 'h0').join('');
  const art = '<path d="' + edges + '" fill="none" stroke="' + C.faint + '" stroke-width=".8" opacity=".5"/>'
    + '<path d="' + dots + '" fill="none" stroke="' + C.cream + '" stroke-width="3.6" stroke-linecap="round" opacity=".75"/>'
    + '<path d="' + accents + '" fill="none" stroke="' + C.foam + '" stroke-width="6.5" stroke-linecap="round"/>'
    + '<path d="' + chainD + '" fill="none" stroke="' + C.gold + '" stroke-width="1.6" stroke-linejoin="round" opacity=".55"/>'
    + '<path class="pulse" pathLength="100" d="' + chainD + '" fill="none" stroke="' + C.gold + '" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="16 84"/>'
    + chain.map((pt) => '<circle cx="' + n1(pt[0]) + '" cy="' + n1(pt[1]) + '" r="4.2" fill="' + C.ink + '" stroke="' + C.gold + '" stroke-width="1.8"/>').join('');
  const css = '@keyframes pulse{from{stroke-dashoffset:116}to{stroke-dashoffset:16}}.pulse{animation:pulse 5s linear infinite}';
  return frame('a', '▸ 01', 'B3', 'A field of linked nodes in six layers. One path through them is lit.', art, css);
}

export function crucio() {
  const box = (x, y, w, col, lit) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="26" rx="5" fill="' + (lit ? col : C.ink) + '" fill-opacity="' + (lit ? 0.16 : 0.6) + '" stroke="' + col + '" stroke-width="1.4"/>'
    + '<path d="M' + (x + 9) + ' ' + (y + 10.5) + 'h' + n1(w * 0.42) + 'M' + (x + 9) + ' ' + (y + 17) + 'h' + n1(w * 0.26) + '" stroke="' + col + '" stroke-width="2" stroke-linecap="round" opacity=".7"/>';
  const xs = [24, 118, 212, 306], w = 70;
  let art = '', flow = '';
  for (let i = 0; i < 3; i++) flow += 'M' + (xs[i] + w) + ' 72H' + xs[i + 1];
  flow += 'M' + (xs[3] + w / 2) + ' 85V112';
  flow += 'M' + xs[3] + ' 125H' + (xs[2] + w);
  const fan = [xs[1], xs[2], xs[3]].map((x) => 'M' + (xs[2] + w / 2) + ' 138C' + (xs[2] + w / 2) + ' 156 ' + (x + w / 2) + ' 150 ' + (x + w / 2) + ' 168').join('');
  const trace = xs.slice(0, 3).map((x) => 'M' + (x + w / 2) + ' 85C' + (x + w / 2) + ' 130 ' + (xs[0] + w / 2) + ' 120 ' + (xs[0] + w / 2) + ' 168').join('');
  art += '<path class="trace" d="' + trace + '" fill="none" stroke="' + C.rose + '" stroke-width="1.1" stroke-dasharray="2 5" opacity=".6"/>';
  art += '<path class="flow" d="' + flow + '" fill="none" stroke="' + C.cream + '" stroke-width="1.5" stroke-dasharray="5 5" opacity=".8"/>';
  art += '<path class="flow" d="' + fan + '" fill="none" stroke="' + C.foam + '" stroke-width="1.3" stroke-dasharray="5 5" opacity=".8"/>';
  art += xs.map((x, i) => box(x, 59, w, i === 1 ? C.gold : C.cream, i === 1)).join('');
  art += box(xs[3], 112, w, C.cream) + box(xs[2], 112, w, C.foam, true);
  art += box(xs[0], 168, w, C.rose) + box(xs[1], 168, w, C.pine) + box(xs[2], 168, w, C.foam) + box(xs[3], 168, w, C.iris);
  const css = '@keyframes flow{to{stroke-dashoffset:-20}}.flow{animation:flow 1.6s linear infinite}@keyframes trace{to{stroke-dashoffset:-14}}.trace{animation:trace 2.4s linear infinite}';
  return frame('b', '▸ 02', 'Crucio', 'A pipeline diagram: four stages in a row feed a queue and a retriever, which fans out to three stores while traces flow to a fourth.', art, css);
}

export function hud() {
  const x = 26, y = 54, w = 364, h = 148;
  let art = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="9" fill="' + C.base + '" fill-opacity=".55" stroke="' + C.faint + '" stroke-opacity=".7" stroke-width="1.2"/>';
  art += [C.rose, C.gold, C.foam].map((c, i) => '<circle cx="' + (x + 16 + i * 13) + '" cy="' + (y + 14) + '" r="3.4" fill="' + c + '" opacity=".8"/>').join('');
  const lines = [[150, 0.35], [232, 0.3], [96, 0.25]];
  art += lines.map(([len, o], i) => '<path d="M' + (x + 18) + ' ' + (y + 40 + i * 15) + 'h' + len + '" stroke="' + C.muted + '" stroke-width="3" stroke-linecap="round" opacity="' + o + '"/>').join('');
  art += '<path d="M' + (x + 18) + ' ' + (y + 87) + 'l6 5-6 5" fill="none" stroke="' + C.gold + '" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>';
  art += '<path d="M' + (x + 36) + ' ' + (y + 92) + 'h118" stroke="' + C.cream + '" stroke-width="3" stroke-linecap="round" opacity=".85"/>';
  art += '<rect class="blink" x="' + (x + 162) + '" y="' + (y + 84) + '" width="8" height="16" rx="1.5" fill="' + C.cream + '"/>';
  const sy = y + h - 30;
  art += '<path d="M' + x + ' ' + sy + 'h' + w + '" stroke="' + C.faint + '" stroke-opacity=".5"/>';
  art += '<circle cx="' + (x + 20) + '" cy="' + (sy + 15) + '" r="4" fill="' + C.gold + '"/>';
  art += '<path d="M' + (x + 32) + ' ' + (sy + 15) + 'h44" stroke="' + C.gold + '" stroke-width="4" stroke-linecap="round"/>';
  art += '<path d="M' + (x + 92) + ' ' + (sy + 15) + 'h30" stroke="' + C.iris + '" stroke-width="4" stroke-linecap="round"/>';
  art += '<path d="M' + (x + 138) + ' ' + (sy + 15) + 'h52" stroke="' + C.foam + '" stroke-width="4" stroke-linecap="round"/>';
  let css = '@keyframes blink{0%,49%{opacity:1}50%,100%{opacity:0}}.blink{animation:blink 1.2s linear infinite}';
  for (let i = 0; i < 12; i++) {
    const on = i < 7;
    art += '<rect' + (on ? ' class="c' + i + '"' : '') + ' x="' + (x + 210 + i * 12) + '" y="' + (sy + 8) + '" width="8" height="14" rx="2" fill="' + (on ? C.foam : C.faint) + '"' + (on ? '' : ' opacity=".35"') + '/>';
    if (on) css += '@keyframes c' + i + '{0%,' + (8 + i * 7) + '%{opacity:.25}' + (11 + i * 7) + '%,92%{opacity:1}100%{opacity:.25}}.c' + i + '{animation:c' + i + ' 6s linear infinite}';
  }
  return frame('c', '▸ 03', 'Codex HUD', 'A terminal window. A prompt waits with a blinking cursor above a one-line status footer with a context meter.', art, css);
}

