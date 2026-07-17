"use client";

import { useEffect, useRef } from "react";
import { useInView } from "@/hooks/use-in-view";

export function AnimatedWave() {
  const { ref: inViewRef, inView } = useInView<HTMLDivElement>({ threshold: 0 });
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef = useRef(0);
  const visibleRef = useRef(true);
  const inViewRef2 = useRef(inView);
  const tickRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    inViewRef2.current = inView;
    if (!inView) {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = 0;
    } else if (tickRef.current) {
      frameRef.current = requestAnimationFrame(tickRef.current);
    }
  }, [inView]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const chars = "·∘○◯◌●◉";
    let time = 0;
    let dpr = window.devicePixelRatio || 1;

    const resize = () => {
      dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
    };

    resize();
    window.addEventListener("resize", resize);

    const handleVisibility = () => {
      visibleRef.current = !document.hidden;
    };
    document.addEventListener("visibilitychange", handleVisibility);

    const tick = () => {
      if (!inViewRef2.current || !visibleRef.current) {
        frameRef.current = 0;
        return;
      }
      const rect = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, rect.width, rect.height);

      ctx.font = "14px monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      const cols = Math.floor(rect.width / 20);
      const rows = Math.floor(rect.height / 20);

      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const px = (x + 0.5) * (rect.width / cols);
          const py = (y + 0.5) * (rect.height / rows);

          const wave1 = Math.sin(x * 0.2 + time * 2) * Math.cos(y * 0.15 + time);
          const wave2 = Math.sin((x + y) * 0.1 + time * 1.5);
          const wave3 = Math.cos(x * 0.1 - y * 0.1 + time * 0.8);

          const combined = (wave1 + wave2 + wave3) / 3;
          const normalized = (combined + 1) / 2;

          const charIndex = Math.floor(normalized * (chars.length - 1));
          const char = chars[charIndex] ?? "";
          const alpha = 0.15 + normalized * 0.5;

          ctx.fillStyle = `rgba(0, 0, 0, ${alpha})`;
          ctx.fillText(char, px, py);
        }
      }

      time += 0.03;
      frameRef.current = requestAnimationFrame(tick);
    };

    tickRef.current = tick;

    if (inViewRef2.current && visibleRef.current) {
      frameRef.current = requestAnimationFrame(tick);
    }

    return () => {
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", handleVisibility);
      cancelAnimationFrame(frameRef.current);
      tickRef.current = null;
    };
  }, []);

  return (
    <div ref={inViewRef} className="w-full h-full">
      <canvas
        ref={canvasRef}
        className="w-full h-full pointer-events-none"
        style={{ display: "block" }}
        aria-hidden="true"
      />
    </div>
  );
}
