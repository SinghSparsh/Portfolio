"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import { SKILLS } from "@/lib/data";

// Distribute points evenly on a sphere using Fibonacci spiral
function fibonacciSphere(n: number) {
  const points: { x: number; y: number; z: number }[] = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const radius = Math.sqrt(1 - y * y);
    const theta = goldenAngle * i;
    points.push({
      x: Math.cos(theta) * radius,
      y,
      z: Math.sin(theta) * radius,
    });
  }
  return points;
}

export default function IconSphere() {
  const containerRef = useRef<HTMLDivElement>(null);
  const animRef = useRef<number>(0);
  const angleRef = useRef(0);
  const [positions, setPositions] = useState<
    { x: number; y: number; z: number; scale: number; opacity: number }[]
  >([]);

  const points = useMemo(() => fibonacciSphere(SKILLS.length), []);
  const RADIUS = 220;
  const SPEED = 0.003;

  useEffect(() => {
    function update() {
      angleRef.current += SPEED;
      const angle = angleRef.current;
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);

      const next = points.map((p) => {
        // Rotate around Y axis
        const x = p.x * cos - p.z * sin;
        const z = p.x * sin + p.z * cos;
        const y = p.y;

        // Project to 2D with perspective
        const perspective = 600;
        const projScale = perspective / (perspective + z * RADIUS);
        const opacity = 0.3 + 0.7 * ((z + 1) / 2);

        return {
          x: x * RADIUS * projScale,
          y: y * RADIUS * projScale,
          z,
          scale: projScale,
          opacity,
        };
      });

      setPositions(next);
      animRef.current = requestAnimationFrame(update);
    }

    animRef.current = requestAnimationFrame(update);
    return () => cancelAnimationFrame(animRef.current);
  }, [points]);

  return (
    <div
      ref={containerRef}
      className="relative w-[460px] h-[460px] mx-auto"
      style={{ perspective: "600px" }}
    >
      {/* Subtle glow behind sphere */}
      <div className="absolute inset-[15%] rounded-full bg-primary/5 blur-3xl" />

      {SKILLS.map((skill, i) => {
        const Icon = skill.icon;
        const pos = positions[i];
        if (!pos) return null;

        return (
          <div
            key={skill.name}
            className="absolute top-1/2 left-1/2 flex flex-col items-center gap-1 transition-none"
            style={{
              transform: `translate(-50%, -50%) translate(${pos.x}px, ${pos.y}px) scale(${pos.scale})`,
              opacity: pos.opacity,
              zIndex: Math.round((pos.z + 1) * 50),
              willChange: "transform, opacity",
            }}
          >
            <div
              className="w-11 h-11 rounded-xl bg-card/80 border border-border/50 backdrop-blur-sm flex items-center justify-center hover:border-primary/40 hover:shadow-[0_0_15px_-3px] hover:shadow-primary/30 transition-all duration-200"
            >
              <Icon size={22} style={{ color: skill.color }} />
            </div>
            <span
              className="text-[9px] text-muted-foreground whitespace-nowrap"
              style={{ opacity: pos.opacity > 0.6 ? 1 : 0 }}
            >
              {skill.name}
            </span>
          </div>
        );
      })}
    </div>
  );
}
