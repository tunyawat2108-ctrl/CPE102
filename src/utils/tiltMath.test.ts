import test from 'node:test';
import assert from 'node:assert/strict';
import { clampNumber, computeTiltRotation } from './tiltMath';

test('clampNumber constrains values within inclusive bounds', () => {
  assert.equal(clampNumber(1.5, -1, 1), 1);
  assert.equal(clampNumber(-2, -1, 1), -1);
  assert.equal(clampNumber(0.4, -1, 1), 0.4);
});

test('computeTiltRotation produces balanced clamped tilt and glare coordinates', () => {
  const center = computeTiltRotation(0, 0, 10);
  assert.deepEqual(center, { rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });

  const corner = computeTiltRotation(2, -2, 8);
  assert.deepEqual(corner, { rotateX: 8, rotateY: 8, glareX: 100, glareY: 0 });
});
