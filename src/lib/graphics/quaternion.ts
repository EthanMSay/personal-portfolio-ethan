import type { Point3D, Quaternion } from "./types";

export function identity(): Quaternion {
  return {
    w: 1,
    x: 0,
    y: 0,
    z: 0,
  };
}

export function normalize(q: Quaternion): Quaternion {
  const length = Math.hypot(q.w, q.x, q.y, q.z);

  if (length === 0) return identity();

  return {
    w: q.w / length,
    x: q.x / length,
    y: q.y / length,
    z: q.z / length,
  };
}

export function multiply(
  a: Quaternion,
  b: Quaternion
): Quaternion {
  return {
    w: a.w * b.w - a.x * b.x - a.y * b.y - a.z * b.z,
    x: a.w * b.x + a.x * b.w + a.y * b.z - a.z * b.y,
    y: a.w * b.y - a.x * b.z + a.y * b.w + a.z * b.x,
    z: a.w * b.z + a.x * b.y - a.y * b.x + a.z * b.w,
  };
}

export function fromAxisAngle(
  axis: Point3D,
  angle: number
): Quaternion {
  const length = Math.hypot(axis.x, axis.y, axis.z);

  if (length === 0) return identity();

  const halfAngle = angle / 2;
  const sin = Math.sin(halfAngle);

  return {
    w: Math.cos(halfAngle),
    x: (axis.x / length) * sin,
    y: (axis.y / length) * sin,
    z: (axis.z / length) * sin,
  };
}

export function rotatePoint(
  point: Point3D,
  q: Quaternion
): Point3D {
  const p: Quaternion = {
    w: 0,
    ...point,
  };

  const conjugate: Quaternion = {
    w: q.w,
    x: -q.x,
    y: -q.y,
    z: -q.z,
  };

  const result = multiply(
    multiply(q, p),
    conjugate
  );

  return {
    x: result.x,
    y: result.y,
    z: result.z,
  };
}

export function rotateScreen(
  orientation: Quaternion,
  deltaX: number,
  deltaY: number
): Quaternion {
  const angle = Math.hypot(deltaX, deltaY);

  if (angle === 0) return orientation;

  const delta = fromAxisAngle(
    {
      x: -deltaY,
      y: deltaX,
      z: 0,
    },
    angle
  );

  return normalize(
    multiply(delta, orientation)
  );
}