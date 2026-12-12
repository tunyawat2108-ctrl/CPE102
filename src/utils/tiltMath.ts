export interface TiltAngles {
  rotateX: number;
  rotateY: number;
  glareX: number;
  glareY: number;
}

export function clampNumber(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function computeTiltRotation(
  normX: number,
  normY: number,
  maxDeg = 10
): TiltAngles {
  const clampedX = clampNumber(normX, -1, 1);
  const clampedY = clampNumber(normY, -1, 1);

  return {
    rotateX: Number((-clampedY * maxDeg).toFixed(2)),
    rotateY: Number((clampedX * maxDeg).toFixed(2)),
    glareX: Number(((clampedX + 1) * 50).toFixed(1)),
    glareY: Number(((clampedY + 1) * 50).toFixed(1)),
  };
}
