"use client";
import { cn } from "@/lib/utils";
import React, { useEffect, useRef, useState } from "react";
import { createNoise3D } from "simplex-noise";

export const WavyBackground = ({
  children,
  className,
  containerClassName,
  colors,
  waveWidth = 40,
  blur = 20,
  speed = "fast",
  waveOpacity = 0.8,
  ...props
}: {
  children?: any;
  className?: string;
  containerClassName?: string;
  colors?: string[];
  waveWidth?: number;
  blur?: number;
  speed?: "slow" | "fast";
  waveOpacity?: number;
  [key: string]: any;
}) => {
  const noise = createNoise3D();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  let w: number, h: number, ctx: any, nt: number;

  const getSpeed = () => (speed === "fast" ? 0.002 : 0.001);

  const init = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    ctx = canvas.getContext("2d");

    // Match canvas size to container size
    w = canvas.width = canvas.offsetWidth;
    h = canvas.height = canvas.offsetHeight;

    ctx.filter = `blur(${blur}px)`;
    nt = 0;

    render();
  };

  const waveColors =
    colors ??
    ["#38bdf8", "#818cf8", "#c084fc", "#e879f9", "#22d3ee"]; // neon colors

  const drawWave = (n: number) => {
    nt += getSpeed();

    for (let i = 0; i < n; i++) {
      ctx.beginPath();
      ctx.lineWidth = waveWidth;
      ctx.strokeStyle = waveColors[i % waveColors.length];

      for (let x = 0; x < w; x += 4) {
        const y = noise(x / 350, i * 0.6, nt) * 35;
        ctx.lineTo(x, h / 2 + y);
      }

      ctx.stroke();
    }
  };

  let animationId: number;
  const render = () => {
    // ✨ Make background transparent
    ctx.clearRect(0, 0, w, h);

    ctx.globalAlpha = waveOpacity;

    drawWave(3);

    animationId = requestAnimationFrame(render);
  };

  useEffect(() => {
    init();
    return () => cancelAnimationFrame(animationId);
  }, []);

  return (
    <div
      className={cn(
        "relative flex items-center justify-center",
        containerClassName
      )}
      {...props}
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full z-0 pointer-events-none"
      />

      {/* TEXT ABOVE WAVES */}
      <span className={cn("relative z-10", className)}>{children}</span>
    </div>
  );
};
