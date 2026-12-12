export function computeParadeWrapHalfSpan(
  fovDeg: number,
  cameraZ: number,
  aspect: number,
  backLaneOffset = 1.2,
  edgeMargin = 2.8
): number {
  const safeFovRad = (Math.max(10, Math.min(120, fovDeg)) * Math.PI) / 180;
  const safeAspect = Math.max(0.5, aspect);
  const effectiveDist = Math.max(1, cameraZ + backLaneOffset);
  const halfVisible = Math.tan(safeFovRad / 2) * effectiveDist * safeAspect;
  return Math.max(14, halfVisible + edgeMargin);
}

export function stepParadeX(
  currentX: number,
  deltaSec: number,
  speedUnitsPerSec: number,
  halfSpan: number
): number {
  const safeHalf = Math.max(1, halfSpan);
  const fullSpan = safeHalf * 2;
  let next = currentX + deltaSec * speedUnitsPerSec;
  while (next > safeHalf) {
    next -= fullSpan;
  }
  while (next < -safeHalf) {
    next += fullSpan;
  }
  return next;
}

export function buildEvenParadePositions(count: number, halfSpan: number): number[] {
  if (count <= 0) return [];
  const fullSpan = halfSpan * 2;
  const spacing = fullSpan / count;
  return Array.from({ length: count }, (_, idx) => -halfSpan + spacing * (idx + 0.5));
}
