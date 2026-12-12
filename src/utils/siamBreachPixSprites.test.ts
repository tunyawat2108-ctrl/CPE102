import test from 'node:test';
import assert from 'node:assert/strict';
import { Pix, getPixMascotImageData, type PixMascotId } from './siamBreachPixSprites';

class PolyfillImageData {
  data: Uint8ClampedArray;
  width: number;
  height: number;
  constructor(data: Uint8ClampedArray, width: number, height: number) {
    assert.equal(data.length, 4 * width * height);
    this.data = data;
    this.width = width;
    this.height = height;
  }
}

test('Pix.toImageData produces a valid 4*W*H RGBA buffer for every Siam Breach mascot', () => {
  const prevImageData = globalThis.ImageData;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (globalThis as any).ImageData = PolyfillImageData;
  try {
    const mascots: PixMascotId[] = ['chikuwa', 'hachimaru', 'momiji', 'rokko', 'usami'];
    for (const id of mascots) {
      const img = getPixMascotImageData(id, 0);
      assert.equal(img.width, 64);
      assert.equal(img.height, 64);
      assert.equal(img.data.length, 64 * 64 * 4);
      let nonTransparent = 0;
      for (let i = 3; i < img.data.length; i += 4) {
        if (img.data[i] > 0) nonTransparent++;
      }
      assert.ok(nonTransparent > 100, `Expected non-empty pixels for mascot ${id}`);
    }

    const tiny = new Pix(8, 8);
    tiny.P(2, 2, '#4cc9f0');
    const tinyImg = tiny.toImageData();
    assert.equal(tinyImg.data.length, 256);
    assert.equal(tinyImg.data[(2 * 8 + 2) * 4 + 3], 255);
  } finally {
    globalThis.ImageData = prevImageData;
  }
});
