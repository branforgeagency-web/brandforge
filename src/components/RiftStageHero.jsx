"use client";

import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import BrandForgeBannerSection from "./BrandForgeBannerSection";

// split into masked letters (eyebrow) and words (paragraph) so scroll can drive them
function Letters({ text }) {
  return text.split(" ").map((w, wi, arr) => (
    <React.Fragment key={wi}>
      <span className="rr-ew">
        {w.split("").map((c, i) => (
          <b key={i} className="rr-ch">{c}</b>
        ))}
      </span>
      {wi < arr.length - 1 ? " " : null}
    </React.Fragment>
  ));
}

function Words({ text }) {
  return text.split(" ").map((w, i, arr) => (
    <React.Fragment key={i}>
      <em className="rr-w">
        {w.split("").map((c, ci) => (
          <i key={ci} className="rr-pl">{c}</i>
        ))}
      </em>
      {i < arr.length - 1 ? " " : null}
    </React.Fragment>
  ));
}

export default function RiftStageHero({
  onOpenModal,
  panels = [
    {
      eyebrow: "BRAND INSTINCT",
      text: "BrandForge shapes bold brand identity into market dominance — a digital marketing agency in Coimbatore built to make you unignorable.",
    },
    {
      eyebrow: "ROAS LIFT",
      text: "Hyper-scale ad campaigns and sub-second 3D web experiences, engineered in Coimbatore for maximum revenue and ROAS.",
    },
  ],
}) {
  const rootRef = useRef(null);
  const stageRef = useRef(null);
  const underlayRef = useRef(null);
  const leadRef = useRef(null);
  const shadeRef = useRef(null);
  const flashRef = useRef(null);
  const leftCopyRef = useRef(null);
  const rightCopyRef = useRef(null);
  const scrollCueRef = useRef(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    const lead = leadRef.current;
    const shade = shadeRef.current;
    const flash = flashRef.current;
    const leftCopy = leftCopyRef.current;
    const rightCopy = rightCopyRef.current;

    if (
      !root ||
      !stage ||
      !lead ||
      !shade ||
      !flash ||
      !leftCopy ||
      !rightCopy
    ) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(lead, { display: "none" });
        return;
      }

      const chars = gsap.utils.toArray(".rr-ch", root);
      const words = gsap.utils.toArray(".rr-w", root);
      gsap.set(chars, { yPercent: 115, rotate: 10 });
      gsap.set(words, { y: 34, opacity: 0 });
      gsap.set(".rr-panel-copy", { "--line": 0 });
      gsap.set(".rr-panel-copy p", { "--pline": 0 });

      // iris: the banner closes like a camera aperture with a softly blurred (feathered) edge
      const iris = { p: 1 };
      const applyIris = () => {
        const r = iris.p * (Math.hypot(stage.offsetWidth, stage.offsetHeight) / 2);
        const feather = Math.min(70, r * 0.5);
        const mask = `radial-gradient(circle at 50% 50%, #000 ${Math.max(0, r - feather)}px, transparent ${r + feather * 0.25}px)`;
        lead.style.webkitMaskImage = mask;
        lead.style.maskImage = mask;
        lead.style.visibility = r < 1 ? "hidden" : "visible";
      };
      applyIris();

      const sequence = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: stage,
          start: "top top",
          end: "+=140%",
          scrub: 0.6,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onRefresh: applyIris,
        },
      });

      sequence
        .to(iris, { p: 0, duration: 1.5, ease: "power2.inOut", onUpdate: applyIris }, 0)
        .to(lead, { scale: 1.12, duration: 1.5, ease: "power2.in" }, 0)
        // headline letters rise out of their masks, left panel then right panel
        .to(".rr-panel-left .rr-ch", { yPercent: 0, rotate: 0, duration: 0.5, stagger: 0.035, ease: "back.out(1.6)" }, 0.55)
        .to(".rr-panel-right .rr-ch", { yPercent: 0, rotate: 0, duration: 0.5, stagger: 0.035, ease: "back.out(1.6)" }, 0.75)
        .to(".rr-panel-copy", { "--line": 1, duration: 0.5, ease: "power2.out" }, 0.6)
        // paragraph words settle in one by one
        .to(".rr-panel-left .rr-w", { y: 0, opacity: 1, duration: 0.4, stagger: 0.04 }, 1.0)
        .to(".rr-panel-right .rr-w", { y: 0, opacity: 1, duration: 0.4, stagger: 0.04 }, 1.2)
        .to(".rr-panel-left p", { "--pline": 1, duration: 0.5, ease: "power2.out" }, 1.0)
        .to(".rr-panel-right p", { "--pline": 1, duration: 0.5, ease: "power2.out" }, 1.2)
        .to(lead, { opacity: 0, duration: 0.01 }, 1.5);

      // pin releases here: the page scrolls on while the paragraph letters drop away, in step with the scroll.
      // (only layers the reveal timeline never touches are animated, so scrolling back up stays clean)
      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: sequence.scrollTrigger.spacer,
            start: "bottom bottom",
            end: "bottom top",
            scrub: 0.4,
            invalidateOnRefresh: true,
          },
        })
        .fromTo(".rr-panel-left .rr-pl", { y: 0, opacity: 1, rotate: 0 }, { y: 110, opacity: 0, rotate: (i) => ((i * 37) % 50) - 25, duration: 0.3, ease: "power2.in", immediateRender: false, stagger: 0.0025 }, 0)
        .fromTo(".rr-panel-right .rr-pl", { y: 0, opacity: 1, rotate: 0 }, { y: 110, opacity: 0, rotate: (i) => ((i * 37) % 50) - 25, duration: 0.3, ease: "power2.in", immediateRender: false, stagger: 0.0025 }, 0.12)
        .fromTo(".rr-panel-copy > span", { yPercent: 0, opacity: 1 }, { yPercent: -130, opacity: 0, duration: 0.45, ease: "power2.in", immediateRender: false }, 0.1)
        .fromTo(".rr-panel-copy", { "--nx": 1, "--lx": 1, "--px": 1 }, { "--nx": 0, "--lx": 0, "--px": 0, duration: 0.4, immediateRender: false }, 0.05);
    }, root);

    return () => context.revert();
  }, []);

  return (
    <div ref={rootRef} className="rr-root">
      <style>{styles}</style>

      <div className="rr-content">
        <section ref={stageRef} className="rr-stage">
          {/* UNDERLAY PANELS FOR BRAND STATEMENTS */}
          <div ref={underlayRef} className="rr-underlay">
            <article className="rr-panel rr-panel-left">
              <div ref={leftCopyRef} className="rr-panel-copy" data-index="01">
                <span aria-label={panels[0].eyebrow}><Letters text={panels[0].eyebrow} /></span>
                <p>{<Words text={panels[0].text} />}</p>
              </div>
            </article>

            <article className="rr-panel rr-panel-right">
              <div ref={rightCopyRef} className="rr-panel-copy" data-index="02">
                <span aria-label={panels[1].eyebrow}><Letters text={panels[1].eyebrow} /></span>
                <p>{<Words text={panels[1].text} />}</p>
              </div>
            </article>
          </div>

          {/* FIRST SECTION: BRANDFORGE 3D HYPERSPEED BANNER OVERLAY */}
          <div ref={leadRef} className="rr-lead">
            <BrandForgeBannerSection onOpenModal={onOpenModal} />
            <div ref={shadeRef} className="rr-shade" />
            <div ref={flashRef} className="rr-flash" />
          </div>

          <div ref={scrollCueRef} className="rr-scroll-cue" aria-hidden="true">
            <span>Scroll to reveal</span>
            <i />
          </div>
        </section>
      </div>
    </div>
  );
}

const styles = `


.rr-root {
  --ink: #000000;
  --paper: #FFFFFF;
  --acid: #FF1801;
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 100vh;
  overflow-x: hidden;
  background: var(--ink);
  color: var(--paper);
  font-family: "Plus Jakarta Sans", sans-serif;
}

.rr-root * {
  box-sizing: border-box;
}

.rr-content {
  position: relative;
  width: 100%;
}

.rr-stage {
  position: relative;
  width: 100%;
  height: 100vh;
  min-height: 560px;
  overflow: hidden;
}

.rr-underlay,
.rr-lead {
  position: absolute;
  inset: 0;
}

.rr-finale {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100vw;
  height: 100vh;
  overflow: hidden;
}

.rr-underlay {
  z-index: 1;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  background:
    radial-gradient(circle at 50% 50%, rgba(255, 24, 1, 0.08), transparent 34%),
    var(--ink);
  color: var(--paper);
}

.rr-underlay::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    linear-gradient(90deg, transparent calc(50% - 0.5px), rgba(255, 24, 1, 0.25) 50%, transparent calc(50% + 0.5px)),
    linear-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px);
  background-size: 100% 100%, 100% 8rem;
}



.rr-panel {
  display: flex;
  align-items: center;
  padding: clamp(1.25rem, 3vw, 3rem) clamp(2rem, 9vw, 10rem);
  overflow: hidden;
}

.rr-panel-right {
  justify-content: flex-end;
  text-align: right;
  border-left: 1px solid rgba(255, 24, 1, 0.25);
}

.rr-panel-copy {
  position: relative;
  z-index: 1;
  width: min(32rem, 80%);
  will-change: transform, opacity;
}

.rr-ew { display: inline-block; white-space: nowrap; }
.rr-ch { display: inline-block; font-weight: inherit; will-change: transform; }
.rr-pl { display: inline-block; font-style: normal; will-change: transform, opacity; }
.rr-w { display: inline-block; font-style: normal; will-change: transform, opacity; }
.rr-panel-copy > span { overflow: hidden; padding: 0.04em 0 0.12em; }

.rr-panel-left { align-items: flex-start; padding-top: clamp(6rem, 24vh, 12rem); }
.rr-panel-right { align-items: flex-end; padding-bottom: clamp(5rem, 20vh, 10rem); }

/* big outlined index numeral behind each block */
.rr-panel-copy::after {
  content: attr(data-index);
  opacity: var(--nx, 1);
  position: absolute;
  top: -0.62em;
  left: -0.05em;
  z-index: -1;
  font-family: "Outfit", sans-serif;
  font-weight: 900;
  font-size: clamp(7rem, 15vw, 15rem);
  line-height: 1;
  /* matte grey numeral with a stacked 3D extrusion (same look as the grey brick sides) */
  color: #FFFFFF;
  text-shadow:
    1px 1px 0 #6e6e78, 2px 2px 0 #686872, 3px 3px 0 #62626c, 4px 4px 0 #5c5c66,
    5px 5px 0 #565660, 6px 6px 0 #50505a, 7px 7px 0 #4a4a54, 8px 8px 0 #44444e,
    9px 9px 0 #3e3e48, 10px 10px 0 #383842, 11px 11px 0 #32323c, 12px 12px 0 #2c2c36;
  opacity: 1;
  pointer-events: none;
}
.rr-panel-right .rr-panel-copy::after { left: auto; right: -0.05em; }

.rr-panel-copy::before {
  content: "";
  transform: scaleX(calc(var(--line, 1) * var(--lx, 1)));
  transform-origin: left center;
  display: block;
  width: clamp(2.5rem, 5vw, 5rem);
  height: 3px;
  margin-bottom: clamp(1rem, 2vw, 1.75rem);
  background: var(--acid);
}

.rr-panel-copy p::before {
  content: "";
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 2px;
  background: rgba(255, 24, 1, 0.7);
  transform: scaleY(calc(var(--pline, 1) * var(--px, 1)));
  transform-origin: top center;
}
.rr-panel-right .rr-panel-copy p { margin-left: auto; padding-left: 0; padding-right: 1.1rem; }
.rr-panel-right .rr-panel-copy p::before { left: auto; right: 0; }

.rr-panel-right .rr-panel-copy::before {
  margin-left: auto;
  transform-origin: right center;
}

.rr-panel-copy span,
.rr-scroll-cue span {
  display: block;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

.rr-panel-copy span {
  margin-bottom: 0.85rem;
  color: var(--acid);
  font-family: "Outfit", sans-serif;
  font-size: clamp(2.6rem, 5.2vw, 5.6rem);
  font-weight: 900;
  line-height: 0.88;
  letter-spacing: -0.03em;
}

.rr-panel-copy p {
  margin: 1.2rem 0 0;
  max-width: 26rem;
  position: relative;
  padding-left: 1.1rem;
  font-size: clamp(0.9rem, 1.2vw, 1.15rem);
  line-height: 1.55;
  color: rgba(255, 255, 255, 0.82);
  text-transform: uppercase;
}

.rr-finale {
  z-index: 2;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  background: var(--ink);
}

.rr-finale::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 1;
  background: linear-gradient(90deg, rgba(6, 5, 9, 0.34), rgba(6, 5, 9, 0.08), rgba(6, 5, 9, 0.42));
  pointer-events: none;
}

.rr-finale-image {
  min-width: 0;
  overflow: hidden;
  will-change: clip-path;
}

.rr-finale-top {
  clip-path: inset(0% 0% 100% 0%);
}

.rr-finale-bottom {
  clip-path: inset(100% 0% 0% 0%);
}

.rr-root img {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
  user-select: none;
}

.rr-finale-top img {
  object-position: center 35%;
}

.rr-finale-bottom img {
  object-position: center 58%;
}

.rr-final-title {
  position: absolute;
  z-index: 2;
  top: 50%;
  left: 50%;
  width: min(92%, 1050px);
  margin: 0;
  transform: translate(-50%, -50%);
  text-align: center;
  font-family: "Outfit", sans-serif;
  font-size: clamp(3.0rem, 8.5vw, 9.5rem);
  font-weight: 900;
  line-height: 0.86;
  letter-spacing: -0.03em;
  text-transform: uppercase;
  text-wrap: balance;
  color: var(--paper);
  text-shadow: 0 10px 40px rgba(0, 0, 0, 0.9);
}

.rr-line-mask {
  display: block;
  overflow: hidden;
}

.rr-line {
  display: block;
  will-change: transform, opacity;
}

.rr-lead {
  z-index: 3;
  overflow: hidden;
  transform-origin: center;
  clip-path: inset(0% 0% 0% 0%);
  background: var(--ink);
  will-change: clip-path, transform;
}

.rr-image-vignette,
.rr-shade,
.rr-flash {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.rr-shade {
  z-index: 4;
  opacity: 0;
  background: var(--ink);
  will-change: opacity;
}

.rr-flash {
  z-index: 5;
  opacity: 0;
  background: var(--acid);
  mix-blend-mode: screen;
  will-change: opacity;
}

.rr-scroll-cue {
  position: absolute;
  z-index: 5;
  right: clamp(1rem, 2.5vw, 2.5rem);
  bottom: clamp(1rem, 2.5vw, 2.5rem);
  display: flex;
  align-items: center;
  gap: 0.75rem;
  color: var(--paper);
  mix-blend-mode: difference;
  pointer-events: none;
}

.rr-scroll-cue i {
  width: 2.75rem;
  height: 2px;
  overflow: hidden;
  background: var(--acid);
  transform-origin: left;
  animation: rr-pulse 1.8s ease-in-out infinite;
}

@keyframes rr-pulse {
  0%, 100% { transform: scaleX(0.25); opacity: 0.45; }
  50% { transform: scaleX(1); opacity: 1; }
}

@media (max-width: 760px) {
  .rr-stage {
    min-height: 520px;
  }

  .rr-underlay {
    grid-template-columns: 1fr;
    grid-template-rows: repeat(2, minmax(0, 1fr));
  }

  .rr-panel {
    align-items: flex-start;
    padding: 1.25rem;
  }

  .rr-panel-left {
    padding-top: 14vh;
  }

  .rr-panel-right {
    align-items: flex-end;
    border-top: 1px solid rgba(255, 24, 1, 0.25);
    border-left: 0;
    padding-bottom: 12vh;
    padding-right: 4.4rem; /* keep clear of the floating rocket / WhatsApp / call buttons */
  }

  .rr-panel-copy {
    width: min(90%, 24rem);
  }

  .rr-panel-copy::after {
    font-size: 6rem;
    top: -0.5em;
  }

  .rr-finale {
    grid-template-columns: 1fr;
    grid-template-rows: repeat(2, minmax(0, 1fr));
  }

  .rr-final-title {
    font-size: clamp(3.0rem, 14vw, 5.5rem);
  }

  .rr-scroll-cue {
    right: 1rem;
    bottom: 1rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .rr-scroll-cue i {
    animation: none;
  }
}
`;
