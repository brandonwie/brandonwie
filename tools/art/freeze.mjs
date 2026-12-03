import { readFileSync, writeFileSync } from 'node:fs';
const [src, out, ...times] = process.argv.slice(2);
const svg = readFileSync(src, 'utf8');
for (const t of times) {
  const frozen = svg.replace('</style>', '*{animation-play-state:paused!important;animation-delay:-' + t + 's!important}</style>');
  if (frozen === svg) throw new Error('no style block');
  writeFileSync(out.replace('%', t), frozen);
}
