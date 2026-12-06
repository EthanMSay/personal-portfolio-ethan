import { rotatePoint } from "./quaternion";

import type {
  Point3D,
  ProjectedPoint,
  RenderOptions,
} from "./types";

export function project(
  point: Point3D,
  options: RenderOptions
): ProjectedPoint {
  const {
    rotation,
    width,
    height,
    radius,
  } = options;

  const rotated = rotatePoint(point, rotation);

  const distance = 4;
  const scale = distance / (distance - rotated.z);

  return {
    x: width / 2 + rotated.x * radius * scale,
    y: height / 2 + rotated.y * radius * scale,
    depth: rotated.z,
  };
}