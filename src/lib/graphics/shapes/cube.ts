import { project } from "../projection";
import { drawLine, drawPoint } from "../renderer";
import type {
  Point3D,
  RenderOptions,
} from "../types";

const vertices: Point3D[] = [];

for (const x of [-0.65, 0.65]) {
  for (const y of [-0.65, 0.65]) {
    for (const z of [-0.65, 0.65]) {
      vertices.push({ x, y, z });
    }
  }
}

export function drawCube(
  ctx: CanvasRenderingContext2D,
  options: RenderOptions
) {
  for (const scale of [1, 0.55]) {
    const points = vertices.map((v) =>
      project(
        {
          x: v.x * scale,
          y: v.y * scale,
          z: v.z * scale,
        },
        options
      )
    );

    for (let i = 0; i < vertices.length; i++) {
      for (let j = i + 1; j < vertices.length; j++) {
        const a = vertices[i];
        const b = vertices[j];

        const differences =
          Number(a.x !== b.x) +
          Number(a.y !== b.y) +
          Number(a.z !== b.z);

        if (differences === 1) {
          drawLine(
            ctx,
            points[i],
            points[j],
            options.color,
            0.65
          );
        }
      }
    }

    for (const point of points) {
      drawPoint(
        ctx,
        point,
        options.color,
        2.5,
        0.8,
        true
      );
    }
  }

  // Connect the inner and outer cubes
  for (const v of vertices) {
    const outer = project(v, options);

    const inner = project(
      {
        x: v.x * 0.55,
        y: v.y * 0.55,
        z: v.z * 0.55,
      },
      options
    );

    drawLine(
      ctx,
      outer,
      inner,
      options.color,
      0.3
    );
  }
}