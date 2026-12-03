import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const kit = JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'assets', 'card-kit.json'), 'utf8'));
const keys = kit.cards[0].blocks.map((block) => block.key);
const counts = process.argv.slice(2, -1);
const outDir = process.argv.at(-1);
if (counts.length !== keys.length || counts.some((count) => !/^\d+$/.test(count))) {
  throw new Error('usage: node tools/art/fill-card.mjs ' + keys.map((key) => '<' + key + '>').join(' ') + ' <out-dir>, each count a whole number');
}

const n1 = (v) => (Math.round(v * 10) / 10).toString();
const START = {
  center: (block, width) => block.x - (width + kit.gap + block.wordsWidth) / 2,
  end: (block, width) => block.x - width,
};

function drawBlock(card, block, count) {
  const starts = [];
  let width = 0;
  [...count].forEach((digit, i) => {
    if (i > 0) width += kit.kern[count[i - 1] + digit] ?? 0;
    starts.push(width);
    width += kit.advance[digit];
  });
  const start = START[block.align];
  if (!start) throw new Error(card.file + ': unknown alignment ' + block.align);
  const left = start(block, width);
  if (left < block.min || left + width + kit.gap + block.wordsWidth > block.max) {
    throw new Error(card.file + ': ' + count + ' does not fit the ' + block.key + ' block');
  }
  const digits = [...count].map((digit, i) => '<path transform="translate(' + n1(left + starts[i]) + ' ' + block.baseline + ')" d="' + kit.digits[digit] + '"/>').join('');
  return '<g fill="' + block.fill + '">' + digits + '</g>'
    + '<g fill="' + kit.wordFill + '" transform="translate(' + n1(left + width + kit.gap) + ' 0)">' + block.words + '</g>';
}

function fill(card) {
  let svg = card.svg;
  card.blocks.forEach((block, i) => {
    const count = '%' + block.key + '%', slot = '%' + block.key + '-block%';
    if (!svg.includes(count) || !svg.includes(slot)) throw new Error(card.file + ': the kit has no ' + count + ' or no ' + slot);
    svg = svg.replaceAll(count, counts[i]).replace(slot, () => drawBlock(card, block, counts[i]));
  });
  if (/%[a-z-]+%/.test(svg)) throw new Error(card.file + ': a token is left in the card');
  return svg;
}

const filled = kit.cards.map((card) => [card.file, fill(card)]);
mkdirSync(outDir, { recursive: true });
for (const [file, svg] of filled) writeFileSync(join(outDir, file), svg);
