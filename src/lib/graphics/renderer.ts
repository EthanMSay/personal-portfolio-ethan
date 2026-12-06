import { project } from "./projection";
import type {
  Point3D,
  ProjectedPoint,
  RenderOptions,
} from "./types";

export const TAU = Math.PI * 2;

export function depthOpacity(depth: number) {
  return 0.18 + 0.7 * Math.max(
    0,
    Math.min(1, (depth + 1) / 2)
  );
}

export function drawLine(
  ctx: CanvasRenderingContext2D,
  a: ProjectedPoint,
  b: ProjectedPoint,
  color: string,
  opacity = 0.5
) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.globalAlpha = opacity;
  ctx.lineWidth = 0.8;

  ctx.beginPath();
  ctx.moveTo(a.x, a.y);
  ctx.lineTo(b.x, b.y);
  ctx.stroke();

  ctx.restore();
}

export function drawPoint(
  ctx: CanvasRenderingContext2D,
  point: ProjectedPoint,
  color: string,
  radius = 2,
  opacity = 1,
  glow = false
) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.globalAlpha = opacity;

  if (glow) {
    ctx.shadowColor = color;
    ctx.shadowBlur = 10;
  }

  ctx.beginPath();
  ctx.arc(point.x, point.y, radius, 0, TAU);
  ctx.fill();

  ctx.restore();
}

export function drawCurve(
  ctx: CanvasRenderingContext2D,
  getPoint: (t: number) => Point3D,
  options: RenderOptions,
  segments = 100
) {
  let previous = project(getPoint(0), options);

  for (let i = 1; i <= segments; i++) {
    const current = project(
      getPoint(i / segments),
      options
    );

    drawLine(
      ctx,
      previous,
      current,
      options.color,
      depthOpacity(current.depth)
    );

    previous = current;
  }
}

export function drawBackground(
  ctx: CanvasRenderingContext2D,
  options: RenderOptions
) {
  const { width, height, color } = options;

  const cx = width / 2;
  const cy = height / 2;
  const size = Math.min(width, height) * 0.83;
  const spacing = size / 10;

  ctx.save();

  // Background glow
  const gradient = ctx.createRadialGradient(
    cx, cy, 0,
    cx, cy, size * 0.58
  );

  gradient.addColorStop(0, color);
  gradient.addColorStop(1, "transparent");

  ctx.globalAlpha = 0.08;
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  // Background grid
  ctx.strokeStyle = color;
  ctx.lineWidth = 0.6;
  ctx.globalAlpha = 0.12;

  for (let i = 0; i <= 10; i++) {
    const offset = -size / 2 + i * spacing;

    ctx.beginPath();
    ctx.moveTo(cx + offset, cy - size / 2);
    ctx.lineTo(cx + offset, cy + size / 2);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(cx - size / 2, cy + offset);
    ctx.lineTo(cx + size / 2, cy + offset);
    ctx.stroke();
  }

  // Coordinate axes
  ctx.globalAlpha = 0.25;
  ctx.setLineDash([4, 5]);

  ctx.beginPath();
  ctx.moveTo(cx, cy - size / 2);
  ctx.lineTo(cx, cy + size / 2);
  ctx.moveTo(cx - size / 2, cy);
  ctx.lineTo(cx + size / 2, cy);
  ctx.stroke();

  ctx.restore();
}