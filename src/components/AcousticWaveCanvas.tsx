"use client";

import { useEffect, useRef } from "react";

interface AcousticWaveCanvasProps {
  intensity?: number; // 0.3 to 1.6
  activeAudio?: boolean;
  className?: string;
}

export function AcousticWaveCanvas({
  intensity = 1,
  activeAudio = false,
  className = "",
}: AcousticWaveCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const intensityRef = useRef(intensity);
  const audioRef = useRef(activeAudio);

  useEffect(() => {
    intensityRef.current = intensity;
  }, [intensity]);

  useEffect(() => {
    audioRef.current = activeAudio;
  }, [activeAudio]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let phase = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const waves = [
      { amp: 28, freq: 0.0085, speed: 0.022, color: "rgba(56, 189, 248, 0.52)", width: 2.2 },
      { amp: 20, freq: 0.0125, speed: -0.018, color: "rgba(29, 78, 216, 0.44)", width: 1.8 },
      { amp: 36, freq: 0.006, speed: 0.014, color: "rgba(125, 211, 252, 0.34)", width: 1.5 },
      { amp: 14, freq: 0.017, speed: 0.03, color: "rgba(14, 165, 233, 0.38)", width: 1.2 },
      { amp: 24, freq: 0.01, speed: -0.025, color: "rgba(191, 219, 254, 0.42)", width: 1.4 },
    ];

    const render = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      const midY = h * 0.52;
      const boost = intensityRef.current * (audioRef.current ? 1.45 : 1);

      ctx.clearRect(0, 0, w, h);

      waves.forEach((wave, idx) => {
        ctx.beginPath();
        ctx.lineWidth = wave.width;
        ctx.strokeStyle = wave.color;

        for (let x = 0; x <= w; x += 6) {
          const norm = x / w;
          // Taper wave amplitude cleanly at both edges
          const envelope = Math.sin(norm * Math.PI);
          const harmonic =
            Math.sin(x * wave.freq + phase * (1 + idx * 0.15) * Math.sign(wave.speed)) *
            Math.cos(x * wave.freq * 0.45 - phase * 0.6);
          const y = midY + harmonic * wave.amp * boost * envelope;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      });

      phase += audioRef.current ? 0.042 : 0.022;
      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none w-full h-full ${className}`}
    />
  );
}
