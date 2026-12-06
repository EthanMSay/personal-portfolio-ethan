import { project } from "../projection";
import {
  drawCurve,
  drawPoint,
  TAU,
} from "../renderer";
import type {
  Point3D,
  RenderOptions,
} from "../types";

export function drawOrbital(
  ctx: CanvasRenderingContext2D,
  options: RenderOptions
) {
  for (let i = 0; i < 3; i++) {
    function getPoint(angle: number): Point3D {
      const x = Math.cos(angle);
      const y = Math.sin(angle);

      if (i === 0) return { x, y, z: 0 };
      if (i === 1) return { x, y: 0, z: y };

      return { x: 0, y: x, z: y };
    }

    drawCurve(
      ctx,
      (t) => getPoint(t * TAU),
      options
    );

    const angle =
      options.time * (0.6 + i * 0.2) + i * 2.1;

    const particle = project(
      getPoint(angle),
      options
    );

    drawPoint(
      ctx,
      particle,
      options.color,
      3.5,
      1,
      true
    );
  }

  // Outer circle
  ctx.save();
  ctx.strokeStyle = options.color;
  ctx.globalAlpha = 0.25;
  ctx.lineWidth = 0.8;

  ctx.beginPath();
  ctx.arc(
    options.width / 2,
    options.height / 2,
    options.radius,
    0,
    TAU
  );
  ctx.stroke();
  ctx.restore();

  // Central core
  drawPoint(
    ctx,
    project({ x: 0, y: 0, z: 0 }, options),
    options.color,
    4,
    1,
    true
  );
}