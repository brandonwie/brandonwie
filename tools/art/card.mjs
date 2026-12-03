import { C, MONO, grainPattern, sprockets, textPath } from './lib.mjs';

const REGULAR = 'InstrumentSerif-Regular.ttf', ITALIC = 'InstrumentSerif-Italic.ttf';
const DIGITS = [...'0123456789'];
const size = 104, fine = 10, gap = 24, lead = 40, inset = 24, top = 50;
const MERGED = Object.freeze({ key: 'merged', fill: C.gold, lines: ['pull requests', 'merged'] });
const ISSUES = Object.freeze({ key: 'issues', fill: C.foam, lines: ['issues', 'opened'] });

const WIDE = Object.freeze({
  file: 'stats.svg', W: 1280, H: 248, edge: 64, divider: 12,
  blocks: [
    { ...MERGED, align: 'center', x: 317, baseline: 161, min: inset, max: 634 - inset },
    { ...ISSUES, align: 'center', x: 963, baseline: 161, min: 646 + inset, max: 1280 - inset },
  ],
});

const PHONE = Object.freeze({
  file: 'stats-phone.svg', W: 640, H: 348, edge: 44, divider: 0,
  blocks: [
    { ...MERGED, align: 'end', x: 265, baseline: 156, min: 44, max: 596 },
    { ...ISSUES, align: 'end', x: 265, baseline: 268, min: 44, max: 596 },
  ],
});

function card(L) {
  const { W, H } = L, bot = H - top;
  const blocks = L.blocks.map(({ lines, ...block }) => {
    const set = lines.map((line) => textPath(ITALIC, line, 38));
    return {
      ...block,
      wordsWidth: Math.max(...set.map((line) => line.width)),
      words: set.map((line, k) => '<path transform="translate(0 ' + (block.baseline - (set.length - 1 - k) * lead) + ')" d="' + line.d + '"/>').join(''),
    };
  });
  const sp = sprockets(W, [16, H - 33]);
  const plate = '<rect y="' + top + '" width="' + W + '" height="' + (bot - top) + '" fill="url(#';
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-labelledby="t d">'
    + '<title id="t">Public contributions</title>'
    + '<desc id="d">%merged% merged pull requests and %issues% issues opened in other owners’ public repositories, shown on a strip of film.</desc>'
    + '<defs>'
    + '<linearGradient id="plate" x2="1"><stop stop-color="' + C.inkWarm + '"/><stop offset=".5" stop-color="' + C.ink + '"/><stop offset="1" stop-color="' + C.inkCool + '"/></linearGradient>'
    + '<radialGradient id="warm" cx=".1" cy=".7" r=".5"><stop stop-color="' + C.gold + '" stop-opacity=".2"/><stop offset="1" stop-color="' + C.gold + '" stop-opacity="0"/></radialGradient>'
    + '<radialGradient id="cool" cx=".92" cy=".5" r=".45"><stop stop-color="' + C.foam + '" stop-opacity=".16"/><stop offset="1" stop-color="' + C.foam + '" stop-opacity="0"/></radialGradient>'
    + grainPattern('grain', 17)
    + '<mask id="film"><rect width="' + W + '" height="' + H + '" rx="10" fill="#fff"/><g fill="#000">' + sp.holes + '</g></mask>'
    + '</defs>'
    + '<g mask="url(#film)">'
    + '<rect width="' + W + '" height="' + H + '" fill="' + C.base + '"/>'
    + plate + 'plate)"/>' + plate + 'warm)"/>' + plate + 'cool)"/>'
    + (L.divider ? '<rect x="' + (W - L.divider) / 2 + '" y="' + top + '" width="' + L.divider + '" height="' + (bot - top) + '" fill="' + C.base + '"/>' : '')
    + '<g font-family="' + MONO + '" font-size="12" letter-spacing="3" fill="' + C.gold + '" opacity=".62">'
    + '<text x="' + L.edge + '" y="46">PUBLIC CONTRIBUTIONS</text><text x="' + (W - L.edge) + '" y="46" text-anchor="end">OTHER OWNERS’ REPOSITORIES</text></g>'
    + blocks.map((block) => '%' + block.key + '-block%').join('')
    + '<rect width="' + W + '" height="' + H + '" fill="url(#grain)"/>'
    + '<path d="M0 ' + top + '.5H' + W + 'M0 ' + (bot - 0.5) + 'H' + W + '" stroke="#000" stroke-opacity=".6"/>'
    + '</g>'
    + '<g fill="none" stroke="' + C.faint + '" stroke-opacity=".35">' + sp.lips + '<rect x=".5" y=".5" width="' + (W - 1) + '" height="' + (H - 1) + '" rx="10"/></g>'
    + '</svg>\n';
  return { file: L.file, blocks, svg };
}

/** The contribution cards as data for fill-card.mjs: the outline, advance and kerning of each digit, and per card an SVG with %tokens% and one word block per count. A block gives the digits' anchor (align, x, baseline) and the span (min to max) that the filled block must stay inside. */
export function cardKit() {
  const digits = {}, advance = {}, kern = {};
  for (const d of DIGITS) {
    digits[d] = textPath(REGULAR, d, size).d;
    advance[d] = Math.round(textPath(REGULAR, d, size * fine).width * 10) / (10 * fine);
  }
  for (const a of DIGITS) for (const b of DIGITS) {
    const k = textPath(REGULAR, a + b, size * fine).width / fine - advance[a] - advance[b];
    if (Math.abs(k) >= 0.05) kern[a + b] = Math.round(k * 100) / 100;
  }
  return { gap, wordFill: C.cream, digits, advance, kern, cards: [card(WIDE), card(PHONE)] };
}
