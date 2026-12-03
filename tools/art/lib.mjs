import { spawnSync } from 'node:child_process';
import { deflateSync } from 'node:zlib';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const FONTS = join(HERE, 'fonts');

export const C = Object.freeze({
  ink: '#141319', inkWarm: '#1b1614', inkCool: '#0f1720', base: '#0b0a0e',
  cream: '#f3eadb', gold: '#f6c177', rose: '#ebbcba', foam: '#9ccfd8',
  pine: '#6fb3cf', iris: '#c4a7e7', faint: '#938fa7', muted: '#b9b5c9',
});

export function textPath(font, text, size, tracking = 0) {
  const r = spawnSync('uv', ['run', '--quiet', '--no-project', '--with', 'fonttools', '--with', 'uharfbuzz',
    'python', '-I', join(HERE, 'text2path.py'), join(FONTS, font), text, String(size), String(tracking)],
    { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  if (r.status !== 0) throw new Error('text2path failed: ' + r.stderr);
  return JSON.parse(r.stdout.trim());
}

export const n1 = (v) => (Math.round(v * 10) / 10).toString();
const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
export const mix = (a, b, t) => {
  const A = hex(a), B = hex(b);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join('');
};
export const smooth = (e0, e1, x) => {
  const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
};

/** Side-view walk cycle. p is in cycles; the result is in px, y up, ground at 0, hip x at 0. */
export function pose(p, h) {
  const phi = p * Math.PI * 2;
  const L = { thigh: 0.245 * h, shin: 0.25 * h, foot: 0.1 * h, heel: 0.03 * h, torso: 0.285 * h, neck: 0.05 * h, headR: 0.064 * h, uarm: 0.16 * h, farm: 0.145 * h };
  const dir = (a) => [Math.sin(a), -Math.cos(a)];
  const add = (o, d, len) => [o[0] + d[0] * len, o[1] + d[1] * len];
  const leg = (ph) => {
    const a = 0.46 * Math.sin(ph) + 0.04;
    const b = 0.1 + 1.02 * Math.pow(Math.max(0, Math.cos(ph + 0.42)), 1.5);
    const knee = add([0, 0], dir(a), L.thigh);
    const ankle = add(knee, dir(a - b), L.shin);
    const toe = add(ankle, dir(a - b + Math.PI / 2 - 0.35), L.foot);
    return { knee, ankle, toe };
  };
  const lean = 0.07;
  const up = [Math.sin(lean), Math.cos(lean)];
  const shoulder = add([0, 0], up, L.torso - 0.02 * h);
  const neck = add([0, 0], up, L.torso);
  const head = add(neck, [Math.sin(lean + 0.1), Math.cos(lean + 0.1)], L.neck + L.headR);
  const arm = (ph) => {
    const s = 0.44 * Math.sin(ph) + 0.03;
    const e = 0.2 + 0.5 * Math.max(0, Math.sin(ph));
    const elbow = add(shoulder, dir(s), L.uarm);
    const wrist = add(elbow, dir(s + e), L.farm);
    return { elbow, wrist };
  };
  const near = { ...leg(phi), ...arm(phi + Math.PI) };
  const far = { ...leg(phi + Math.PI), ...arm(phi) };
  const low = Math.min(near.toe[1], far.toe[1], near.ankle[1] - L.heel, far.ankle[1] - L.heel);
  const lift = (pt) => [pt[0], pt[1] - low];
  const side = (s) => ({ knee: lift(s.knee), ankle: lift(s.ankle), toe: lift(s.toe), elbow: lift(s.elbow), wrist: lift(s.wrist) });
  return { hip: lift([0, 0]), shoulder: lift(shoulder), neck: lift(neck), head: lift(head), headR: L.headR, near: side(near), far: side(far), h };
}

const P = (x, gy) => (pt) => n1(x + pt[0]) + ' ' + n1(gy - pt[1]);
const seg = (f, a, b) => 'M' + f(a) + 'L' + f(b);

/** Solid figure: round-capped limbs of different widths. */
export function silhouette(ps, x, gy, fill) {
  const f = P(x, gy), h = ps.h, s = [ps.near, ps.far];
  const w = (k) => n1(k * h);
  const rows = [
    [0.136, seg(f, ps.hip, ps.shoulder)],
    [0.056, seg(f, ps.shoulder, ps.head)],
    [0.092, s.map((q) => seg(f, ps.hip, q.knee)).join('')],
    [0.064, s.map((q) => seg(f, q.knee, q.ankle)).join('')],
    [0.042, s.map((q) => seg(f, q.ankle, q.toe)).join('')],
    [0.056, s.map((q) => seg(f, ps.shoulder, q.elbow)).join('')],
    [0.044, s.map((q) => seg(f, q.elbow, q.wrist)).join('')],
  ];
  const head = '<circle cx="' + n1(x + ps.head[0]) + '" cy="' + n1(gy - ps.head[1]) + '" r="' + n1(ps.headR * 1.06) + '" fill="' + fill + '" stroke="none"/>';
  return '<g fill="none" stroke="' + fill + '" stroke-linecap="round">' + rows.map(([k, d]) => '<path stroke-width="' + w(k) + '" d="' + d + '"/>').join('') + head + '</g>';
}

/** Line figure: bones, joints, head ring. Far-side limbs are dimmer. */
export function skeleton(ps, x, gy, o) {
  const f = P(x, gy);
  const limb = (q) => seg(f, ps.hip, q.knee) + 'L' + f(q.ankle) + 'L' + f(q.toe) + seg(f, ps.shoulder, q.elbow) + 'L' + f(q.wrist);
  const spine = seg(f, ps.hip, ps.shoulder) + 'L' + f(ps.neck);
  const dots = (q) => [q.knee, q.ankle, q.elbow, q.wrist].map((pt) => 'M' + f(pt) + 'h0').join('');
  const core = [ps.hip, ps.shoulder].map((pt) => 'M' + f(pt) + 'h0').join('');
  const sw = n1(o.width);
  let out = '<g fill="none" stroke-linecap="round" stroke-linejoin="round">';
  out += '<path stroke="' + o.far + '" stroke-width="' + sw + '" opacity="' + o.farOpacity + '" d="' + limb(ps.far) + '"/>';
  out += '<path stroke="' + o.near + '" stroke-width="' + sw + '" d="' + spine + limb(ps.near) + '"/>';
  out += o.ring
    ? '<circle cx="' + n1(x + ps.head[0]) + '" cy="' + n1(gy - ps.head[1]) + '" r="' + n1(ps.headR) + '" stroke="' + o.near + '" stroke-width="' + sw + '"/>'
    : '<path stroke="' + o.near + '" stroke-width="' + n1(o.width * 2.6) + '" d="M' + f(ps.head) + 'h0"/>';
  if (o.joint) {
    out += '<path stroke="' + o.joint + '" stroke-width="' + n1(o.jointSize) + '" opacity="' + o.farOpacity + '" d="' + dots(ps.far) + '"/>';
    out += '<path stroke="' + o.joint + '" stroke-width="' + n1(o.jointSize) + '" d="' + dots(ps.near) + core + '"/>';
  }
  return out + '</g>';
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
  let a = seed >>> 0;
  const rand = () => {
    a = (Math.imul(a, 1664525) + 1013904223) >>> 0;
    return a / 4294967296;
  };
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

