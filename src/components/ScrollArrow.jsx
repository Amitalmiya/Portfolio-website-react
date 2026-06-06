import React, { useState, useEffect } from "react";

const ScrollArrow = () => {
  const [visible, setVisible] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setScrollPct(pct);
      setVisible(scrollTop > 300);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  // SVG circle progress
  const radius = 18;
  const circumference = 2 * Math.PI * radius;
  const dash = (scrollPct / 100) * circumference;

  return (
    <>
      <style>{`
        @keyframes arrowFadeIn {
          from { opacity: 0; transform: translateY(12px) scale(0.9); }
          to   { opacity: 1; transform: translateY(0)   scale(1);   }
        }
        @keyframes arrowFadeOut {
          from { opacity: 1; transform: translateY(0)   scale(1);   }
          to   { opacity: 0; transform: translateY(12px) scale(0.9); }
        }
        .scroll-arrow-btn {
          position: fixed;
          bottom: 32px;
          right: 32px;
          width: 48px;
          height: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          border: none;
          background: transparent;
          padding: 0;
          z-index: 999;
          transition: transform 0.2s ease;
        }
        .scroll-arrow-btn:hover { transform: translateY(-3px); }
        .scroll-arrow-btn:hover .arrow-icon { color: #fff; }
        .scroll-arrow-btn:hover .bg-circle { fill: #1d4ed8; }
        .scroll-arrow-visible {
          animation: arrowFadeIn 0.35s cubic-bezier(0.22,1,0.36,1) both;
          pointer-events: auto;
        }
        .scroll-arrow-hidden {
          animation: arrowFadeOut 0.3s ease both;
          pointer-events: none;
        }
        .bg-circle  { transition: fill 0.2s; }
        .arrow-icon { transition: color 0.2s; }

        @media (max-width: 640px) {
          .scroll-arrow-btn { bottom: 20px; right: 20px; }
        }
      `}</style>

      <button
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className={`scroll-arrow-btn ${visible ? "scroll-arrow-visible" : "scroll-arrow-hidden"}`}
      >
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
          {/* Shadow */}
          <circle cx="24" cy="25" r="19" fill="rgba(0,0,0,0.12)" />

          {/* Background circle */}
          <circle className="bg-circle" cx="24" cy="24" r="19" fill="#0a0a0f" />

          {/* Border ring */}
          <circle cx="24" cy="24" r="19" stroke="rgba(255,255,255,0.1)" strokeWidth="1" fill="none" />

          {/* Progress ring */}
          <circle
            cx="24" cy="24" r={radius}
            stroke="#1d4ed8"
            strokeWidth="2.5"
            fill="none"
            strokeDasharray={`${dash} ${circumference}`}
            strokeLinecap="round"
            transform="rotate(-90 24 24)"
            style={{ transition: "stroke-dasharray 0.1s linear" }}
          />

          {/* Arrow icon */}
          <g className="arrow-icon" style={{ color: "rgba(255,255,255,0.85)" }}>
            <path
              d="M24 30 L24 18"
              stroke="currentColor" strokeWidth="2" strokeLinecap="round"
            />
            <path
              d="M19 23 L24 18 L29 23"
              stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
              fill="none"
            />
          </g>
        </svg>
      </button>
    </>
  );
};

export default ScrollArrow;