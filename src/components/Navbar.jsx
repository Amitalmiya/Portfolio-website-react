import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

/* ═══════════════════════════════════════
   NAVBAR STYLES (injected once)
═══════════════════════════════════════ */
const navbarCSS = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=DM+Sans:wght@300;400;500;600&display=swap');

  :root {
    --ink:    #0a0a0f;
    --paper:  #f5f2ed;
    --mid:    #1a1a2e;
    --blue:   #1d4ed8;
    --blue2:  #3b82f6;
    --rule:   rgba(10,10,15,0.12);
    --serif:  'Playfair Display', Georgia, serif;
    --sans:   'DM Sans', system-ui, sans-serif;
  }

  /* ── Navbar base ── */
  .ak-nav {
    position: fixed;
    top: 0; left: 0; right: 0;
    z-index: 1000;
    transition:
      background   0.45s ease,
      box-shadow   0.45s ease,
      border-color 0.45s ease;
  }

  /* ── AT TOP: white / light navbar ── */
  .ak-nav.at-top {
    background: rgba(255, 255, 255, 0.96);
    backdrop-filter: blur(12px) saturate(160%);
    -webkit-backdrop-filter: blur(12px) saturate(160%);
    box-shadow: 0 1px 0 rgba(10,10,15,0.08);
  }

  /* ── SCROLLED: dark glass navbar ── */
  .ak-nav.scrolled {
    background: rgba(10, 10, 15, 0.90);
    backdrop-filter: blur(20px) saturate(180%);
    -webkit-backdrop-filter: blur(20px) saturate(180%);
    box-shadow: 0 1px 0 rgba(255,255,255,0.06), 0 8px 32px rgba(0,0,0,0.36);
  }

  /* ── Inner layout ── */
  .ak-nav__inner {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 40px;
    height: 72px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
  }

  /* ── Logo ── */
  .ak-nav__logo {
    display: flex;
    align-items: center;
    gap: 10px;
    text-decoration: none;
    flex-shrink: 0;
    user-select: none;
    cursor: pointer;
  }

  .ak-nav__logo-mark {
    width: 38px;
    height: 38px;
    background: var(--blue);
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 2px;
    transition: background 0.2s, transform 0.2s;
    flex-shrink: 0;
  }
  .ak-nav__logo:hover .ak-nav__logo-mark {
    background: #1e40af;
    transform: rotate(-4deg) scale(1.05);
  }

  .ak-nav__logo-letter {
    font-family: var(--serif);
    font-weight: 900;
    font-style: italic;
    font-size: 20px;
    color: #fff;
    line-height: 1;
  }

  .ak-nav__logo-text {
    display: flex;
    flex-direction: column;
    line-height: 1;
  }

  /* Logo name color: dark at top (white bg), white when scrolled (dark bg) */
  .ak-nav__logo-name {
    font-family: var(--serif);
    font-weight: 700;
    font-size: 15px;
    letter-spacing: 0.01em;
    transition: color 0.4s;
  }
  .ak-nav.at-top .ak-nav__logo-name   { color: var(--ink); }
  .ak-nav.scrolled .ak-nav__logo-name { color: #fff; }

  .ak-nav__logo-title {
    font-family: var(--sans);
    font-weight: 400;
    font-size: 10px;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    margin-top: 2px;
    transition: color 0.4s;
  }
  .ak-nav.at-top .ak-nav__logo-title   { color: rgba(10,10,15,0.45); }
  .ak-nav.scrolled .ak-nav__logo-title { color: rgba(255,255,255,0.45); }

  /* ── Desktop links ── */
  .ak-nav__links {
    display: flex;
    align-items: center;
    gap: 4px;
    list-style: none;
    margin: 0;
    padding: 0;
  }

  .ak-nav__link {
    position: relative;
    padding: 8px 14px;
    font-family: var(--sans);
    font-size: 13px;
    font-weight: 500;
    letter-spacing: 0.05em;
    text-decoration: none;
    border-radius: 2px;
    cursor: pointer;
    background: none;
    border: none;
    transition: color 0.2s, background 0.2s;
  }

  /* Link colors adapt to navbar state */
  .ak-nav.at-top .ak-nav__link {
    color: rgba(10,10,15,0.65);
  }
  .ak-nav.at-top .ak-nav__link:hover {
    color: var(--ink);
    background: rgba(10,10,15,0.06);
  }
  .ak-nav.at-top .ak-nav__link.active {
    color: var(--ink);
  }

  .ak-nav.scrolled .ak-nav__link {
    color: rgba(255,255,255,0.65);
  }
  .ak-nav.scrolled .ak-nav__link:hover {
    color: #fff;
    background: rgba(255,255,255,0.07);
  }
  .ak-nav.scrolled .ak-nav__link.active {
    color: #fff;
  }

  /* Active indicator dot */
  .ak-nav__link.active::after {
    content: '';
    position: absolute;
    bottom: 4px;
    left: 50%;
    transform: translateX(-50%);
    width: 4px;
    height: 4px;
    background: var(--blue2);
    border-radius: 50%;
  }

  /* ── CTA Button ── */
  .ak-nav__cta {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 9px 22px;
    background: var(--blue);
    color: #fff;
    font-family: var(--sans);
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 0.05em;
    border-radius: 2px;
    text-decoration: none;
    border: none;
    cursor: pointer;
    transition: background 0.2s, transform 0.2s, box-shadow 0.2s;
    flex-shrink: 0;
  }
  .ak-nav__cta:hover {
    background: #1e40af;
    transform: translateY(-1px);
    box-shadow: 0 4px 16px rgba(29,78,216,0.4);
  }

  /* ── Progress bar ── */
  .ak-nav__progress {
    position: absolute;
    bottom: 0;
    left: 0;
    height: 2px;
    background: linear-gradient(90deg, var(--blue), #7c3aed);
    transition: width 0.1s linear;
    border-radius: 0 1px 1px 0;
  }

  /* ── Hamburger ── */
  .ak-nav__burger {
    display: none;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 5px;
    width: 44px;
    height: 44px;
    border-radius: 2px;
    cursor: pointer;
    transition: background 0.2s, border-color 0.2s;
    flex-shrink: 0;
  }

  /* Burger adapts color too */
  .ak-nav.at-top .ak-nav__burger {
    background: rgba(10,10,15,0.06);
    border: 1px solid rgba(10,10,15,0.14);
  }
  .ak-nav.at-top .ak-nav__burger:hover {
    background: rgba(10,10,15,0.10);
  }
  .ak-nav.scrolled .ak-nav__burger {
    background: rgba(255,255,255,0.07);
    border: 1px solid rgba(255,255,255,0.12);
  }
  .ak-nav.scrolled .ak-nav__burger:hover {
    background: rgba(255,255,255,0.13);
  }

  .ak-nav__burger-line {
    display: block;
    width: 20px;
    height: 1.5px;
    border-radius: 1px;
    transition: transform 0.3s cubic-bezier(0.23,1,0.32,1), opacity 0.25s, background 0.4s;
    transform-origin: center;
  }
  .ak-nav.at-top .ak-nav__burger-line   { background: rgba(10,10,15,0.75); }
  .ak-nav.scrolled .ak-nav__burger-line { background: rgba(255,255,255,0.8); }

  /* Open state */
  .ak-nav__burger.open .ak-nav__burger-line:nth-child(1) {
    transform: translateY(6.5px) rotate(45deg);
  }
  .ak-nav__burger.open .ak-nav__burger-line:nth-child(2) {
    opacity: 0;
    transform: scaleX(0.1);
  }
  .ak-nav__burger.open .ak-nav__burger-line:nth-child(3) {
    transform: translateY(-6.5px) rotate(-45deg);
  }

  /* ── Mobile drawer ── */
  .ak-nav__drawer {
    position: fixed;
    top: 72px;
    left: 0;
    right: 0;
    background: rgba(10, 10, 15, 0.97);
    backdrop-filter: blur(24px);
    -webkit-backdrop-filter: blur(24px);
    border-bottom: 1px solid rgba(255,255,255,0.07);
    padding: 0;
    overflow: hidden;
    max-height: 0;
    transition: max-height 0.42s cubic-bezier(0.23,1,0.32,1), padding 0.3s;
    display: none;
  }
  .ak-nav__drawer.open {
    max-height: 480px;
    padding: 16px 0 24px;
  }

  .ak-nav__drawer-links {
    list-style: none;
    margin: 0;
    padding: 0 20px;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .ak-nav__drawer-link {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 14px 16px;
    font-family: var(--sans);
    font-size: 15px;
    font-weight: 500;
    color: rgba(255,255,255,0.7);
    text-decoration: none;
    border-radius: 2px;
    transition: color 0.18s, background 0.18s, border-color 0.18s;
    border-left: 2px solid transparent;
    cursor: pointer;
    background: none;
    border-right: none;
    border-top: none;
    border-bottom: none;
    border-left: 2px solid transparent;
    width: 100%;
    text-align: left;
  }
  .ak-nav__drawer-link:hover,
  .ak-nav__drawer-link.active {
    color: #fff;
    background: rgba(255,255,255,0.05);
    border-left-color: var(--blue2);
  }

  .ak-nav__drawer-num {
    font-family: var(--serif);
    font-style: italic;
    font-size: 11px;
    color: rgba(255,255,255,0.2);
  }

  .ak-nav__drawer-divider {
    height: 1px;
    background: rgba(255,255,255,0.06);
    margin: 12px 20px;
  }

  .ak-nav__drawer-cta {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    margin: 0 20px;
    padding: 13px;
    background: var(--blue);
    color: #fff;
    font-family: var(--sans);
    font-size: 14px;
    font-weight: 600;
    border-radius: 2px;
    text-decoration: none;
    transition: background 0.2s;
    cursor: pointer;
    border: none;
  }
  .ak-nav__drawer-cta:hover {
    background: #1e40af;
  }

  /* ── Responsive ── */
  @media (max-width: 768px) {
    .ak-nav__links,
    .ak-nav__cta {
      display: none !important;
    }
    .ak-nav__burger {
      display: flex;
    }
    .ak-nav__drawer {
      display: block;
    }
    .ak-nav__inner {
      padding: 0 20px;
    }
  }

  @media (max-width: 480px) {
    .ak-nav__logo-title {
      display: none;
    }
  }

  /* ── Smooth scroll padding ── */
  html {
    scroll-behavior: smooth;
    scroll-padding-top: 80px;
  }
`;

function NavbarStyles() {
  useEffect(() => {
    const id = "ak-navbar-styles";
    if (document.getElementById(id)) return;
    const tag = document.createElement("style");
    tag.id = id;
    tag.textContent = navbarCSS;
    document.head.appendChild(tag);
    return () => tag.remove();
  }, []);
  return null;
}

/* ═══════════════════════════════════════
   NAV LINKS DATA
   - Items with `sectionId` scroll to a
     section on the homepage (#id).
   - Items with only `to` do a full route
     navigate (e.g. a dedicated /contact page).
═══════════════════════════════════════ */
const NAV_LINKS = [
  { label: "Home",     sectionId: null,       to: "/",         num: "01" },
  { label: "About",    sectionId: "about",    to: "/",         num: "02" },
  { label: "Skills",   sectionId: "skills",   to: "/",         num: "03" },
  { label: "Projects", sectionId: "projects", to: "/",         num: "04" },
  { label: "Contact",  sectionId: "contact",  to: "/contact",  num: "05" },
];

/* ═══════════════════════════════════════
   NAVBAR COMPONENT
═══════════════════════════════════════ */
const Navbar = () => {
  const location  = useLocation();
  const navigate  = useNavigate();
  const [scrolled,  setScrolled]  = useState(false);
  const [progress,  setProgress]  = useState(0);
  const [menuOpen,  setMenuOpen]  = useState(false);
  const [activeId,  setActiveId]  = useState(null); // currently visible section
  const navRef = useRef(null);

  /* ── Scroll: glass effect + progress bar + section spy ── */
  useEffect(() => {
    const SECTION_IDS = NAV_LINKS
      .filter(l => l.sectionId)
      .map(l => l.sectionId);

    const handleScroll = () => {
      const scrollY = window.scrollY;

      // White ↔ dark glass transition at 24 px
      setScrolled(scrollY > 24);

      // Reading progress (0–100)
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docH > 0 ? Math.min(100, (scrollY / docH) * 100) : 0);

      // Section spy — find topmost section past the navbar
      const OFFSET = 100;
      let current = null;
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= OFFSET) {
          current = id;
        }
      }
      setActiveId(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* Close drawer on route change */
  useEffect(() => { setMenuOpen(false); }, [location.pathname]);

  /* Close drawer on outside click */
  useEffect(() => {
    if (!menuOpen) return;
    const handler = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) setMenuOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [menuOpen]);

  /* Lock body scroll when drawer open */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  /* ── Smooth-scroll helper ──
     If we're already on "/" scroll directly.
     If on another route, navigate to "/" first,
     then scroll after the page has rendered.         */
  const scrollToSection = (sectionId, closeMenu = false) => {
    if (closeMenu) setMenuOpen(false);
    if (!sectionId) {
      // "Home" — scroll to very top
      if (location.pathname !== "/") {
        navigate("/");
        setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 80);
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }

    const doScroll = () => {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    if (location.pathname !== "/") {
      navigate("/");
      // Give React + browser a tick to render the homepage
      setTimeout(doScroll, 120);
    } else {
      doScroll();
    }
  };

  /* ── Active state logic ──
     On "/": use section spy.
     On other routes: match by `to`.            */
  const isActive = (link) => {
    if (location.pathname !== "/") {
      // Exact match for non-home routes (e.g. /contact)
      return location.pathname === link.to && link.to !== "/";
    }
    // On home: first link (Home) is active only when no section is highlighted
    if (!link.sectionId) return activeId === null;
    return activeId === link.sectionId;
  };

  return (
    <>
      <NavbarStyles />

      <nav
        ref={navRef}
        className={`ak-nav ${scrolled ? "scrolled" : "at-top"}`}
        role="navigation"
        aria-label="Main navigation"
      >
        {/* Reading progress bar */}
        <div
          className="ak-nav__progress"
          style={{ width: `${progress}%` }}
          role="progressbar"
          aria-valuenow={Math.round(progress)}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Reading progress"
        />

        <div className="ak-nav__inner">

          {/* ── Logo ── */}
          <button
            className="ak-nav__logo"
            onClick={() => scrollToSection(null)}
            aria-label="Amit Kumar — scroll to top"
            style={{ background: "none", border: "none", padding: 0 }}
          >
            <div className="ak-nav__logo-mark">
              <span className="ak-nav__logo-letter">
                <img src="./public/logo.png" alt="logo" />
              </span>
            </div>
            <div className="ak-nav__logo-text">
              <span className="ak-nav__logo-name">Amit Kumar</span>
              <span className="ak-nav__logo-title">Web Developer</span>
            </div>
          </button>

          {/* ── Desktop links ── */}
          <ul className="ak-nav__links" role="list">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <button
                  className={`ak-nav__link${isActive(link) ? " active" : ""}`}
                  onClick={() => scrollToSection(link.sectionId)}
                  aria-current={isActive(link) ? "page" : undefined}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>

          {/* ── CTA ── */}
          <button
            className="ak-nav__cta"
            onClick={() => scrollToSection("contact")}
            aria-label="Get in touch with Amit Kumar"
          >
            Hire Me
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3" />
            </svg>
          </button>

          {/* ── Hamburger ── */}
          <button
            className={`ak-nav__burger${menuOpen ? " open" : ""}`}
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="ak-mobile-drawer"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            <span className="ak-nav__burger-line" />
            <span className="ak-nav__burger-line" />
            <span className="ak-nav__burger-line" />
          </button>
        </div>

        {/* ── Mobile Drawer ── */}
        <div
          id="ak-mobile-drawer"
          className={`ak-nav__drawer${menuOpen ? " open" : ""}`}
          aria-hidden={!menuOpen}
        >
          <ul className="ak-nav__drawer-links" role="list">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <button
                  className={`ak-nav__drawer-link${isActive(link) ? " active" : ""}`}
                  onClick={() => scrollToSection(link.sectionId, true)}
                  aria-current={isActive(link) ? "page" : undefined}
                >
                  {link.label}
                  <span className="ak-nav__drawer-num">{link.num}</span>
                </button>
              </li>
            ))}
          </ul>

          <div className="ak-nav__drawer-divider" />

          <button
            className="ak-nav__drawer-cta"
            onClick={() => scrollToSection("contact", true)}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12zm0 0h7.5" />
            </svg>
            Get In Touch
          </button>
        </div>
      </nav>
    </>
  );
};

export default Navbar;