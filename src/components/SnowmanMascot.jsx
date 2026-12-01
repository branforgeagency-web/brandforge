"use client";

import React, { useRef, useCallback, useEffect } from "react";

/* Animated snowman mascot (bottom-left). Click it and a burst of snow falls on it for a few seconds. */
const BURST_MS = 3500;

export default function SnowmanMascot() {
  const canvasRef = useRef(null);
  const rafRef = useRef(0);
  const flakesRef = useRef([]);
  const endRef = useRef(0);

  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  const runLoop = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const spawn = () => ({
      x: Math.random() * w,
      y: -8 - Math.random() * 30,
      r: Math.random() * 2.4 + 1,
      vy: Math.random() * 1.6 + 1.2,
      sway: Math.random() * 1.2 + 0.4,
      phase: Math.random() * Math.PI * 2,
    });

    const tick = (t) => {
      ctx.clearRect(0, 0, w, h);
      const now = performance.now();
      const active = now < endRef.current;

      // keep feeding flakes while the burst is active
      if (active) {
        if (Math.random() < 0.45) flakesRef.current.push(spawn());
      }

      const next = [];
      for (const f of flakesRef.current) {
        f.y += f.vy;
        f.x += Math.sin(t / 300 + f.phase) * f.sway * 0.4;
        if (f.y < h - 4) {
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(255,255,255,0.95)";
          ctx.shadowColor = "rgba(255,255,255,0.8)";
          ctx.shadowBlur = f.r * 2;
          ctx.fill();
          next.push(f);
        }
      }
      ctx.shadowBlur = 0;
      flakesRef.current = next;

      if (active || next.length) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, w, h);
        rafRef.current = 0;
      }
    };

    if (!rafRef.current) rafRef.current = requestAnimationFrame(tick);
  }, []);

  const onClick = () => {
    endRef.current = performance.now() + BURST_MS;
    runLoop();
  };

  return (
    <div className="bf-snowman-wrap">
      <canvas ref={canvasRef} className="bf-snowman-snow" aria-hidden="true" />
      <button type="button" className="bf-snowman" aria-label="Make it snow" title="Let it snow!" onClick={onClick}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/snowman-wave.svg" alt="" width="170" height="170" draggable={false} />
      </button>
      <style>{`
        .bf-snowman-wrap {
          position: fixed;
          left: clamp(6px, 1.5vw, 22px);
          bottom: clamp(0px, 0.5vw, 8px);
          width: clamp(64px, 6.5vw, 104px);
          z-index: 99990;
          pointer-events: none;
        }
        .bf-snowman-snow {
          position: absolute;
          left: -40%;
          bottom: 0;
          width: 180%;
          height: 260%;
          pointer-events: none;
          /* feathered edges so the falling-snow frame has no hard cut-off */
          -webkit-mask-image:
            linear-gradient(to right, transparent 0%, #000 28%, #000 72%, transparent 100%),
            linear-gradient(to bottom, transparent 0%, #000 30%, #000 80%, transparent 100%);
          -webkit-mask-composite: source-in;
          mask-image:
            linear-gradient(to right, transparent 0%, #000 28%, #000 72%, transparent 100%),
            linear-gradient(to bottom, transparent 0%, #000 30%, #000 80%, transparent 100%);
          mask-composite: intersect;
        }
        .bf-snowman {
          position: relative;
          display: block;
          width: 100%;
          pointer-events: auto;
          cursor: pointer;
          user-select: none;
          background: transparent;
          border: none;
          padding: 0;
          -webkit-tap-highlight-color: transparent;
          transition: transform 0.2s ease;
        }
        .bf-snowman:hover {
          transform: scale(1.08);
        }
        .bf-snowman img {
          display: block;
          width: 100%;
          height: auto;
        }
        @media (max-width: 640px) {
          .bf-snowman-wrap {
            width: 58px;
            left: 4px;
            bottom: 0;
          }
        }
      `}</style>
    </div>
  );
}
