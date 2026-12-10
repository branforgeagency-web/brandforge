"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

/* ───────────────────────────────────────────────────────────────────────────
   "BUILT TO RANK. BUILT TO CONVERT." + "WE BUILD BRANDS FOR YOU" — 3D word bricks drop and stack up.
   Phases: build (blocks fall + land) → hold (breathing). Replays each time the section re-enters view.
   Never animate opacity on a 3D brick (it would flatten the 3D scene).
   All sizes use calc(px * var(--s)) so the stage scales down on phones.
   ─────────────────────────────────────────────────────────────────────────── */

const GROUND = 84;
const STAGGER = 0.34;
const FALL = 0.8;
const LAND_AT = 0.55;

// bottom → top. Reads top-to-bottom once stacked:
// [logo] / BUILT / TO / RANK. / BUILT / TO / CONVERT. / WE BUILD BRANDS FOR YOU
const BRICKS = [
  { word: "WE BUILD BRANDS FOR YOU", w: 484, h: 80, dx: 0, kind: "red", font: 26, rot: -6 },
  { word: "CONVERT.", w: 290, h: 62, dx: 26, kind: "white", font: 34, rot: 12 },
  { word: "TO", w: 120, h: 62, dx: -46, kind: "glass", font: 34, rot: -16 },
  { word: "BUILT", w: 210, h: 62, dx: 20, kind: "glass", font: 34, rot: 10 },
  { word: "RANK.", w: 230, h: 62, dx: -30, kind: "white", font: 34, rot: -12 },
  { word: "TO", w: 120, h: 62, dx: 40, kind: "glass", font: 34, rot: 15 },
  { word: "BUILT", w: 220, h: 62, dx: -14, kind: "crown", font: 36, rot: -9 },
  { word: "BrandForge", logo: true, w: 150, h: 150, dx: -6, kind: "logo", font: 0, rot: 8 },
];

// stack the bricks bottom → top
let acc = GROUND;
const LAYOUT = BRICKS.map((b) => {
  const bottom = acc;
  acc += b.h;
  return { ...b, bottom };
});

const px = (n) => `calc(${n}px * var(--s, 1))`;

const BUILD_TIMES = [0, LAND_AT, 0.66, 0.78, 0.9, 1];
const FALL_OFFSET = (i) => -760 - i * 40;

const buildTarget = (i, b) => ({
  y: [FALL_OFFSET(i), 0, -14, 0, -4, 0],
  rotateX: [-58, 0, 0, 0, 0, 0],
  rotateZ: [b.rot, 0, 0, 0, 0, 0],
  scaleY: [1, 1, 0.9, 1.04, 0.99, 1],
  scaleX: [1, 1, 1.04, 0.99, 1, 1],
  transition: {
    duration: FALL,
    delay: i * STAGGER,
    times: BUILD_TIMES,
    ease: [[0.5, 0, 0.9, 0.5], "easeOut", "easeIn", "easeOut", "easeIn"],
  },
});

// soft red pulse on the ground line each time a brick lands
const GLOW_TOTAL = (BRICKS.length - 1) * STAGGER + FALL * LAND_AT + 1;
const GLOW_FRAMES = [{ t: 0, o: 0.15 }];
BRICKS.forEach((_, i) => {
  const land = i * STAGGER + FALL * LAND_AT;
  GLOW_FRAMES.push({ t: land / GLOW_TOTAL, o: 0.95 });
  GLOW_FRAMES.push({ t: (land + 0.45) / GLOW_TOTAL, o: 0.3 });
});
GLOW_FRAMES.push({ t: 1, o: 0.35 });
const GLOW_ANIM = {
  opacity: GLOW_FRAMES.map((f) => f.o),
  transition: { duration: GLOW_TOTAL, times: GLOW_FRAMES.map((f) => f.t), ease: "linear" },
};

const DUST = [
  { x: -46, y: -14 },
  { x: -28, y: -26 },
  { x: -10, y: -18 },
  { x: 12, y: -24 },
  { x: 30, y: -16 },
  { x: 48, y: -28 },
];

const SPARKS = [
  { x: -60, y: -52 }, { x: -36, y: -74 }, { x: -12, y: -60 }, { x: 14, y: -80 },
  { x: 38, y: -64 }, { x: 62, y: -50 }, { x: -78, y: -30 }, { x: 80, y: -34 },
];

const EMBERS = Array.from({ length: 14 }, (_, i) => ({
  left: 4 + ((i * 37) % 92),
  size: 2 + (i % 3),
  dur: 5 + (i % 5) * 1.3,
  delay: -((i * 1.7) % 7),
  drift: ((i % 2 ? 1 : -1) * (8 + (i % 4) * 6)),
}));

const LOGO_LAYERS = 16;
const LOGO_IDX = Array.from({ length: LOGO_LAYERS }, (_, k) => k);

// the BrandForge "B + signal arcs" mark, drawn once; every extrusion layer reuses it
function LogoMark({ fill, stroke }) {
  return (
    <>
      <path d="M22 17 H62 A25 25 0 0 1 87 42 A25 25 0 0 1 79 56 L22 51 Z" fill={fill} stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
      <path d="M23 40 A62 62 0 0 1 84.5 92" fill="none" stroke={stroke} strokeWidth="22" />
      <path d="M23 57 A45 45 0 0 1 68 102" fill="none" stroke={stroke} strokeWidth="10" />
      <path d="M23 73.5 A28.5 28.5 0 0 1 51.5 102" fill="none" stroke={stroke} strokeWidth="9" />
      <path d="M23 89 A13 13 0 0 1 36 102" fill="none" stroke={stroke} strokeWidth="9" />
    </>
  );
}

export default function BrandBrickStack() {
  const rootRef = useRef(null);
  const inView = useInView(rootRef, { amount: 0.35 });
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState(reduced ? "hold" : "idle");
  const [cycle, setCycle] = useState(0);
  const [scale, setScale] = useState(1);

  // scale the whole stack to whatever width its column gives it (never wider than 520px)
  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof ResizeObserver === "undefined") return undefined;
    const ro = new ResizeObserver(([entry]) => {
      const w = entry.contentRect.width;
      setScale(Math.max(0.5, Math.min(1, (w - 4) / 520)));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const builds = useMemo(() => LAYOUT.map((b, i) => buildTarget(i, b)), []);

  // play once each time the section scrolls into view; reset when it leaves
  useEffect(() => {
    if (reduced) {
      setPhase("hold");
      return undefined;
    }
    if (!inView) {
      setPhase((p) => {
        if (p !== "idle") setCycle((c) => c + 1);
        return "idle";
      });
      return undefined;
    }
    setPhase("build");
    const t = setTimeout(
      () => setPhase("hold"),
      ((BRICKS.length - 1) * STAGGER + FALL + 0.2) * 1000
    );
    return () => clearTimeout(t);
  }, [inView, reduced]);

  const building = phase === "build" || phase === "hold";

  return (
    <div ref={rootRef} className="bf-brick-stage" style={{ "--s": scale }} aria-label="Built to rank. Built to convert. We build brands for you." role="img">
      <style>{brickStyles}</style>

      {/* GROUND LINE + LANDING GLOW */}
      <div className="bf-brick-ground" style={{ bottom: px(GROUND - 1) }} />
      <motion.div
        key={`glow-${cycle}`}
        className="bf-brick-ground-glow"
        style={{ bottom: px(GROUND - 14) }}
        initial={{ opacity: 0.15 }}
        animate={building && !reduced ? GLOW_ANIM : { opacity: reduced ? 0.45 : 0.15 }}
      />

      {!reduced &&
        EMBERS.map((m, i) => (
          <span
            key={`em-${i}`}
            className="bf-brick-ember"
            aria-hidden="true"
            style={{
              left: `${m.left}%`,
              width: m.size,
              height: m.size,
              animationDuration: `${m.dur}s`,
              animationDelay: `${m.delay}s`,
              "--dr": `${m.drift}px`,
            }}
          />
        ))}

      <div className="bf-brick-world">
        {LAYOUT.map((b, i) => (
          <React.Fragment key={`${i}-${b.word}-${cycle}`}>
            {/* DUST, SPARKS + SHOCKWAVE AT THE LANDING SPOT */}
            {!reduced && (
              <div
                className="bf-brick-dust"
                style={{
                  left: `calc(50% + ${px(b.dx)})`,
                  bottom: px(b.bottom),
                  width: px(b.w),
                }}
                aria-hidden="true"
              >
                {DUST.map((d, k) => (
                  <motion.span
                    key={k}
                    className="bf-brick-dust-dot"
                    initial={{ opacity: 0, x: 0, y: 0, scale: 0.4 }}
                    animate={
                      building
                        ? {
                            opacity: [0, 0.85, 0],
                            x: [0, d.x * (k % 2 ? 1.4 : 1)],
                            y: [0, d.y],
                            scale: [0.4, 1.1],
                            transition: {
                              delay: i * STAGGER + FALL * LAND_AT,
                              duration: 0.75,
                              ease: "easeOut",
                            },
                          }
                        : { opacity: 0 }
                    }
                    style={{ left: `${(k + 0.5) * (100 / DUST.length)}%` }}
                  />
                ))}
                {SPARKS.map((d, k) => (
                  <motion.span
                    key={`sp-${k}`}
                    className="bf-brick-spark"
                    initial={{ opacity: 0, x: 0, y: 0 }}
                    animate={
                      building
                        ? {
                            opacity: [0, 1, 0],
                            x: [0, d.x * 1.3],
                            y: [0, d.y, d.y + 46],
                            transition: {
                              delay: i * STAGGER + FALL * LAND_AT,
                              duration: 0.7,
                              ease: "easeOut",
                            },
                          }
                        : { opacity: 0 }
                    }
                    style={{ left: `${(k + 0.5) * (100 / SPARKS.length)}%` }}
                  />
                ))}
                <motion.span
                  className="bf-brick-ring"
                  initial={{ opacity: 0, scaleX: 0.2, scaleY: 0.2 }}
                  animate={
                    building
                      ? {
                          opacity: [0, 0.9, 0],
                          scaleX: [0.2, 1.25],
                          scaleY: [0.2, 1.25],
                          transition: {
                            delay: i * STAGGER + FALL * LAND_AT,
                            duration: 0.8,
                            ease: "easeOut",
                          },
                        }
                      : { opacity: 0 }
                  }
                />
              </div>
            )}

            {/* THE BRICK */}
            <motion.div
              className="bf-brick-slot"
              style={{
                left: `calc(50% + ${px(b.dx)})`,
                bottom: px(b.bottom),
                width: px(b.w),
                height: px(b.h),
                marginLeft: `calc(${px(b.w)} / -2)`,
                transformOrigin: "50% 100%",
                transformStyle: "preserve-3d",
              }}
              initial={
                reduced
                  ? false
                  : { y: FALL_OFFSET(i), rotateX: -58, rotateZ: b.rot, scaleY: 1, scaleX: 1 }
              }
              animate={
                reduced
                  ? { y: 0, rotateX: 0, rotateZ: 0 }
                  : building
                  ? builds[i]
                  : { y: FALL_OFFSET(i), rotateX: -58, rotateZ: b.rot, transition: { duration: 0 } }
              }
            >
              <motion.div
                className={`bf-b3d bf-b3d--${b.kind}`}
                style={{ "--d": b.logo ? px(60) : px(84), "--delay": `${(i * 0.7).toFixed(1)}s` }}
                animate={
                  phase === "hold" && !reduced
                    ? {
                        y: [0, -3, 0],
                        transition: {
                          duration: 3 + i * 0.3,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: i * 0.15,
                        },
                      }
                    : { y: 0 }
                }
              >
                {b.logo ? (
                  <>
                    {LOGO_IDX.slice(1).reverse().map((k) => (
                      <svg
                        key={k}
                        className="bf-logo-layer"
                        viewBox="0 0 100 110"
                        aria-hidden="true"
                        style={{
                          transform: `translateZ(calc(var(--d) * ${(0.5 - k / (LOGO_LAYERS - 1)).toFixed(3)}))`,
                          color: `hsl(0 0% ${Math.round(36 - (k / (LOGO_LAYERS - 1)) * 24)}%)`,
                        }}
                      >
                        <LogoMark fill="currentColor" stroke="currentColor" />
                      </svg>
                    ))}
                    <svg
                      className="bf-logo-layer bf-logo-front"
                      viewBox="0 0 100 110"
                      aria-hidden="true"
                      style={{ transform: "translateZ(calc(var(--d) * 0.5))" }}
                    >
                      <LogoMark fill="#FF2D00" stroke="#FF2D00" />
                    </svg>
                  </>
                ) : (
                  <>
                <i className="bf-face bf-face--back" />
                <i className="bf-face bf-face--top" />
                <i className="bf-face bf-face--left" />
                <i className="bf-face bf-face--right" />
                <div className={`bf-brick bf-brick--${b.kind}`} style={{ fontSize: px(b.font) }}>
                  <span className="bf-brick-word">{b.word}</span>
                </div>
                  </>
                )}
              </motion.div>
            </motion.div>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

const brickStyles = `
.bf-brick-stage {
  position: relative;
  width: min(520px, 100%);
  height: calc(780px * var(--s));
  margin: 0 auto;
  overflow: hidden;
  background: transparent;
  user-select: none;
  perspective: 1100px;
  perspective-origin: 50% 40%;
}

.bf-brick-world {
  position: absolute;
  inset: 0;
  transform-style: preserve-3d;
  transform-origin: 50% 85%;
  transform: rotateX(-16deg) rotateY(-10deg);
}

.bf-brick-ground {
  position: absolute;
  left: 4%;
  right: 4%;
  height: 2px;
  background: linear-gradient(90deg, transparent, rgba(255, 24, 1, 0.9), transparent);
  border-radius: 2px;
}

.bf-brick-ground-glow {
  display: none;
  position: absolute;
  left: 8%;
  right: 8%;
  height: calc(26px * var(--s));
  background: radial-gradient(ellipse at 50% 50%, rgba(255, 24, 1, 0.55) 0%, transparent 70%);
  filter: blur(6px);
  pointer-events: none;
}

.bf-brick-slot {
  position: absolute;
  will-change: transform;
  transform-style: preserve-3d;
}

.bf-b3d {
  position: absolute;
  inset: 0;
  transform-style: preserve-3d;
}

.bf-b3d .bf-brick { transform: translateZ(calc(var(--d) / 2)); }

.bf-face {
  position: absolute;
  display: block;
  pointer-events: none;
  backface-visibility: hidden;
}
.bf-face--top {
  left: 0; top: 0; width: 100%; height: var(--d);
  transform-origin: 50% 0;
  transform: translateZ(calc(var(--d) / 2)) rotateX(-90deg);
  border-radius: calc(9px * var(--s)) calc(9px * var(--s)) 0 0;
  background-image:
    repeating-linear-gradient(90deg, rgba(0,0,0,0.14) 0 2px, transparent 2px calc(26px * var(--s))),
    linear-gradient(180deg, var(--top-a), var(--top-b));
}
.bf-face--right {
  left: 100%; top: 0; width: var(--d); height: 100%;
  transform-origin: 0 50%;
  transform: translateZ(calc(var(--d) / 2)) rotateY(90deg);
  background-image:
    repeating-linear-gradient(0deg, rgba(0,0,0,0.18) 0 2px, transparent 2px calc(14px * var(--s))),
    linear-gradient(90deg, var(--side-a), var(--side-b));
}
.bf-face--left {
  right: 100%; top: 0; width: var(--d); height: 100%;
  transform-origin: 100% 50%;
  transform: translateZ(calc(var(--d) / 2)) rotateY(-90deg);
  background-image:
    repeating-linear-gradient(0deg, rgba(0,0,0,0.18) 0 2px, transparent 2px calc(14px * var(--s))),
    linear-gradient(270deg, var(--side-a), var(--side-b));
}
.bf-face--back {
  left: 0; top: 0; width: 100%; height: 100%;
  transform: translateZ(calc(var(--d) / -2)) rotateY(180deg);
  background: var(--side-b);
}

/* grey tops, sides and backs */
.bf-b3d--red   { --top-a: #c8c8d0; --top-b: #8e8e98; --side-a: #9a9aa4; --side-b: #5c5c66; }
.bf-b3d--white { --top-a: #e2e2e8; --top-b: #b0b0ba; --side-a: #b4b4bc; --side-b: #75757f; }
.bf-b3d--glass { --top-a: #b4b4be; --top-b: #7a7a86; --side-a: #7e7e88; --side-b: #4a4a54; }
.bf-b3d--crown { --top-a: #c0c0ca; --top-b: #84848e; --side-a: #8a8a94; --side-b: #52525c; }

.bf-brick {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: calc(9px * var(--s));
  font-family: "Outfit", sans-serif;
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  line-height: 1;
  cursor: default;
  overflow: hidden;
  background-image:
    repeating-linear-gradient(0deg, rgba(0, 0, 0, 0.16) 0 1px, transparent 1px calc(21px * var(--s))),
    repeating-linear-gradient(90deg, rgba(0, 0, 0, 0.12) 0 1px, transparent 1px calc(48px * var(--s)));
  box-shadow: 0 calc(10px * var(--s)) calc(22px * var(--s)) rgba(0, 0, 0, 0.55);
}

/* rivets in the four corners */
.bf-brick::before {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    radial-gradient(circle at calc(11px * var(--s)) calc(11px * var(--s)), rgba(255, 255, 255, 0.55) 0 calc(2.4px * var(--s)), transparent calc(3.2px * var(--s))),
    radial-gradient(circle at calc(100% - 11px * var(--s)) calc(11px * var(--s)), rgba(255, 255, 255, 0.55) 0 calc(2.4px * var(--s)), transparent calc(3.2px * var(--s))),
    radial-gradient(circle at calc(11px * var(--s)) calc(100% - 11px * var(--s)), rgba(255, 255, 255, 0.4) 0 calc(2.4px * var(--s)), transparent calc(3.2px * var(--s))),
    radial-gradient(circle at calc(100% - 11px * var(--s)) calc(100% - 11px * var(--s)), rgba(255, 255, 255, 0.4) 0 calc(2.4px * var(--s)), transparent calc(3.2px * var(--s)));
}

/* diagonal shine that sweeps across each front face (transform only, cheap) */
.bf-brick::after {
  content: "";
  position: absolute;
  top: -20%; bottom: -20%;
  width: 34%;
  left: 0;
  pointer-events: none;
  background: linear-gradient(100deg, transparent, rgba(255,255,255,0.55), transparent);
  transform: translateX(-150%) skewX(-18deg);
  will-change: transform;
  display: none;
}
@keyframes bfBrickShine {
  0%, 55% { transform: translateX(-150%) skewX(-18deg); opacity: 0; }
  60% { opacity: 1; }
  85%, 100% { transform: translateX(420%) skewX(-18deg); opacity: 0; }
}

.bf-brick-word {
  position: relative;
  z-index: 1;
}

.bf-brick--red {
  color: #ffffff;
  background-color: #ff1801;
  text-shadow: none;
  box-shadow: 0 calc(10px * var(--s)) calc(22px * var(--s)) rgba(0, 0, 0, 0.55);
}

.bf-brick--glass {
  color: #ffffff;
  background-color: rgba(18, 18, 24, 0.92);
  border: 1px solid rgba(255, 24, 1, 0.65);
}

.bf-brick--white {
  color: #0a0a0c;
  background-color: #ffffff;
  text-shadow: none;
}

.bf-brick--white::before {
  filter: invert(1);
  opacity: 0.4;
}

.bf-brick--crown {
  color: #ffffff;
  background-color: #0b0b0e;
  border: 2px solid #ff1801;
  text-shadow: none;
  box-shadow: 0 calc(10px * var(--s)) calc(22px * var(--s)) rgba(0, 0, 0, 0.55);
}

.bf-logo-layer {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  pointer-events: none;
}

.bf-brick-dust {
  position: absolute;
  margin-left: 0;
  height: 0;
  transform: translateX(-50%);
  pointer-events: none;
  z-index: 3;
}

.bf-brick-dust-dot {
  position: absolute;
  bottom: 0;
  width: calc(7px * var(--s));
  height: calc(7px * var(--s));
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 255, 255, 0.85), rgba(255, 120, 90, 0.35) 70%, transparent);
}

.bf-brick-ember {
  position: absolute;
  bottom: 6%;
  border-radius: 50%;
  background: radial-gradient(circle, #fff, #ff6a3d 60%, transparent);
  opacity: 0;
  pointer-events: none;
  display: none;
  animation: bfEmber linear infinite;
}
@keyframes bfEmber {
  0% { transform: translate(0, 0); opacity: 0; }
  15% { opacity: 0.9; }
  100% { transform: translate(var(--dr), calc(-420px * var(--s))); opacity: 0; }
}

.bf-brick-spark {
  position: absolute;
  bottom: 0;
  width: 3px;
  height: calc(10px * var(--s));
  border-radius: 2px;
  background: linear-gradient(#fff, #ff8a3d);
}

.bf-brick-ring {
  position: absolute;
  left: 0; right: 0; bottom: calc(-6px * var(--s));
  height: calc(20px * var(--s));
  border-radius: 50%;
  border: 2px solid rgba(255, 70, 40, 0.9);
}

@media (prefers-reduced-motion: reduce) {
  .bf-brick::after, .bf-brick-ember { animation: none; opacity: 0; }
}
`;
