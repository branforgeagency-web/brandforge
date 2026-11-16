"use client";

import { getStorageUrl } from "../utils/storageAsset";

import { serviceUrl, isServicePath } from "../data/servicesData";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname, useRouter } from "next/navigation";
import ServicesMegaMenu from "./ServicesMegaMenu";
import {
  Home,
  Users,
  Layers3,
  Phone,
  ArrowUpRight,
  Menu,
  X,
  ChevronDown,
} from "lucide-react";

/* ───────────────────────────────────────────────────────────────────────────
   BRANDFORGE SITE NAVBAR (FULLY RESPONSIVE MOBILE DRAWER)
   Sleek glassmorphic floating bar with robust vertical mobile navigation.
   ─────────────────────────────────────────────────────────────────────────── */

const NAVIGATION_ITEMS = [
  { label: "Home", to: "/", icon: Home },
  { label: "Who We Are", to: "/about", icon: Users },
  { label: "Services", to: "/#stacked-services", icon: Layers3, isServices: true },
  { label: "Contact", to: "/contact", icon: Phone },
];

const MOBILE_SERVICES = [
  { label: "01 · SEO & GEO Supremacy", slug: "seo-geo" },
  { label: "02 · Paid Media Scaling", slug: "paid-media" },
  { label: "03 · Website Development", slug: "web-foundry" },
  { label: "04 · Social Media Dominance", slug: "viral-social" },
  { label: "05 · Influencer Marketing", slug: "influencer-network" },
  { label: "06 · Content Marketing", slug: "content-smithy" },
  { label: "07 · Email Marketing", slug: "inbox-edge" },
  { label: "08 · Brand Positioning", slug: "brand-anvil" },
  { label: "09 · Brand Identity Design", slug: "visual-id" },
  { label: "10 · Commercial Video", slug: "commercial-video" },
  { label: "11 · CRO Revenue Lift", slug: "cro-revenue" },
  { label: "12 · Reputation Management", slug: "reputation-shield" },
];

export default function SiteNavbar({ path: propPath, navigate: propNavigate, onOpenModal }) {
  const router = useRouter();
  const pathname = usePathname();
  const path = propPath || pathname;
  const navigate = propNavigate || ((to) => router.push(to));
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [servicesMegaOpen, setServicesMegaOpen] = useState(false);

  /* lock page scroll while the menu layer is open; Esc closes it */
  useEffect(() => {
    if (!menuOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    try { window.__lenis?.stop(); } catch (_) {}
    const onKey = (e) => { if (e.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      try { window.__lenis?.start(); } catch (_) {}
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!servicesMegaOpen) return;
    try {
      MOBILE_SERVICES.forEach((srv) => router.prefetch(serviceUrl(srv.slug)));
    } catch (_) {}
  }, [servicesMegaOpen, router]);

  useEffect(() => {
    setMenuOpen(false);
    setMobileServicesOpen(false);
    setServicesMegaOpen(false);
  }, [path]);

  const go = (to, keepMegaOpen = false) => {
    if (to.startsWith("/#")) {
      const targetId = to.replace("/#", "");
      const scrollToEl = () => {
        const el = document.getElementById(targetId);
        if (el) {
          if (typeof window !== "undefined" && window.__lenis) {
            window.__lenis.scrollTo(el, { offset: -80, duration: 0.95 });
          } else {
            el.scrollIntoView({ behavior: "smooth" });
          }
        }
      };

      if (path !== "/") {
        navigate("/");
        setTimeout(scrollToEl, 250);
      } else {
        scrollToEl();
      }
    } else {
      navigate(to);
    }
    setMenuOpen(false);
    setMobileServicesOpen(false);
    if (!keepMegaOpen) setServicesMegaOpen(false);
  };

  return (
    <>
      <header className="liquid-nav__root">
        <style>{styles}</style>

        <nav className="liquid-nav__bar" aria-label="Primary navigation">
          {/* MENU BUTTON: hamburger icon + "MENU" text */}
          <button
            type="button"
            className="liquid-nav__menu-btn"
            onClick={() => {
              setServicesMegaOpen(false);
              setMenuOpen(true);
            }}
            aria-label="Open menu"
            aria-expanded={menuOpen}
          >
            <span className="liquid-nav__menu-label">MENU</span>
            <span className="liquid-nav__menu-icon" aria-hidden="true">
              <Menu size={20} />
            </span>
          </button>
        </nav>
      </header>

      {/* FULL-SCREEN MENU LAYER */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="bf-menu-layer"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ clipPath: "circle(0% at 94% 5%)" }}
            animate={{ clipPath: "circle(150% at 94% 5%)" }}
            exit={{ clipPath: "circle(0% at 94% 5%)", transition: { duration: 0.55, ease: [0.76, 0, 0.24, 1] } }}
            transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="bf-menu-glow" aria-hidden="true" />

            <div className="bf-menu-top">
              <a
                href="/"
                className="liquid-nav__brand-logo"
                onClick={(e) => {
                  if (!e.ctrlKey && !e.metaKey) {
                    e.preventDefault();
                    go("/");
                  }
                }}
                aria-label="BrandForge Home"
                style={{ textDecoration: "none" }}
              >
                <Image src={getStorageUrl("/brandforge-logo.png")} alt="BrandForge Logo" width={160} height={36} className="liquid-nav__logo-img" style={{ width: "auto", height: "auto" }} />
              </a>

              <button
                type="button"
                className="liquid-nav__menu-btn"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
              >
                <span className="liquid-nav__menu-label">CLOSE</span>
                <span className="liquid-nav__menu-icon" aria-hidden="true">
                  <X size={20} />
                </span>
              </button>
            </div>

            <div className="bf-menu-body">
              <ul className="bf-menu-list">
                {NAVIGATION_ITEMS.map(({ label, to, isServices }, i) => {
                  const isActive = path === to || (isServices && isServicePath(path));
                  return (
                    <motion.li
                      key={label}
                      className="bf-menu-li"
                      initial={{ y: 70, opacity: 0 }}
                      animate={{ y: 0, opacity: 1, transition: { delay: 0.35 + i * 0.09, duration: 0.6, ease: [0.16, 1, 0.3, 1] } }}
                      exit={{ y: 30, opacity: 0, transition: { duration: 0.2 } }}
                    >
                      <a
                        href={to}
                        className={`bf-menu-link${isActive ? " is-active" : ""}`}
                        onClick={(e) => {
                          if (isServices) {
                            e.preventDefault();
                            setMenuOpen(false);
                            setServicesMegaOpen(true);
                          } else if (!e.ctrlKey && !e.metaKey) {
                            e.preventDefault();
                            go(to);
                          }
                        }}
                      >
                        <span className="bf-menu-num">0{i + 1}</span>
                        <span className="bf-menu-text">{label}</span>
                        <ArrowUpRight size={26} className="bf-menu-arrow" />
                      </a>

                    </motion.li>
                  );
                })}
              </ul>

              <motion.div
                className="bf-menu-side"
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1, transition: { delay: 0.7, duration: 0.6, ease: [0.16, 1, 0.3, 1] } }}
                exit={{ opacity: 0, transition: { duration: 0.15 } }}
              >
                <button
                  type="button"
                  className="liquid-nav__mobile-cta"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenModal();
                  }}
                >
                  <span>LET'S TALK NOW</span>
                  <ArrowUpRight size={16} />
                </button>
                <a className="bf-menu-phone" href="tel:+918122241364">
                  <Phone size={16} />
                  <span>+91 81222 41364</span>
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 12 SERVICES MEGA LAYOUT MODAL */}
      <ServicesMegaMenu
        isOpen={servicesMegaOpen}
        onClose={() => {
          /* closing the services layer returns to the main menu layer */
          setServicesMegaOpen(false);
          setMenuOpen(true);
        }}
        onSelectService={(targetUrl) => {
          if (targetUrl === path) {
            setServicesMegaOpen(false);
            return;
          }
          /* keep the services layer on screen until the new page has loaded
             (it closes itself when the path changes), so the home screen never flashes */
          go(targetUrl, true);
          setTimeout(() => setServicesMegaOpen(false), 8000);
        }}
        onOpenConsultation={() => {
          setServicesMegaOpen(false);
          onOpenModal();
        }}
      />
    </>
  );
}

const styles = /* css */ `
  .liquid-nav__root {
    position: fixed;
    top: 16px;
    left: 0;
    right: 0;
    z-index: 130;
    padding: 0 clamp(12px, 3vw, 32px);
    pointer-events: none;
    transition: transform 0.4s ease, opacity 0.3s ease;
  }

  body.is-video-intro-active .liquid-nav__root {
    transform: translateY(-120%);
    opacity: 0;
  }

  .liquid-nav__bar {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    width: 100%;
    pointer-events: none;
  }

  .liquid-nav__brand-logo {
    pointer-events: auto;
    display: flex;
    align-items: center;
    height: 52px;
    padding: 0;
    border: none;
    border-radius: 0;
    background: transparent;
    box-shadow: none;
  }

  .liquid-nav__logo-img {
    height: 30px;
    width: auto;
    object-fit: contain;
    transition: opacity 0.25s ease;
  }

  .liquid-nav__brand-logo:hover .liquid-nav__logo-img {
    opacity: 0.88;
  }

  .liquid-nav__menu-btn {
    pointer-events: auto;
    display: inline-flex;
    align-items: center;
    gap: 12px;
    height: 52px;
    padding: 0 8px 0 22px;
    border: 1px solid rgba(255, 255, 255, 0.18);
    border-radius: 999px;
    background: #000000;
    color: #FFFFFF;
    cursor: pointer;
    box-shadow: 0 12px 35px rgba(0, 0, 0, 0.45);
    transition: border-color 0.25s ease, background 0.25s ease;
  }

  .liquid-nav__menu-btn:hover {
    border-color: #FF1801;
  }

  .liquid-nav__menu-label {
    font-family: "JetBrains Mono", "Outfit", monospace;
    font-size: 0.78rem;
    font-weight: 800;
    letter-spacing: 0.18em;
  }

  .liquid-nav__menu-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 38px;
    height: 38px;
    border-radius: 50%;
    background: #FF1801;
    color: #FFFFFF;
    transition: transform 0.35s ease;
  }

  .liquid-nav__menu-btn:hover .liquid-nav__menu-icon {
    transform: rotate(90deg);
  }

  /* FULL-SCREEN MENU LAYER */
  .bf-menu-layer {
    position: fixed;
    inset: 0;
    z-index: 200;
    background: #000000;
    color: #FFFFFF;
    overflow-y: auto;
    overscroll-behavior: contain;
  }

  .bf-menu-glow {
    position: absolute;
    inset: 0;
    pointer-events: none;
    background:
      radial-gradient(60% 50% at 90% 0%, rgba(255, 24, 1, 0.28) 0%, rgba(255, 24, 1, 0) 70%),
      radial-gradient(50% 40% at 0% 100%, rgba(255, 24, 1, 0.16) 0%, rgba(255, 24, 1, 0) 70%);
  }

  .bf-menu-top {
    position: relative;
    z-index: 2;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px clamp(12px, 3vw, 32px);
  }

  .bf-menu-body {
    position: relative;
    z-index: 2;
    display: grid;
    grid-template-columns: minmax(0, 1.7fr) minmax(0, 1fr);
    gap: clamp(24px, 5vw, 80px);
    align-items: start;
    max-width: 1280px;
    margin: 0 auto;
    padding: clamp(24px, 6vh, 64px) clamp(20px, 4vw, 48px) 60px;
  }

  .bf-menu-list {
    list-style: none;
    margin: 0;
    padding: 0;
  }

  .bf-menu-li {
    border-bottom: 1px solid rgba(255, 255, 255, 0.12);
    overflow: hidden;
  }

  .bf-menu-link {
    display: flex;
    align-items: center;
    gap: clamp(14px, 2vw, 28px);
    padding: clamp(14px, 2.2vh, 24px) 0;
    color: #FFFFFF;
    text-decoration: none;
    cursor: pointer;
    transition: color 0.25s ease, padding-left 0.35s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .bf-menu-link:hover,
  .bf-menu-link.is-active {
    color: #FF1801;
    padding-left: 12px;
  }

  .bf-menu-num {
    font-family: "JetBrains Mono", monospace;
    font-size: 0.8rem;
    font-weight: 700;
    letter-spacing: 0.14em;
    color: #FF1801;
    min-width: 28px;
  }

  .bf-menu-text {
    flex: 1;
    font-family: "Outfit", sans-serif;
    font-size: clamp(2rem, 5.2vw, 4.2rem);
    font-weight: 900;
    line-height: 1;
    letter-spacing: -0.02em;
    text-transform: uppercase;
  }

  .bf-menu-arrow {
    flex-shrink: 0;
    opacity: 0.6;
    transition: transform 0.35s ease, opacity 0.25s ease;
  }

  .bf-menu-link:hover .bf-menu-arrow {
    opacity: 1;
  }

  .bf-menu-services {
    overflow: hidden;
  }

  .bf-menu-services-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
    padding: 4px 0 22px 56px;
  }

  .bf-menu-services-grid .sub-item.view-all {
    grid-column: 1 / -1;
    font-family: inherit;
  }

  .bf-menu-side {
    display: flex;
    flex-direction: column;
    gap: 18px;
    padding-top: 12px;
  }

  .bf-menu-phone {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    color: rgba(255, 255, 255, 0.85);
    text-decoration: none;
    font-family: "Plus Jakarta Sans", sans-serif;
    font-size: 1rem;
    font-weight: 700;
    transition: color 0.2s ease;
  }

  .bf-menu-phone:hover {
    color: #FF1801;
  }

  .bf-menu-phone svg {
    color: #FF1801;
  }

  .sub-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 10px 14px;
    border-radius: 10px;
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid rgba(255, 255, 255, 0.08);
    color: rgba(255, 255, 255, 0.85);
    text-decoration: none;
    font-size: 0.85rem;
    font-weight: 600;
    cursor: pointer;
    text-align: left;
    transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease;
  }

  .sub-item.view-all {
    color: #FF1801;
    font-weight: 800;
    background: rgba(255, 24, 1, 0.1);
    border-color: rgba(255, 24, 1, 0.25);
  }

  .sub-item:hover, .sub-item.is-active {
    background: rgba(255, 24, 1, 0.2);
    color: #FFFFFF;
    border-color: rgba(255, 24, 1, 0.4);
  }

  .liquid-nav__mobile-cta {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    width: 100%;
    height: 54px;
    background: #FF1801;
    color: #FFFFFF;
    border: none;
    border-radius: 14px;
    font-family: "Outfit", sans-serif;
    font-size: 0.95rem;
    font-weight: 800;
    letter-spacing: 0.04em;
    cursor: pointer;
    transition: background 0.2s ease, transform 0.2s ease;
  }

  .liquid-nav__mobile-cta:hover {
    background: #d8342a;
    transform: translateY(-1px);
  }

  @media (max-width: 860px) {
    .bf-menu-body {
      grid-template-columns: 1fr;
    }
    .bf-menu-services-grid {
      grid-template-columns: 1fr;
      padding-left: 0;
    }
    .bf-menu-num {
      display: none;
    }
  }

  @media (max-width: 480px) {
    .liquid-nav__menu-label {
      font-size: 0.7rem;
    }
  }
`;
