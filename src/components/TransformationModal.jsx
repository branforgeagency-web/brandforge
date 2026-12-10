"use client";

import React, { useEffect, useRef } from "react";
import TargetCursor from "./TargetCursor";
import { X } from "lucide-react";
import LetsTalkForm from "./LetsTalkForm";

export default function TransformationModal({ isOpen, onClose }) {
  const cardRef = useRef(null);
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
      if (window.__lenis) {
        window.__lenis.stop();
      }
    } else {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
      if (window.__lenis) {
        window.__lenis.start();
      }
    }
    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
      if (window.__lenis) {
        window.__lenis.start();
      }
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="bf-modal-backdrop" onClick={(e) => {
      if (e.target === e.currentTarget) onClose();
    }}>
      <style>{modalStyles}</style>

      <TargetCursor
        container={cardRef}
        targetSelector=".lt-field, .lt-submit-btn, .bf-modal-close"
        spinDuration={2.7}
        hoverDuration={0.2}
        size={30}
        cornerSize={16}
        thickness={2.5}
        padding={7}
        dotSize={4}
        cursorColor="#ffffff"
        cursorColorOnTarget="#ffffff"
        blendMode="difference"
        parallaxOn
        matchRadius
        clickEffect
        hideDefaultCursor
      />

      <div className="bf-modal-card" ref={cardRef}>
        {/* CLOSE BUTTON */}
        <button
          type="button"
          className="bf-modal-close"
          onClick={onClose}
          aria-label="Close enquiry modal"
        >
          <X size={20} />
        </button>

        {/* UNIFIED LETS TALK FORM */}
        <LetsTalkForm
          title="LET'S TALK"
          subtitle="Get in touch with our strategy team & expect a response within 4 hours"
          showLogo={true}
          onSuccess={onClose}
        />
      </div>
    </div>
  );
}

const modalStyles = `
  .bf-modal-backdrop {
    position: fixed;
    inset: 0;
    z-index: 99999;
    background: rgba(0, 0, 0, 0.72);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    display: grid;
    place-items: center;
    overflow-y: auto;
    padding: clamp(16px, 3vw, 32px);
    animation: bfFadeIn 0.25s ease-out;
  }

  @keyframes bfFadeIn {
    from { opacity: 0; transform: scale(0.97); }
    to { opacity: 1; transform: scale(1); }
  }

  .bf-modal-card {
    position: relative;
    width: 100%;
    max-width: 480px;
    padding: clamp(24px, 5vw, 36px);
    background: #000000;
    border: 1px solid rgba(255, 24, 1, 0.35);
    box-shadow: 0 25px 70px rgba(0, 0, 0, 0.75), 0 0 40px rgba(255, 24, 1, 0.12);
    border-radius: 20px;
    color: #FFFFFF;
    font-family: "Outfit", "Plus Jakarta Sans", sans-serif;
  }

  .bf-modal-close {
    position: absolute;
    top: 18px;
    right: 18px;
    background: #000000;
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    border: 1px solid rgba(255, 255, 255, 0.15);
    color: #FFFFFF;
    width: 36px;
    height: 36px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: background 0.2s ease, border-color 0.2s ease;
    z-index: 10;
  }

  .bf-modal-close:hover {
    background: #FF1801;
    border-color: #FF1801;
  }

  /* pitch-black form fields inside the modal */
  .bf-modal-card .lt-field input,
  .bf-modal-card .lt-field select,
  .bf-modal-card .lt-field textarea,
  .bf-modal-card .lt-field input:focus,
  .bf-modal-card .lt-field select:focus,
  .bf-modal-card .lt-field textarea:focus {
    background: #000000;
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
  }

  .bf-modal-card .lt-field select option {
    background: #000000;
  }
`;
