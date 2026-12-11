"use client";

import React, { useRef, useState, useEffect, useCallback } from "react";
import gsap from "gsap";
import { ArrowRight } from "lucide-react";
import SwapArrow from "./SwapArrow";
import SeoBannerRightVideo from "./SeoBannerRightVideo";
import { getStorageUrl } from "../utils/storageAsset";

const DIRECTIONS = ["up", "down", "left", "right"];
const getRandomDirection = () =>
  DIRECTIONS[Math.floor(Math.random() * DIRECTIONS.length)];

const getDirectionOffset = (dir, dist = 120) => {
  switch (dir) {
    case "up":
      return { x: 0, y: -dist };
    case "down":
      return { x: 0, y: dist };
    case "left":
      return { x: -dist, y: 0 };
    case "right":
      return { x: dist, y: 0 };
    default:
      return { x: 0, y: -dist };
  }
};

const getOppositeDirection = (dir) => {
  switch (dir) {
    case "up":
      return "down";
    case "down":
      return "up";
    case "left":
      return "right";
    case "right":
      return "left";
    default:
      return "down";
  }
};

const triggerPortalLoop = (letterEl) => {
  if (!letterEl || gsap.isTweening(letterEl)) return;
  const dir = getRandomDirection();
  const outOffset = getDirectionOffset(dir, 120);
  const inOffset = getDirectionOffset(getOppositeDirection(dir), 120);

  gsap
    .timeline()
    .to(letterEl, {
      x: `${outOffset.x}%`,
      y: `${outOffset.y}%`,
      duration: 0.22,
      ease: "power2.in",
    })
    .set(letterEl, {
      x: `${inOffset.x}%`,
      y: `${inOffset.y}%`,
    })
    .to(letterEl, {
      x: "0%",
      y: "0%",
      duration: 0.38,
      ease: "power2.out",
    });
};

const HERO_HEADLINES = {
  "seo-geo": {
    line1: "BEST SEO COMPANY IN COIMBATORE.",
    line2: "FOR GOOGLE & AI SEARCH RANKINGS.",
  },
  "paid-media": {
    line1: "PPC COMPANY IN COIMBATORE.",
    line2: "THAT TURNS AD SPEND INTO REAL LEADS.",
  },
  "web-foundry": {
    line1: "WEBSITE DEVELOPMENT COMPANY IN COIMBATORE.",
    line2: "THAT BUILDS SITES THAT SELL.",
  },
  "website-development-company-coimbatore": {
    line1: "WEBSITE DEVELOPMENT COMPANY IN COIMBATORE.",
    line2: "THAT BUILDS SITES THAT SELL.",
  },
  "web-development-company-coimbatore": {
    line1: "WEBSITE DEVELOPMENT COMPANY IN COIMBATORE.",
    line2: "THAT BUILDS SITES THAT SELL.",
  },
  "viral-social": {
    line1: "SOCIAL MEDIA MARKETING COMPANY IN COIMBATORE.",
    line2: "THAT GROWS REAL FOLLOWERS INTO CUSTOMERS.",
  },
  "influencer-network": {
    line1: "INFLUENCER MARKETING AGENCY IN COIMBATORE.",
    line2: "THAT TURNS CREATORS INTO CUSTOMERS.",
  },
  "content-smithy": {
    line1: "CONTENT MARKETING AGENCY IN COIMBATORE.",
    line2: "THAT TURNS WORDS INTO CUSTOMERS.",
  },
  "inbox-edge": {
    line1: "EMAIL MARKETING COMPANY IN COIMBATORE.",
    line2: "THAT TURNS YOUR LIST INTO REVENUE.",
  },
  "brand-anvil": {
    line1: "BRAND POSITIONING AGENCY IN COIMBATORE.",
    line2: "THAT MAKES YOU THE OBVIOUS CHOICE.",
  },
  "visual-id": {
    line1: "BRAND IDENTITY DESIGN AGENCY IN COIMBATORE.",
    line2: "THAT MAKES YOU UNFORGETTABLE.",
  },
  "commercial-video": {
    line1: "VIDEO PRODUCTION COMPANY IN COIMBATORE.",
    line2: "THAT MAKES VIDEOS THAT SELL.",
  },
  "cro-revenue": {
    line1: "CONVERSION RATE OPTIMIZATION SERVICES IN COIMBATORE.",
    line2: "THAT TURN VISITORS INTO BUYERS.",
  },
  "reputation-shield": {
    line1: "BRAND REPUTATION MANAGEMENT COMPANY IN COIMBATORE.",
    line2: "THAT TURNS TRUST INTO CUSTOMERS.",
  },
};

HERO_HEADLINES["seo-company-coimbatore"] = HERO_HEADLINES["seo-geo"];
HERO_HEADLINES["ppc-company-coimbatore"] = HERO_HEADLINES["paid-media"];
HERO_HEADLINES["website-development-company-coimbatore"] = HERO_HEADLINES["web-foundry"];
HERO_HEADLINES["web-development-company-coimbatore"] = HERO_HEADLINES["web-foundry"];
HERO_HEADLINES["social-media-marketing-company-coimbatore"] = HERO_HEADLINES["viral-social"];
HERO_HEADLINES["social-media-agency-coimbatore"] = HERO_HEADLINES["viral-social"];
HERO_HEADLINES["content-marketing-agency-coimbatore"] = HERO_HEADLINES["content-smithy"];
HERO_HEADLINES["content-marketing-company-coimbatore"] = HERO_HEADLINES["content-smithy"];
HERO_HEADLINES["email-marketing-company-coimbatore"] = HERO_HEADLINES["inbox-edge"];
HERO_HEADLINES["email-marketing-agency-coimbatore"] = HERO_HEADLINES["inbox-edge"];
HERO_HEADLINES["brand-positioning-agency-coimbatore"] = HERO_HEADLINES["brand-anvil"];
HERO_HEADLINES["brand-positioning-company-coimbatore"] = HERO_HEADLINES["brand-anvil"];
HERO_HEADLINES["brand-identity-design-agency-coimbatore"] = HERO_HEADLINES["visual-id"];
HERO_HEADLINES["brand-identity-design-company-coimbatore"] = HERO_HEADLINES["visual-id"];
HERO_HEADLINES["influencer-marketing-coimbatore"] = HERO_HEADLINES["influencer-network"];
HERO_HEADLINES["brand-reputation-management-coimbatore"] = HERO_HEADLINES["reputation-shield"];
HERO_HEADLINES["video-production-editing-company-coimbatore"] = HERO_HEADLINES["commercial-video"];

const HERO_SKILLS = {
  "seo-geo": [
    "GOOGLE SERP #1", "NEURAL GEO CITATIONS", "CHATGPT VECTORS", "PERPLEXITY ENGINE",
    "GEMINI 1.5 PRO", "STRUCTURED JSON-LD", "100/100 CORE WEB VITALS", "LOCAL MAPS 3-PACK",
    "AUTHORITY PR SEED SETS", "SUB-200MS HYDRATION", "KNOWLEDGE GRAPH VERIFIED"
  ],
  "paid-media": [
    "GOOGLE SEARCH ADS", "META CAPI TRACKING", "ALGORITHMIC ROAS ENGINE", "NEGATIVE KEYWORD SHIELDS",
    "REELS & STORY ADS", "YOUTUBE INTENT TARGETING", "ADVANTAGE+ BIDDING", "HIGH-CONVERTING LANDERS"
  ],
  "web-foundry": [
    "SUB-200MS LOAD SPEED", "100/100 CORE WEB VITALS", "REACT & NEXT.JS JAMSTACK", "ZERO BLOAT ENGINEERING",
    "HEADLESS CMS INTEGRATION", "MOBILE-FIRST ARCHITECTURE", "ENTERPRISE SECURITY", "ECOMMERCE CHECKOUT"
  ],
  "viral-social": [
    "SHORT-FORM VIRAL REELS", "ORGANIC ALGORITHM HACKS", "COMMUNITY ENGAGEMENT", "TIKTOK & INSTAGRAM GROWTH",
    "TREND HIJACKING MATRIX", "SCROLL-STOPPING HOOKS", "HIGH-RETENTION EDITING", "AUDIENCE NURTURING"
  ],
  "influencer-network": [
    "VETTED CREATOR ROSTER", "FRAUD-FREE AUDIENCES", "UTM TRACKED SALES", "COIMBATORE & REGIONAL CREATORS",
    "UGC LICENSING RIGHTS", "MULTI-TIER INFLUENCER STACKS", "DIRECT REVENUE ATTRIBUTION", "STORY PROMO BLITZ"
  ],
  "content-smithy": [
    "AUTHORITATIVE PILLARS", "HIGH INFORMATION GAIN", "TOPICAL SEMANTIC MAPS", "ORIGINAL EDITORIAL RESEARCH",
    "AI-RESISTANT COPYWRITING", "TOP-OF-FUNNEL LEAD MAGNETS", "LINK-EARNING ASSETS", "CONVERSION STORYTELLING"
  ],
  "inbox-edge": [
    "HYPER-SEGMENTED FLOWS", "WELCOME CONVERSION SERIES", "ABANDONED CART RECOVERY", "ZERO-SPAM DELIVERABILITY",
    "HIGH-LTV NURTURING", "DYNAMIC REPEAT PURCHASE", "ENGAGEMENT RE-ACTIVATION", "VIP LOYALTY CAMPAIGNS"
  ],
  "brand-anvil": [
    "CATEGORY MONOPOLY", "STRATEGIC POSITIONING", "UNBEATABLE VALUE MOAT", "COMPETITIVE DIFFERENTIATION",
    "EXECUTIVE MESSAGING PILLARS", "BRAND VOICE ARCHITECTURE", "PREMIUM PRICING POWER", "MARKET PERCEPTION FORGE"
  ],
  "visual-id": [
    "ICONIC BRAND IDENTITY", "ENTERPRISE DESIGN SYSTEMS", "TYPOGRAPHY & COLOR MATRIX", "VECTOR LOGOMARKS",
    "PACKAGING & COLLATERAL", "MOTION BRAND GUIDELINES", "UNMISTAKABLE VISUAL MOAT", "SCALABLE ASSET LIBRARIES"
  ],
  "commercial-video": [
    "CINEMATIC AD FILMS", "COMMERCIAL SCRIPTWRITING", "HIGH-END 4K PRODUCTION", "SOUND DESIGN & COLOR GRADE",
    "DIRECT RESPONSE CUTDOWNS", "FOUNDER BRAND DOCUMENTARIES", "PRODUCT DEMO SHOWCASES", "MULTI-PLATFORM RATIOS"
  ],
  "cro-revenue": [
    "HEATMAP & BEHAVIOR MAPPING", "RIGOROUS A/B SPLIT TESTING", "CHECKOUT FRICTION REMOVAL", "FORM DROP-OFF DIAGNOSTICS",
    "VALUE PROPOSITION TESTING", "MOBILE CONVERSION LIFT", "REVENUE PER VISITOR MAX", "BEHAVIORAL PSYCHOLOGY"
  ],
  "reputation-shield": [
    "ACTIVE 5-STAR REVIEW ENGINE", "SENTIMENT SHIELDING", "GOOGLE BUSINESS DEFENSE", "EXECUTIVE BRAND PROTECTION",
    "CRISIS COMMUNICATIONS", "REVIEW VELOCITY STABILIZER", "NEGATIVE SEARCH SUPPRESSION", "POLICY COMPLIANT AUDITS"
  ]
};

HERO_SKILLS["seo-company-coimbatore"] = HERO_SKILLS["seo-geo"];
HERO_SKILLS["ppc-company-coimbatore"] = HERO_SKILLS["paid-media"];
HERO_SKILLS["website-development-company-coimbatore"] = HERO_SKILLS["web-foundry"];
HERO_SKILLS["web-development-company-coimbatore"] = HERO_SKILLS["web-foundry"];
HERO_SKILLS["social-media-marketing-company-coimbatore"] = HERO_SKILLS["viral-social"];
HERO_SKILLS["social-media-agency-coimbatore"] = HERO_SKILLS["viral-social"];
HERO_SKILLS["content-marketing-agency-coimbatore"] = HERO_SKILLS["content-smithy"];
HERO_SKILLS["content-marketing-company-coimbatore"] = HERO_SKILLS["content-smithy"];
HERO_SKILLS["email-marketing-company-coimbatore"] = HERO_SKILLS["inbox-edge"];
HERO_SKILLS["email-marketing-agency-coimbatore"] = HERO_SKILLS["inbox-edge"];
HERO_SKILLS["brand-positioning-agency-coimbatore"] = HERO_SKILLS["brand-anvil"];
HERO_SKILLS["brand-positioning-company-coimbatore"] = HERO_SKILLS["brand-anvil"];
HERO_SKILLS["brand-identity-design-agency-coimbatore"] = HERO_SKILLS["visual-id"];
HERO_SKILLS["brand-identity-design-company-coimbatore"] = HERO_SKILLS["visual-id"];
HERO_SKILLS["influencer-marketing-coimbatore"] = HERO_SKILLS["influencer-network"];
HERO_SKILLS["brand-reputation-management-coimbatore"] = HERO_SKILLS["reputation-shield"];
HERO_SKILLS["video-production-editing-company-coimbatore"] = HERO_SKILLS["commercial-video"];

export default function SeoSajanHero({ data, slug, onOpenModal, isActive = true }) {
  const containerRef = useRef(null);
  const taglineContainerRef = useRef(null);
  const rectRef = useRef(null);

  const updateRect = useCallback(() => {
    if (taglineContainerRef.current) {
      rectRef.current = taglineContainerRef.current.getBoundingClientRect();
    }
  }, []);

  const handleMouseMove = (e) => {
    if (!taglineContainerRef.current) return;
    if (!rectRef.current) updateRect();
    const rect = rectRef.current;
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    taglineContainerRef.current.style.setProperty("--spotlight-x", `${x}px`);
    taglineContainerRef.current.style.setProperty("--spotlight-y", `${y}px`);
  };

  const handleMouseEnter = (e) => {
    updateRect();
    if (taglineContainerRef.current) {
      if (rectRef.current) {
        const x = e.clientX - rectRef.current.left;
        const y = e.clientY - rectRef.current.top;
        taglineContainerRef.current.style.setProperty("--spotlight-x", `${x}px`);
        taglineContainerRef.current.style.setProperty("--spotlight-y", `${y}px`);
      }
      taglineContainerRef.current.style.setProperty("--spotlight-size", "75px");
    }
  };

  const handleMouseLeave = () => {
    if (taglineContainerRef.current) {
      taglineContainerRef.current.style.setProperty("--spotlight-size", "0px");
    }
  };


  const currentSlug = data?.slug || slug || "seo-geo";
  const isSeo =
    currentSlug === "seo-geo" ||
    currentSlug === "seo-company-coimbatore" ||
    data?.slug === "seo-geo" ||
    data?.slug === "seo-company-coimbatore";

  const isPaidMedia =
    currentSlug === "paid-media" ||
    currentSlug === "ppc-company-coimbatore" ||
    data?.slug === "paid-media" ||
    data?.slug === "ppc-company-coimbatore";

  const isWebFoundry =
    currentSlug === "web-foundry" ||
    currentSlug === "website-development-company-coimbatore" ||
    currentSlug === "web-development-company-coimbatore" ||
    data?.slug === "web-foundry" ||
    data?.slug === "website-development-company-coimbatore" ||
    data?.slug === "web-development-company-coimbatore";

  const isViralSocial =
    currentSlug === "viral-social" ||
    currentSlug === "social-media-marketing-company-coimbatore" ||
    currentSlug === "social-media-agency-coimbatore" ||
    data?.slug === "viral-social" ||
    data?.slug === "social-media-marketing-company-coimbatore" ||
    data?.slug === "social-media-agency-coimbatore";
  const isInfluencer =
    currentSlug === "influencer-network" ||
    currentSlug === "influencer-marketing-coimbatore" ||
    data?.slug === "influencer-network" ||
    data?.slug === "influencer-marketing-coimbatore";
  const isCommercialVideo =
    currentSlug === "commercial-video" ||
    currentSlug === "video-production-editing-company-coimbatore" ||
    data?.slug === "commercial-video" ||
    data?.slug === "video-production-editing-company-coimbatore";
  const isEmailMarketing =
    currentSlug === "inbox-edge" ||
    currentSlug === "email-marketing-company-coimbatore" ||
    currentSlug === "email-marketing-agency-coimbatore" ||
    data?.slug === "inbox-edge" ||
    data?.slug === "email-marketing-company-coimbatore" ||
    data?.slug === "email-marketing-agency-coimbatore";
  const isContentMarketing =
    currentSlug === "content-smithy" ||
    currentSlug === "content-marketing-agency-coimbatore" ||
    currentSlug === "content-marketing-company-coimbatore" ||
    data?.slug === "content-smithy" ||
    data?.slug === "content-marketing-agency-coimbatore" ||
    data?.slug === "content-marketing-company-coimbatore";

  const hasRightVideo = isSeo || isPaidMedia || isWebFoundry || isViralSocial || isInfluencer || isCommercialVideo || isEmailMarketing || isContentMarketing;
  const isBannerVideoLocal = isInfluencer || isCommercialVideo || isEmailMarketing || isContentMarketing;
  const bannerVideoSrc = isPaidMedia
    ? "/paidmediabannervideo.mp4"
    : isWebFoundry
    ? "/websitebannervideo.mp4"
    : isViralSocial
    ? "/socialmediabannervideo.mp4"
    : isInfluencer
    ? "/influencerbannervideo.mp4"
    : isCommercialVideo
    ? "/video-production.mp4"
    : isEmailMarketing
    ? "/email-marketing.mp4"
    : isContentMarketing
    ? "/content-marketing.mp4"
    : "/seobannerrightvideo.mp4";

  useEffect(() => {
    updateRect();
    const win = typeof globalThis !== "undefined" ? globalThis.window : null;
    if (win) {
      win.addEventListener("resize", updateRect);
      win.addEventListener("scroll", updateRect, { passive: true });
    }
    return () => {
      if (win) {
        win.removeEventListener("resize", updateRect);
        win.removeEventListener("scroll", updateRect);
      }
    };
  }, [updateRect]);

  useEffect(() => {
    const letters = containerRef.current?.querySelectorAll(".bf-portal-letter");
    if (!letters?.length) return;

    if (!isActive) {
      gsap.set(letters, { opacity: 0 });
      return;
    }

    letters.forEach((el, idx) => {
      const dir = getRandomDirection();
      const offset = getDirectionOffset(dir, 120);
      gsap.fromTo(
        el,
        { x: `${offset.x}%`, y: `${offset.y}%`, opacity: 0 },
        {
          x: "0%",
          y: "0%",
          opacity: 1,
          duration: 0.65,
          delay: 0.12 + idx * 0.02,
          ease: "power3.out",
        }
      );
    });
  }, [currentSlug, isActive]);

  const headlineConfig = HERO_HEADLINES[currentSlug] || {
    line1: data?.title ? data.title.split(" ").slice(0, 4).join(" ").toUpperCase() + "." : "OWN THE CATEGORY.",
    line2: data?.title ? data.title.split(" ").slice(4).join(" ").toUpperCase() + "." : "COMMAND THE MARKET.",
  };
  const line1 = headlineConfig.line1;
  const line2 = headlineConfig.line2;

  const skillsList = HERO_SKILLS[currentSlug] || (
    data?.pillars ? data.pillars.map((p) => p.title.replace(/—.*$/, "").trim().toUpperCase()) : HERO_SKILLS["seo-geo"]
  );

  const taglineBase = Array.isArray(data?.subtitle)
    ? data.subtitle[0]
    : data?.subtitle || "Traditional agencies rely on generic templates and unverified vanity metrics. BrandForge engineers high-performance architectures that command market authority.";

  const primaryBtnText = data?.heroButtonText
    ? data.heroButtonText.replace("→", "").trim().toUpperCase()
    : "IGNITE YOUR DOMINANCE";

  return (
    <section ref={containerRef} id="hero-banner" className="bf-montarville-hero-root">
      <style>{`
        .bf-montarville-hero-root {
          position: relative;
          min-height: 86vh;
          background: #000000;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: clamp(70px, 8.5vw, 105px) clamp(24px, 5vw, 64px) clamp(24px, 3.5vw, 40px);
          overflow: hidden;
          color: #FAFAFC;
        }

        /* Video Background */
        .bf-hero-video-wrap {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          overflow: hidden;
          z-index: 0;
          pointer-events: none;
        }

        .bf-hero-video {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          opacity: 0.95;
        }

        /* Image Background for Non-Video Dashboards */
        .bf-hero-image-wrap {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          overflow: hidden;
          z-index: 0;
          pointer-events: none;
        }

        .bf-hero-bg-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          opacity: 0.28;
          filter: contrast(1.15) saturate(1.1);
          transform: scale(1.05);
        }

        .bf-hero-img-overlay {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at 60% 40%, rgba(9, 9, 12, 0.45) 0%, #000000 85%),
                      linear-gradient(to bottom, rgba(9, 9, 12, 0.4) 0%, #000000 100%);
        }

        /* Ambient Architectural Background Geometry */
        .bf-montarville-bg-geometry {
          position: absolute;
          right: -80px;
          top: 8%;
          width: clamp(500px, 55vw, 920px);
          height: auto;
          pointer-events: none;
          z-index: 1;
          opacity: 0.42;
        }

        /* 2-Column Hero Main Row */
        .bf-hero-main-row {
          position: relative;
          z-index: 2;
          width: 100%;
        }

        .bf-hero-main-row.has-right-video {
          display: grid;
          grid-template-columns: 1fr 1.05fr;
          align-items: center;
          gap: clamp(28px, 4vw, 56px);
        }

        .bf-hero-main-row.has-right-video .bf-montarville-left-col {
          max-width: 100%;
        }

        .bf-hero-main-row.has-right-video .bf-sajan-headline-line {
          font-size: clamp(34px, 4.6vw, 74px);
        }

        .bf-hero-main-row.has-right-video .bf-sajan-tagline-wrap {
          max-width: 600px;
          margin-bottom: clamp(24px, 3vw, 36px);
        }

        .bf-hero-main-row.has-right-video .bf-sajan-tagline-base,
        .bf-hero-main-row.has-right-video .bf-sajan-tagline-inverted {
          font-size: clamp(13.5px, 1.05vw, 15.5px);
          line-height: 1.65;
        }

        .bf-hero-right-col {
          display: flex;
          justify-content: center;
          align-items: center;
          width: 100%;
          position: relative;
        }

        @media (max-width: 1024px) {
          .bf-hero-main-row.has-right-video {
            grid-template-columns: 1fr;
            gap: 40px;
          }
          .bf-hero-main-row.has-right-video .bf-sajan-headline-line {
            font-size: clamp(32px, 5.8vw, 60px);
          }
        }

        /* Left-Side Editorial Layout Column */
        .bf-montarville-left-col {
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          max-width: 860px;
        }

        .bf-sajan-headline-block {
          margin-bottom: clamp(24px, 3vw, 36px);
        }

        .bf-sajan-headline-line {
          font-family: "General Sans", "Outfit", -apple-system, sans-serif;
          font-size: clamp(34px, 5.2vw, 76px);
          font-weight: 800;
          line-height: 1.05;
          letter-spacing: -0.04em;
          color: #FAFAFC;
          text-transform: uppercase;
          margin: 0;
          word-break: break-word;
        }

        .bf-sajan-headline-line.accent {
          color: #FF1801;
          margin-top: 4px;
        }

        .bf-portal-word {
          display: inline-block;
          white-space: nowrap;
          margin-right: 0.28em;
        }

        .bf-portal-mask {
          display: inline-block;
          overflow: hidden;
          vertical-align: top;
          cursor: pointer;
        }

        .bf-portal-letter {
          display: inline-block;
          will-change: transform;
          user-select: none;
          transition: color 0.15s ease;
        }

        .bf-portal-mask:hover .bf-portal-letter {
          color: #FF1801;
        }

        .bf-sajan-headline-line.accent .bf-portal-mask:hover .bf-portal-letter {
          color: #FFFFFF;
        }

        .bf-sajan-tagline-wrap {
          position: relative;
          max-width: 760px;
          margin-bottom: clamp(30px, 4vw, 44px);
          --spotlight-size: 0px;
          --spotlight-x: 0px;
          --spotlight-y: 0px;
          cursor: crosshair;
        }

        .bf-sajan-tagline-base {
          font-family: "Plus Jakarta Sans", sans-serif;
          font-size: clamp(14px, 1.1vw, 16.5px);
          line-height: 1.62;
          color: rgba(250, 250, 252, 0.72);
          font-weight: 400;
          margin: 0;
        }

        /* Inverted Lens: White circle with Black text */
        .bf-sajan-tagline-spotlight {
          position: absolute;
          inset: 0;
          background: #FFFFFF;
          clip-path: circle(var(--spotlight-size) at var(--spotlight-x) var(--spotlight-y));
          -webkit-clip-path: circle(var(--spotlight-size) at var(--spotlight-x) var(--spotlight-y));
          transition: clip-path 0.04s linear, -webkit-clip-path 0.04s linear;
          pointer-events: none;
          user-select: none;
          overflow: hidden;
        }

        .bf-sajan-tagline-inverted {
          font-family: "Plus Jakarta Sans", sans-serif;
          font-size: clamp(14px, 1.1vw, 16.5px);
          line-height: 1.62;
          color: #000000;
          font-weight: 600;
          margin: 0;
        }

        /* Two-Button CTA Row */
        .bf-montarville-cta-row {
          display: flex;
          align-items: center;
          gap: 16px;
          flex-wrap: wrap;
        }

        .bf-montarville-btn-primary {
          appearance: none;
          background: #FF1801;
          border: 1px solid #FF1801;
          color: #FFFFFF;
          padding: 16px 28px;
          border-radius: 9999px;
          display: inline-flex;
          align-items: center;
          gap: 12px;
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
          font-size: 0.76rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          cursor: pointer;
          transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.25s ease, background-color 0.2s ease;
        }

        .bf-montarville-btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 30px rgba(255, 24, 1, 0.4);
          background: #d8352b;
        }

        .bf-btn-dot-white {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #FFFFFF;
          display: inline-block;
        }

        .bf-btn-dot-red {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #FF1801;
          display: inline-block;
        }

        .bf-montarville-btn-secondary {
          appearance: none;
          background: transparent;
          border: 1px solid rgba(255, 255, 255, 0.18);
          color: #FAFAFC;
          padding: 16px 26px;
          border-radius: 9999px;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
          font-size: 0.76rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          text-decoration: none;
          cursor: pointer;
          transition: border-color 0.2s ease, background 0.2s ease, transform 0.2s ease;
        }

        .bf-montarville-btn-secondary:hover {
          border-color: #FF1801;
          background: rgba(255, 24, 1, 0.08);
          transform: translateY(-2px);
        }

        /* Marquee Ticker Strip */
        .bf-sajan-marquee-wrapper {
          position: relative;
          z-index: 2;
          width: 100%;
          margin-top: clamp(40px, 6vw, 64px);
          overflow: hidden;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          padding-top: 18px;
          mask-image: linear-gradient(90deg, transparent 0%, black 8%, black 92%, transparent 100%);
          -webkit-mask-image: linear-gradient(90deg, transparent 0%, black 8%, black 92%, transparent 100%);
        }

        .bf-sajan-marquee-track {
          display: flex;
          align-items: center;
          gap: clamp(28px, 4vw, 52px);
          width: max-content;
          animation: bfMarquee 38s linear infinite;
        }

        @keyframes bfMarquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        .bf-sajan-skill-cell {
          display: inline-flex;
          align-items: center;
          gap: 14px;
        }

        .bf-sajan-skill-text {
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
          font-size: clamp(0.7rem, 0.9vw, 0.78rem);
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.7);
          white-space: nowrap;
        }

        .bf-sajan-star-icon {
          width: 14px;
          height: 14px;
          color: #FF1801;
          flex-shrink: 0;
        }

        @media (max-width: 768px) {
          .bf-montarville-hero-root {
            padding: 85px 20px 30px;
          }
          .bf-montarville-cta-row {
            flex-direction: column;
            align-items: stretch;
          }
          .bf-montarville-btn-primary,
          .bf-montarville-btn-secondary {
            justify-content: center;
          }
        }
      `}</style>

      {/* ── BACKGROUND MEDIA ── */}
      {!hasRightVideo && (
        <div className="bf-hero-image-wrap" aria-hidden="true">
          <img
            src={getStorageUrl(data?.bannerBg || "/banner-seo-geo-bg.jpg")}
            alt=""
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="bf-hero-bg-img"
          />
          <div className="bf-hero-img-overlay" />
        </div>
      )}

      {/* ARCHITECTURAL BACKGROUND GEOMETRY */}
      {!hasRightVideo && (
        <div className="bf-montarville-bg-geometry" aria-hidden="true">
          <svg viewBox="0 0 1000 800" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="650" cy="400" r="340" stroke="rgba(255, 255, 255, 0.06)" strokeWidth="1.5" />
            <circle cx="850" cy="520" r="280" stroke="rgba(255, 255, 255, 0.04)" strokeWidth="1.5" />
            <circle cx="500" cy="300" r="220" stroke="rgba(255, 24, 1, 0.1)" strokeWidth="1.5" />
            <line x1="300" y1="120" x2="900" y2="720" stroke="rgba(255, 255, 255, 0.04)" strokeWidth="1.5" />
          </svg>
        </div>
      )}

      {/* 2-COLUMN HERO MAIN ROW */}
      <div className={`bf-hero-main-row ${hasRightVideo ? "has-right-video" : ""}`}>
        {/* LEFT-SIDE EDITORIAL CONTENT BLOCK */}
        <div className="bf-montarville-left-col">
          {/* MASSIVE KINETIC PORTAL-MASK HEADLINE */}
          <div className="bf-sajan-headline-block">
            <h1 className="bf-sajan-headline-line">
              {line1.split(" ").map((word, wIdx) => (
                <span key={wIdx} className="bf-portal-word">
                  {word.split("").map((char, cIdx) => (
                    <span
                      key={cIdx}
                      className="bf-portal-mask"
                      onMouseEnter={(e) => {
                        const letter = e.currentTarget.querySelector(
                          ".bf-portal-letter"
                        );
                        triggerPortalLoop(letter);
                      }}
                    >
                      <span className="bf-portal-letter">{char}</span>
                    </span>
                  ))}
                </span>
              ))}
            </h1>

            <h2 className="bf-sajan-headline-line accent">
              {line2.split(" ").map((word, wIdx) => (
                <span key={wIdx} className="bf-portal-word">
                  {word.split("").map((char, cIdx) => (
                    <span
                      key={cIdx}
                      className="bf-portal-mask"
                      onMouseEnter={(e) => {
                        const letter = e.currentTarget.querySelector(
                          ".bf-portal-letter"
                        );
                        triggerPortalLoop(letter);
                      }}
                    >
                      <span className="bf-portal-letter">{char}</span>
                    </span>
                  ))}
                </span>
              ))}
            </h2>
          </div>

          {/* INVERTED SPOTLIGHT TAGLINE */}
          <div
            ref={taglineContainerRef}
            className="bf-sajan-tagline-wrap"
            onMouseMove={handleMouseMove}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            {/* BASE LAYER: Light text on dark background */}
            <p className="bf-sajan-tagline-base">{taglineBase}</p>

            {/* SPOTLIGHT LENS: White circle with black text */}
            <div className="bf-sajan-tagline-spotlight" aria-hidden="true">
              <p className="bf-sajan-tagline-inverted">{taglineBase}</p>
            </div>
          </div>

          {/* TWO-BUTTON CTA ROW */}
          <div className="bf-montarville-cta-row">
            <button
              type="button"
              onClick={onOpenModal}
              className="bf-montarville-btn-primary"
            >
              <span className="bf-btn-dot-white" />
              <span>{primaryBtnText}</span>
              <SwapArrow dir="right" size={15} color="#FFFFFF" />
            </button>

            <a href="#deliverables" className="bf-montarville-btn-secondary">
              <span className="bf-btn-dot-red" />
              <span>EXPLORE CAPABILITIES</span>
              <ArrowRight size={15} />
            </a>
          </div>
        </div>

        {/* RIGHT-SIDE VIDEO COLUMN */}
        {hasRightVideo && (
          <div className="bf-hero-right-col">
            <SeoBannerRightVideo videoSrc={bannerVideoSrc} isLocal={isBannerVideoLocal} isActive={isActive} />
          </div>
        )}
      </div>

      {/* MARQUEE TICKER STRIP */}
      <div className="bf-sajan-marquee-wrapper" aria-hidden="true">
        <div className="bf-sajan-marquee-track">
          {[...skillsList, ...skillsList].map((item, idx) => (
            <div key={idx} className="bf-sajan-skill-cell">
              <span className="bf-sajan-skill-text">{item}</span>
              <svg
                className="bf-sajan-star-icon"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12 0C12 0 14.5 9.5 24 12C14.5 14.5 12 24 12 24C12 24 9.5 14.5 0 12C9.5 9.5 12 0 12 0Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                  fill="none"
                />
              </svg>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
