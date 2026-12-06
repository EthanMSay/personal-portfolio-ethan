import { project } from "../projection";
import {
  drawCurve,
  drawPoint,
  drawLine,
  TAU,
} from "../renderer";
import type { RenderOptions } from "../types";

export function drawSpiral(
  ctx: CanvasRenderingContext2D,
  options: RenderOptions
) {
  function getPoint(t: number, strand: number) {
    const angle =
      t * TAU * 3 + strand * TAU / 3;

    return {
      x: 0.65 * Math.cos(angle),
      y: (t - 0.5) * 1.9,
      z: 0.65 * Math.sin(angle),
    };
  }

  for (let i = 0; i < 3; i++) {
    drawCurve(
      ctx,
      (t) => getPoint(t, i),
      options,
      200
    );

    const t = (options.time * 0.06 + i / 3) % 1;

    drawPoint(
      ctx,
      project(getPoint(t, i), options),
      options.color,
      3,
      1,
      true
    );
  }

  // Connect the strands
  for (let i = 0; i <= 16; i++) {
    const t = i / 16;

    for (let j = 0; j < 3; j++) {
      drawLine(
        ctx,
        project(getPoint(t, j), options),
        project(getPoint(t, (j + 1) % 3), options),
        options.color,
        0.2
      );
    }
  }
}