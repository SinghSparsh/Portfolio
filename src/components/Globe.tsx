"use client";

import { useEffect, useRef, useCallback } from "react";
import createGlobe from "cobe";

export default function Globe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerInteracting = useRef<number | null>(null);
  const pointerInteractionMovement = useRef(0);

  const onPointerDown = useCallback((e: React.PointerEvent) => {
    pointerInteracting.current = e.clientX - pointerInteractionMovement.current;
  }, []);

  const onPointerUp = useCallback(() => {
    pointerInteracting.current = null;
  }, []);

  const onPointerOut = useCallback(() => {
    pointerInteracting.current = null;
  }, []);

  const onPointerMove = useCallback((e: React.PointerEvent) => {
    if (pointerInteracting.current !== null) {
      pointerInteractionMovement.current = e.clientX - pointerInteracting.current;
    }
  }, []);

  useEffect(() => {
    let phi = 0;
    let animationId: number;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const globe = createGlobe(canvas, {
      devicePixelRatio: 2,
      width: 600 * 2,
      height: 600 * 2,
      phi: 0,
      theta: 0.25,
      dark: 1,
      diffuse: 1.2,
      mapSamples: 16000,
      mapBrightness: 6,
      baseColor: [0.12, 0.08, 0.08],
      markerColor: [0.86, 0.15, 0.15],
      glowColor: [0.2, 0.05, 0.05],
      markers: [
        { location: [28.6139, 77.209], size: 0.08 },
        { location: [23.0225, 72.5714], size: 0.05 },
      ],
    });

    function animate() {
      phi += 0.005;
      const r = pointerInteractionMovement.current;
      globe.update({ phi: phi + r / 200 });
      animationId = requestAnimationFrame(animate);
    }
    animationId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationId);
      globe.destroy();
    };
  }, []);

  return (
    <div
      className="relative w-[600px] h-[600px]"
      style={{
        maskImage:
          "radial-gradient(circle at 50% 50%, black 40%, transparent 75%)",
        WebkitMaskImage:
          "radial-gradient(circle at 50% 50%, black 40%, transparent 75%)",
      }}
    >
      <canvas
        ref={canvasRef}
        width={1200}
        height={1200}
        className="w-full h-full cursor-grab active:cursor-grabbing"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerOut={onPointerOut}
        onPointerMove={onPointerMove}
      />
    </div>
  );
}
