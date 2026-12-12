import * as THREE from 'three';
import { JUMO_PAL, JUMO_VOX } from '../data/jumoVoxData';
import { getPixMascotImageData, type PixMascotId } from './siamBreachPixSprites';
import {
  Vox,
  extrudeImageDataToVoxGeometry,
  mixHex,
  refine,
  rng,
  toGeometry,
  toMesh,
  toMeshFine,
  voxMaterial,
} from './siamBreachVoxel';

export const VOXEL = 0.055;

const EYE = 0x2a1a10;
const MOUTH = 0xb5523b;
const WHITE = 0xffffff;

const mir = (x: number) => -1 - x;
const both = (fn: (m: (x: number) => number) => void) => {
  fn((x) => x);
  fn(mir);
};

function headBase(v: Vox, skin: number) {
  for (let x = -7; x <= 6; x++) {
    for (let y = 15; y <= 26; y++) {
      for (let z = -6; z <= 5; z++) {
        const edges =
          (x === -7 || x === 6 ? 1 : 0) +
          (y === 15 || y === 26 ? 1 : 0) +
          (z === -6 || z === 5 ? 1 : 0);
        if (edges >= 2) continue;
        v.set(x, y, z, z < -2 || y > 23 ? mixHex(skin, 0x8a5a4a, 0.12) : skin);
      }
    }
  }
  both((m) => v.box(m(-8), 19, -1, m(-8), 21, 1, mixHex(skin, 0xd08070, 0.25)));
}

function hairShell(
  v: Vox,
  col: number | ((x: number, y: number, z: number) => number),
  { front = 24, sides = 18, back = 16, sideFrontZ = 2, maxY = 27 }
) {
  for (let x = -8; x <= 7; x++) {
    for (let y = 14; y <= maxY; y++) {
      for (let z = -7; z <= 6; z++) {
        if (v.has(x, y, z)) continue;
        const ex = x === -8 || x === 7;
        const ey = y === 27;
        const ezb = z === -7;
        const ezf = z === 6;
        if (!(ex || ey || ezb || ezf)) continue;
        if ((ex ? 1 : 0) + (ey ? 1 : 0) + (ezb || ezf ? 1 : 0) >= 3) continue;
        const ok =
          ey ||
          (ezb && y >= back) ||
          (ex && y >= sides && z <= sideFrontZ) ||
          (ezf && y >= front) ||
          (ex && ezf && y >= front);
        if (ok) v.set(x, y, z, typeof col === 'function' ? col(x, y, z) : col);
      }
    }
  }
}

const frontPaint = (v: Vox, x: number, y: number, c: number, from = 14) => {
  for (let z = from; z >= -14; z--) {
    if (v.has(x, y, z)) return v.set(x, y, z, c);
  }
  return v;
};

const face = (v: Vox, x: number, y: number, c: number) => v.set(x, y, 5, c);

function eyes(v: Vox, kind: 'happy' | 'calm' | 'open', y = 20) {
  both((m) => {
    if (kind === 'happy') {
      [[-5, y], [-4, y + 1], [-3, y + 1], [-2, y]].forEach(([x, yy]) => face(v, m(x), yy, EYE));
    } else if (kind === 'calm') {
      face(v, m(-4), y, EYE);
      face(v, m(-3), y, EYE);
      face(v, m(-5), y + 1, 0x5a4038);
      face(v, m(-4), y + 1, 0x5a4038);
      face(v, m(-3), y + 1, 0x5a4038);
    } else {
      v.box(m(-4), y, 5, m(-3), y + 1, 5, EYE);
      face(v, m(-4), y + 1, WHITE);
    }
  });
}

const blush = (v: Vox, skin: number, y: number, c = 0xf08a9a, t = 0.55) =>
  both((m) => {
    face(v, m(-6), y, mixHex(skin, c, t));
    face(v, m(-5), y, mixHex(skin, c, t));
  });

function legs(pants: number, shoe: number, sole: number) {
  return [-1, 1].map((side) => {
    const v = new Vox();
    const x0 = side < 0 ? -5 : 1;
    v.box(x0, 2, -2, x0 + 3, 5, 1, (x, y, z) =>
      x === (side < 0 ? x0 + 3 : x0)
        ? mixHex(pants, 0x000000, 0.22)
        : z === 1 && y === 3
          ? mixHex(pants, 0xffffff, 0.08)
          : pants
    );
    v.box(x0, 0, -2, x0 + 3, 1, 2, (_x, y) => (y === 0 ? sole : shoe));
    v.box(x0, 1, 3, x0 + 3, 1, 3, shoe).box(x0, 0, 3, x0 + 3, 0, 3, sole);
    v.box(x0 + 1, 1, 2, x0 + 2, 1, 2, mixHex(shoe, 0xffffff, 0.35));
    v.set(side < 0 ? x0 : x0 + 3, 5, 1, mixHex(pants, 0x000000, 0.35));
    v.set(side < 0 ? x0 + 1 : x0 + 2, 5, 1, mixHex(pants, 0x000000, 0.2));
    v.box(x0 + 1, 3, 1, x0 + 2, 3, 1, mixHex(pants, 0xffffff, 0.1));
    v.box(x0, 0, -2, x0 + 3, 0, -2, mixHex(sole, 0x000000, 0.25));
    return v;
  });
}

function arms(
  skin: number,
  col: number,
  {
    sleeve = 'long',
    cuff,
    deco,
    stripes,
  }: {
    sleeve?: 'long' | 'short';
    cuff?: number;
    deco?: (x: number, y: number, z: number, col: number) => number;
    stripes?: number;
  } = {}
) {
  return [-1, 1].map((side) => {
    const v = new Vox();
    const x0 = side < 0 ? -8 : 5;
    v.box(x0, 6, -2, x0 + 2, 14, 1, (x, y, z) => {
      if (y <= 7) return y === 6 && (z === -2 || z === 1) ? undefined : skin;
      if (sleeve === 'short' && y < 11) {
        return mixHex(skin, 0x8a5a4a, x === (side < 0 ? x0 + 2 : x0) ? 0.16 : 0);
      }
      if (cuff && y === (sleeve === 'short' ? 11 : 8)) return cuff;
      return deco ? deco(x, y, z, col) : col;
    });
    v.set(x0 + (side < 0 ? 0 : 2), 14, -2, null).set(x0 + (side < 0 ? 0 : 2), 14, 1, null);
    v.set(side < 0 ? x0 + 2 : x0, 7, 2, skin);
    v.set(x0 + 1, 6, 1, mixHex(skin, 0x8a5a4a, 0.15));
    if (stripes) {
      const out = side < 0 ? x0 : x0 + 2;
      [-2, 0].forEach((z) => {
        for (let y = 11; y <= 14; y++) {
          if (v.has(out, y, z)) v.set(out, y, z, stripes);
        }
        if (v.has(x0 + 1, 14, z)) v.set(x0 + 1, 14, z, stripes);
      });
    }
    return v;
  });
}

const LID_COLS = [EYE, WHITE, 0x5a4038];

function lidsFor(h: Vox, skin: number): Vox | null {
  const l = new Vox();
  h.each((x, y, z, c) => {
    if (z === 5 && y >= 18 && y <= 22 && Math.abs(x + 0.5) < 6.5 && LID_COLS.includes(c) && !h.has(x, y, 6)) {
      l.set(x, y, 5, skin);
    }
  });
  return l.size ? l : null;
}

function bendy(vox: Vox, size: number, top: [number, number, number], cutY: number): [THREE.Mesh, THREE.Mesh] {
  const fine = refine(vox);
  const a = new Vox();
  const b = new Vox();
  fine.each((x, y, z, c) => (y >= cutY * 2 ? a : b).set(x, y, z, c));
  const upper = toMesh(a, size / 2, [top[0] * 2, top[1] * 2, top[2] * 2]);
  const low: [number, number, number] = [top[0], cutY, top[2]];
  const lower = toMesh(b, size / 2, [low[0] * 2, low[1] * 2, low[2] * 2]);
  lower.position.set(0, (cutY - top[1]) * size, 0);
  upper.add(lower);
  return [upper, lower];
}

interface RigParts {
  head?: THREE.Object3D;
  torso?: THREE.Object3D;
  armL?: THREE.Object3D;
  foreL?: THREE.Object3D;
  armR?: THREE.Object3D;
  foreR?: THREE.Object3D;
  legL?: THREE.Object3D;
  shinL?: THREE.Object3D;
  legR?: THREE.Object3D;
  shinR?: THREE.Object3D;
  lids?: THREE.Object3D;
  mouths?: THREE.Object3D[];
}

const STD_DIMS = { hip: 6, neck: 15, shoulder: 14, armX: 6.5 };

export function poser(
  group: THREE.Group,
  parts: RigParts,
  size: number,
  D = STD_DIMS
): (t: number, moving?: number, air?: boolean) => void {
  const seed = (group.id * 0.731) % 3;
  return (t: number, moving = 0, air = false) => {
    const sw = Math.sin(t * 11) * 0.85 * moving;
    const cw = Math.cos(t * 11);
    if (parts.legL && parts.legR) {
      parts.legL.rotation.x = air ? 0.5 : sw;
      parts.legR.rotation.x = air ? -0.35 : -sw;
    }
    if (parts.shinL && parts.shinR) {
      parts.shinL.rotation.x = air ? 0.75 : moving * (0.12 + 1.05 * Math.max(0, -cw));
      parts.shinR.rotation.x = air ? 0.35 : moving * (0.12 + 1.05 * Math.max(0, cw));
    }
    if (parts.armL && parts.armR) {
      parts.armL.rotation.x = air ? -2.4 : -sw * 0.9;
      parts.armR.rotation.x = air ? -2.4 : sw * 0.9;
      parts.armL.rotation.z = air ? -0.25 : -0.06 - Math.sin(t * 2) * 0.02;
      parts.armR.rotation.z = -parts.armL.rotation.z;
    }
    if (parts.foreL && parts.foreR) {
      const e = air ? -0.35 : -(0.12 + 0.75 * moving);
      parts.foreL.rotation.x = e;
      parts.foreR.rotation.x = e;
    }
    if (parts.lids) parts.lids.visible = (t + seed) % 3.3 < 0.13;
    if (parts.mouths && parts.mouths.length >= 2) {
      const k = group.userData.talking ? Math.floor(t * 9) % 4 : 3;
      parts.mouths[0].visible = k === 0 || k === 2;
      parts.mouths[1].visible = k === 1;
    }
    const breathe = Math.sin(t * 2.2) * 0.012 * (1 - moving);
    const bob = Math.abs(Math.sin(t * 11)) * 0.03 * moving;
    const lean = air ? -0.06 : 0.17 * moving;
    const fwd = Math.sin(lean) * size;
    const twist = Math.sin(t * 11) * 0.09 * moving * (air ? 0 : 1);
    if (parts.torso) {
      parts.torso.position.y = D.hip * size + breathe + bob;
      parts.torso.rotation.set(lean, twist, 0);
    }
    if (parts.head) {
      parts.head.position.set(0, D.neck * size + breathe * 2 + bob, fwd * (D.neck - D.hip));
      parts.head.rotation.set(
        air ? -0.12 : lean * 0.25,
        (1 - moving) * Math.sin(t * 0.37 + seed * 2) * Math.sin(t * 0.13 + seed) * 0.3,
        Math.sin(t * 1.3) * 0.025
      );
    }
    (['armL', 'armR'] as const).forEach((k, i) => {
      const armObj = parts[k];
      if (armObj) {
        armObj.position.y = D.shoulder * size + breathe + bob;
        armObj.position.z =
          fwd * (D.shoulder - D.hip) + (i ? -1 : 1) * Math.sin(twist) * D.armX * size;
      }
    });
  };
}

function rig(
  {
    head,
    torso,
    armL,
    armR,
    legL,
    legR,
    lids,
  }: {
    head: Vox;
    torso: Vox;
    armL: Vox;
    armR: Vox;
    legL: Vox;
    legR: Vox;
    lids: Vox | null;
  },
  size = VOXEL
): THREE.Group {
  const group = new THREE.Group();
  const P: Record<string, [number, number, number]> = {
    head: [0, 15, 0],
    torso: [0, 6, 0],
    armL: [-6.5, 14, 0],
    armR: [6.5, 14, 0],
    legL: [-3, 6, 0],
    legR: [3, 6, 0],
  };
  const parts: RigParts = {};
  parts.head = toMeshFine(head, size, P.head, { eye: EYE });
  group.add(parts.head);
  parts.torso = toMeshFine(torso, size, P.torso);
  group.add(parts.torso);

  (
    [
      ['armL', 'foreL', armL, 10],
      ['armR', 'foreR', armR, 10],
      ['legL', 'shinL', legL, 3],
      ['legR', 'shinR', legR, 3],
    ] as const
  ).forEach(([k, k2, vox, cut]) => {
    const [upper, lower] = bendy(vox, size, P[k], cut);
    parts[k] = upper;
    parts[k2] = lower;
    group.add(upper);
  });

  if (lids && parts.head) {
    const lidsMesh = toMeshFine(lids, size, P.head);
    lidsMesh.position.set(0, 0, size * 0.3);
    lidsMesh.visible = false;
    parts.head.add(lidsMesh);
    parts.lids = lidsMesh;
  }

  group.userData.pose = poser(group, parts, size);
  group.userData.parts = parts;
  return group;
}

export function makeFaye(size = VOXEL): THREE.Group {
  const skin = 0xf3d2b8;
  const hair = 0x7b4a2d;
  const hairD = 0x5a3420;
  const cap = 0xefe6d2;
  const capD = mixHex(cap, 0x6a5a40, 0.25);
  const top = 0xe8aeb0;
  const stripe = 0xf6d2cc;
  const gold = 0xc9a86a;
  const r = rng(11);
  const hairCol = () => (r() < 0.18 ? mixHex(hair, 0xffc890, 0.22) : r() < 0.25 ? hairD : hair);

  const h = new Vox();
  headBase(h, skin);
  hairShell(h, hairCol, { front: 23, sides: 15, back: 15, maxY: 24 });
  h.box(-6, 10, -6, 5, 14, -5, hairCol);
  both((m) => h.box(m(-8), 12, -4, m(-8), 14, 0, hairCol));
  h.ball(
    0,
    25.2,
    -0.5,
    8.4,
    5.2,
    8,
    (x, y, z) =>
      Math.abs(x + 0.5) < 0.6 || y === 25 ? capD : (x + z) % 5 === 0 ? mixHex(cap, capD, 0.4) : cap,
    (_x, y) => y >= 25
  );
  h.box(-1, 31, -1, 0, 31, 0, capD);
  for (let z = 6; z <= 10; z++) {
    const w = z < 9 ? 6 : z < 10 ? 5 : 3;
    h.box(-w, 25, z, w - 1, 25, z, z === 10 ? capD : mixHex(cap, capD, 0.5));
    h.box(-w, 24, z, w - 1, 24, z, null as unknown as number);
  }
  [[-1, 28], [0, 28], [-1, 27], [0, 27], [-1, 26]].forEach(([x, y]) => frontPaint(h, x, y, 0x2a2f5a));
  both((m) => {
    for (let x = -6; x <= -2; x++) {
      for (let y = 18; y <= 22; y++) {
        if (x === -6 || x === -2 || y === 18 || y === 22) h.set(m(x), y, 6, gold);
      }
    }
    [[-5, 20], [-4, 21], [-3, 20]].forEach(([x, y]) => face(h, m(x), y, EYE));
  });
  h.box(-1, 20, 6, 0, 20, 6, gold);
  both((m) => {
    face(h, m(-5), 17, mixHex(skin, 0xf08a9a, 0.5));
    face(h, m(-4), 17, mixHex(skin, 0xf08a9a, 0.5));
    face(h, m(-3), 17, MOUTH);
  });
  h.box(-2, 16, 5, 1, 16, 5, WHITE);
  h.box(-2, 17, 5, 1, 17, 5, mixHex(skin, 0x8a5a4a, 0.1));
  h.box(-1, 18, 6, 0, 18, 6, mixHex(skin, 0xf08a9a, 0.12));

  const t = new Vox();
  const shirt = (_x: number, y: number) => ((y - 6) % 3 === 1 ? stripe : top);
  t.box(-5, 6, -3, 4, 14, 2, shirt);
  t.box(-2, 14, 2, 1, 14, 2, skin).box(-1, 13, 2, 0, 13, 2, skin);
  const bx = 3;
  [14, 12, 10, 8].forEach((y, i) => {
    t.box(bx, y - 1, 3, bx + 1, y, 4, i % 2 ? hairD : hair);
    t.set(bx + (i % 2), y, 4, mixHex(hair, 0xffc890, 0.3));
  });
  t.box(bx, 6, 3, bx + 1, 6, 4, 0x151018)
    .box(bx, 4, 3, bx + 1, 5, 4, hair)
    .set(bx, 3, 3, hairD);
  t.box(5, 13, 1, 5, 15, 3, hair);
  const [armL, armR] = arms(skin, top, {
    deco: (_x, y) => ((y - 6) % 3 === 1 ? stripe : top),
    cuff: mixHex(top, 0x8a4a4a, 0.25),
  });
  const [legL, legR] = legs(0x3b4a6b, 0xecebf2, 0x9aa0b8);
  t.box(-5, 6, -3, 4, 6, 2, (x, _y, z) =>
    z === 2 || z === -3 || x === -5 || x === 4 ? mixHex(top, 0x8a4a4a, 0.15) : undefined
  );
  return rig({ head: h, torso: t, armL, armR, legL, legR, lids: lidsFor(h, skin) }, size);
}

export function makeTun(size = VOXEL): THREE.Group {
  const skin = 0xd9a47e;
  const hair = 0x121218;
  const hairL = 0x34344a;
  const jersey = 0x8c1c2c;
  const white = 0xf1e9dc;
  const gold = 0xd8b46a;
  const r = rng(23);
  const hairCol = () => (r() < 0.16 ? hairL : hair);

  const h = new Vox();
  headBase(h, skin);
  hairShell(h, hairCol, { front: 23, sides: 19, back: 17 });
  for (let x = -7; x <= 6; x++) {
    for (let z = -6; z <= 5; z++) {
      const n = Math.floor(r() * 3.4);
      for (let k = 0; k < n; k++) h.set(x, 28 + k, z, k === n - 1 && r() < 0.4 ? hairL : hair);
    }
  }
  for (let i = 0; i < 9; i++) {
    const y = 20 + Math.floor(r() * 7);
    const z = -6 + Math.floor(r() * 9);
    h.set(r() < 0.5 ? -9 : 8, y, z, hair);
  }
  for (let i = 0; i < 6; i++) h.set(-7 + Math.floor(r() * 14), 20 + Math.floor(r() * 7), -8, hair);
  for (let x = -7; x <= 6; x++) {
    const end = 21 + Math.floor(r() * 2.6);
    for (let y = 24; y >= end; y--) h.set(x, y, 6, y === end && r() < 0.3 ? hairL : hair);
  }
  both((m) => {
    [
      [-5, 21],
      [-4, 21],
      [-3, 21],
      [-6, 20],
      [-6, 19],
      [-6, 18],
      [-2, 20],
      [-2, 19],
      [-2, 18],
      [-5, 17],
      [-4, 17],
      [-3, 17],
    ].forEach(([x, y]) => h.set(m(x), y, 6, gold));
  });
  h.box(-1, 19, 6, 0, 19, 6, gold);
  both((m) => {
    face(h, m(-4), 19, EYE);
    face(h, m(-4), 20, EYE);
    face(h, m(-3), 20, WHITE);
    face(h, m(-5), 22, hair);
    face(h, m(-4), 22, hair);
  });
  h.box(-1, 16, 5, 0, 16, 5, 0x7a2a22);
  h.box(-1, 18, 6, 0, 18, 6, mixHex(skin, 0x8a5a4a, 0.08));

  const t = new Vox();
  t.box(-5, 6, -3, 4, 14, 2, (x, _y, z) =>
    z === -3 || x === -5 || x === 4 ? mixHex(jersey, 0x000000, 0.12) : jersey
  );
  t.box(-1, 14, 2, 0, 14, 2, skin);
  [
    [-2, 14],
    [1, 14],
    [-1, 13],
    [0, 13],
    [-3, 14],
    [2, 14],
  ].forEach(([x, y]) => t.set(x, y, 2, white));
  t.box(1, 10, 2, 2, 11, 2, white).set(1, 10, 2, jersey);
  both((m) => {
    t.box(m(-4), 7, 3, m(-4), 14, 3, 0x14141a);
    t.set(m(-4), 9, 3, 0xd12a2a);
    t.box(m(-4), 14, -3, m(-4), 15, 2, 0x14141a);
  });
  t.box(-4, 7, -7, 3, 14, -4, (x, y, z) =>
    z === -7 && y >= 8 && y <= 10 && x >= -2 && x <= 1
      ? 0x2a2a34
      : y === 12 && z === -7
        ? 0xd12a2a
        : 0x14141a
  );
  t.box(-3, 15, -6, 2, 15, -5, 0x14141a);
  [-5, -3, 2, 4].forEach((x) => t.box(x, 14, -3, x, 14, 2, white));
  t.box(-5, 6, -3, 4, 6, 2, (x, _y, z) =>
    z === 2 && (x === -1 || x === 0) ? 0xc8c8d2 : 0x3a2a20
  );
  const [armL, armR] = arms(skin, jersey, { sleeve: 'short', cuff: white, stripes: white });
  const [legL, legR] = legs(0x2a2f4a, 0x25252e, 0xe8e8f0);
  return rig({ head: h, torso: t, armL, armR, legL, legR, lids: lidsFor(h, skin) }, size);
}

export function makeJaja(size = VOXEL): THREE.Group {
  const skin = 0xf0c6a6;
  const hair = 0x6e4632;
  const hairL = 0x8e5e44;
  const top = 0xe8984a;
  const cream = 0xfbf3e6;
  const r = rng(37);
  const hairCol = () => (r() < 0.2 ? hairL : r() < 0.15 ? 0x58362a : hair);

  const h = new Vox();
  headBase(h, skin);
  hairShell(h, hairCol, { front: 23, sides: 15, back: 14 });
  h.ball(0, 26, -0.5, 8.6, 3.2, 8, hairCol, (_x, y) => y >= 27);
  both((m) => {
    h.box(m(-9), 15, -3, m(-9), 20, 1, hairCol);
    h.box(m(-9), 13, -2, m(-8), 14, 2, hairCol);
    h.set(m(-9), 12, 0, hair);
  });
  h.box(-6, 12, -7, 5, 14, -6, hairCol);
  for (let x = -6; x <= 5; x++) {
    h.set(x, 24, 6, hairCol());
    h.set(x, 23, 6, hairCol());
    if ((x + 6) % 3 !== 2) h.set(x, 22, 6, hair);
  }
  both((m) =>
    [
      [-5, 20],
      [-4, 21],
      [-3, 21],
      [-2, 20],
    ].forEach(([x, y]) => face(h, m(x), y, EYE))
  );
  blush(h, skin, 18);
  face(h, -6, 19, 0x5a3a2a);
  both((m) => face(h, m(-4), 18, MOUTH));
  h.box(-1, 18, 6, 0, 18, 6, mixHex(skin, 0xf08a9a, 0.14));
  [-3, -2, -1, 0, 1, 2].forEach((x, i) =>
    face(h, x, 17, [WHITE, 0xf2c14e, WHITE, 0xf08aa0, WHITE, 0xf2c14e][i])
  );

  const t = new Vox();
  const shirt = (_x: number, y: number) => ((y - 6) % 4 >= 2 ? cream : top);
  t.box(-5, 6, -3, 4, 14, 2, shirt);
  t.box(-2, 14, 2, 1, 14, 2, skin);
  const [armL, armR] = arms(skin, top, { sleeve: 'short', cuff: cream });
  const [legL, legR] = legs(0x45324f, 0x7a4a32, 0x4a2a1c);
  return rig({ head: h, torso: t, armL, armR, legL, legR, lids: lidsFor(h, skin) }, size);
}

const V_HAIR = [0x3b2f33, 0x64504c, 0x9c7f72, 0xc9ab9b];

function vHair(v: Vox, r = rng(1704)) {
  const tone = (y: number, z: number) => {
    const t = (y - 19) / 13 + (r() - 0.5) * 0.42 - (z > 3 ? 0.18 : 0);
    return V_HAIR[t < 0.22 ? 0 : t < 0.5 ? 1 : t < 0.8 ? 2 : 3];
  };
  v.ball(
    0,
    25.5,
    -0.5,
    11,
    7.6,
    10,
    (_x, y, z) => tone(y, z),
    (x, y, z, d) => {
      if (v.has(x, y, z)) return false;
      if (z >= 5 && y < 23) return false;
      if (y < 18 || (y < 21 && z > 2)) return false;
      return d < 0.62 + r() * 0.38;
    }
  );
  hairShell(v, (_x, y, z) => tone(y + 3, z), {
    front: 99,
    sides: 17,
    back: 15,
    sideFrontZ: 0,
  });
  for (let x = -8; x <= 7; x++) {
    for (let y = 15; y <= 22; y++) {
      if (r() < (y < 17 ? 0.55 : 0.9)) v.set(x, y, -8, tone(y + 2, -8));
    }
  }
  both((m) => {
    for (let z = -6; z <= -1; z++) {
      for (let y = 17; y <= 22; y++) {
        if (r() < 0.8) v.set(m(-9), y, z, tone(y + 2, z));
      }
    }
  });
  for (let i = 0; i < 70; i++) {
    const a = r() * Math.PI * 2;
    const b = r() * Math.PI * 0.55;
    const x = Math.round(Math.cos(a) * Math.cos(b) * 11.4);
    const y = Math.round(25.5 + Math.sin(b) * 8.2);
    const z = Math.round(-0.5 + Math.sin(a) * Math.cos(b) * 10.4);
    if (!v.has(x, y, z) && !(z >= 5 && y < 24) && y >= 19) v.set(x, y, z, tone(y + 2, z));
  }
  for (let x = -7; x <= 6; x++) {
    const end = 22 + Math.floor(r() * 2.2);
    for (let y = 25; y >= end; y--) v.set(x, y, 6, V_HAIR[r() < 0.6 ? 0 : 1]);
    if (r() < 0.5) v.set(x, 25, 7, V_HAIR[1]);
  }
  both((m) => {
    for (let y = 19; y <= 23; y++) {
      if (r() < 0.8) v.set(m(-8), y, 3, V_HAIR[r() < 0.5 ? 0 : 1]);
    }
  });
}

function vEar(side: -1 | 1): Vox {
  const v = new Vox();
  const blk = 0x17101a;
  const pink = 0xf7cdd6;
  const deep = 0xd98aa0;
  const white = 0xfbf3f0;
  for (let hgt = 0; hgt <= 7; hgt++) {
    const w = 3.6 - hgt * 0.5;
    const cx = side * (5.5 + hgt * 0.45);
    const y = 30 + hgt;
    for (let x = Math.round(cx - w); x <= Math.round(cx + w); x++) {
      for (let z = -2; z <= (hgt < 6 ? 1 : 0); z++) {
        const inner = z === 1 && hgt >= 1 && hgt <= 5 && Math.abs(x - cx) < w - 0.9;
        v.set(x, y, z, inner ? (hgt === 1 ? deep : pink) : hgt >= 7 ? white : blk);
      }
    }
  }
  [
    [side * 9, 31],
    [side * 9, 33],
    [side * 3, 33],
    [side * 8, 36],
  ].forEach(([x, y]) => v.set(Math.round(x), y, 1, white));
  return v;
}

export function makeV(size = VOXEL): THREE.Group {
  const skin = 0xe6b594;
  const shirt = 0xf2efe9;
  const blk = 0x14111a;
  const silver = 0xc8c4c8;
  const h = new Vox();
  headBase(h, skin);
  vHair(h);
  h.box(-8, 29, -1, 7, 29, 0, (x, y, z) => (h.has(x, y + 1, z) ? undefined : 0x17101a));
  h.add(vEar(-1)).add(vEar(1));
  h.box(-7, 22, 6, 6, 22, 6, blk);
  both((m) => {
    h.set(m(-6), 21, 6, blk);
    h.set(m(-2), 21, 6, blk);
    [
      [-6, 20],
      [-6, 19],
      [-2, 20],
      [-2, 19],
      [-5, 18],
      [-4, 18],
      [-3, 18],
    ].forEach(([x, y]) => h.set(m(x), y, 6, silver));
  });
  h.box(-1, 21, 6, 0, 21, 6, silver);
  eyes(h, 'calm', 20);
  both((m) => {
    [
      [-6, 17],
      [-5, 17],
      [-4, 17],
      [-5, 16],
    ].forEach(([x, y]) => face(h, m(x), y, mixHex(skin, 0xea7f78, 0.62)));
  });
  h.box(-1, 16, 5, 0, 16, 5, 0xc87a6a);
  face(h, -2, 16, mixHex(skin, 0xc87a6a, 0.5));
  face(h, 1, 16, mixHex(skin, 0xc87a6a, 0.5));
  h.box(-1, 18, 6, 0, 18, 6, mixHex(skin, 0xea7f78, 0.1));

  const t = new Vox();
  t.box(-5, 6, -3, 4, 14, 2, (x, y, z) =>
    y === 6
      ? 0x1a1820
      : z === 2 && (x === -1 || x === 0)
        ? 0xdcd8d2
        : x === -5 || x === 4 || z === -3
          ? 0xdedad4
          : shirt
  );
  [8, 10, 12].forEach((y) => t.set(0, y, 2, 0xa8a4ac));
  both((m) => {
    t.box(m(-8), 14, -1, m(-8), 17, 3, 0xfbf9f5).box(m(-7), 14, 4, m(-7), 17, 4, 0xfbf9f5);
    t.box(m(-6), 14, 6, m(-3), 15, 6, 0xfbf9f5)
      .set(m(-6), 16, 6, 0xfbf9f5)
      .set(m(-5), 16, 6, 0xfbf9f5);
    t.box(m(-6), 14, 3, m(-3), 14, 5, 0xfbf9f5);
    t.set(m(-3), 14, 6, 0xcfcbd0).set(m(-8), 14, 3, 0xcfcbd0);
  });
  t.box(-1, 6, 2, 0, 6, 2, 0xc8c8d2);
  const [armL, armR] = arms(skin, shirt, { cuff: 0xdedad4 });
  const [legL, legR] = legs(0x26242e, 0x16141c, 0x3a3844);
  return rig({ head: h, torso: t, armL, armR, legL, legR, lids: lidsFor(h, skin) }, size);
}

// ---------- JUMO BOSS (NPC / Boss Core Head + Red Scarf + Cat Ears) ----------
const J = {
  skin: 0xf6ba96,
  hairD: 0x2c2c3c,
  beard: 0x6e6e7a,
  beardL: 0x9c9ca8,
  scarf: 0xe2332f,
  scarfD: 0xa81e1e,
  fringe: 0xf6e7c8,
};

function jumoBossFace(h: Vox) {
  const fr = 0x07080f;
  both((m) => {
    h.box(m(-5), 23, 5, m(-2), 23, 5, J.hairD);
    for (let x = -6; x <= -2; x++) {
      for (let y = 18; y <= 22; y++) {
        if (x === -6 || x === -2 || y === 18 || y === 22) h.set(m(x), y, 6, fr);
      }
    }
    for (let z = 2; z <= 5; z++) h.set(m(-8), 21, z, fr);
    h.box(m(-5), 19, 5, m(-3), 21, 5, 0xff4d6d);
    face(h, m(-4), 20, 0x3a0a14);
    face(h, m(-6), 18, mixHex(J.skin, 0xf08a9a, 0.35));
    for (let y = 15; y <= 19; y++) {
      for (let z = 0; z <= 4; z++) {
        if (y <= 17 || z <= 2) h.set(m(-7), y, z, (y + z) % 3 ? J.beard : J.beardL);
      }
    }
  });
  h.box(-1, 21, 6, 0, 21, 6, fr);
  h.box(-1, 18, 6, 0, 19, 6, mixHex(J.skin, 0x8a5a4a, 0.14));
  for (let x = -6; x <= 5; x++) {
    for (let y = 15; y <= 17; y++) {
      const side = x < -4 || x > 3;
      if (y === 17 && !side && (x < -3 || x > 2)) continue;
      face(h, x, y, (x + y) % 3 ? J.beard : J.beardL);
    }
  }
  h.box(-3, 17, 6, 2, 17, 6, J.beardL);
  h.box(-2, 16, 5, 1, 16, 5, MOUTH);
  face(h, -3, 17, MOUTH);
  face(h, 2, 17, MOUTH);
  for (let x = -5; x <= 4; x++) {
    for (let z = 3; z <= 5; z++) h.set(x, 14, z, J.beard);
  }
  h.set(-2, 16, 5, WHITE).set(1, 16, 5, WHITE);
}

function jumoScarf() {
  const s = new Vox();
  const knit = (x: number, y: number, z: number) =>
    (x + z + y * 2) % 4 === 0 ? mixHex(J.scarf, 0xffffff, 0.14) : y % 2 ? J.scarf : J.scarfD;
  for (let x = -9; x <= 8; x++) {
    for (let y = 11; y <= 14; y++) {
      for (let z = -8; z <= 7; z++) {
        const ex = x === -9 || x === 8;
        const ez = z === -8 || z === 7;
        if ((ex && ez) || (x > -7 && x < 6 && z > -6 && z < 5)) continue;
        if ((y === 11 || y === 14) && (ex || ez)) continue;
        s.set(x, y, z, knit(x, y, z));
      }
    }
  }
  s.box(3, 2, -9, 6, 11, -8, (x, y, z) =>
    y === 2 ? ((x % 2 + 2) % 2 ? J.fringe : undefined) : knit(x, y, z)
  );
  s.box(-6, 12, 8, -2, 13, 8, mixHex(J.scarf, 0xffffff, 0.14));
  return s;
}

export function makeJumoBoss(size = VOXEL): THREE.Group {
  const h = new Vox();
  headBase(h, J.skin);
  jumoBossFace(h);
  const group = new THREE.Group();
  const inner = new THREE.Group();
  const C: [number, number, number] = [0, 20, 0];
  const piece = (vox: Vox, pivot: [number, number, number] = C) => {
    const m = toMeshFine(vox, size, pivot, { eye: EYE });
    m.position.set(
      (pivot[0] - C[0]) * size,
      (pivot[1] - C[1]) * size,
      (pivot[2] - C[2]) * size
    );
    return m;
  };
  const all = new Vox();
  const hairOnly = new Vox();
  headBase(all, J.skin);
  vHair(all);
  all.each((x, y, z, c) => {
    if (V_HAIR.includes(c)) hairOnly.set(x, y, z, c);
  });
  const headMesh = piece(h);
  const scarfMesh = piece(jumoScarf());
  const hairMesh = piece(hairOnly);
  const earLMesh = piece(vEar(-1), [-5.5, 30, 0]);
  const earRMesh = piece(vEar(1), [5.5, 30, 0]);
  [headMesh, scarfMesh, hairMesh, earLMesh, earRMesh].forEach((m) => inner.add(m));
  inner.position.y = 0.92;
  group.add(inner);
  group.userData.pose = (t: number, moving = 0) => {
    inner.position.y = 0.92 + Math.sin(t * 2.6) * (0.06 + 0.04 * moving);
    inner.rotation.y = Math.sin(t * 1.1) * 0.28;
    inner.rotation.z = Math.sin(t * 1.9) * 0.06;
  };
  return group;
}

// ---------- FULL JUMO 3D (built pixel-for-pixel from JUMO_VOX in jumoVoxData.ts) ----------
const CH = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ+/';
const J_HEAD = 1;
const J_TORSO = 2;
const J_ARM_L = 3;
const J_ARM_R = 4;
const J_LEG_L = 5;
const J_LEG_R = 6;

const SHAPE: Record<number, { across: number; down: number; max: number; front: number; back: number }> = {
  [J_HEAD]: { across: 0.95, down: 1, max: 30, front: 23, back: 1 },
  [J_TORSO]: { across: 1.1, down: 0, max: 19, front: 16, back: 1 },
  [J_ARM_L]: { across: 1.15, down: 1.5, max: 10, front: 10, back: 1 },
  [J_ARM_R]: { across: 1.15, down: 1.5, max: 10, front: 10, back: 1 },
  [J_LEG_L]: { across: 1.15, down: 0, max: 11, front: 10, back: 1 },
  [J_LEG_R]: { across: 1.15, down: 0, max: 11, front: 10, back: 1 },
};

const JUMO_LOOK = { ao: [0.74, 0.86, 0.94, 1] as [number, number, number, number], flat: 0.55 };
const JUMO_TOE = 3;
const JUMO_PX_PER_CUBE = 0.315;

interface JumoBuiltCache {
  geo: Record<string, THREE.BufferGeometry>;
  P: Record<string, [number, number, number]>;
  dims: { hip: number; neck: number; shoulder: number; armX: number };
}

const jumoBuildCache: Record<string, JumoBuiltCache> = {};
let sharedJumoMaterial: THREE.MeshStandardMaterial | null = null;

function jumoMaterial(): THREE.MeshStandardMaterial {
  if (sharedJumoMaterial) return sharedJumoMaterial;
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 0 });
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uGlow = { value: 0.72 };
    shader.uniforms.uLit = { value: 0.44 };
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform float uGlow;\nuniform float uLit;')
      .replace(
        '#include <color_fragment>',
        '#include <color_fragment>\nvec3 jumoBase = diffuseColor.rgb;\ndiffuseColor.rgb *= uLit;'
      )
      .replace(
        '#include <emissivemap_fragment>',
        '#include <emissivemap_fragment>\ntotalEmissiveRadiance += jumoBase * uGlow;'
      );
  };
  sharedJumoMaterial = mat;
  return mat;
}

function buildJumo(key: 'jumo' | 'jumoBuff'): JumoBuiltCache {
  if (jumoBuildCache[key]) return jumoBuildCache[key];
  const D = JUMO_VOX[key];
  const H = D.front.length;
  const W = D.front[0].length;
  const CX = W / 2;
  const part = (x: number, y: number) =>
    x < 0 || y < 0 || x >= W || y >= H ? 0 : D.part[y].charCodeAt(x) - 48;

  const depth = Array.from({ length: H }, () => new Float32Array(W));
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; ) {
      const p = part(x, y);
      if (!p) {
        x++;
        continue;
      }
      let b = x;
      while (part(b + 1, y) === p) b++;
      const R = (b - x + 1) / 2;
      const c = (x + b) / 2;
      const S = SHAPE[p];
      for (let i = x; i <= b; i++) {
        depth[y][i] = Math.min(S.max, S.across * Math.sqrt(Math.max(0.2, R * R - (i - c) * (i - c))));
      }
      x = b + 1;
    }
  }
  for (let x = 0; x < W; x++) {
    for (let y = 0; y < H; ) {
      const p = part(x, y);
      if (!p) {
        y++;
        continue;
      }
      let b = y;
      while (part(x, b + 1) === p) b++;
      const R = (b - y + 1) / 2;
      const c = (y + b) / 2;
      const S = SHAPE[p];
      if (S.down) {
        for (let i = y; i <= b; i++) {
          depth[i][x] = Math.min(
            depth[i][x],
            S.down * Math.sqrt(Math.max(0.2, R * R - (i - c) * (i - c)))
          );
        }
      }
      y = b + 1;
    }
  }
  for (let pass = 0; pass < 2; pass++) {
    const src = depth.map((r) => r.slice());
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const p = part(x, y);
        if (!p) continue;
        let sum = src[y][x] * 2;
        let n = 2;
        [
          [1, 0],
          [-1, 0],
          [0, 1],
          [0, -1],
        ].forEach(([dx, dy]) => {
          if (part(x + dx, y + dy) === p) {
            sum += src[y + dy][x + dx];
            n++;
          }
        });
        depth[y][x] = sum / n;
      }
    }
  }

  const R = D.rows;
  const vy = (row: number) => H - 1 - row;
  const names = ['head', 'torso', 'armL', 'foreL', 'armR', 'foreR', 'legL', 'shinL', 'legR', 'shinR'] as const;
  const vox = Object.fromEntries(names.map((n) => [n, new Vox()])) as Record<string, Vox>;
  const which = (p: number, y: number) =>
    p === J_HEAD
      ? 'head'
      : p === J_TORSO
        ? 'torso'
        : p === J_ARM_L
          ? y < R.elbow
            ? 'armL'
            : 'foreL'
          : p === J_ARM_R
            ? y < R.elbow
              ? 'armR'
              : 'foreR'
            : p === J_LEG_L
              ? y < R.knee
                ? 'legL'
                : 'shinL'
              : y < R.knee
                ? 'legR'
                : 'shinR';

  const front = Array.from({ length: H }, () => new Int16Array(W));
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const p = part(x, y);
      if (!p) continue;
      const d = depth[y][x];
      const relief = D.relief[y].charCodeAt(x) - 50;
      const shoe = p >= J_LEG_L && y >= R.shoe ? JUMO_TOE : 0;
      const zf = Math.max(0, Math.round(Math.min(d, SHAPE[p].front)) + relief + shoe);
      const zb = Math.max(0, Math.round(d * SHAPE[p].back));
      const cf = JUMO_PAL[CH.indexOf(D.front[y][x])];
      const cb = JUMO_PAL[CH.indexOf(D.back[y][x])];
      const v = vox[which(p, y)];
      front[y][x] = zf;
      const inward = x < CX ? 1 : -1;
      const round = (z: number, row: string[]) => {
        const xs = x + inward * Math.round(Math.abs(z) * 0.8);
        return part(xs, y) === p ? JUMO_PAL[CH.indexOf(row[y][xs])] : null;
      };
      for (let z = -zb; z <= zf; z++) {
        const inside = z < zf - 1 && z > -zb + 1;
        v.set(x - CX, vy(y), z, (inside && round(z, z >= 0 ? D.front : D.back)) || (z >= 0 ? cf : cb));
      }
    }
  }

  const meanX = (p: number, r0: number, r1: number) => {
    let s = 0;
    let n = 0;
    for (let y = r0; y <= r1; y++) {
      for (let x = 0; x < W; x++) {
        if (part(x, y) === p) {
          s += x - CX + 0.5;
          n++;
        }
      }
    }
    return n ? s / n : 0;
  };
  const armX = (meanX(J_ARM_R, R.shoulder, R.shoulder + 4) - meanX(J_ARM_L, R.shoulder, R.shoulder + 4)) / 2;
  const legX = (meanX(J_LEG_R, R.hip, R.knee) - meanX(J_LEG_L, R.hip, R.knee)) / 2;
  const P: Record<string, [number, number, number]> = {
    head: [0, vy(R.neck), 0],
    torso: [0, vy(R.hip), 0],
    armL: [-armX, vy(R.shoulder), 0],
    armR: [armX, vy(R.shoulder), 0],
    foreL: [-armX, vy(R.elbow) + 1, 0],
    foreR: [armX, vy(R.elbow) + 1, 0],
    legL: [-legX, vy(R.hip), 0],
    legR: [legX, vy(R.hip), 0],
    shinL: [-legX, vy(R.knee) + 1, 0],
    shinR: [legX, vy(R.knee) + 1, 0],
  };

  const geo: Record<string, THREE.BufferGeometry> = {};
  names.forEach((n) => {
    geo[n] = toGeometry(vox[n], 1, P[n], JUMO_LOOK);
  });

  (['blink', 't1', 't2'] as const).forEach((n) => {
    const [x0, y0, rows] = D[n];
    const v = new Vox();
    rows.forEach((row, j) =>
      [...row].forEach((ch, i) => {
        if (ch !== '.') {
          v.set(x0 + i - CX, vy(y0 + j), front[y0 + j][x0 + i] + 1, JUMO_PAL[CH.indexOf(ch)]);
        }
      })
    );
    geo[n] = toGeometry(v, 1, P.head, JUMO_LOOK);
  });

  jumoBuildCache[key] = {
    geo,
    P,
    dims: { hip: vy(R.hip), neck: vy(R.neck), shoulder: vy(R.shoulder), armX },
  };
  return jumoBuildCache[key];
}

export function makeJumo3D(size = VOXEL, buff = false): THREE.Group {
  const { geo, P, dims } = buildJumo(buff ? 'jumoBuff' : 'jumo');
  const u = size * JUMO_PX_PER_CUBE;
  const mat = jumoMaterial();
  const group = new THREE.Group();
  const parts: RigParts = {};

  const attachPart = (
    name: Exclude<keyof RigParts, 'mouths'>,
    parent?: THREE.Object3D,
    from?: [number, number, number]
  ): THREE.Mesh => {
    const m = new THREE.Mesh(geo[name as string], mat);
    parts[name] = m;
    const p = P[name as string];
    m.scale.setScalar(u);
    if (parent && from) {
      m.scale.setScalar(1);
      m.position.set(p[0] - from[0], p[1] - from[1], p[2] - from[2]);
      parent.add(m);
    } else {
      m.position.set(p[0] * u, p[1] * u, p[2] * u);
      group.add(m);
    }
    return m;
  };

  const headMesh = attachPart('head');
  attachPart('torso');
  (
    [
      ['armL', 'foreL'],
      ['armR', 'foreR'],
      ['legL', 'shinL'],
      ['legR', 'shinR'],
    ] as const
  ).forEach(([a, b]) => attachPart(b, attachPart(a), P[a]));

  const patch = (name: string) => {
    const m = new THREE.Mesh(geo[name], mat);
    m.visible = false;
    headMesh.add(m);
    return m;
  };
  parts.lids = patch('blink');
  parts.mouths = [patch('t1'), patch('t2')];
  group.userData.pose = poser(group, parts, u, dims);
  group.userData.parts = parts;
  return group;
}

// ---------- MASCOT / PNG CUSHIONED 3D NPCs ----------
const mascotGeoCache = new Map<string, THREE.BufferGeometry>();

export function makePixMascot3D(id: PixMascotId, scaleHeight = 1.45): THREE.Group {
  const cacheKey = `mascot_${id}`;
  let geo = mascotGeoCache.get(cacheKey);
  if (!geo) {
    const imgData = getPixMascotImageData(id, 0);
    geo = extrudeImageDataToVoxGeometry(imgData, scaleHeight / imgData.height, {
      thick: 4,
      step: 2,
    });
    mascotGeoCache.set(cacheKey, geo);
  }
  const mesh = new THREE.Mesh(geo, voxMaterial());
  const g = new THREE.Group();
  g.add(mesh);
  g.userData.pose = (t: number, moving = 0) => {
    mesh.position.y = Math.abs(Math.sin(t * 10)) * 0.06 * moving + Math.sin(t * 2.5) * 0.015 * (1 - moving);
    mesh.rotation.z = Math.sin(t * 10) * 0.06 * moving;
    mesh.rotation.x = 0.07 * moving;
  };
  return g;
}

const staffGeoCache = new Map<string, THREE.BufferGeometry>();

export function makeStationStaff3D(
  spriteUrl = '/assets/siam-breach/sprites/staff.png',
  targetHeight = 1.72
): THREE.Group {
  const g = new THREE.Group();
  const placeholderGeo = new THREE.BoxGeometry(0.45, 1.5, 0.25);
  const mesh = new THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>(
    placeholderGeo,
    voxMaterial()
  );
  mesh.position.y = 0.75;
  mesh.visible = false;
  g.add(mesh);

  const cached = staffGeoCache.get(spriteUrl);
  if (cached) {
    placeholderGeo.dispose();
    mesh.geometry = cached;
    mesh.position.y = 0;
    mesh.visible = true;
  } else if (typeof Image !== 'undefined') {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const c = document.createElement('canvas');
      c.width = img.width;
      c.height = img.height;
      const ctx = c.getContext('2d', { willReadFrequently: true });
      if (!ctx) return;
      ctx.drawImage(img, 0, 0);
      const data = ctx.getImageData(0, 0, img.width, img.height);
      const geo = extrudeImageDataToVoxGeometry(data, targetHeight / img.height, {
        thick: 4,
        step: 2,
      });
      staffGeoCache.set(spriteUrl, geo);
      placeholderGeo.dispose();
      mesh.geometry = geo;
      mesh.position.y = 0;
      mesh.visible = true;
    };
    img.src = spriteUrl;
  }

  g.userData.pose = (t: number, moving = 0) => {
    mesh.position.y = Math.abs(Math.sin(t * 10)) * 0.055 * moving;
    mesh.rotation.z = Math.sin(t * 10) * 0.05 * moving;
  };
  return g;
}

export type SiamBreachActorId =
  | 'faye'
  | 'tun'
  | 'jaja'
  | 'v'
  | 'jumo'
  | 'jumo-boss'
  | 'staff'
  | 'chikuwa'
  | 'hachimaru'
  | 'momiji'
  | 'rokko'
  | 'usami';

export function buildSiamBreachActor3D(actorId: SiamBreachActorId, size = VOXEL): THREE.Group {
  switch (actorId) {
    case 'faye':
      return makeFaye(size);
    case 'tun':
      return makeTun(size);
    case 'jaja':
      return makeJaja(size);
    case 'v':
      return makeV(size);
    case 'jumo':
      return makeJumo3D(size, false);
    case 'jumo-boss':
      return makeJumoBoss(size);
    case 'staff':
      return makeStationStaff3D('/assets/siam-breach/sprites/staff.png', 1.72);
    case 'chikuwa':
      return makePixMascot3D('chikuwa', 1.42);
    case 'hachimaru':
      return makePixMascot3D('hachimaru', 1.42);
    case 'momiji':
      return makePixMascot3D('momiji', 1.42);
    case 'rokko':
      return makePixMascot3D('rokko', 1.46);
    case 'usami':
      return makePixMascot3D('usami', 1.56);
  }
}
