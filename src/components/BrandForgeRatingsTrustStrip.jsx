"use client";

import React, { useEffect, useRef } from "react";
import { motion, useInView, useReducedMotion, animate } from "framer-motion";
import { Star } from "lucide-react";
import { getStorageUrl } from "../utils/storageAsset";

/* ───────────────────────────────────────────────────────────────────────────
   BRANDFORGE CLIENT RATINGS & TRUST STRIP — animated scoreboard
   Title reveals letter by letter, tiles rise in with corner brackets, stars fill
   one by one, ratings count up, a traveling light runs along the top border and a
   ticker scrolls underneath. Matte look: no glows.
   ─────────────────────────────────────────────────────────────────────────── */

const CLIENT_REVIEWS = [
  {
    id: "sonic",
    name: "Sonic Prints",
    logo: getStorageUrl("/client-sonicprints.png"),
    scale: 1.45,
    tag: "Brand & Packaging Scale",
    rating: 5.0,
  },
  {
    id: "thoughtflows",
    name: "ThoughtFlows",
    logo: getStorageUrl("/client-thoughtflows.png"),
    scale: 1.38,
    tag: "No.1 Medical Coding Academy",
    rating: 5.0,
  },
  {
    id: "talentera",
    name: "Talentera",
    logo: getStorageUrl("/client-talentera.png"),
    scale: 0.88,
    tag: "Era of Talent Platform",
    rating: 5.0,
  },
  {
    id: "thoughtspace",
    name: "ThoughtSpace",
    logo: getStorageUrl("/client-thoughtspace.png"),
    scale: 1.45,
    tag: "Enterprise Workspace Network",
    rating: 5.0,
  },
];

const TICKER = [
  "SEO",
  "Performance Ads",
  "Brand Strategy",
  "Social Media",
  "Web Design",
  "Content Marketing",
  "Lead Generation",
  "Analytics & ROAS",
];

const TITLE_WORDS = ["TRUSTED", "BY", "CATEGORY", "LEADERS"];

/* counts from 0 up to `to` once it scrolls into view */
function CountUp({ to, decimals = 1, delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.6 });
  const reduced = useReducedMotion();
  const [val, setVal] = React.useState(reduced ? to : 0);

  useEffect(() => {
    if (reduced) {
      setVal(to);
      return undefined;
    }
    if (!inView) {
      setVal(0);
      return undefined;
    }
    const controls = animate(0, to, {
      duration: 1.9,
      delay,
      ease: "easeOut",
      onUpdate: (v) => setVal(v),
    });
    return () => controls.stop();
  }, [inView, reduced, to, delay]);

  return <span ref={ref}>{val.toFixed(decimals)}</span>;
}

export default function BrandForgeRatingsTrustStrip() {
  let letterIndex = 0;

  return (
    <section className="bf-trust-strip-root">
      <style>{styles}</style>

      <div className="bf-trust-container">
        <motion.div
          className="bf-trust-card"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.6 }}
        >
          {/* traveling light along the top border + faint moving grid */}
          <span className="bf-trust-scan" aria-hidden="true" />
          <span className="bf-trust-grid-bg" aria-hidden="true" />

          {/* HEADER */}
          <div className="bf-trust-header">
            <motion.h3
              className="bf-trust-title"
              aria-label="Trusted by category leaders"
              initial="hidden"
              whileInView="show"
              viewport={{ once: false, amount: 0.6 }}
            >
              {TITLE_WORDS.map((word) => (
                <span key={word} className="bf-trust-word" aria-hidden="true">
                  {word.split("").map((ch) => {
                    const i = letterIndex++;
                    return (
                      <span key={i} className="bf-trust-mask">
                        <motion.span
                          className="bf-trust-letter"
                          custom={i}
                          variants={{
                            hidden: { y: "110%", rotate: 8 },
                            show: (n) => ({
                              y: "0%",
                              rotate: 0,
                              transition: { duration: 0.8, delay: 0.08 + n * 0.05, ease: [0.16, 1, 0.3, 1] },
                            }),
                          }}
                        >
                          {ch}
                        </motion.span>
                      </span>
                    );
                  })}
                </span>
              ))}
            </motion.h3>

            <motion.span
              className="bf-trust-underline"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: false, amount: 0.6 }}
              transition={{ duration: 1.2, delay: 0.95, ease: [0.16, 1, 0.3, 1] }}
            />

            <motion.p
              className="bf-trust-sub"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.6 }}
              transition={{ duration: 0.8, delay: 1.3 }}
            >
              <b><CountUp to={5} decimals={1} delay={1.3} /></b> average rating across <b>{CLIENT_REVIEWS.length}</b> industries
            </motion.p>
          </div>

          {/* CLIENT TILES */}
          <div className="bf-trust-stage">
            <div className="bf-trust-grid">
              {CLIENT_REVIEWS.map((client, idx) => (
                <motion.div
                  key={client.name}
                  className="bf-trust-col"
                  initial={{ opacity: 0, y: 56, scale: 0.94 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: false, amount: 0.3 }}
                  transition={{ type: "spring", stiffness: 75, damping: 18, delay: 0.25 + idx * 0.18 }}
                  whileHover={{ y: -8 }}
                >
                  {/* corner brackets draw themselves in */}
                  {["tl", "tr", "bl", "br"].map((c) => (
                    <motion.i
                      key={c}
                      className={`bf-corner bf-corner--${c}`}
                      initial={{ scale: 0, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: false, amount: 0.3 }}
                      transition={{ duration: 0.7, delay: 0.85 + idx * 0.18, ease: "easeOut" }}
                    />
                  ))}
                  <span className="bf-tile-bar" aria-hidden="true" />
                  <span className="bf-tile-index">0{idx + 1}</span>

                  {/* CLIENT LOGO */}
                  <div className="bf-trust-logo-wrap">
                    <img
                      src={client.logo}
                      alt={client.name}
                      loading="lazy"
                      decoding="async"
                      className="bf-client-img"
                      style={{ transform: `scale(${client.scale})` }}
                    />
                  </div>

                  {/* STARS POP IN ONE BY ONE, THEN THE RATING COUNTS UP */}
                  <div className="bf-stars-row">
                    {[...Array(5)].map((_, i) => (
                      <motion.span
                        key={i}
                        style={{ display: "inline-flex" }}
                        initial={{ scale: 0, rotate: -90, opacity: 0 }}
                        whileInView={{ scale: 1, rotate: 0, opacity: 1 }}
                        viewport={{ once: false, amount: 0.5 }}
                        transition={{ type: "spring", stiffness: 230, damping: 14, delay: 1.1 + idx * 0.18 + i * 0.12 }}
                      >
                        <Star size={14} className="bf-star-icon" />
                      </motion.span>
                    ))}
                    <span className="bf-rating-num">
                      <CountUp to={client.rating} decimals={1} delay={1.1 + idx * 0.18} />
                    </span>
                  </div>

                  {/* SUB-CAPTION */}
                  <span className="bf-client-subtag">{client.tag}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* SCROLLING SERVICE TICKER */}
          <div className="bf-trust-ticker" aria-hidden="true">
            <div className="bf-trust-ticker-track">
              {[...TICKER, ...TICKER, ...TICKER].map((t, i) => (
                <span key={i} className="bf-trust-ticker-item">
                  {t}
                  <i className="bf-trust-ticker-sep" />
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

const styles = `
  .bf-trust-strip-root {
    position: relative;
    width: 100%;
    padding: 0;
    background: #000000;
    z-index: 5;
  }

  .bf-trust-container { width: 100%; max-width: 100%; margin: 0; padding: 0; }

  .bf-trust-card {
    width: 100%;
    background: #000000;
    border-top: 1px solid rgba(255, 255, 255, 0.1);
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    padding: clamp(44px, 5vw, 64px) clamp(24px, 5vw, 72px) 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    position: relative;
    overflow: hidden;
  }

  /* light that keeps traveling along the top border */
  .bf-trust-scan {
    position: absolute;
    top: 0; left: 0;
    height: 2px;
    width: 24%;
    background: linear-gradient(90deg, transparent, #ff1801, transparent);
    animation: bfTrustScan 7s linear infinite;
  }
  @keyframes bfTrustScan {
    from { transform: translateX(-100%); }
    to { transform: translateX(520%); }
  }

  /* faint drifting grid */
  .bf-trust-grid-bg {
    position: absolute;
    inset: 0;
    pointer-events: none;
    background-image:
      linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px);
    background-size: 48px 48px;
    animation: bfTrustGrid 19s linear infinite;
    -webkit-mask-image: radial-gradient(ellipse at 50% 40%, #000 20%, transparent 75%);
    mask-image: radial-gradient(ellipse at 50% 40%, #000 20%, transparent 75%);
  }
  @keyframes bfTrustGrid { to { background-position: 48px 48px; } }

  .bf-trust-header {
    position: relative;
    z-index: 3;
    margin-bottom: 40px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 14px;
  }

  .bf-trust-eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-family: "JetBrains Mono", monospace;
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 0.22em;
    color: #ff2d00;
  }
  .bf-trust-dot {
    width: 7px; height: 7px;
    border-radius: 50%;
    background: #ff2d00;
    animation: bfTrustBlink 1.6s ease-in-out infinite;
  }
  @keyframes bfTrustBlink { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

  .bf-trust-title {
    margin: 0;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0 0.5em;
    font-family: "Outfit", sans-serif;
    font-size: clamp(22px, 3vw, 32px);
    font-weight: 900;
    letter-spacing: 0.1em;
    color: #FFFFFF;
    text-transform: uppercase;
  }
  .bf-trust-word { display: inline-flex; }
  .bf-trust-mask { display: inline-block; overflow: hidden; line-height: 1.15; }
  .bf-trust-letter { display: inline-block; will-change: transform; }

  .bf-trust-underline {
    display: block;
    width: min(260px, 50%);
    height: 3px;
    border-radius: 2px;
    transform-origin: 50% 50%;
    background: linear-gradient(90deg, transparent, #ff2d00 30%, #ff2d00 70%, transparent);
  }

  .bf-trust-sub {
    margin: 0;
    font-family: "Plus Jakarta Sans", sans-serif;
    font-size: 13px;
    font-weight: 600;
    color: rgba(255,255,255,0.6);
  }
  .bf-trust-sub b {
    font-family: "JetBrains Mono", monospace;
    color: #FFB800;
    font-weight: 800;
  }

  .bf-trust-stage { position: relative; width: 100%; max-width: 1440px; }

  .bf-trust-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 18px;
    width: 100%;
    position: relative;
    z-index: 3;
  }

  /* each client sits in its own tile */
  .bf-trust-col {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 14px;
    padding: 30px 16px 22px;
    background: rgba(255,255,255,0.025);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 14px;
    overflow: hidden;
    transition: border-color 0.3s ease, background 0.3s ease;
  }
  .bf-trust-col:hover {
    border-color: rgba(255,255,255,0.08);
    background: #000000;
  }

  .bf-corner {
    position: absolute;
    width: 14px; height: 14px;
    border: 0 solid #ff2d00;
    pointer-events: none;
  }
  .bf-corner--tl { top: 8px; left: 8px;  border-top-width: 2px; border-left-width: 2px; transform-origin: top left; }
  .bf-corner--tr { top: 8px; right: 8px; border-top-width: 2px; border-right-width: 2px; transform-origin: top right; }
  .bf-corner--bl { bottom: 8px; left: 8px;  border-bottom-width: 2px; border-left-width: 2px; transform-origin: bottom left; }
  .bf-corner--br { bottom: 8px; right: 8px; border-bottom-width: 2px; border-right-width: 2px; transform-origin: bottom right; }
  .bf-trust-col:hover .bf-corner { width: 22px; height: 22px; transition: width 0.25s ease, height 0.25s ease; }

  /* red bar sweeps across the tile top on hover */
  .bf-tile-bar {
    position: absolute;
    top: 0; left: 0;
    height: 2px; width: 100%;
    background: #ff2d00;
    transform: scaleX(0);
    transform-origin: 0 50%;
    transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
  }
  .bf-trust-col:hover .bf-tile-bar { transform: scaleX(0); }

  .bf-tile-index {
    position: absolute;
    top: 10px; right: 30px;
    font-family: "JetBrains Mono", monospace;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.14em;
    color: rgba(255,255,255,0.28);
  }

  .bf-trust-logo-wrap {
    height: 64px;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
  }

  .bf-client-img {
    height: clamp(44px, 4.8vw, 62px);
    max-width: 220px;
    width: auto;
    object-fit: contain;
    filter: brightness(0) invert(1) opacity(0.82);
    transition: filter 0.3s ease, transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  }
  .bf-trust-col:hover .bf-client-img { filter: brightness(0) invert(1) opacity(1); }

  .bf-stars-row { display: flex; align-items: center; gap: 4px; }
  .bf-star-icon { color: #FFB800; fill: #FFB800; }

  .bf-rating-num {
    font-family: "JetBrains Mono", monospace;
    font-size: 11px;
    font-weight: 800;
    color: #FFB800;
    margin-left: 4px;
    letter-spacing: 0.02em;
    min-width: 2.2em;
    text-align: left;
  }

  .bf-client-subtag {
    font-family: "Plus Jakarta Sans", sans-serif;
    font-size: 11.5px;
    font-weight: 600;
    color: rgba(255, 255, 255, 0.65);
    letter-spacing: 0.01em;
  }

  /* ticker */
  .bf-trust-ticker {
    position: relative;
    z-index: 3;
    width: calc(100% + clamp(48px, 10vw, 144px));
    margin-top: 40px;
    padding: 14px 0;
    overflow: hidden;
    border-top: 1px solid rgba(255,255,255,0.08);
    -webkit-mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent);
    mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent);
  }
  .bf-trust-ticker-track {
    display: inline-flex;
    white-space: nowrap;
    animation: bfTrustTicker 44s linear infinite;
  }
  .bf-trust-ticker-item {
    display: inline-flex;
    align-items: center;
    font-family: "Outfit", sans-serif;
    font-size: 13px;
    font-weight: 800;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: rgba(255,255,255,0.5);
  }
  .bf-trust-ticker-sep {
    display: inline-block;
    width: 6px; height: 6px;
    margin: 0 28px;
    background: #ff2d00;
    transform: rotate(45deg);
  }
  @keyframes bfTrustTicker { to { transform: translateX(-33.333%); } }

  @media (max-width: 900px) {
    .bf-trust-grid { grid-template-columns: 1fr 1fr; gap: 14px; }
  }
  @media (max-width: 520px) {
    .bf-trust-grid { grid-template-columns: 1fr; }
  }

  @media (prefers-reduced-motion: reduce) {
    .bf-trust-scan, .bf-trust-grid-bg, .bf-trust-dot, .bf-trust-ticker-track { animation: none; }
  }
`;
