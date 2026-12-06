import { drawCurve, TAU } from "../renderer";
import type { RenderOptions } from "../types";

export function drawGlobe(
  ctx: CanvasRenderingContext2D,
  options: RenderOptions
) {
  // Longitude
  for (let i = 0; i < 12; i++) {
    const longitude = i * TAU / 12;

    drawCurve(
      ctx,
      (t) => {
        const latitude = t * Math.PI;

        return {
          x: Math.cos(longitude) * Math.sin(latitude),
          y: Math.cos(latitude),
          z: Math.sin(longitude) * Math.sin(latitude),
        };
      },
      options,
      60
    );
  }

  // Latitude
  for (let i = 1; i < 10; i++) {
    const latitude = i * Math.PI / 10;

    drawCurve(
      ctx,
      (t) => {
        const longitude = t * TAU;

        return {
          x: Math.cos(longitude) * Math.sin(latitude),
          y: Math.cos(latitude),
          z: Math.sin(longitude) * Math.sin(latitude),
        };
      },
      options,
      80
    );
  }
}