// TypeScript port of Siam Breach's Pix pixel-art engine + NPC sprite painters (sprites.js / pix.js)
// Generates pixel-accurate ImageData & DataURLs for Siam Breach co-worker NPCs: Chikuwa, Hachimaru, Momiji, Rokko, Usami

const RGB_CACHE = new Map<string | number, [number, number, number]>();
const PACKED_CACHE = new Map<string | number, number>();

export function rgb(c: string | number): [number, number, number] {
  let v = RGB_CACHE.get(c);
  if (!v) {
    const n = typeof c === 'number' ? c : parseInt(c.slice(1), 16);
    v = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
    RGB_CACHE.set(c, v);
  }
  return v;
}

const pack = (r: number, g: number, b: number, a = 255): number =>
  ((a << 24) | (b << 16) | (g << 8) | r) >>> 0;

const packC = (c: string | number): number => {
  let v = PACKED_CACHE.get(c);
  if (v === undefined) {
    const [r, g, b] = rgb(c);
    v = pack(r, g, b);
    PACKED_CACHE.set(c, v);
  }
  return v;
};

export class Pix {
  u: number;
  ox: number;
  oy: number;
  W: number;
  H: number;
  d: Uint32Array;

  constructor(w: number, h: number, unit = 1, ox = 0, oy = 0) {
    this.u = unit;
    this.ox = ox;
    this.oy = oy;
    this.W = Math.round(w * unit);
    this.H = Math.round(h * unit);
    this.d = new Uint32Array(this.W * this.H);
  }

  private _i(x: number, y: number): number {
    return x < 0 || y < 0 || x >= this.W || y >= this.H ? -1 : y * this.W + x;
  }

  P(x: number, y: number, c: string | number | null, a = 1): void {
    const i = this._i(x, y);
    if (i < 0) return;
    if (c === null) {
      this.d[i] = 0;
      return;
    }
    if (a >= 1) {
      this.d[i] = packC(c);
      return;
    }
    if (!this.d[i] || a <= 0) return;
    const o = this.d[i];
    const [r, g, b] = rgb(c);
    this.d[i] = pack(
      Math.round((o & 255) + (r - (o & 255)) * a),
      Math.round(((o >> 8) & 255) + (g - ((o >> 8) & 255)) * a),
      Math.round(((o >> 16) & 255) + (b - ((o >> 16) & 255)) * a)
    );
  }

  on(x: number, y: number): boolean {
    const i = this._i(x, y);
    return i >= 0 && this.d[i] !== 0;
  }

  X(x: number): number {
    return Math.round((x - this.ox) * this.u);
  }

  Y(y: number): number {
    return Math.round((y - this.oy) * this.u);
  }

  dot(x: number, y: number, c: string | number, a = 1): this {
    this.P(this.X(x), this.Y(y), c, a);
    return this;
  }

  rect(x: number, y: number, w: number, h: number, c: string | number, a = 1): this {
    const x0 = Math.max(0, this.X(x));
    const y0 = Math.max(0, this.Y(y));
    const x1 = Math.min(this.W, this.X(x + w));
    const y1 = Math.min(this.H, this.Y(y + h));
    for (let py = y0; py < y1; py++) {
      for (let px = x0; px < x1; px++) this.P(px, py, c, a);
    }
    return this;
  }

  ellipse(cx: number, cy: number, rx: number, ry: number, c: string | number, a = 1): this {
    const X0 = this.X(cx - rx) - 1;
    const X1 = this.X(cx + rx) + 1;
    const Y0 = this.Y(cy - ry) - 1;
    const Y1 = this.Y(cy + ry) + 1;
    const pcx = (cx - this.ox) * this.u;
    const pcy = (cy - this.oy) * this.u;
    const prx = rx * this.u;
    const pry = ry * this.u;
    for (let py = Y0; py <= Y1; py++) {
      for (let px = X0; px <= X1; px++) {
        const dx = (px + 0.5 - pcx) / prx;
        const dy = (py + 0.5 - pcy) / pry;
        if (dx * dx + dy * dy <= 1) this.P(px, py, c, a);
      }
    }
    return this;
  }

  ring(cx: number, cy: number, rx: number, ry: number, c: string | number, thick = 1): this {
    const pcx = (cx - this.ox) * this.u;
    const pcy = (cy - this.oy) * this.u;
    const prx = rx * this.u;
    const pry = ry * this.u;
    for (let py = Math.floor(pcy - pry) - 1; py <= pcy + pry + 1; py++) {
      for (let px = Math.floor(pcx - prx) - 1; px <= pcx + prx + 1; px++) {
        const dx = (px + 0.5 - pcx) / prx;
        const dy = (py + 0.5 - pcy) / pry;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist <= 1 && dist > 1 - thick / Math.min(prx, pry)) this.P(px, py, c);
      }
    }
    return this;
  }

  line(x0: number, y0: number, x1: number, y1: number, c: string | number, a = 1): this {
    let X0 = this.X(x0);
    let Y0 = this.Y(y0);
    const X1 = this.X(x1);
    const Y1 = this.Y(y1);
    const dx = Math.abs(X1 - X0);
    const dy = -Math.abs(Y1 - Y0);
    const sx = X0 < X1 ? 1 : -1;
    const sy = Y0 < Y1 ? 1 : -1;
    let err = dx + dy;
    for (;;) {
      this.P(X0, Y0, c, a);
      if (X0 === X1 && Y0 === Y1) break;
      const e2 = 2 * err;
      if (e2 >= dy) {
        err += dy;
        X0 += sx;
      }
      if (e2 <= dx) {
        err += dx;
        Y0 += sy;
      }
    }
    return this;
  }

  tri(x0: number, y0: number, x1: number, y1: number, x2: number, y2: number, c: string | number): this {
    const pts: [number, number][] = [
      [x0, y0],
      [x1, y1],
      [x2, y2],
    ].map(([x, y]) => [(x - this.ox) * this.u, (y - this.oy) * this.u]);
    const minX = Math.floor(Math.min(...pts.map((p) => p[0])));
    const maxX = Math.ceil(Math.max(...pts.map((p) => p[0])));
    const minY = Math.floor(Math.min(...pts.map((p) => p[1])));
    const maxY = Math.ceil(Math.max(...pts.map((p) => p[1])));
    const s = (a: [number, number], b: [number, number], p: [number, number]) =>
      (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]);
    for (let py = minY; py <= maxY; py++) {
      for (let px = minX; px <= maxX; px++) {
        const p: [number, number] = [px + 0.5, py + 0.5];
        const d1 = s(pts[0], pts[1], p);
        const d2 = s(pts[1], pts[2], p);
        const d3 = s(pts[2], pts[0], p);
        if (!((d1 < 0 || d2 < 0 || d3 < 0) && (d1 > 0 || d2 > 0 || d3 > 0))) {
          this.P(px, py, c);
        }
      }
    }
    return this;
  }

  shade(test: (px: number, py: number) => boolean, c: string | number, only: (string | number)[] | string | number | null = null): this {
    const keep = only && (Array.isArray(only) ? only : [only]).map(packC);
    for (let py = 0; py < this.H; py++) {
      for (let px = 0; px < this.W; px++) {
        const v = this.d[py * this.W + px];
        if (!v || (keep && !keep.includes(v))) continue;
        if (test(px, py)) this.d[py * this.W + px] = packC(c);
      }
    }
    return this;
  }

  shadeEllipse(
    cx: number,
    cy: number,
    rx: number,
    ry: number,
    c: string | number,
    only: (string | number)[] | string | number | null,
    invert = false
  ): this {
    const pcx = (cx - this.ox) * this.u;
    const pcy = (cy - this.oy) * this.u;
    const prx = rx * this.u;
    const pry = ry * this.u;
    return this.shade(
      (px, py) => {
        const dx = (px + 0.5 - pcx) / prx;
        const dy = (py + 0.5 - pcy) / pry;
        return (dx * dx + dy * dy <= 1) !== invert;
      },
      c,
      only
    );
  }

  outline(c: string | number): this {
    const add: [number, number][] = [];
    for (let py = 0; py < this.H; py++) {
      for (let px = 0; px < this.W; px++) {
        if (this.on(px, py)) continue;
        if (this.on(px - 1, py) || this.on(px + 1, py) || this.on(px, py - 1) || this.on(px, py + 1)) {
          add.push([px, py]);
        }
      }
    }
    add.forEach(([px, py]) => this.P(px, py, c));
    return this;
  }

  toImageData(): ImageData {
    const srcBytes = new Uint8Array(this.d.buffer, this.d.byteOffset, this.d.byteLength);
    const bytes = new Uint8ClampedArray(this.d.byteLength);
    bytes.set(srcBytes);
    return new ImageData(bytes, this.W, this.H);
  }
}

const CK = { o: '#3b2f2f', e: '#22181a', c: '#f4a0b4' };

function chibiBody(
  p: Pix,
  { step = 0, fur, shadow, belly = null, feet = null }: { step?: number; fur: string; shadow: string; belly?: string | null; feet?: string | null }
) {
  [[27, -1], [37, 1]].forEach(([x, side]) =>
    p.ellipse(x, 60.5 - (step === side ? 2 : 0), 3.6, 2.4, feet || shadow)
  );
  p.ellipse(32, 52, 11.5, 8.5, fur);
  p.ellipse(19.5, 50 + step, 3, 3.8, fur).ellipse(44.5, 50 - step, 3, 3.8, fur);
  p.ellipse(32, 37, 18, 15, fur);
  p.shadeEllipse(30, 34, 18, 15, shadow, fur, true);
  p.shadeEllipse(30, 50, 11.5, 8.5, shadow, fur, true);
  if (belly) p.ellipse(32, 53, 7, 5.5, belly);
}

function chibiEyes(p: Pix, kind: 'big' | 'closed' | 'sleepy' = 'big', y = 36) {
  if (kind === 'big') {
    [[24, y], [40, y]].forEach(([x, yy]) => {
      p.ellipse(x, yy, 2.6, 3.4, CK.e);
      p.rect(x - 2, yy - 3, 2, 2, '#ffffff').dot(x + 1, yy + 1, '#ffffff');
    });
  } else if (kind === 'closed') {
    [[24, y], [40, y]].forEach(([x, yy]) =>
      p
        .dot(x - 3, yy + 1, CK.e)
        .rect(x - 2, yy, 1, 1, CK.e)
        .rect(x - 1, yy - 1, 3, 1, CK.e)
        .rect(x + 2, yy, 1, 1, CK.e)
        .dot(x + 3, yy + 1, CK.e)
    );
  } else {
    [[23, y], [38, y]].forEach(([x, yy]) => p.rect(x, yy, 6, 1, CK.e).rect(x + 1, yy + 1, 4, 1, CK.e));
  }
}

function cheeks(p: Pix, y = 42) {
  p.ellipse(18, y, 3.2, 1.6, CK.c, 0.8).ellipse(46, y, 3.2, 1.6, CK.c, 0.8);
}

export function drawChikuwa(step = 0): Pix {
  const p = new Pix(64, 64);
  const OR = '#f0a65a';
  const ORD = '#d4863c';
  const CR = '#fff4e2';
  const CRD = '#ecdcc0';
  p.ellipse(17, 24, 4.6, 4.2, OR).ellipse(47, 24, 4.6, 4.2, OR);
  p.ellipse(17, 24.5, 2.4, 2.2, '#f6b7b0').ellipse(47, 24.5, 2.4, 2.2, '#f6b7b0');
  chibiBody(p, { step, fur: CR, shadow: CRD, feet: '#f2b8a8' });
  p.shade((x, y) => y < 31 || (y < 44 && (x < 18 || x > 45)), OR, [CR, CRD]);
  p.shade((x, y) => y < 44 && x > 41 && (y < 31 || x > 45), ORD, [OR]);
  p.ellipse(32, 40, 11, 6.5, CR);
  for (let a = Math.PI * 1.02; a <= Math.PI * 1.98; a += 0.04) {
    const x = 32 + Math.cos(a) * 16;
    const y = 31 + Math.sin(a) * 12;
    p.dot(x, y, '#3c3f4a').dot(x, y + 1, '#555a68');
  }
  p.ellipse(16.5, 33, 2.6, 3.6, '#3c3f4a').dot(16, 32, '#6c7184');
  p.line(17, 36, 25, 44, '#3c3f4a').ellipse(26, 44.5, 1.6, 1.3, '#1f2128');
  chibiEyes(p);
  cheeks(p);
  p.ellipse(32, 40, 1.5, 1.1, '#e07a8a');
  p.dot(31, 42, CK.o).dot(33, 42, CK.o).rect(31, 43, 3, 2, '#ffffff');
  p.outline(CK.o);
  return p;
}

export function drawHachimaru(step = 0): Pix {
  const p = new Pix(64, 64);
  const G = '#f2b26b';
  const GD = '#d98f45';
  const S = '#c46f2a';
  const W = '#fff3e3';
  p.tri(13, 30, 16, 14, 27, 24, G).tri(51, 30, 48, 14, 37, 24, GD);
  p.tri(16, 26, 17, 19, 22, 24, '#f4c6d4').tri(48, 26, 47, 19, 42, 24, '#f4c6d4');
  chibiBody(p, { step, fur: G, shadow: GD, belly: W, feet: W });
  p.ellipse(32, 41, 10, 6, W);
  [[28, 23, 28, 28], [32, 22, 32, 28], [36, 23, 36, 28]].forEach(([a, b, c, d]) => p.line(a, b, c, d, S));
  [[15, 35, 19, 36], [15, 39, 19, 39], [45, 36, 49, 35], [45, 39, 49, 39]].forEach(([a, b, c, d]) =>
    p.line(a, b, c, d, S)
  );
  p.ellipse(32, 47.5, 14, 3.2, '#3fae6a').tri(26, 48, 38, 48, 32, 55, '#3fae6a');
  p.dot(29, 47, '#a6e6bf').dot(35, 47, '#a6e6bf').dot(32, 51, '#a6e6bf');
  chibiEyes(p, 'big', 35);
  cheeks(p, 41);
  p.tri(30, 39, 34, 39, 32, 41, '#e57a8c');
  [[29, 42], [30, 43], [31, 42], [33, 42], [34, 43], [35, 42]].forEach(([x, y]) => p.dot(x, y, CK.o));
  p.outline(CK.o);
  return p;
}

export function drawMomiji(step = 0): Pix {
  const p = new Pix(64, 64);
  const R = '#c9562c';
  const RD = '#a8431f';
  const W = '#fbf3ea';
  const K = '#3a2420';
  const tail: [number, number, number, number][] = [
    [50, 46, 6, 6],
    [54, 38, 6, 6.5],
    [55, 29, 5.5, 6],
    [53, 21, 5, 5],
  ];
  tail.forEach(([x, y, rx, ry], i) => p.ellipse(x, y, rx, ry, i % 2 ? '#e8c39a' : R));
  p.ellipse(19, 24, 4.6, 4.4, R).ellipse(45, 24, 4.6, 4.4, R);
  p.ring(19, 24, 4.6, 4.4, W).ring(45, 24, 4.6, 4.4, W);
  p.ellipse(19, 24.5, 2, 2, K).ellipse(45, 24.5, 2, 2, K);
  chibiBody(p, { step, fur: R, shadow: RD, feet: K });
  p.shade((_x, y) => y > 46, K, [R, RD]);
  p.ellipse(19.5, 50 + step, 3, 3.8, K).ellipse(44.5, 50 - step, 3, 3.8, K);
  p.ellipse(24, 30, 3, 1.6, W).ellipse(40, 30, 3, 1.6, W);
  p.ellipse(21, 40, 5.5, 4, W).ellipse(43, 40, 5.5, 4, W).ellipse(32, 41, 6, 4, W);
  p.line(23, 39, 22, 44, RD).line(41, 39, 42, 44, RD);
  p.tri(32, 18, 29, 24, 35, 24, '#f2c230')
    .tri(28, 21, 32, 23, 30, 25, '#f2c230')
    .tri(36, 21, 32, 23, 34, 25, '#f2c230');
  p.dot(32, 25, '#a8741c');
  chibiEyes(p, 'closed', 35);
  cheeks(p, 43);
  p.ellipse(32, 39.5, 1.8, 1.3, K);
  p.dot(31, 41, CK.o).dot(33, 41, CK.o);
  p.outline(CK.o);
  return p;
}

export function drawRokko(step = 0): Pix {
  const p = new Pix(64, 64);
  const B = '#a77a52';
  const BD = '#8a6040';
  const BL = '#c29670';
  const K = '#3b2a1e';
  p.line(9, 13, 18, 26, '#9aa7b8').line(10, 13, 19, 26, '#c9d3e0').dot(8, 12, '#e8eef6');
  p.rect(14, 22, 7, 2, '#d9b44a').dot(13, 22, '#f2d870').rect(18, 24, 2, 3, '#6a4a32');
  [[27, -1], [37, 1]].forEach(([x, side]) =>
    p.ellipse(x, 60.5 - (step === side ? 2 : 0), 3.8, 2.4, K)
  );
  p.ellipse(32, 50, 15, 10, B);
  p.shadeEllipse(30, 48, 15, 10, BD, B, true);
  p.rect(15, 24, 34, 22, B).ellipse(32, 24, 17, 6, B).ellipse(32, 46, 17, 4, B);
  p.shade((x, y) => x > 43 && y > 20 && y < 50, BD, [B]);
  p.rect(19, 36, 26, 11, BL).ellipse(32, 47, 13, 2.5, BL);
  p.ellipse(19, 18.5, 3, 2.4, BD).ellipse(45, 18.5, 3, 2.4, BD);
  p.ellipse(19.5, 51 + step, 3, 3.6, B).ellipse(44.5, 51 - step, 3, 3.6, BD);
  p.ellipse(32, 14, 4.2, 3.6, '#f5c542')
    .dot(31, 13, '#fff1a8')
    .line(33, 10, 36, 9, '#4f9a4a')
    .dot(32, 11, '#4f9a4a');
  chibiEyes(p, 'sleepy', 30);
  p.rect(26, 39, 12, 3, K).dot(28, 40, BL).dot(35, 40, BL);
  p.line(29, 44, 31, 45, K).line(35, 44, 33, 45, K).rect(31, 45, 2, 1, K);
  p.ellipse(18, 36, 2.6, 1.3, CK.c, 0.55).ellipse(46, 36, 2.6, 1.3, CK.c, 0.55);
  p.rect(18, 47, 28, 3, '#5b7fd1').rect(36, 49, 4, 7, '#5b7fd1');
  for (let x = 19; x < 46; x += 3) p.dot(x, 48, '#8eabe8');
  p.outline(K);
  return p;
}

const VC = {
  o: '#3a3540',
  f: '#cfc8d6',
  fd: '#ada5b8',
  fl: '#ece8f1',
  ear: '#e9b7c4',
  h: '#8fd6b8',
  hd: '#68b896',
  hl: '#b9ecd5',
  e: '#1f1a26',
  c: '#f08aa0',
  n: '#d9798f',
};

export function drawUsami(step = 0): Pix {
  const p = new Pix(64, 64);
  const { f, fd, fl, h, hd, hl, e, c, n, o } = VC;
  [[25, -1], [39, 1]].forEach(([x, side]) =>
    p.ellipse(x, 60.5 - (step === side ? 2 : 0), 5.2, 2.6, fd)
  );
  p.ellipse(32, 50, 15, 11, h);
  p.shadeEllipse(30, 48, 15, 11, hd, h, true);
  p.rect(26, 52, 12, 5, hd).rect(27, 52, 10, 1, hl);
  p.line(29, 40, 28, 47, '#ffffff').line(35, 40, 36, 47, '#ffffff');
  p.dot(28, 48, '#ffffff').dot(36, 48, '#ffffff');
  p.line(25, 41, 31, 51, '#3b6fd6').line(39, 41, 33, 51, '#3b6fd6');
  p.rect(29, 51, 6, 5, '#f7f7fb').rect(30, 52, 4, 1, '#3b6fd6').rect(30, 54, 3, 1, '#9aa0b4');
  p.ellipse(16, 50 + step, 3.8, 6, h).ellipse(48, 50 - step, 3.8, 6, hd);
  p.ellipse(16, 55 + step, 2.8, 2.4, f).ellipse(48, 55 - step, 2.8, 2.4, f);
  p.ellipse(32, 28, 17, 14.5, f);
  p.shadeEllipse(30, 26, 17, 14.5, fd, f, true);
  p.ellipse(32, 34, 8.5, 5.5, fl);
  p.ellipse(26, 21, 4, 2, '#ffffff', 0.35);
  p.ellipse(30, 13.5, 2.4, 2.2, f).ellipse(34, 13, 2.2, 2.4, f).ellipse(32, 12, 2, 2, fl);
  p.ellipse(18, 18, 4, 3.4, f).ellipse(46, 18, 4, 3.4, fd);
  p.ellipse(14, 32, 3.6, 13, f).ellipse(14.2, 33, 1.7, 10, VC.ear);
  p.ellipse(50, 32, 3.6, 13, fd).ellipse(49.8, 33, 1.7, 10, VC.ear);
  p.ellipse(14, 44, 3.2, 2.2, fd).ellipse(50, 44, 3.2, 2.2, fd);
  p.ellipse(22, 33, 2.8, 1.5, c, 0.6).ellipse(42, 33, 2.8, 1.5, c, 0.6);
  p.ring(25.5, 28, 4.2, 4, '#4a4458').ring(38.5, 28, 4.2, 4, '#4a4458').line(29.5, 28, 34.5, 28, '#4a4458');
  p.rect(24, 27, 3, 3, e).rect(37, 27, 3, 3, e).dot(24, 27, '#ffffff').dot(37, 27, '#ffffff');
  p.ellipse(32, 32.5, 1.8, 1.2, n);
  p.dot(32, 34, o).dot(31, 35, o).dot(33, 35, o);
  p.rect(31, 35, 2, 2, '#ffffff');
  p.outline(o);
  return p;
}

export type PixMascotId = 'chikuwa' | 'hachimaru' | 'momiji' | 'rokko' | 'usami';

export function getPixMascotImageData(id: PixMascotId, step = 0): ImageData {
  switch (id) {
    case 'chikuwa':
      return drawChikuwa(step).toImageData();
    case 'hachimaru':
      return drawHachimaru(step).toImageData();
    case 'momiji':
      return drawMomiji(step).toImageData();
    case 'rokko':
      return drawRokko(step).toImageData();
    case 'usami':
      return drawUsami(step).toImageData();
  }
}
