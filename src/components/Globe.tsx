"use client";

import { useEffect, useRef } from "react";
import createGlobe from "cobe";

export default function Globe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let phi = 0;
    let animationId: number;

    const canvas = canvasRef.current!;
    const width = canvas.offsetWidth;

    const globe = createGlobe(canvas, {
      devicePixelRatio: 2,
      width: width * 2,
      height: width * 2,
      phi: 0,
      theta: 0.3,
      dark: 1,
      diffuse: 3,
      mapSamples: 16000,
      mapBrightness: 1.2,
      baseColor: [0.15, 0.15, 0.2],
      markerColor: [0.39, 0.4, 0.95],
      glowColor: [0.15, 0.15, 0.3],
      markers: [
        { location: [28.6139, 77.209], size: 0.07 },
        { location: [23.0225, 72.5714], size: 0.04 },
      ],
    });

    function animate() {
      phi += 0.003;
      globe.update({ phi });
      animationId = requestAnimationFrame(animate);
    }
    animationId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationId);
      globe.destroy();
    };
  }, []);

  return (
    <div className="relative aspect-square w-full max-w-[500px]">
      <canvas
        ref={canvasRef}
        className="w-full h-full"
        style={{ contain: "layout paint size" }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_40%,#0a0a0a_70%)] pointer-events-none" />
    </div>
  );
}
