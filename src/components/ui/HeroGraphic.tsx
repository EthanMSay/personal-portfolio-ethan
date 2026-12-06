"use client";

import { useEffect, useRef, useState } from "react";
import type {
  PointerEvent,
  KeyboardEvent,
} from "react";

import { RotateCcw } from "lucide-react";

import type {
  Shape,
  Rotation,
  Quaternion,
  RenderOptions,
} from "@/lib/graphics/types";

import {
  identity,
  rotateScreen,
} from "@/lib/graphics/quaternion";

import { drawBackground } from "@/lib/graphics/renderer";

import { drawOrbital } from "@/lib/graphics/shapes/orbital";
import { drawSphere } from "@/lib/graphics/shapes/sphere";
import { drawGlobe } from "@/lib/graphics/shapes/globe";
import { drawCube } from "@/lib/graphics/shapes/cube";
import { drawSpiral } from "@/lib/graphics/shapes/spiral";

const shapes: { id: Shape; label: string }[] = [
  { id: "orbital", label: "Orbital" },
  { id: "sphere", label: "Sphere" },
  { id: "globe", label: "Globe" },
  { id: "cube", label: "Cube" },
  { id: "spiral", label: "Spiral" },
];

const renderers = {
  orbital: drawOrbital,
  sphere: drawSphere,
  globe: drawGlobe,
  cube: drawCube,
  spiral: drawSpiral,
};

const initialRotation = rotateScreen(
  identity(),
  0.5,
  -0.4
);

export default function HeroGraphic() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [shape, setShape] = useState<Shape>("orbital");
  const [isDragging, setIsDragging] = useState(false);
  const [paused, setPaused] = useState(false);

  const shapeRef = useRef<Shape>("orbital");
  const pausedRef = useRef(false);

  const rotation = useRef<Quaternion>({
    ...initialRotation,
  });

  const velocity = useRef<Rotation>({
    x: 0,
    y: 0,
  });

  const pointer = useRef({
    x: 0,
    y: 0,
    id: -1,
    lastMove: 0,
    dragging: false,
  });

  // Change shapes without resetting rotation
  function selectShape(nextShape: Shape) {
    shapeRef.current = nextShape;
    setShape(nextShape);
  }

  function resetRotation() {
    rotation.current = { ...initialRotation };
    velocity.current = { x: 0, y: 0 };
  }

  function togglePause() {
    pausedRef.current = !pausedRef.current;
    setPaused(pausedRef.current);

    velocity.current = { x: 0, y: 0 };
  }

  // Start dragging
  function handlePointerDown(
    event: PointerEvent<HTMLCanvasElement>
  ) {
    if (pointer.current.dragging || event.button !== 0) {
      return;
    }

    pointer.current = {
      x: event.clientX,
      y: event.clientY,
      id: event.pointerId,
      lastMove: performance.now(),
      dragging: true,
    };

    velocity.current = { x: 0, y: 0 };

    event.currentTarget.setPointerCapture(
      event.pointerId
    );

    setIsDragging(true);
  }

  // Rotate with mouse or touch movement
  function handlePointerMove(
    event: PointerEvent<HTMLCanvasElement>
  ) {
    if (
      !pointer.current.dragging ||
      event.pointerId !== pointer.current.id
    ) {
      return;
    }

    const deltaX =
      event.clientX - pointer.current.x;

    const deltaY =
      event.clientY - pointer.current.y;

    const sensitivity = 0.009;

    // Natural, non-inverted rotation
    const movementX = deltaX * sensitivity;
    const movementY = deltaY * sensitivity;

    rotation.current = rotateScreen(
      rotation.current,
      movementX,
      movementY
    );

    const now = performance.now();

    const elapsed = Math.max(
      now - pointer.current.lastMove,
      1
    );

    const frameScale = 16.67 / elapsed;

    velocity.current = {
      x: Math.max(
        -0.15,
        Math.min(0.15, movementX * frameScale)
      ),
      y: Math.max(
        -0.15,
        Math.min(0.15, movementY * frameScale)
      ),
    };

    pointer.current.x = event.clientX;
    pointer.current.y = event.clientY;
    pointer.current.lastMove = now;
  }

  // Release and apply momentum
  function handlePointerEnd(
    event: PointerEvent<HTMLCanvasElement>
  ) {
    if (event.pointerId !== pointer.current.id) {
      return;
    }

    const elapsed =
      performance.now() - pointer.current.lastMove;

    if (
      elapsed > 90 ||
      event.type !== "pointerup"
    ) {
      velocity.current = { x: 0, y: 0 };
    }

    pointer.current.dragging = false;
    pointer.current.id = -1;

    setIsDragging(false);
  }

  // Keyboard rotation
  function handleKeyDown(
    event: KeyboardEvent<HTMLCanvasElement>
  ) {
    const step = 0.12;

    let deltaX = 0;
    let deltaY = 0;

    switch (event.key) {
      case "ArrowLeft":
        deltaX = -step;
        break;

      case "ArrowRight":
        deltaX = step;
        break;

      case "ArrowUp":
        deltaY = -step;
        break;

      case "ArrowDown":
        deltaY = step;
        break;

      default:
        return;
    }

    event.preventDefault();

    rotation.current = rotateScreen(
      rotation.current,
      deltaX,
      deltaY
    );

    velocity.current = { x: 0, y: 0 };
  }

  // Canvas rendering and animation
  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    let width = 300;
    let height = 300;

    let animationFrame = 0;
    let previousTime = 0;
    let time = 0;

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let reducedMotion = motionPreference.matches;

    function updateMotionPreference() {
      reducedMotion = motionPreference.matches;
    }

    motionPreference.addEventListener(
      "change",
      updateMotionPreference
    );

    function resize() {
      if (!canvas || !ctx) return;

      const rect = canvas.getBoundingClientRect();

      width = rect.width;
      height = rect.height;

      const dpr = Math.min(
        window.devicePixelRatio || 1,
        2
      );

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    const observer = new ResizeObserver(resize);

    observer.observe(canvas);
    resize();

    function animate(timestamp: number) {
      if (!canvas || !ctx) return;

      const delta = previousTime
        ? Math.min(
            (timestamp - previousTime) / 16.67,
            2
          )
        : 1;

      previousTime = timestamp;

      if (
        !pointer.current.dragging &&
        !pausedRef.current &&
        !reducedMotion
      ) {
        // Apply momentum and idle rotation
        rotation.current = rotateScreen(
          rotation.current,
          (velocity.current.x + 0.0025) * delta,
          velocity.current.y * delta
        );

        // Gradually slow down
        const friction = Math.pow(0.95, delta);

        velocity.current.x *= friction;
        velocity.current.y *= friction;

        time += 0.012 * delta;
      }

      // Read the existing Tailwind accent color
      const color = getComputedStyle(canvas).color;

      const options: RenderOptions = {
        width,
        height,
        radius: Math.min(width, height) * 0.33,
        rotation: rotation.current,
        color,
        time,
      };

      ctx.clearRect(0, 0, width, height);

      drawBackground(ctx, options);

      renderers[shapeRef.current](ctx, options);

      animationFrame = requestAnimationFrame(animate);
    }

    animationFrame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrame);
      observer.disconnect();

      motionPreference.removeEventListener(
        "change",
        updateMotionPreference
      );
    };
  }, []);

  return (
    <div
      className="relative mx-auto flex w-full max-w-[380px]
                 flex-col items-center justify-center
                 text-accent"
    >
      {/* Interactive graphic */}
      <canvas
        ref={canvasRef}
        tabIndex={0}
        aria-label={`${shape} graphic. Drag or use arrow keys to rotate.`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        onLostPointerCapture={handlePointerEnd}
        onKeyDown={handleKeyDown}
        className={`aspect-square w-full touch-none
                    select-none outline-none
                    focus-visible:ring-1
                    focus-visible:ring-accent ${
          isDragging
            ? "cursor-grabbing"
            : "cursor-grab"
        }`}
      />

      {/* Original caption */}
      <span
        className="mt-3 font-mono text-[10px]
                   uppercase tracking-[0.3em] text-muted"
      >
        Always curious.
      </span>

      {/* Shape selector */}
      <div
        className="mt-5 flex flex-wrap items-center
                   justify-center gap-1.5"
      >
        {shapes.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={shape === item.id}
            onClick={() => selectShape(item.id)}
            className={`rounded-md border px-2.5 py-1.5
                        text-[11px] transition-colors ${
              shape === item.id
                ? "border-accent bg-accent/10 text-accent"
                : "border-transparent text-muted hover:text-foreground"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Interaction controls */}
      <div
        className="mt-4 flex items-center justify-center
                   gap-3 text-[10px] text-muted"
      >
        <span>Drag to rotate</span>

        <span aria-hidden="true">·</span>

        <button
          type="button"
          onClick={togglePause}
          aria-pressed={paused}
          className="transition-colors hover:text-foreground"
        >
          {paused ? "Resume" : "Pause"}
        </button>

        <span aria-hidden="true">·</span>

        <button
          type="button"
          onClick={resetRotation}
          className="flex items-center gap-1
                     transition-colors hover:text-foreground"
        >
          <RotateCcw size={11} />
          Reset
        </button>
      </div>
    </div>
  );
}