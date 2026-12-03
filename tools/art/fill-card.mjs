import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const kit = JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'assets', 'card-kit.json'), 'utf8'));
const counts = process.argv.slice(2);
if (counts.length !== kit.blocks.length || counts.some((count) => !/^\d+$/.test(count))) {
  throw new Error('usage: node tools/art/fill-card.mjs ' + kit.blocks.map((block) => '<' + block.key + '>').join(' ') + ', each a whole number');
}

const n1 = (v) => (Math.round(v * 10) / 10).toString();

function drawBlock(block, count) {
  const starts = [];
  let width = 0;
  [...count].forEach((digit, i) => {
    if (i > 0) width += kit.kern[count[i - 1] + digit] ?? 0;
    starts.push(width);
    width += kit.advance[digit];
  });
  const left = block.center - (width + kit.gap + block.wordsWidth) / 2;
  const digits = [...count].map((digit, i) => '<path transform="translate(' + n1(left + starts[i]) + ' ' + kit.baseline + ')" d="' + kit.digits[digit] + '"/>').join('');
  return '<g fill="' + block.fill + '">' + digits + '</g>'
    + '<g fill="' + kit.wordFill + '" transform="translate(' + n1(left + width + kit.gap) + ' 0)">' + block.words + '</g>';
}

let svg = kit.svg;
kit.blocks.forEach((block, i) => {
  svg = svg.replaceAll('%' + block.key + '%', counts[i]).replace('%' + block.key + '-block%', () => drawBlock(block, counts[i]));
});
process.stdout.write(svg);
