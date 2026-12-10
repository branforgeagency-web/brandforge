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

// one mascot per step (transparent PNGs in /public/process-characters)
const CHARACTERS = [
  { src: "/process-characters/step1-discovery.png", alt: "Explorer with a magnifying glass for Discovery" },
  { src: "/process-characters/step2-strategy.png", alt: "Strategist with a blueprint for Strategy" },
  { src: "/process-characters/step3-launch.png", alt: "Marketer pointing at a launching rocket" },
  { src: "/process-characters/step4-optimize.png", alt: "Specialist tuning campaign dials for Optimization" },
  { src: "/process-characters/step5-analytics.png", alt: "Analyst presenting growth charts for Reporting" },
];

const DESKTOP_PLACEMENTS = [
  { left: "0%",   top: "0px"    },
  { right: "0%",  top: "310px"  },
  { left: "0%",   top: "620px"  },
  { right: "0%",  top: "930px"  },
  { left: "0%",   top: "1240px" },
];

const BOARD_HEIGHT = 1620;

const ROUTE =
  "M 250 130 C 500 130, 520 470, 750 470" +
  " C 980 470, 480 780, 250 780" +
  " C 20 780, 500 1090, 750 1090" +
  " C 980 1090, 480 1400, 250 1400";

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

const PI_CSS = `
.pi { display: grid; grid-template-columns: clamp(100px, 12.5vw, 142px) 1fr; column-gap: 18px; align-items: center; }

.pi-stage { position: relative; display: grid; place-items: end center; height: clamp(185px, 19vw, 240px); }
.pi-halo { position: absolute; left: 50%; bottom: 8%; width: 130%; aspect-ratio: 1; transform: translateX(-50%); border-radius: 50%; background: radial-gradient(circle, rgba(255,43,0,0.4), rgba(255,43,0,0.1) 45%, transparent 70%); filter: blur(6px); }
.pi-ring { position: absolute; left: 50%; bottom: 14%; width: 112%; aspect-ratio: 1; border-radius: 50%; border: 1.5px dashed rgba(255,255,255,0.2); animation: piSpin 26s linear infinite; }
.pi-ring::before { content: ""; position: absolute; top: -5px; left: 50%; margin-left: -5px; width: 10px; height: 10px; border-radius: 50%; background: #FF2B00; box-shadow: 0 0 12px 3px rgba(255,43,0,0.8); }
@keyframes piSpin { from { transform: translateX(-50%) rotate(0); } to { transform: translateX(-50%) rotate(360deg); } }
.pi-floor { position: absolute; left: 50%; bottom: 0; width: 80%; height: 14px; transform: translateX(-50%); border-radius: 50%; background: radial-gradient(ellipse, rgba(0,0,0,0.75), transparent 70%); border-bottom: 1px solid rgba(255,43,0,0.35); }
.pi-char { position: relative; z-index: 2; height: 100%; width: auto; max-width: 100%; object-fit: contain; object-position: bottom; filter: drop-shadow(0 18px 22px rgba(0,0,0,0.6)); animation: piFloat 5s ease-in-out infinite; user-select: none; pointer-events: none; transition: transform 0.5s cubic-bezier(0.16,1,0.3,1); }
.pi:hover .pi-char { transform: scale(1.05) rotate(-1.5deg); }
@keyframes piFloat { 0%,100% { translate: 0 0; } 50% { translate: 0 -8px; } }
.pi-chip { position: absolute; z-index: 3; top: 2%; right: -6%; display: grid; place-items: center; width: 40px; height: 40px; border-radius: 50%; background: #FF2B00; color: #fff; box-shadow: 0 10px 22px rgba(255,43,0,0.45); animation: piBob 3.4s ease-in-out infinite; }
@keyframes piBob { 0%,100% { transform: translateY(0) rotate(-6deg); } 50% { transform: translateY(-7px) rotate(6deg); } }

.pi-copy { position: relative; min-width: 0; }
.pi-bignum { position: absolute; right: -4px; top: 50%; transform: translateY(-50%); font-family: "Outfit", sans-serif; font-weight: 900; font-size: clamp(7rem, 12vw, 11rem); line-height: 0.8; letter-spacing: -0.06em; color: transparent; -webkit-text-stroke: 1.5px rgba(255,255,255,0.09); pointer-events: none; user-select: none; z-index: 0; }
.pi-copy > *:not(.pi-bignum) { position: relative; z-index: 1; }
.pi-eyebrow { display: inline-flex; align-items: center; gap: 10px; font-family: "JetBrains Mono", monospace; font-size: 0.68rem; font-weight: 700; letter-spacing: 0.18em; text-transform: uppercase; color: #FF2B00; }
.pi-eyebrow i { display: inline-block; width: 24px; height: 2px; background: #FF2B00; transform-origin: left; }
.pi-title { margin: 10px 0 0; font-family: "Outfit", sans-serif; font-weight: 900; text-transform: uppercase; letter-spacing: -0.03em; line-height: 1.04; font-size: clamp(1.35rem, 2.1vw, 1.85rem); color: #fff; }
.pi-title em { font-style: normal; color: transparent; -webkit-text-stroke: 1.3px #fff; }
.pi-desc { margin: 12px 0 0; font-family: "Plus Jakarta Sans", sans-serif; font-size: 0.86rem; font-weight: 500; line-height: 1.62; color: rgba(255,255,255,0.7); }
.pi-tags { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 16px; }
.pi-tag { padding: 6px 13px; border-radius: 999px; border: 1px solid rgba(255,255,255,0.2); font-family: "Plus Jakarta Sans", sans-serif; font-size: 0.72rem; font-weight: 700; color: rgba(255,255,255,0.88); transition: background 0.25s ease, border-color 0.25s ease, transform 0.25s ease; }
.pi-tag:hover { background: #FF2B00; border-color: #FF2B00; transform: translateY(-2px); }
.pi-meter { display: flex; gap: 5px; margin-top: 16px; max-width: 240px; }
.pi-meter span { flex: 1; height: 3px; border-radius: 2px; background: rgba(255,255,255,0.12); overflow: hidden; position: relative; }
.pi-meter span b { position: absolute; inset: 0; background: #FF2B00; transform-origin: left; }

@media (max-width: 767px) {
  .pi { grid-template-columns: 88px 1fr; column-gap: 12px; margin-bottom: 40px; }
  .pi-stage { height: 145px; }
  .pi-chip { width: 28px; height: 28px; top: 0; right: -4px; }
  .pi-chip svg { width: 14px; height: 14px; }
  .pi-bignum { font-size: 5.5rem; top: 24%; right: -6px; }
  .pi-title { font-size: 1.2rem; margin-top: 8px; }
  .pi-desc { font-size: 0.78rem; line-height: 1.5; margin-top: 8px; }
  .pi-tags { gap: 6px; margin-top: 10px; }
  .pi-tag { padding: 4px 9px; font-size: 0.64rem; }
  .pi-eyebrow { font-size: 0.58rem; letter-spacing: 0.14em; }
  .pi-eyebrow i { width: 14px; }
  .pi-meter { margin-top: 12px; }
}
@media (prefers-reduced-motion: reduce) { .pi-char, .pi-ring, .pi-chip { animation: none; } }
`;

/* ─── Process item: mascot on the left, open copy on the right (no card box), placed zig-zag ─── */
function ProcessCard({ step, index, placement, isMobile }) {
  const Icon = step.icon;
  const ch = CHARACTERS[index];
  const fromLeft = index % 2 === 0;

  const wrapStyle = isMobile
    ? { position: "relative", width: "100%" }
    : { position: "absolute", width: "min(520px, 49%)", ...placement, zIndex: 10 };

  const group = { hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.2 + index * 0.03 } } };
  const up = { hidden: { opacity: 0, y: 22 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } } };
  const words = step.title.split(" ");

  return (
    <motion.article
      style={wrapStyle}
      initial={{ opacity: 0, x: isMobile ? 0 : fromLeft ? -60 : 60, y: 30 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: false, amount: 0.25 }}
      transition={{ duration: 0.8, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
    >
      {index === 0 && <style>{PI_CSS}</style>}
      <motion.div className="pi" variants={group} initial="hidden" whileInView="show" viewport={{ once: false, amount: 0.3 }}>
        <motion.div
          className="pi-stage"
          variants={{
            hidden: { opacity: 0, scale: 0.88, y: 20 },
            show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] } },
          }}
        >
          <span className="pi-floor" aria-hidden="true" />
          {ch && <img className="pi-char" src={ch.src} alt={ch.alt} loading="lazy" decoding="async" draggable={false} />}
          <span className="pi-chip" aria-hidden="true">{Icon && <Icon size={18} strokeWidth={2.2} />}</span>
        </motion.div>

        <div className="pi-copy">
          <span className="pi-bignum" aria-hidden="true">{step.number}</span>

          <motion.span variants={up} className="pi-eyebrow">
            <motion.i variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.6, delay: 0.3 } } }} />
            STEP {step.number} · {step.eyebrow}
          </motion.span>

          <motion.h3 variants={up} className="pi-title">
            {words.map((w, wi) => (
              <React.Fragment key={wi}>
                {wi === words.length - 1 ? <em>{w}</em> : w}
                {wi < words.length - 1 ? " " : ""}
              </React.Fragment>
            ))}
          </motion.h3>

          <motion.p variants={up} className="pi-desc">{step.description}</motion.p>

          <motion.div variants={up} className="pi-tags">
            {step.tags.map((t) => <span key={t} className="pi-tag">{t}</span>)}
          </motion.div>

          <motion.div variants={up} className="pi-meter" aria-hidden="true">
            {STEPS.map((_, i) => (
              <span key={i}>
                {i <= index && (
                  <motion.b variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.5, delay: 0.5 + i * 0.1 } } }} />
                )}
              </span>
            ))}
          </motion.div>
        </div>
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

    rocket.style.transform = `translate(${pt.x * scaleX - 85}px, ${pt.y * scaleY - 75}px) rotate(${angle}deg) scale(0.62)`;

    // fade the rocket while it passes behind an item
    const cx = pt.x * scaleX, cy = pt.y * scaleY;
    let hidden = false;
    board.querySelectorAll("article").forEach((el) => {
      if (cx > el.offsetLeft - 20 && cx < el.offsetLeft + el.offsetWidth + 20 && cy > el.offsetTop - 10 && cy < el.offsetTop + el.offsetHeight + 10) hidden = true;
    });
    rocket.style.opacity = hidden ? "0.22" : "1";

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
                willChange: "transform, opacity",
                transition: "opacity 0.35s ease",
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
