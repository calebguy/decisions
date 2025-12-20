"use client";

import { useEffect, useRef } from "react";
import type p5Type from "p5";

interface LineData {
  x: number;
  y: number;
  r: number;
  g: number;
  b: number;
  weight: number;
}

export default function DecisionsSketch() {
  const containerRef = useRef<HTMLDivElement>(null);
  const p5InstanceRef = useRef<p5Type | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    let instance: p5Type | null = null;

    import("p5").then((p5Module) => {
      if (!containerRef.current) return;

      const p5 = p5Module.default;

      const sketch = (p: p5Type) => {
        // Configuration
        const diameterX = 100;
        const diameterY = 100;
        const offset = 50;

        // State
        let zTrans = 4000;
        let cameraX: number;
        let cameraY: number;
        let cameraZ: number;
        let rotX: number;
        let rotY: number;

        // Pre-computed line data for performance
        const coloredLines: LineData[] = [];
        const whiteLines: { x: number; y: number }[] = [];

        // Track pressed keys for continuous movement
        const keysPressed: Set<string> = new Set();

        p.setup = () => {
          p.createCanvas(700, 700, p.WEBGL);

          cameraX = p.width / 2;
          cameraY = p.height / 2;
          cameraZ = 5300;
          rotX = 0;
          rotY = 0;

          // Pre-compute colored line data (computed once, not every frame)
          for (let i = 0.5; i <= 360; i += 2) {
            const cosVal = Math.cos(p.radians(i));
            const sinVal = Math.sin(p.radians(i));
            coloredLines.push({
              x: (diameterX / 2) * cosVal,
              y: (diameterY / 2) * sinVal,
              r: p.random(0, 255),
              g: p.random(0, 255),
              b: p.random(0, 255),
              weight: p.random(0.1, 2),
            });
          }

          // Pre-compute white line positions
          for (let i = 0.3; i <= 360; i += 1.2) {
            const cosVal = Math.cos(p.radians(i));
            const sinVal = Math.sin(p.radians(i));
            whiteLines.push({
              x: (diameterX / 2) * cosVal,
              y: (diameterY / 2) * sinVal,
            });
          }

          p.ambientLight(102, 102, 102);
        };

        p.draw = () => {
          p.background(0);

          // Handle continuous key presses
          handleKeys();

          if (zTrans > 1) {
            // Draw colorful vertical lines in a circle
            for (const line of coloredLines) {
              p.stroke(line.r, line.g, line.b);
              p.strokeWeight(line.weight);
              p.line(line.x, -line.y, zTrans, line.x, -line.y, 0);
            }

            // Draw white connecting lines
            p.stroke(255, 255, 255);
            p.strokeWeight(0.1);
            for (const line of whiteLines) {
              // Right side lines
              p.line(diameterX + line.x + offset, -line.y, zTrans, line.x, -line.y, 0);
              p.line(2 * diameterX + line.x + offset, -line.y, zTrans, line.x, -line.y, 0);
              p.line(4 * diameterX + line.x + offset, -line.y, zTrans, line.x, -line.y, 0);

              // Left side lines
              p.line(-diameterX + line.x - offset, -line.y, zTrans, line.x, -line.y, 0);
              p.line(-2 * diameterX + line.x - offset, -line.y, zTrans, line.x, -line.y, 0);
              p.line(-4 * diameterX + line.x - offset, -line.y, zTrans, line.x, -line.y, 0);
            }
          }

          // Set camera position
          p.camera(rotX, rotY, cameraZ, 0, 0, 0, 0, 1, 0);

          // Automatic zoom out
          zTrans -= 3;
        };

        const handleKeys = () => {
          if (keysPressed.has("ArrowUp")) rotY += 1.5;
          if (keysPressed.has("ArrowDown")) rotY -= 1.5;
          if (keysPressed.has("ArrowRight")) rotX -= 5;
          if (keysPressed.has("ArrowLeft")) rotX += 5;
          if (keysPressed.has("z")) cameraZ -= 15;
          if (keysPressed.has("x")) cameraZ += 15;
          if (keysPressed.has("a")) rotX += 5;
          if (keysPressed.has("d")) rotX -= 5;
          if (keysPressed.has("w")) rotY += 1.5;
          if (keysPressed.has("s")) rotY -= 1.5;
        };

        p.keyPressed = () => {
          keysPressed.add(p.key);
          if (p.keyCode === p.UP_ARROW) keysPressed.add("ArrowUp");
          if (p.keyCode === p.DOWN_ARROW) keysPressed.add("ArrowDown");
          if (p.keyCode === p.LEFT_ARROW) keysPressed.add("ArrowLeft");
          if (p.keyCode === p.RIGHT_ARROW) keysPressed.add("ArrowRight");
        };

        p.keyReleased = () => {
          keysPressed.delete(p.key);
          if (p.keyCode === p.UP_ARROW) keysPressed.delete("ArrowUp");
          if (p.keyCode === p.DOWN_ARROW) keysPressed.delete("ArrowDown");
          if (p.keyCode === p.LEFT_ARROW) keysPressed.delete("ArrowLeft");
          if (p.keyCode === p.RIGHT_ARROW) keysPressed.delete("ArrowRight");
        };
      };

      instance = new p5(sketch, containerRef.current);
      p5InstanceRef.current = instance;
    });

    return () => {
      instance?.remove();
      p5InstanceRef.current?.remove();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="flex items-center justify-center"
      tabIndex={0}
    />
  );
}
