import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { cardKit } from './card.mjs';
import { b3, crucio, hud, wire } from './frames.mjs';
import { hero, heroPhone } from './hero.mjs';

const OUT = process.argv[2];
if (!OUT) throw new Error('usage: bun tools/art/build.mjs <out-dir> [file ...]');
mkdirSync(OUT, { recursive: true });

const builders = {
  'hero.svg': hero,
  'hero-phone.svg': heroPhone,
  'frame-b3.svg': b3,
  'frame-crucio.svg': crucio,
  'frame-codex-hud.svg': hud,
  'frame-wire.svg': wire,
  'card-kit.json': () => JSON.stringify(cardKit()) + '\n',
};
const only = process.argv.slice(3);
for (const [file, build] of Object.entries(builders)) {
  if (only.length && !only.includes(file)) continue;
  const text = build();
  writeFileSync(join(OUT, file), text);
  console.log(file, text.length);
}
