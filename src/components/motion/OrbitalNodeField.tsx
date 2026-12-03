"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface NodePoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  isOrange: boolean;
}

export function OrbitalNodeField({
  className,
  density = 22,
}: {
  className?: string;
  density?: number;
}) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let isVisible = true;
    let rafId = 0;

    const rootStyles = getComputedStyle(document.documentElement);
    const orangeHex =
      rootStyles.getPropertyValue("--color-brand-orange").trim() || "#FF6A00";
    const mutedHex =
      rootStyles.getPropertyValue("--color-text-muted").trim() || "#8D9AAF";

    const nodes: NodePoint[] = Array.from({ length: density }, (_, idx) => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.00018,
      vy: (Math.random() - 0.5) * 0.00018,
      size: idx % 5 === 0 ? 4.5 : 3,
      isOrange: idx % 6 === 0,
    }));

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (animate: boolean) => {
      if (!width || !height) return;
      ctx.clearRect(0, 0, width, height);

      if (animate) {
        for (const n of nodes) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0.03 || n.x > 0.97) n.vx *= -1;
          if (n.y < 0.05 || n.y > 0.95) n.vy *= -1;
        }
      }

      const maxDist = Math.min(width * 0.2, 220);

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        const ax = a.x * width;
        const ay = a.y * height;

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const bx = b.x * width;
          const by = b.y * height;
          const dist = Math.hypot(ax - bx, ay - by);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.14;
            ctx.strokeStyle = a.isOrange || b.isOrange ? orangeHex : mutedHex;
            ctx.globalAlpha = alpha;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(ax, ay);
            ctx.lineTo(bx, by);
            ctx.stroke();
          }
        }
      }

      // Draw square nodes echoing the Azvyn monogram motif
      for (const n of nodes) {
        const nx = n.x * width;
        const ny = n.y * height;
        ctx.globalAlpha = n.isOrange ? 0.38 : 0.2;
        ctx.fillStyle = n.isOrange ? orangeHex : mutedHex;
        ctx.fillRect(nx - n.size / 2, ny - n.size / 2, n.size, n.size);
      }

      ctx.globalAlpha = 1;
    };

    resize();
    drawFrame(false);

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    window.addEventListener("resize", resize, { passive: true });

    const loop = () => {
      if (!prefersReduced && isVisible) {
        drawFrame(true);
      }
      if (!prefersReduced) {
        rafId = requestAnimationFrame(loop);
      }
    };

    if (!prefersReduced) {
      rafId = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 h-full w-full opacity-75",
        className
      )}
    />
  );
}
