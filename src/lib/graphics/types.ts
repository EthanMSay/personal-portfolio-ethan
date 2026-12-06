export type Shape =
  | "orbital"
  | "sphere"
  | "globe"
  | "cube"
  | "spiral";

export type Point3D = {
  x: number;
  y: number;
  z: number;
};

export type ProjectedPoint = {
  x: number;
  y: number;
  depth: number;
};

export type Rotation = {
  x: number;
  y: number;
};

export type Quaternion = {
  w: number;
  x: number;
  y: number;
  z: number;
};

export type RenderOptions = {
  width: number;
  height: number;
  radius: number;
  rotation: Quaternion;
  color: string;
  time: number;
};