import { spawnSync } from 'node:child_process';
import { deflateSync } from 'node:zlib';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const FONTS = join(HERE, 'fonts');

export const C = Object.freeze({
  ink: '#141319', inkWarm: '#1b1614', inkCool: '#0f1720', base: '#0b0a0e',
  cream: '#f3eadb', gold: '#f6c177', foam: '#9ccfd8', faint: '#938fa7',
});

export function textPath(font, text, size, tracking = 0) {
  const r = spawnSync('uv', ['run', '--quiet', '--no-project', '--with', 'fonttools', '--with', 'uharfbuzz',
    'python', '-I', join(HERE, 'text2path.py'), join(FONTS, font), text, String(size), String(tracking)],
    { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  if (r.status !== 0) throw new Error('text2path failed: ' + r.stderr);
  return JSON.parse(r.stdout.trim());
}

export const n1 = (v) => (Math.round(v * 10) / 10).toString();

/** Seeded so a rebuild gives the same skyline, windows and stars. */
export function random(seed) {
  let a = seed >>> 0;
  return () => {
    a = (Math.imul(a, 1664525) + 1013904223) >>> 0;
    return a / 4294967296;
  };
}

export const motion = '@media (prefers-reduced-motion:reduce){*{animation:none!important}}';

export function lettering(text, size, x, y, { italic = false } = {}) {
  const face = italic ? 'Italic' : 'Regular';
  const { d, width } = textPath('InstrumentSerif-' + face + '.ttf', text, size, -12);
  return { width, path: `<path fill="#fff4dc" transform="translate(${n1(x)} ${y})" d="${d}"/>` };
}

/** Sprocket holes as mask cut-outs, plus a faint lip so the holes read on a dark page. */
export function sprockets(width, ys, o = {}) {
  const hw = o.w ?? 26, hh = o.h ?? 17, pitch = o.pitch ?? 48, r = o.r ?? 4;
  const count = Math.floor((width - 12) / pitch);
  const start = (width - (count - 1) * pitch - hw) / 2;
  let holes = '', lips = '';
  for (const y of ys) for (let i = 0; i < count; i++) {
    const x = n1(start + i * pitch);
    holes += '<rect x="' + x + '" y="' + y + '" width="' + hw + '" height="' + hh + '" rx="' + r + '"/>';
    lips += '<rect x="' + x + '" y="' + y + '" width="' + hw + '" height="' + hh + '" rx="' + r + '"/>';
  }
  return { holes, lips };
}

function crc32(buf) {
  let c = ~0;
  for (const byte of buf) {
    c ^= byte;
    for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1));
  }
  return ~c >>> 0;
}

function pngChunk(type, data) {
  const head = Buffer.alloc(4);
  head.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const tail = Buffer.alloc(4);
  tail.writeUInt32BE(crc32(body));
  return Buffer.concat([head, body, tail]);
}

/** Film grain as a small tiling PNG: white specks at a few alpha levels. A raster tile costs far less to paint than feTurbulence. */
export function grainPattern(id, seed) {
  const size = 128;
  const rand = random(seed);
  const raw = Buffer.alloc((size * 2 + 1) * size);
  const levels = [14, 26, 44];
  for (let y = 0; y < size; y++) {
    const row = y * (size * 2 + 1);
    for (let x = 0; x < size; x++) {
      raw[row + 1 + x * 2] = 255;
      raw[row + 2 + x * 2] = rand() < 0.5 ? 0 : levels[Math.floor(rand() * levels.length)];
    }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr.set([8, 4, 0, 0, 0], 8);
  const png = Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), pngChunk('IHDR', ihdr), pngChunk('IDAT', deflateSync(raw, { level: 9 })), pngChunk('IEND', Buffer.alloc(0))]);
  return '<pattern id="' + id + '" width="' + size + '" height="' + size + '" patternUnits="userSpaceOnUse"><image width="' + size + '" height="' + size + '" href="data:image/png;base64,' + png.toString('base64') + '"/></pattern>';
}

export const MONO = "ui-monospace, 'SF Mono', SFMono-Regular, 'JetBrains Mono', Menlo, Consolas, 'Liberation Mono', monospace";
