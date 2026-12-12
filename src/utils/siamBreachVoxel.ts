import * as THREE from 'three';

const OFF = 96;
const keyOf = (x: number, y: number, z: number): number =>
  x + OFF + (y + OFF) * 256 + (z + OFF) * 65536;

export type VoxelColorFn = (x: number, y: number, z: number, d?: number) => number | undefined;
export type KeepFn = (x: number, y: number, z: number, d: number) => boolean;

export class Vox {
  private m = new Map<number, number>();

  set(x: number, y: number, z: number, c: number | null | undefined): this {
    if (c === null || c === undefined) this.m.delete(keyOf(x, y, z));
    else this.m.set(keyOf(x, y, z), c);
    return this;
  }

  get(x: number, y: number, z: number): number | undefined {
    return this.m.get(keyOf(x, y, z));
  }

  has(x: number, y: number, z: number): boolean {
    return this.m.has(keyOf(x, y, z));
  }

  box(
    x0: number,
    y0: number,
    z0: number,
    x1: number,
    y1: number,
    z1: number,
    c: number | VoxelColorFn
  ): this {
    for (let x = Math.min(x0, x1); x <= Math.max(x0, x1); x++) {
      for (let y = Math.min(y0, y1); y <= Math.max(y0, y1); y++) {
        for (let z = Math.min(z0, z1); z <= Math.max(z0, z1); z++) {
          const col = typeof c === 'function' ? c(x, y, z) : c;
          if (col !== undefined) this.set(x, y, z, col);
        }
      }
    }
    return this;
  }

  ball(
    cx: number,
    cy: number,
    cz: number,
    rx: number,
    ry: number,
    rz: number,
    c: number | VoxelColorFn,
    keep?: KeepFn
  ): this {
    for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) {
      for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) {
        for (let z = Math.floor(cz - rz); z <= Math.ceil(cz + rz); z++) {
          const d = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 + ((z - cz) / rz) ** 2;
          if (d > 1 || (keep && !keep(x, y, z, d))) continue;
          const col = typeof c === 'function' ? c(x, y, z, d) : c;
          if (col !== undefined) this.set(x, y, z, col);
        }
      }
    }
    return this;
  }

  paint(
    x0: number,
    y0: number,
    z0: number,
    x1: number,
    y1: number,
    z1: number,
    c: number | VoxelColorFn
  ): this {
    for (let x = Math.min(x0, x1); x <= Math.max(x0, x1); x++) {
      for (let y = Math.min(y0, y1); y <= Math.max(y0, y1); y++) {
        for (let z = Math.min(z0, z1); z <= Math.max(z0, z1); z++) {
          if (this.has(x, y, z)) {
            this.set(x, y, z, typeof c === 'function' ? c(x, y, z) : c);
          }
        }
      }
    }
    return this;
  }

  each(fn: (x: number, y: number, z: number, c: number) => void): void {
    this.m.forEach((c, k) =>
      fn((k % 256) - OFF, (Math.floor(k / 256) % 256) - OFF, Math.floor(k / 65536) - OFF, c)
    );
  }

  add(other: Vox, mirror = false): this {
    other.each((x, y, z, c) => this.set(mirror ? -1 - x : x, y, z, c));
    return this;
  }

  get size(): number {
    return this.m.size;
  }
}

type FaceSpec = [[number, number, number], [number, number, number], [number, number, number], number];

const FACES: FaceSpec[] = [
  [[1, 0, 0], [0, 1, 0], [0, 0, 1], 0.86],
  [[-1, 0, 0], [0, 0, 1], [0, 1, 0], 0.86],
  [[0, 1, 0], [0, 0, 1], [1, 0, 0], 1.0],
  [[0, -1, 0], [1, 0, 0], [0, 0, 1], 0.62],
  [[0, 0, 1], [1, 0, 0], [0, 1, 0], 0.94],
  [[0, 0, -1], [0, 1, 0], [1, 0, 0], 0.78],
];

const AO: [number, number, number, number] = [0.52, 0.7, 0.86, 1];

export function voxMaterial(): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.62,
    metalness: 0.04,
  });
}

export interface LookOptions {
  ao?: [number, number, number, number];
  flat?: number;
}

export function toGeometry(
  vox: Vox,
  size = 0.055,
  pivot: [number, number, number] = [0, 0, 0],
  look: LookOptions = {}
): THREE.BufferGeometry {
  const ao4 = look.ao || AO;
  const flat = look.flat || 0;
  const pos: number[] = [];
  const col: number[] = [];
  const nor: number[] = [];
  const idx: number[] = [];
  const tmp = new THREE.Color();

  vox.each((x, y, z, c) => {
    tmp.setHex(c, THREE.SRGBColorSpace);
    for (let fIdx = 0; fIdx < FACES.length; fIdx++) {
      const [n, u, v, shade] = FACES[fIdx];
      if (vox.has(x + n[0], y + n[1], z + n[2])) continue;
      const base = pos.length / 3;
      const ao: number[] = [];
      const corners: [number, number][] = [
        [0, 0],
        [1, 0],
        [1, 1],
        [0, 1],
      ];
      for (let cIdx = 0; cIdx < corners.length; cIdx++) {
        const [a, b] = corners[cIdx];
        const su = a ? 1 : -1;
        const sv = b ? 1 : -1;
        const s1 = vox.has(x + n[0] + u[0] * su, y + n[1] + u[1] * su, z + n[2] + u[2] * su) ? 1 : 0;
        const s2 = vox.has(x + n[0] + v[0] * sv, y + n[1] + v[1] * sv, z + n[2] + v[2] * sv) ? 1 : 0;
        const s3 = vox.has(
          x + n[0] + u[0] * su + v[0] * sv,
          y + n[1] + u[1] * su + v[1] * sv,
          z + n[2] + u[2] * su + v[2] * sv
        )
          ? 1
          : 0;
        const lvl = s1 && s2 ? 0 : 3 - s1 - s2 - s3;
        ao.push(lvl);
        const px = x + 0.5 + n[0] * 0.5 + u[0] * (a - 0.5) + v[0] * (b - 0.5);
        const py = y + 0.5 + n[1] * 0.5 + u[1] * (a - 0.5) + v[1] * (b - 0.5);
        const pz = z + 0.5 + n[2] * 0.5 + u[2] * (a - 0.5) + v[2] * (b - 0.5);
        pos.push((px - pivot[0]) * size, (py - pivot[1]) * size, (pz - pivot[2]) * size);
        nor.push(n[0], n[1], n[2]);
        const k = (shade + (1 - shade) * flat) * ao4[lvl];
        col.push(tmp.r * k, tmp.g * k, tmp.b * k);
      }
      if (ao[0] + ao[2] > ao[1] + ao[3]) {
        idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
      } else {
        idx.push(base + 1, base + 2, base + 3, base + 1, base + 3, base);
      }
    }
  });

  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  return g;
}

export function toMesh(
  vox: Vox,
  size = 0.055,
  pivot: [number, number, number] = [0, 0, 0],
  material: THREE.Material = voxMaterial()
): THREE.Mesh {
  const mesh = new THREE.Mesh(toGeometry(vox, size, pivot), material);
  mesh.position.set(pivot[0] * size, pivot[1] * size, pivot[2] * size);
  return mesh;
}

export function rng(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

export function mixHex(a: number, b: number, t: number): number {
  const ch = (s: number) => Math.round(((a >> s) & 255) + (((b >> s) & 255) - ((a >> s) & 255)) * t);
  return (ch(16) << 16) | (ch(8) << 8) | ch(0);
}

const N6: [number, number, number][] = [
  [1, 0, 0],
  [-1, 0, 0],
  [0, 1, 0],
  [0, -1, 0],
  [0, 0, 1],
  [0, 0, -1],
];

const hash3 = (x: number, y: number, z: number): number => {
  let h = (x * 374761393 + y * 668265263 + z * 2147483647) | 0;
  h = (h ^ (h >>> 13)) * 1274126177;
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
};

function shadeHex(c: number, k: number): number {
  const r = Math.min(255, Math.round(((c >> 16) & 255) * k));
  const g = Math.min(255, Math.round(((c >> 8) & 255) * k));
  const b = Math.min(255, Math.round((c & 255) * k));
  return (r << 16) | (g << 8) | b;
}

export function refine(
  v: Vox,
  { eye = null, grain = 0.05 }: { eye?: number | null; grain?: number } = {}
): Vox {
  const out = new Vox();
  v.each((x, y, z, c) => {
    const bulk = N6.reduce((n, [a, b, d]) => n + (v.has(x + a, y + b, z + d) ? 1 : 0), 0) >= 3;
    const front = !v.has(x, y, z + 1);
    for (let i = 0; i < 2; i++) {
      for (let j = 0; j < 2; j++) {
        for (let k = 0; k < 2; k++) {
          const dx = i ? 1 : -1;
          const dy = j ? 1 : -1;
          const dz = k ? 1 : -1;
          if (bulk) {
            const ox = !v.has(x + dx, y, z);
            const oy = !v.has(x, y + dy, z);
            const oz = !v.has(x, y, z + dz);
            const open = (ox ? 1 : 0) + (oy ? 1 : 0) + (oz ? 1 : 0);
            if (open === 3) continue;
            if (open === 2) {
              const diag =
                ox && oy
                  ? v.has(x + dx, y + dy, z)
                  : ox && oz
                    ? v.has(x + dx, y, z + dz)
                    : v.has(x, y + dy, z + dz);
              if (!diag) continue;
            }
          }
          const sx = 2 * x + i;
          const sy = 2 * y + j;
          const sz = 2 * z + k;
          let col = shadeHex(c, 1 - grain + hash3(sx, sy, sz) * grain * 2);
          if (eye !== null && c === eye && front && k === 1 && j === 1 && i === 0) {
            col = 0xffffff;
          }
          out.set(sx, sy, sz, col);
        }
      }
    }
  });
  return out;
}

export function toMeshFine(
  vox: Vox,
  size = 0.055,
  pivot: [number, number, number] = [0, 0, 0],
  opts: { eye?: number | null; grain?: number } = {}
): THREE.Mesh {
  return toMesh(refine(vox, opts), size / 2, [pivot[0] * 2, pivot[1] * 2, pivot[2] * 2]);
}

// Cushion-extrudes a 2D pixel sprite ImageData into a 3D voxel geometry (ported from Siam Breach stage/actors.js)
export function extrudeImageDataToVoxGeometry(
  img: ImageData,
  pxSize: number,
  { thick = 4, step = 1 }: { thick?: number; step?: number } = {}
): THREE.BufferGeometry {
  const W = Math.ceil(img.width / step);
  const H = Math.ceil(img.height / step);
  const d = img.data;
  const at = (x: number, y: number): number => {
    const px = Math.min(img.width - 1, x * step);
    const py = Math.min(img.height - 1, y * step);
    const i = (py * img.width + px) * 4;
    return d[i + 3] > 110 ? (d[i] << 16) | (d[i + 1] << 8) | d[i + 2] : -1;
  };

  const col = new Int32Array(W * H);
  const dist = new Float32Array(W * H);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      col[y * W + x] = at(x, y);
      dist[y * W + x] = col[y * W + x] < 0 ? 0 : 99;
    }
  }

  const relax = (x: number, y: number, dx: number, dy: number, k: number) => {
    const nx = x + dx;
    const ny = y + dy;
    const v = nx < 0 || ny < 0 || nx >= W || ny >= H ? 0 : dist[ny * W + nx];
    if (v + k < dist[y * W + x]) dist[y * W + x] = v + k;
  };

  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      relax(x, y, -1, 0, 1);
      relax(x, y, 0, -1, 1);
      relax(x, y, -1, -1, 1.4);
      relax(x, y, 1, -1, 1.4);
    }
  }
  for (let y = H - 1; y >= 0; y--) {
    for (let x = W - 1; x >= 0; x--) {
      relax(x, y, 1, 0, 1);
      relax(x, y, 0, 1, 1);
      relax(x, y, 1, 1, 1.4);
      relax(x, y, -1, 1, 1.4);
    }
  }

  const v = new Vox();
  let lo = H;
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const c = col[y * W + x];
      if (c < 0) continue;
      const t = Math.max(1, Math.min(thick, Math.round(Math.sqrt(dist[y * W + x]) * 1.45)));
      for (let z = -t; z < t; z++) {
        v.set(x - (W >> 1), H - 1 - y, z, c);
      }
      lo = Math.min(lo, H - 1 - y);
    }
  }

  return toGeometry(v, pxSize * step, [0.5, lo, 0], {
    ao: [0.7, 0.84, 0.94, 1],
    flat: 0.45,
  });
}
