import type { PrismLightVector } from "./types";

export const DEFAULT_LIGHT_VECTOR: PrismLightVector = {
  x: 26,
  y: 26,
  angle: 135,
  intensity: 0.78,
};

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/**
 * Compute CSS directional gradient angle (deg) pointing FROM light position (x, y)
 * TOWARD center (50, 50). At (26, 26) top-left, angle is 135deg (NW -> SE).
 */
export function computeAngleFromPoint(x: number, y: number): number {
  const dx = 50 - x;
  const dy = 50 - y;
  const rad = Math.atan2(dy, dx);
  return Number((((rad * 180) / Math.PI + 90 + 360) % 360).toFixed(1));
}

/**
 * Compute light vector from pointer position inside a bounding box.
 */
export function computeLightFromPointer(
  clientX: number,
  clientY: number,
  rect: { left: number; top: number; width: number; height: number },
  intensity = 0.78,
): PrismLightVector {
  const safeW = Math.max(1, rect.width);
  const safeH = Math.max(1, rect.height);
  const nx = clamp(((clientX - rect.left) / safeW) * 100, 0, 100);
  const ny = clamp(((clientY - rect.top) / safeH) * 100, 0, 100);

  return {
    x: Number(nx.toFixed(2)),
    y: Number(ny.toFixed(2)),
    angle: computeAngleFromPoint(nx, ny),
    intensity: clamp(intensity, 0, 1),
  };
}

/**
 * Compute a calm ambient orbiting light vector for touch devices / ambient mode.
 */
export function computeAmbientLight(
  elapsedMs: number,
  intensity = 0.72,
): PrismLightVector {
  const t = elapsedMs * 0.00045;
  const x = 50 + Math.cos(t) * 28;
  const y = 30 + Math.sin(t * 0.7) * 18;
  return {
    x: Number(x.toFixed(2)),
    y: Number(y.toFixed(2)),
    angle: computeAngleFromPoint(x, y),
    intensity: clamp(intensity, 0, 1),
  };
}

/**
 * Write CSS light custom properties onto a target HTMLElement.
 */
export function applyLightVectorToElement(
  el: HTMLElement | null,
  vector: PrismLightVector,
): void {
  if (!el) return;
  el.style.setProperty("--prism-light-x", `${vector.x}%`);
  el.style.setProperty("--prism-light-y", `${vector.y}%`);
  el.style.setProperty("--prism-light-angle", `${vector.angle}deg`);
  el.style.setProperty("--prism-light-intensity", String(vector.intensity));
}
