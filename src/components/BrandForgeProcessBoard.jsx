"use client";

import { getStorageUrl } from "../utils/storageAsset";
import React, { useRef, useEffect } from "react";
import { motion, useScroll, useMotionValueEvent, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Compass, Layers, Sparkles, Gauge, BarChart3 } from "lucide-react";

/* ─── BrandForge particle colours ─── */
const PARTICLE_COLORS = [
  { r: 255, g: 24,  b: 1   },
  { r: 255, g: 120, b: 100 },
  { r: 255, g: 255, b: 255 },
  { r: 191, g: 52,  b: 43  },
];

const STEPS = [
  {
    number: "01",
    eyebrow: "DISCOVERY",
    title: "Discovery & Deep Dive",
    description:
      "We start by listening. We dig into your goals, your audience, your competition, and where you stand online right now — so we know exactly what we're working with.",
    tags: ["Audience Research", "Competitor Audit"],
    icon: Compass,
    accent: "red",
  },
  {
    number: "02",
    eyebrow: "BLUEPRINT",
    title: "Strategy & Blueprinting",
    description:
      "No templates. We build a data-backed digital marketing plan across SEO, paid ads, content, and social, mapped to your actual ROI targets and timeline.",
    tags: ["Channel Architecture", "ROI Roadmap"],
    icon: Layers,
    accent: "dark",
  },
  {
    number: "03",
    eyebrow: "PRODUCTION",
    title: "Creative Execution & Launch",
    description:
      "Our designers, writers, and media buyers turn the plan into high-converting campaigns and creative, then ship it live across every platform that matters.",
    tags: ["Ad Creative", "Full-Funnel Launch"],
    icon: Sparkles,
    accent: "red",
  },
  {
    number: "04",
    eyebrow: "PERFORMANCE",
    title: "Optimization & Scaling",
    description:
      "We watch the live numbers, run A/B tests, and tune bids and messaging to bring acquisition costs down and ROAS up.",
    tags: ["A/B Experimentation", "ROAS Scaling"],
    icon: Gauge,
    accent: "dark",
  },
  {
    number: "05",
    eyebrow: "ANALYTICS",
    title: "Growth & Reporting",
    description:
      "You always know where things stand. Clear reports and regular reviews keep you on top of wins, insights, and what's next.",
    tags: ["Live Dashboards", "Executive Reviews"],
    icon: BarChart3,
    accent: "red",
  },
];

const DESKTOP_PLACEMENTS = [
  { left: "0%",   top: "0px"   },
  { right: "0%",  top: "210px" },
  { left: "0%",   top: "490px" },
  { right: "0%",  top: "710px" },
  { left: "0%",   top: "980px" },
];

const BOARD_HEIGHT = 1380;

const ROUTE =
  "M 250 100 C 480 100, 550 300, 750 300" +
  " C 920 300, 480 520, 250 600" +
  " C 80 680, 580 870, 780 870" +
  " C 960 870, 430 1060, 220 1120";

/* ─── Particle Canvas ─── */
function ParticleCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let particles = [];
    let W = 0, H = 0, dpr = 1;
    const mouse = { x: null, y: null, radius: 160 };

    class Particle {
      constructor(x, y, vx, vy, size, color) {
        Object.assign(this, { x, y, vx, vy, size, color });
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        const g = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size * 4);
        const { r, g: gv, b } = this.color;
        g.addColorStop(0,    `rgba(${r},${gv},${b},1)`);
        g.addColorStop(0.35, `rgba(${r},${gv},${b},0.7)`);
        g.addColorStop(1,    `rgba(${r},${gv},${b},0)`);
        ctx.fillStyle = g;
        ctx.fill();
      }
      update() {
        if (this.x >= W || this.x <= 0) this.vx *= -1;
        if (this.y >= H || this.y <= 0) this.vy *= -1;
        if (mouse.x !== null) {
          const dx = mouse.x - this.x, dy = mouse.y - this.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist > 0 && dist < mouse.radius) {
            const f = (mouse.radius - dist) / mouse.radius;
            this.x -= (dx / dist) * f * 4;
            this.y -= (dy / dist) * f * 4;
          }
        }
        this.x += this.vx;
        this.y += this.vy;
        this.draw();
      }
    }

    const spawn = () => {
      particles = [];
      const count = Math.min(70, Math.max(25, Math.floor((W * H) / 20000)));
      for (let i = 0; i < count; i++) {
        particles.push(new Particle(
          Math.random() * W, Math.random() * H,
          Math.random() * 0.4 - 0.2, Math.random() * 0.4 - 0.2,
          Math.random() * 1.6 + 0.8,
          PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)],
        ));
      }
    };

    const resize = () => {
      canvas.style.width  = "";
      canvas.style.height = "";
      const parent = canvas.parentElement;
      W = parent.offsetWidth;
      H = parent.offsetHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width  = W * dpr;
      canvas.height = H * dpr;
      canvas.style.width  = `${W}px`;
      canvas.style.height = `${H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      spawn();
    };

    const connect = () => {
      const maxD = 110, maxD2 = maxD * maxD;
      ctx.lineWidth = 0.75;
      for (let a = 0; a < particles.length; a++) {
        for (let b = a + 1; b < particles.length; b++) {
          const dx = particles[a].x - particles[b].x;
          const dy = particles[a].y - particles[b].y;
          const d2 = dx * dx + dy * dy;
          if (d2 > maxD2) continue;
          const op = (0.32 * (1 - d2 / maxD2)).toFixed(2);
          ctx.beginPath();
          ctx.moveTo(particles[a].x, particles[a].y);
          ctx.lineTo(particles[b].x, particles[b].y);
          ctx.strokeStyle = `rgba(255, 24, 1, ${op})`;
          ctx.stroke();
        }
      }
    };

    let isPaused = false;
    const animate = () => {
      if (isPaused) return;
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = "#000000";
      ctx.fillRect(0, 0, W, H);
      particles.forEach(p => p.update());
      connect();
      animId = requestAnimationFrame(animate);
    };

    const parent = canvas.parentElement;
    const onMove = (e) => {
      if (isPaused || !parent) return;
      const rect = parent.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const onLeave = () => { mouse.x = null; mouse.y = null; };

    resize();
    const layoutTimer = setTimeout(resize, 300);
    let io;
    if (typeof IntersectionObserver !== "undefined" && parent) {
      io = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          if (isPaused) {
            isPaused = false;
            animId = requestAnimationFrame(animate);
          }
        } else {
          isPaused = true;
          cancelAnimationFrame(animId);
        }
      }, { threshold: 0.05 });
      io.observe(parent);
    }
    animate();

    const ro = new ResizeObserver(() => {
      resize();
    });
    if (parent) {
      ro.observe(parent);
      parent.addEventListener("mousemove", onMove, { passive: true });
      parent.addEventListener("mouseleave", onLeave, { passive: true });
    }

    return () => {
      if (io) io.disconnect();
      cancelAnimationFrame(animId);
      clearTimeout(layoutTimer);
      ro.disconnect();
      if (parent) {
        parent.removeEventListener("mousemove", onMove);
        parent.removeEventListener("mouseleave", onLeave);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "absolute", inset: 0,
        width: "100%", height: "100%",
        zIndex: 0, display: "block",
      }}
    />
  );
}

const PC_CSS = `
.pc-card {
  position: relative;
  background: #000000;
  border: 1px solid rgba(255,255,255,0.12);
  border-radius: 18px;
  padding: 26px 26px 22px;
  overflow: hidden;
  transition: border-color 0.35s ease, transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
}
.pc-card:hover { border-color: rgba(255,43,0,0.6); transform: translateY(-5px); }

/* red line that sweeps along the bottom edge on hover */
.pc-sweep {
  position: absolute;
  left: 0; right: 0; bottom: 0;
  height: 3px;
  background: #FF2B00;
  transform: scaleX(0);
  transform-origin: 0 50%;
  transition: transform 0.55s cubic-bezier(0.16, 1, 0.3, 1);
}
.pc-card:hover .pc-sweep { transform: scaleX(1); }

.pc-icon {
  width: 46px; height: 46px;
  border-radius: 50%;
  border: 1px solid rgba(255,255,255,0.18);
  display: grid; place-items: center;
  color: #fff;
  transition: background 0.3s ease, border-color 0.3s ease;
}
.pc-card:hover .pc-icon { background: #FF2B00; border-color: #FF2B00; }

/* progress segments: current stage has a light running through it */
.pc-seg { position: relative; flex: 1; height: 3px; border-radius: 2px; background: rgba(255,255,255,0.12); overflow: hidden; }
.pc-run {
  position: absolute; top: 0; bottom: 0; left: 0; width: 40%;
  background: linear-gradient(90deg, transparent, #ffffff, transparent);
  animation: pcRun 1.9s ease-in-out infinite;
}
@keyframes pcRun { from { transform: translateX(-100%); } to { transform: translateX(260%); } }

.pc-pill {
  display: inline-block;
  padding: 6px 14px;
  border-radius: 999px;
  border: 1px solid rgba(255,255,255,0.18);
  font-family: "Plus Jakarta Sans", sans-serif;
  font-size: 0.74rem;
  font-weight: 700;
  color: rgba(255,255,255,0.85);
  transition: border-color 0.25s ease, color 0.25s ease, transform 0.25s ease;
}
.pc-pill:hover { border-color: #FF2B00; color: #FF2B00; transform: translateY(-2px); }

@media (prefers-reduced-motion: reduce) { .pc-run { animation: none; } }
`;

/* ─── Process Card: simple, clean, black ─── */
function ProcessCard({ step, index, placement, isMobile }) {
  const Icon = step.icon;
  const fromLeft = index % 2 === 0;

  const cardStyle = isMobile
    ? { position: "relative", width: "100%", marginBottom: 24 }
    : { position: "absolute", width: 390, ...placement, zIndex: 10 };

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.09, delayChildren: 0.2 + index * 0.05 } },
  };
  const item = {
    hidden: { opacity: 0, y: 18 },
    show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <motion.article
      style={cardStyle}
      initial={{ opacity: 0, x: isMobile ? 0 : fromLeft ? -60 : 60, y: 30 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: false, amount: 0.25 }}
      transition={{ duration: 0.8, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
    >
      {index === 0 && <style>{PC_CSS}</style>}
      <motion.div
        className="pc-card"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.3 }}
      >
        {/* number + icon */}
        <motion.div variants={item} style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
            <span style={{ fontFamily: '"Outfit", sans-serif', fontSize: "3rem", fontWeight: 900, lineHeight: 1, letterSpacing: "-0.04em", color: "#FFFFFF" }}>
              {step.number}
            </span>
            <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: "0.72rem", fontWeight: 700, color: "rgba(255,255,255,0.4)" }}>
              / 05
            </span>
          </div>
          <span className="pc-icon">
            {Icon && (
              <motion.span
                style={{ display: "inline-flex" }}
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut", delay: index * 0.4 }}
              >
                <Icon size={19} strokeWidth={2} />
              </motion.span>
            )}
          </span>
        </motion.div>

        {/* stage progress */}
        <motion.div variants={item} style={{ display: "flex", gap: 6, margin: "20px 0 22px" }}>
          {STEPS.map((_, pIdx) => (
            <span key={pIdx} className="pc-seg">
              {pIdx <= index && (
                <motion.span
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: false, amount: 0.3 }}
                  transition={{ duration: 0.45, delay: 0.45 + pIdx * 0.1, ease: "easeOut" }}
                  style={{ position: "absolute", inset: 0, transformOrigin: "0 50%", background: "#FF2B00" }}
                />
              )}
              {pIdx === index && <span className="pc-run" aria-hidden="true" />}
            </span>
          ))}
        </motion.div>

        <motion.span
          variants={item}
          style={{ display: "block", fontFamily: '"JetBrains Mono", monospace', fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "#FF2B00", marginBottom: 8 }}
        >
          {step.eyebrow}
        </motion.span>

        <motion.h3
          variants={item}
          style={{ margin: 0, fontFamily: '"Outfit", sans-serif', fontSize: "1.4rem", fontWeight: 800, lineHeight: 1.15, color: "#FFFFFF" }}
        >
          {step.title}
        </motion.h3>

        <motion.p
          variants={item}
          style={{ margin: "12px 0 0", fontFamily: '"Plus Jakarta Sans", sans-serif', fontSize: "0.86rem", fontWeight: 500, lineHeight: 1.6, color: "rgba(255,255,255,0.68)" }}
        >
          {step.description}
        </motion.p>

        <motion.div variants={item} style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 18 }}>
          {step.tags.map((tag) => (
            <span key={tag} className="pc-pill">{tag}</span>
          ))}
        </motion.div>

        <span className="pc-sweep" aria-hidden="true" />
      </motion.div>
    </motion.article>
  );
}

/* ─── Main Export ─── */
export default function BrandForgeProcessBoard() {
  const [isMobile, setIsMobile] = React.useState(false);

  const sectionRef     = useRef(null);
  const pathRef        = useRef(null);
  const rocketRef      = useRef(null);
  const boardRef       = useRef(null);
  const flameRef       = useRef(null);
  const scrollStopTimer = useRef(null);

  React.useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    const path   = pathRef.current;
    const rocket = rocketRef.current;
    const board  = boardRef.current;
    if (!path || !rocket || !board) return;

    const total = path.getTotalLength();
    const dist  = Math.max(0, Math.min(1, progress)) * total;
    const pt    = path.getPointAtLength(dist);

    const eps   = 8;
    const p1    = path.getPointAtLength(Math.max(0, dist - eps));
    const p2    = path.getPointAtLength(Math.min(total, dist + eps));
    const angle = Math.atan2(p2.y - p1.y, p2.x - p1.x) * (180 / Math.PI);

    const scaleX = board.offsetWidth  / 1000;
    const scaleY = board.offsetHeight / BOARD_HEIGHT;

    rocket.style.transform = `translate(${pt.x * scaleX - 85}px, ${pt.y * scaleY - 75}px) rotate(${angle}deg)`;

    // Show flame while scrolling, hide shortly after scroll stops
    if (flameRef.current) flameRef.current.style.opacity = "1";
    clearTimeout(scrollStopTimer.current);
    scrollStopTimer.current = setTimeout(() => {
      if (flameRef.current) flameRef.current.style.opacity = "0";
    }, 100);
  });

  return (
    <section ref={sectionRef} style={{
      background: "#000000",
      width: "100%",
      padding: isMobile ? "80px 20px" : "100px 40px 140px",
      position: "relative",
      overflow: "hidden",
    }}>
      <ParticleCanvas />

      <div style={{ position: "relative", zIndex: 2, maxWidth: 1100, margin: "0 auto" }}>

        <motion.div
          style={{ textAlign: "center", marginBottom: isMobile ? 48 : 80 }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.5 }}
          transition={{ duration: 0.8 }}
        >
          <span style={{
            display: "inline-block",
            fontFamily: '"JetBrains Mono", monospace',
            fontSize: "0.75rem",
            fontWeight: 700,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "#FF1801",
            marginBottom: 12,
          }}>
            OUR METHODOLOGY · 5-STEP WORKFLOW
          </span>

          <h2 style={{
            fontFamily: '"Outfit", sans-serif',
            fontSize: "clamp(2.4rem, 5vw, 4.2rem)",
            fontWeight: 900,
            lineHeight: 1.0,
            letterSpacing: "-0.035em",
            textTransform: "uppercase",
            color: "#FFFFFF",
            margin: "0 0 18px",
          }}>
            How We Work at{" "}
            <span style={{ color: "#FF1801" }}>BrandForge</span>
          </h2>

          <p style={{
            fontFamily: '"Plus Jakarta Sans", sans-serif',
            fontSize: "clamp(0.95rem, 1.15vw, 1.08rem)",
            fontWeight: 500,
            color: "rgba(255,255,255,0.62)",
            lineHeight: 1.65,
            maxWidth: 560,
            margin: "0 auto",
          }}>
            Real digital marketing growth isn&apos;t luck. It comes from a tested process that turns your vision into results you can measure.
          </p>
        </motion.div>

        {isMobile ? (
          <div>
            {STEPS.map((step, i) => (
              <ProcessCard key={i} step={step} index={i} placement={null} isMobile={true} />
            ))}
          </div>
        ) : (
          <div ref={boardRef} style={{ position: "relative", height: BOARD_HEIGHT, width: "100%" }}>

            <svg
              aria-hidden="true"
              style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 5 }}
              viewBox={`0 0 1000 ${BOARD_HEIGHT}`}
              preserveAspectRatio="none"
            >
              <motion.path
                ref={pathRef}
                d={ROUTE}
                fill="none"
                stroke="rgba(255, 24, 1,0.35)"
                strokeWidth="2"
                strokeDasharray="10 8"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                initial={{ strokeDashoffset: 0 }}
                animate={{ strokeDashoffset: -180 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              />
            </svg>

            <div
              ref={rocketRef}
              style={{
                position: "absolute", top: 0, left: 0,
                width: 170, height: 150,
                zIndex: 4, pointerEvents: "none",
                willChange: "transform",
                transformOrigin: "center center",
              }}
            >
              {/* Animated exhaust flame — shown only while scrolling */}
              <div
                ref={flameRef}
                style={{
                  position: "absolute",
                  left: 0, top: 0, width: "100%", height: "100%",
                  opacity: 0,
                  transition: "opacity 1.2s ease-out",
                  pointerEvents: "none",
                }}
              >
                {/* Outer glow */}
                <motion.div
                  style={{
                    position: "absolute",
                    left: -8, top: 63,
                    width: 62, height: 30,
                    borderRadius: "50%",
                    background: "radial-gradient(ellipse at 88% 50%, rgba(255,220,80,0.95) 0%, rgba(255,100,10,0.7) 50%, transparent 85%)",
                    filter: "blur(5px)",
                    transformOrigin: "right center",
                  }}
                  animate={{ scaleX: [1,1.45,0.82,1.3,1], scaleY: [1,0.78,1.18,0.85,1], opacity: [0.9,1,0.72,0.95,0.9] }}
                  transition={{ duration: 0.22, repeat: Infinity, ease: "easeInOut" }}
                />
                {/* Mid flame */}
                <motion.div
                  style={{
                    position: "absolute",
                    left: 8, top: 72,
                    width: 40, height: 16,
                    borderRadius: "50%",
                    background: "radial-gradient(ellipse at 85% 50%, rgba(255,255,180,1) 0%, rgba(255,160,20,0.9) 45%, transparent 90%)",
                    filter: "blur(2.5px)",
                    transformOrigin: "right center",
                  }}
                  animate={{ scaleX: [1,1.35,0.88,1.2,1], scaleY: [1,0.82,1.15,0.88,1] }}
                  transition={{ duration: 0.18, repeat: Infinity, ease: "easeInOut", delay: 0.04 }}
                />
                {/* Bright core */}
                <motion.div
                  style={{
                    position: "absolute",
                    left: 22, top: 78,
                    width: 20, height: 8,
                    borderRadius: "50%",
                    background: "radial-gradient(ellipse at 80% 50%, rgba(255,255,255,1) 0%, rgba(255,230,120,0.9) 60%, transparent 100%)",
                    filter: "blur(1px)",
                    transformOrigin: "right center",
                  }}
                  animate={{ scaleX: [1,1.25,0.9,1.1,1], opacity: [1,0.85,1,0.9,1] }}
                  transition={{ duration: 0.14, repeat: Infinity, ease: "easeInOut", delay: 0.07 }}
                />
              </div>

              <img
                src={getStorageUrl("/rocket.png")}
                alt="rocket"
                loading="lazy"
                decoding="async"
                style={{ width: "100%", height: "100%", objectFit: "contain", position: "relative", zIndex: 1 }}
              />
            </div>

            {STEPS.map((step, i) => (
              <ProcessCard
                key={i}
                step={step}
                index={i}
                placement={DESKTOP_PLACEMENTS[i]}
                isMobile={false}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
