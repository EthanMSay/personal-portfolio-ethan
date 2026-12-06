import { project } from "../projection";
import { drawPoint } from "../renderer";
import type { RenderOptions } from "../types";

const count = 600;
const goldenAngle = Math.PI * (3 - Math.sqrt(5));

const points = Array.from(
  { length: count },
  (_, i) => {
    const y = 1 - 2 * (i + 0.5) / count;
    const radius = Math.sqrt(1 - y * y);
    const angle = i * goldenAngle;

    return {
      x: radius * Math.cos(angle),
      y,
      z: radius * Math.sin(angle),
    };
  }
);

export function drawSphere(
  ctx: CanvasRenderingContext2D,
  options: RenderOptions
) {
  const projected = points
    .map((point) => project(point, options))
    .sort((a, b) => a.depth - b.depth);

  for (const point of projected) {
    const depth = (point.depth + 1) / 2;

    drawPoint(
      ctx,
      point,
      options.color,
      1.1 + depth * 0.7,
      0.12 + depth * 0.88
    );
  }
}