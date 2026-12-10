"use client";

import { getStorageUrl } from "../utils/storageAsset";
import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import KexsioCanvasBackground from "./KexsioCanvasBackground";

const REVIEWS = [
  {
    name: "ThoughtSpace",
    source: "ThoughtSpace Team",
    role: "Coworking & Creative Hub",
    rating: "5.0",
    quote:
      "BrandForge helped us translate the ThoughtSpace experience — train, work, create, grow — into a digital presence that finally feels like our space.",
    logo: getStorageUrl("/client-thoughtspace.png"),
    cardBg: "#FF2B00", // Vibrant Crimson Red Card
    accentColor: "#FFFFFF", // Bold White Speech Bubble Border
  },
  {
    name: "Sonic Prints",
    source: "Sonic Prints Studio",
    role: "Premium Print Studio",
    rating: "4.9",
    quote:
      "Our brand finally looks as sharp as our print work. BrandForge gave Sonic Prints an identity that stands out and holds up across every touchpoint.",
    logo: getStorageUrl("/client-sonicprints.png"),
    cardBg: "#FF2B00", // Vibrant Crimson Red Card
    accentColor: "#FFFFFF", // Bold White Speech Bubble Border
  },
  {
    name: "ThoughtFlows",
    source: "ThoughtFlows Academy",
    role: "Medical Coding Academy",
    rating: "5.0",
    quote:
      "BrandForge helped ThoughtFlows reach more students actively searching for medical coding training, with a brand presence that matches our position as a leading academy.",
    logo: getStorageUrl("/client-thoughtflows.png"),
    cardBg: "#FF2B00", // Vibrant Crimson Red Card
    accentColor: "#FFFFFF", // Bold White Speech Bubble Border
  },
  {
    name: "TalentEra",
    source: "TalentEra Platform",
    role: "Talent Acquisition Platform",
    rating: "5.0",
    quote:
      "From strategy to launch, BrandForge just got it. They turned TalentEra into a brand that stands out in a crowded hiring market.",
    logo: getStorageUrl("/client-talentera.png"),
    cardBg: "#FF2B00", // Vibrant Crimson Red Card
    accentColor: "#FFFFFF", // Bold White Speech Bubble Border
  },
];

const EASE = [0.16, 1, 0.3, 1];

// headline letters drop in one by one (same feel as the About section heading)
const DROP = {
  hidden: { y: "-170%", rotate: -10 },
  show: (d) => ({ y: "0%", rotate: 0, transition: { type: "spring", stiffness: 420, damping: 14, mass: 0.8, delay: d } }),
};

function DropText({ text, base = 0, step = 0.03 }) {
  let n = 0;
  const words = text.split(" ");
  return (
    <>
      {words.map((w, wi) => (
        <React.Fragment key={`${w}-${wi}`}>
          <span className="bft-word" aria-hidden="true">
            {w.split("").map((ch, ci) => (
              <span key={ci} className="bft-mask">
                <motion.span className="bft-letter" custom={base + n++ * step} variants={DROP}>
                  {ch}
                </motion.span>
              </span>
            ))}
          </span>
          {wi < words.length - 1 ? " " : null}
        </React.Fragment>
      ))}
    </>
  );
}

const CARD_VARIANTS = {
  out: (d) => ({ opacity: 0, x: d * 110, rotate: d * 5, scale: 0.95 }),
  in: { opacity: 1, x: 0, rotate: 0, scale: 1, transition: { type: "spring", stiffness: 150, damping: 17 } },
  exit: (d) => ({ opacity: 0, x: -d * 110, rotate: -d * 5, scale: 0.95, transition: { duration: 0.35, ease: "easeIn" } }),
};

const WORD_VARIANTS = {
  hidden: { opacity: 0, y: 14 },
  show: (i) => ({ opacity: 1, y: 0, transition: { duration: 0.3, delay: 0.35 + i * 0.03, ease: EASE } }),
};

const STAR_VARIANTS = {
  hidden: { scale: 0, rotate: -120, opacity: 0 },
  show: (i) => ({ scale: 1, rotate: 0, opacity: 1, transition: { type: "spring", stiffness: 300, damping: 12, delay: 0.65 + i * 0.06 } }),
};

export default function BrandForgeTestimonialsSection({ onOpenModal, theme }) {
  const [active, setActive] = useState(0);
  const [dir, setDir] = useState(1);
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { amount: 0.3 });
  const isBlackTheme = theme === "black";

  const nextSlide = () => {
    setDir(1);
    setActive((prev) => (prev + 1) % REVIEWS.length);
  };

  const prevSlide = () => {
    setDir(-1);
    setActive((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length);
  };

  const goTo = (idx) => {
    setDir(idx >= active ? 1 : -1);
    setActive(idx);
  };

  // auto-advance (restarts whenever the slide changes, so the progress bar stays in sync)
  useEffect(() => {
    const timer = setTimeout(() => {
      setDir(1);
      setActive((prev) => (prev + 1) % REVIEWS.length);
    }, 5500);
    return () => clearTimeout(timer);
  }, [active]);

  const current = REVIEWS[active];

  return (
    <section ref={sectionRef} className={`bf-paperclip-testimonials ${isBlackTheme ? "is-black-theme" : ""}`}>
      <style>{styles}</style>
      <KexsioCanvasBackground />
      <div className="kexsio-overlay" />

      {/* Header */}
      <motion.div
        className="bf-test-header"
        initial="hidden"
        animate={inView ? "show" : "hidden"}
      >
        <motion.div
          className="bf-test-eyebrow"
          variants={{ hidden: { opacity: 0, y: -14, letterSpacing: "0.5em" }, show: { opacity: 1, y: 0, letterSpacing: "0.14em", transition: { duration: 0.6, ease: EASE } } }}
        >
          <span className="bf-test-dot" /> Client Success Stories
        </motion.div>
        <h2 aria-label="Brands that forged market dominance">
          <DropText text="BRANDS THAT FORGED MARKET DOMINANCE" base={0.1} step={0.02} />
        </h2>
        <motion.span
          className="bft-underline"
          variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.7, delay: 0.75, ease: EASE } } }}
        />
        <motion.p
          variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.85, ease: EASE } } }}
        >
          See why brands trust BrandForge, a digital marketing agency in Coimbatore, to grow their presence and results.
        </motion.p>
      </motion.div>

      {/* Testimonial Card Stage */}
      <div className="bf-test-stage">
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={current.name}
            custom={dir}
            variants={CARD_VARIANTS}
            initial="out"
            animate={inView ? "in" : "out"}
            exit="exit"
            style={{ width: "100%", display: "flex", justifyContent: "center" }}
          >
            {/* idle float so the card keeps breathing */}
            <motion.div
              style={{ width: "100%", display: "flex", justifyContent: "center" }}
              animate={{ y: [0, -7, 0], rotate: [0, 0.6, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <div
                className="testimonial"
                style={{
                  "--card-bg": current.cardBg,
                  "--card-accent": current.accentColor,
                }}
              >
                <span className="open quote">“</span>

                <div className="quote-text-wrapper">
                  <motion.p initial="hidden" animate={inView ? "show" : "hidden"} aria-label={current.quote}>
                    {current.quote.split(" ").map((w, i) => (
                      <motion.span key={i} className="bft-qword" custom={i} variants={WORD_VARIANTS} aria-hidden="true">
                        {w}
                      </motion.span>
                    ))}
                  </motion.p>
                </div>

                <div className="image">
                  <div className="clip" />
                  <div className="polaroid-frame">
                    <img src={current.logo} alt={`${current.name} logo`} loading="lazy" decoding="async" />
                  </div>
                </div>

                <div className="source">
                  <motion.div className="rating-stars" initial="hidden" animate={inView ? "show" : "hidden"}>
                    {[0, 1, 2, 3, 4].map((i) => (
                      <motion.span key={i} className="bft-star" custom={i} variants={STAR_VARIANTS}>★</motion.span>
                    ))}{" "}
                    <strong>{current.rating}</strong>
                  </motion.div>
                  <span>{current.source}</span>
                </div>

                <span className="close quote">”</span>
              </div>
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* Carousel Navigation Controls */}
        <div className="bf-test-controls">
          <button type="button" className="bf-test-arrow" onClick={prevSlide} aria-label="Previous story">
            ←
          </button>

          <div className="bf-test-dots">
            {REVIEWS.map((rev, idx) => (
              <button
                key={rev.name}
                type="button"
                className={`bf-test-dot-btn ${idx === active ? "is-active" : ""}`}
                style={{ "--dot-accent": rev.accentColor }}
                onClick={() => goTo(idx)}
                aria-label={`Go to slide ${idx + 1}`}
              >
                {idx === active && <i key={active} className="bft-dot-progress" />}
              </button>
            ))}
          </div>

          <button type="button" className="bf-test-arrow" onClick={nextSlide} aria-label="Next story">
            →
          </button>
        </div>
      </div>

      {/* Footer Call to Action */}
      <motion.div
        className="bf-test-cta"
        initial={{ opacity: 0, y: 28 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
        transition={{ duration: 0.5, delay: 0.4, ease: EASE }}
      >
        <button type="button" className="bf-cta-primary" onClick={onOpenModal}>
          Start your transformation <span className="bft-cta-arrow">→</span>
        </button>
      </motion.div>
    </section>
  );
}

const styles = `


  .bf-paperclip-testimonials {
    position: relative;
    width: 100%;
    padding: clamp(50px, 6vw, 90px) 20px;
    background: #000000;
    font-family: "Outfit", "Inter", sans-serif;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    color: #FFFFFF;
    isolation: isolate;
  }

  .kexsio-canvas {
    position: absolute;
    inset: 0;
    z-index: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
  }

  .kexsio-overlay {
    position: absolute;
    inset: 0;
    z-index: 1;
    pointer-events: none;
    background:
      radial-gradient(
        circle at center,
        transparent 10%,
        rgba(0, 0, 0, 0.18) 56%,
        rgba(0, 0, 0, 0.72) 100%
      );
  }

  .bf-test-header {
    position: relative;
    z-index: 5;
    text-align: center;
    max-width: 760px;
    margin-bottom: clamp(45px, 6vh, 65px);
  }

  .bf-test-eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #FF1801;
    margin-bottom: 12px;
  }

  .bf-test-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: #FF1801;
  }

  .bf-test-header h2 {
    margin: 0;
    font-family: "Outfit", sans-serif;
    font-size: clamp(28px, 4vw, 52px);
    font-weight: 900;
    line-height: 0.98;
    letter-spacing: -0.04em;
    color: #FFFFFF;
    text-transform: uppercase;
  }

  .bf-test-header p {
    margin-top: 14px;
    font-size: clamp(14px, 1.2vw, 17px);
    color: rgba(255, 255, 255, 0.6);
    font-weight: 500;
  }

  .bf-test-stage {
    position: relative;
    z-index: 5;
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    max-width: 540px;
  }

  /* ── VIBRANT RED SPEECH BUBBLE POLAROID CARD WITH BOLD WHITE BORDER ── */
  .testimonial {
    width: 490px;
    max-width: 100%;
    min-height: 310px;
    background: #FF2B00;
    padding: 2.8em 2.4em 1.8em 2.4em;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: flex-start;
    position: relative;
    box-shadow: 0 20px 45px rgba(0, 0, 0, 0.5);
    border-radius: 16px;
    border: none;
    transition: background 0.5s ease, border-color 0.5s ease;
  }

  @keyframes cardAppear {
    from { opacity: 0; transform: translateY(12px) scale(0.98); }
    to { opacity: 1; transform: translateY(0) scale(1); }
  }

  .testimonial:after {
    content: "";
    border: 7px solid #FFFFFF;
    border-radius: 44px;
    width: 90%;
    height: 124%;
    position: absolute;
    z-index: 0;
    left: 1.1em;
    top: -1.8em;
    pointer-events: none;
    transition: border-color 0.5s ease;
  }

  .testimonial:before {
    content: "";
    position: absolute;
    bottom: -5.4em;
    left: 4.5em;
    z-index: 1;
    width: 0;
    height: 0;
    border-style: solid;
    border-width: 60px 85px 0 0;
    border-color: #FFFFFF transparent transparent transparent;
    transition: border-color 0.5s ease;
  }

  .quote {
    position: absolute;
    font-size: 2.5em;
    width: 38px;
    height: 38px;
    background: #FFFFFF;
    color: #FF2B00;
    text-align: center;
    line-height: 1.2;
    z-index: 5;
    transition: background 0.5s ease;
  }

  .quote.open {
    top: 0;
    left: 0;
    border-top-left-radius: 10px;
  }

  .quote.close {
    bottom: 0;
    right: 0;
    border-bottom-right-radius: 10px;
  }

  .quote-text-wrapper {
    position: relative;
    z-index: 2;
    width: 62%;
    min-height: 140px;
    display: flex;
    align-items: center;
    overflow: hidden;
  }

  .testimonial p {
    margin: 0;
    font-weight: 600;
    font-size: 0.98rem;
    line-height: 1.55;
    color: rgba(255, 255, 255, 0.95);
    font-family: "Inter", sans-serif;
  }

  .source {
    position: relative;
    z-index: 2;
    width: 100%;
    margin-top: auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  /* RATING STARS MATCHING BOLD WHITE THEME */
  .rating-stars {
    color: #FFFFFF;
    font-weight: 900;
    font-size: 1rem;
    letter-spacing: 0.08em;
  }

  .rating-stars strong {
    color: #FFFFFF;
    font-size: 0.95rem;
    margin-left: 5px;
  }

  .source > span {
    display: inline-block;
    font-weight: 800;
    font-size: 0.98em;
    color: #FFFFFF;
  }

  .source > span:before {
    content: "\\2014 ";
    display: inline;
    margin-right: 4px;
    color: #FFFFFF;
  }

  /* POLAROID FRAME WITH LIGHT BG FOR CLIENT LOGO */
  .image {
    transform: rotate(-5deg);
    position: absolute;
    top: 0.6em;
    right: 1.2em;
    z-index: 4;
    animation: logoCardPopIn 0.5s cubic-bezier(0.16, 1, 0.3, 1) both;
  }

  @keyframes logoCardPopIn {
    0% {
      transform: rotate(-5deg) translateY(35px) scale(1.2);
      opacity: 0;
    }
    100% {
      transform: rotate(-5deg) translateY(0) scale(1);
      opacity: 1;
    }
  }

  .polaroid-frame {
    border: 9px solid #FFFFFF;
    width: 130px;
    height: 130px;
    background: #FFFFFF;
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.5);
    border-radius: 4px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .polaroid-frame img {
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
  }

  /* STRICT CRIMSON RED PAPER CLIP FOR ALL CARDS */
  .clip {
    border: 3px solid #FF2B00 !important;
    border-right: none !important;
    height: 72px;
    width: 18px;
    position: absolute;
    right: 32%;
    top: -16%;
    border-radius: 22px;
    z-index: 10;
    filter: drop-shadow(0 2px 6px rgba(0, 0, 0, 0.4));
    animation: paperClipSnapDown 0.55s cubic-bezier(0.2, 0.8, 0.2, 1.25) 0.22s both;
  }

  @keyframes paperClipSnapDown {
    0% {
      transform: translateY(-48px);
      opacity: 0;
    }
    75% {
      transform: translateY(5px);
      opacity: 1;
    }
    100% {
      transform: translateY(0);
      opacity: 1;
    }
  }

  .clip:before {
    content: "";
    position: absolute;
    top: -1px;
    right: 0;
    height: 9px;
    width: 14px;
    border: 3px solid #FF2B00 !important;
    border-bottom: none !important;
    border-top-left-radius: 22px;
    border-top-right-radius: 22px;
    z-index: 99;
  }

  .clip:after {
    content: "";
    position: absolute;
    bottom: -1px;
    right: 0;
    height: 38px;
    width: 14px;
    border: 3px solid #FF2B00 !important;
    border-top: none !important;
    border-bottom-left-radius: 22px;
    border-bottom-right-radius: 22px;
    z-index: 99;
  }

  /* no outline / speech-tail border around the card */
  .testimonial:before, .testimonial:after { display: none !important; }

  /* Carousel Controls */
  @media (prefers-reduced-motion: reduce) {
    .bft-cta-arrow, .bft-dot-progress { animation: none; }
    .bft-dot-progress { transform: scaleX(1); }
  }

  .bf-test-controls {
    display: flex;
    align-items: center;
    gap: 16px;
    margin-top: 80px;
    z-index: 10;
  }

  .bf-test-arrow {
    width: 44px;
    height: 44px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.08);
    color: #ffffff;
    border: 1px solid rgba(255, 255, 255, 0.15);
    font-size: 18px;
    font-weight: 800;
    cursor: pointer;
    display: grid;
    place-items: center;
    backdrop-filter: blur(12px);
    transition: transform 0.2s, background 0.2s, border-color 0.2s;
  }

  .bf-test-arrow:hover {
    background: #FF1801;
    border-color: #FF1801;
    transform: scale(1.08);
  }

  .bf-test-dots {
    display: flex;
    gap: 8px;
  }

  .bf-test-dot-btn {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.2);
    border: none;
    cursor: pointer;
    transition: all 0.3s;
  }

  .bft-word { display: inline-block; white-space: nowrap; }
  .bft-mask { display: inline-block; overflow: hidden; vertical-align: top; padding: 0.08em 0.05em 0.14em; margin: -0.08em -0.05em -0.14em; }
  .bft-letter { display: inline-block; will-change: transform; }
  .bft-underline {
    display: block;
    width: min(220px, 50%);
    height: 3px;
    margin: 16px auto 0;
    border-radius: 2px;
    transform-origin: 50% 50%;
    background: linear-gradient(90deg, transparent, #FF1801 30%, #FF1801 70%, transparent);
  }
  .bft-qword { display: inline-block; margin-right: 0.28em; }
  .bft-star { display: inline-block; }
  .bft-cta-arrow { display: inline-block; animation: bftArrow 1.4s ease-in-out infinite; }
  @keyframes bftArrow { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(6px); } }

  /* active dot grows into a pill that fills over the auto-advance time */
  .bf-test-dot-btn { position: relative; overflow: hidden; }
  .bf-test-dot-btn.is-active { width: 34px; border-radius: 6px; transform: none; box-shadow: none; background: rgba(255, 255, 255, 0.2); }
  .bft-dot-progress {
    position: absolute;
    inset: 0;
    background: #FF1801;
    transform-origin: 0 50%;
    transform: scaleX(0);
    animation: bftDotFill 5.5s linear forwards;
  }
  @keyframes bftDotFill { to { transform: scaleX(1); } }

  .bf-test-dot-btn.is-active--unused {
    background: var(--dot-accent, #FF1801);
    transform: scale(1.3);
    box-shadow: 0 0 10px var(--dot-accent, #FF1801);
  }

  .bf-test-cta {
    margin-top: 35px;
  }

  .bf-cta-primary {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    padding: 14px 34px;
    border-radius: 999px;
    background: #FF1801;
    color: #ffffff;
    font-weight: 800;
    font-size: 14px;
    border: none;
    cursor: pointer;
    box-shadow: 0 10px 30px rgba(255, 24, 1, 0.4);
    transition: all 0.3s;
  }

  .bf-cta-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 14px 40px rgba(255, 24, 1, 0.6);
  }

  /* ── BLACK THEME CUSTOMIZATION ── */
  .is-black-theme {
    background: #000000 !important;
  }

  .is-black-theme .testimonial {
    background: #110F18 !important;
    box-shadow: 0 25px 60px rgba(0, 0, 0, 0.85), 0 0 35px rgba(255, 24, 1, 0.15) !important;
    border: 1px solid rgba(255, 255, 255, 0.08) !important;
  }

  .is-black-theme .testimonial:after {
    border: 6px solid #FF1801 !important;
  }

  .is-black-theme .testimonial:before {
    border-color: #FF1801 transparent transparent transparent !important;
  }

  .is-black-theme .quote {
    background: #FF2B00 !important;
    color: #FFFFFF !important;
  }

  .is-black-theme .testimonial p {
    color: #F5F3EF !important;
  }

  .is-black-theme .rating-stars {
    color: #FF1801 !important;
  }

  .is-black-theme .rating-stars strong {
    color: #FFFFFF !important;
  }

  .is-black-theme .source span {
    color: #FFFFFF !important;
  }

  .is-black-theme .polaroid-frame {
    border: 8px solid #1C1924 !important;
    background: #1C1924 !important;
    box-shadow: 0 14px 35px rgba(0, 0, 0, 0.7) !important;
  }

  @media (max-width: 640px) {
    .testimonial {
      height: 380px;
      padding: 2.4em 1.5em 1.8em 1.5em;
    }
    .quote-text-wrapper {
      width: 100%;
      height: 150px;
      margin-top: 40px;
    }
    .testimonial p {
      font-size: 0.95rem;
    }
    .source {
      flex-direction: column;
      align-items: flex-start;
      gap: 4px;
    }
    .image {
      top: -0.6em;
      right: 0.8em;
    }
    .polaroid-frame {
      width: 95px;
      height: 95px;
    }
    .bf-test-controls {
      margin-top: 65px;
    }
  }
`;
