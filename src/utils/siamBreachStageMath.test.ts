import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildEvenParadePositions,
  computeParadeWrapHalfSpan,
  stepParadeX,
} from './siamBreachStageMath';

test('computeParadeWrapHalfSpan exceeds visible horizontal frustum width at widest desktop aspect', () => {
  const halfSpan = computeParadeWrapHalfSpan(32, 9.6, 4.4);
  const visibleHalf = Math.tan((32 * Math.PI) / 360) * (9.6 + 1.2) * 4.4;
  assert.ok(halfSpan > visibleHalf + 2.0, `halfSpan ${halfSpan} must extend beyond visibleHalf ${visibleHalf}`);
});

test('stepParadeX moves smoothly off the right edge and wraps cleanly off the left edge', () => {
  const half = 18;
  assert.equal(stepParadeX(17.5, 0.2, 1.0, half), 17.7);
  const wrapped = stepParadeX(17.9, 0.3, 1.0, half);
  assert.ok(Math.abs(wrapped - -17.8) < 1e-9);
});

test('buildEvenParadePositions spaces parade actors evenly across [-halfSpan, +halfSpan]', () => {
  const xs = buildEvenParadePositions(10, 20);
  assert.equal(xs.length, 10);
  assert.ok(xs[0] < -15);
  assert.ok(xs[9] > 15);
  for (let i = 1; i < xs.length; i++) {
    assert.ok(Math.abs(xs[i] - xs[i - 1] - 4) < 1e-9);
  }
});
