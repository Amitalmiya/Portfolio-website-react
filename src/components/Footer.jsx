import { useNavigate, useLocation } from "react-router-dom";

/* ═══════════════════════════════════════════════════
   DATA
═══════════════════════════════════════════════════ */
const SOCIAL = [
  {
    label: "GitHub",
    href: "https://github.com/Amitalmiya",
    path: "M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z",
    fill: true,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/amitalmiya07/",
    path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
    fill: true,
  },
  {
    label: "Twitter / X",
    href: "https://x.com/Amitalmiya_007",
    path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
    fill: true,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/amit.amitkumaralmiya",
    path: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z",
    fill: true,
  },
];

const NAV_SECTIONS = [
  { label: "Home",     section: null       },
  { label: "About",    section: "about"    },
  { label: "Skills",   section: "skills"   },
  { label: "Projects", section: "projects" },
  { label: "Contact",  section: "contact"  },
];

const QUICK_LINKS = [
  { label: "My LinkedIn",        href: "https://www.linkedin.com/in/amitalmiya07/", external: true  },
  { label: "GitHub Profile",     href: "https://github.com/Amitalmiya",             external: true  },
  { label: "Resume / CV",        href: "https://drive.google.com/file/d/1MtVB2NoKiDF7ikc7RN6y8mLPIzoORaKS/view?usp=drive_link", external: true },
  { label: "Privacy Policy",     href: "#",  external: false },
  { label: "Terms & Conditions", href: "#",  external: false },
];

const CONTACT_INFO = [
  {
    label: "Location",
    value: "Pithoragarh, Uttarakhand, India",
    href:  null,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={16} height={16}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"/>
      </svg>
    ),
  },
  {
    label: "Phone",
    value: "+91 753 585 1403",
    href:  "tel:+917535851403",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={16} height={16}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z"/>
      </svg>
    ),
  },
  {
    label: "Email",
    value: "amitalm777@gmail.com",
    href:  "mailto:amitalm777@gmail.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={16} height={16}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25H4.5a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5H4.5a2.25 2.25 0 0 0-2.25 2.25m19.5 0-9.75 6.75L2.25 6.75"/>
      </svg>
    ),
  },
];

/* ═══════════════════════════════════════════════════
   SCROLL HELPER  (same pattern as Navbar)
═══════════════════════════════════════════════════ */
function useScrollNav() {
  const navigate    = useNavigate();
  const { pathname } = useLocation();

  return (section) => {
    const doScroll = () => {
      if (!section) { window.scrollTo({ top: 0, behavior: "smooth" }); return; }
      const el = document.getElementById(section);
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY - 68;
        window.scrollTo({ top, behavior: "smooth" });
      }
    };
    if (pathname === "/") { doScroll(); }
    else { navigate("/"); setTimeout(doScroll, 150); }
  };
}

/* ═══════════════════════════════════════════════════
   FOOTER STYLES
═══════════════════════════════════════════════════ */
const FOOTER_CSS = `
  .ftr-col-head {
    font-family: var(--serif);
    font-style: italic;
    font-size: 18px;
    font-weight: 700;
    color: #fff;
    margin-bottom: 24px;
    position: relative;
    display: inline-block;
    padding-bottom: 10px;
  }
  .ftr-col-head::after {
    content: '';
    position: absolute;
    bottom: 0; left: 0;
    width: 24px; height: 2px;
    background: var(--blue2);
    border-radius: 1px;
  }
  .ftr-nav-btn {
    display: flex; align-items: center; gap: 10px;
    background: none; border: none; cursor: pointer;
    font-family: var(--sans); font-size: 13px; font-weight: 400;
    color: rgba(255,255,255,0.5);
    padding: 4px 0;
    text-align: left;
    transition: color 0.2s, gap 0.2s;
  }
  .ftr-nav-btn:hover { color: #fff; gap: 14px; }
  .ftr-nav-btn .dot {
    width: 5px; height: 5px; border-radius: 50%;
    background: var(--blue2); opacity: 0.5; flex-shrink: 0;
    transition: opacity 0.2s;
  }
  .ftr-nav-btn:hover .dot { opacity: 1; }
  .ftr-ext-link {
    display: flex; align-items: center; gap: 10px;
    font-family: var(--sans); font-size: 13px;
    color: rgba(255,255,255,0.5);
    text-decoration: none;
    padding: 4px 0;
    transition: color 0.2s, gap 0.2s;
  }
  .ftr-ext-link:hover { color: #fff; gap: 14px; }
  .ftr-ext-link .dot {
    width: 5px; height: 5px; border-radius: 50%;
    background: var(--blue2); opacity: 0.5; flex-shrink: 0;
    transition: opacity 0.2s;
  }
  .ftr-ext-link:hover .dot { opacity: 1; }
  .ftr-contact-item {
    display: flex; align-items: flex-start; gap: 14px;
  }
  .ftr-icon-box {
    width: 34px; height: 34px; border-radius: 3px;
    background: rgba(255,255,255,0.06);
    border: 1px solid rgba(255,255,255,0.08);
    display: flex; align-items: center; justify-content: center;
    color: var(--blue2); flex-shrink: 0;
  }
  .ftr-social-btn {
    width: 38px; height: 38px;
    display: flex; align-items: center; justify-content: center;
    border-radius: 3px;
    border: 1px solid rgba(255,255,255,0.1);
    background: rgba(255,255,255,0.04);
    color: rgba(255,255,255,0.55);
    cursor: pointer;
    transition: background 0.2s, color 0.2s, border-color 0.2s, transform 0.2s;
    text-decoration: none;
  }
  .ftr-social-btn:hover {
    background: var(--blue);
    border-color: var(--blue);
    color: #fff;
    transform: translateY(-2px);
  }
  .ftr-grid {
    display: grid;
    grid-template-columns: 2fr 1fr 1fr 1.4fr;
    gap: 48px;
  }
  .ftr-get-in-touch {
    display: inline-flex; align-items: center; gap: 8px;
    padding: 10px 22px;
    font-family: var(--sans); font-size: 12px; font-weight: 600;
    letter-spacing: 0.07em; text-transform: uppercase;
    color: #fff;
    background: var(--blue);
    border: none; border-radius: 2px;
    cursor: pointer;
    text-decoration: none;
    margin-top: 28px;
    transition: background 0.2s, transform 0.2s;
  }
  .ftr-get-in-touch:hover { background: #1e40af; transform: translateY(-1px); }

  @media (max-width: 1023px) {
    .ftr-grid {
      grid-template-columns: 1fr 1fr;
      gap: 36px;
    }
  }
  @media (max-width: 599px) {
    .ftr-grid {
      grid-template-columns: 1fr;
      gap: 32px;
    }
  }
`;

function FooterStyles() {
  const { useEffect } = require !== undefined
    ? { useEffect: (fn, deps) => { /* handled below */ } }
    : {};
  return null;
}

/* ═══════════════════════════════════════════════════
   FOOTER COMPONENT
═══════════════════════════════════════════════════ */
import { useEffect } from "react";

const Footer = () => {
  const scrollTo = useScrollNav();
  const year     = new Date().getFullYear();

  useEffect(() => {
    const id = "ak-footer-styles";
    if (document.getElementById(id)) return;
    const tag = document.createElement("style");
    tag.id = id;
    tag.textContent = FOOTER_CSS;
    document.head.appendChild(tag);
  }, []);

  return (
    <footer style={{
      background: "var(--ink, #0a0a0f)",
      color: "rgba(255,255,255,0.5)",
      fontFamily: "var(--sans)",
      position: "relative",
      overflow: "hidden",
    }}>

      {/* ── Top accent gradient ── */}
      <div style={{
        height: 3, width: "100%",
        background: "linear-gradient(90deg, transparent 0%, var(--blue, #1d4ed8) 40%, #60a5fa 60%, transparent 100%)",
      }} />

      {/* ── Subtle grid bg ── */}
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        backgroundImage: "linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)",
        backgroundSize: "60px 60px",
      }} />

      {/* ── Main body ── */}
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "72px 28px 56px", position: "relative", zIndex: 1 }}>
        <div className="ftr-grid">

          {/* ── Brand column ── */}
          <div>
            <button
              onClick={() => scrollTo(null)}
              style={{
                background: "none", border: "none", cursor: "pointer",
                fontFamily: "var(--serif)", fontSize: 26, fontWeight: 900,
                color: "#60a5fa", letterSpacing: "-0.01em", marginBottom: 20,
                display: "block", padding: 0,
              }}
            >
              {"<"}<span style={{ fontStyle: "italic", color: "#fff" }}>WebDev</span>{"/>"}
            </button>

            <p style={{
              fontSize: 13, lineHeight: 1.8, color: "rgba(255,255,255,0.45)",
              maxWidth: 300, marginBottom: 28,
            }}>
              A passionate front-end developer skilled in HTML, CSS, JavaScript,
              React, and Python — building dynamic UIs, Django apps, and
              responsive interfaces with modern web technologies.
            </p>

            {/* Social icons */}
            <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
              {SOCIAL.map(({ label, href, path, fill }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="ftr-social-btn"
                >
                  <svg viewBox="0 0 24 24" width={16} height={16} fill={fill ? "currentColor" : "none"} stroke={fill ? "none" : "currentColor"} strokeWidth={fill ? 0 : 1.8}>
                    <path d={path} />
                  </svg>
                </a>
              ))}
            </div>

            {/* Availability pill */}
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              marginTop: 24, padding: "8px 14px",
              background: "rgba(34,197,94,0.08)",
              border: "1px solid rgba(34,197,94,0.2)",
              borderRadius: 2,
            }}>
              <span style={{ position: "relative", display: "inline-block", width: 8, height: 8 }}>
                <span style={{
                  position: "absolute", inset: 0, borderRadius: "50%",
                  background: "#22c55e",
                  animation: "ping 1.8s ease-out infinite",
                }} />
                <span style={{
                  position: "relative", display: "block", width: 8, height: 8,
                  borderRadius: "50%", background: "#22c55e",
                }} />
              </span>
              <span style={{ fontSize: 12, fontWeight: 600, color: "#4ade80" }}>
                Open to opportunities
              </span>
            </div>
            <style>{`@keyframes ping { 0%,100%{transform:scale(1);opacity:.7} 70%{transform:scale(2);opacity:0} }`}</style>
          </div>

          {/* ── Explore column ── */}
          <div>
            <h3 className="ftr-col-head">Explore</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {NAV_SECTIONS.map(({ label, section }) => (
                <button
                  key={label}
                  onClick={() => scrollTo(section)}
                  className="ftr-nav-btn"
                >
                  <span className="dot" />
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* ── Quick Links column ── */}
          <div>
            <h3 className="ftr-col-head">Quick Links</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {QUICK_LINKS.map(({ label, href, external }) => (
                external ? (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="ftr-ext-link">
                    <span className="dot" />
                    {label}
                  </a>
                ) : (
                  <a key={label} href={href} className="ftr-ext-link">
                    <span className="dot" />
                    {label}
                  </a>
                )
              ))}
            </div>
          </div>

          {/* ── Contact column ── */}
          <div>
            <h3 className="ftr-col-head">Get In Touch</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              {CONTACT_INFO.map(({ label, value, href, icon }) => (
                <div key={label} className="ftr-contact-item">
                  <div className="ftr-icon-box">{icon}</div>
                  <div>
                    <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(255,255,255,0.25)", marginBottom: 3 }}>
                      {label}
                    </div>
                    {href ? (
                      <a
                        href={href}
                        style={{
                          fontSize: 13, color: "rgba(255,255,255,0.6)",
                          textDecoration: "none", wordBreak: "break-all",
                          transition: "color 0.2s",
                        }}
                        onMouseEnter={e => e.currentTarget.style.color="#60a5fa"}
                        onMouseLeave={e => e.currentTarget.style.color="rgba(255,255,255,0.6)"}
                      >
                        {value}
                      </a>
                    ) : (
                      <span style={{ fontSize: 13, color: "rgba(255,255,255,0.6)" }}>{value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => scrollTo("contact")}
              className="ftr-get-in-touch"
            >
              Send a Message
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12zm0 0h7.5"/>
              </svg>
            </button>
          </div>

        </div>
      </div>

      {/* ── Divider ── */}
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }} />

      {/* ── Bottom bar ── */}
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "18px 28px", position: "relative", zIndex: 1 }}>
        <div style={{
          display: "flex", flexWrap: "wrap", alignItems: "center",
          justifyContent: "space-between", gap: 12,
        }}>
          <p style={{ fontSize: 12, color: "rgba(255,255,255,0.25)" }}>
            © {year}{" "}
            <button
              onClick={() => scrollTo(null)}
              style={{
                background: "none", border: "none", cursor: "pointer",
                fontFamily: "var(--sans)", fontSize: 12, fontWeight: 600,
                color: "#60a5fa", padding: 0, transition: "opacity 0.2s",
              }}
              onMouseEnter={e => e.currentTarget.style.opacity="0.75"}
              onMouseLeave={e => e.currentTarget.style.opacity="1"}
            >
              WebDev
            </button>
            {" "}· All Rights Reserved.
          </p>
          <p style={{ fontSize: 12, color: "rgba(255,255,255,0.25)", display: "flex", alignItems: "center", gap: 5 }}>
            Designed &amp; built with
            <svg viewBox="0 0 24 24" width={12} height={12} fill="#ef4444">
              <path d="M12 21.593c-5.63-5.539-11-10.297-11-14.402 0-3.791 3.068-5.191 5.281-5.191 1.312 0 4.151.501 5.719 4.457 1.59-3.968 4.464-4.447 5.726-4.447 2.54 0 5.274 1.621 5.274 5.181 0 4.069-5.136 8.625-11 14.402z"/>
            </svg>
            by{" "}
            <a
              href="https://github.com/Amitalmiya"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#60a5fa", fontWeight: 600, textDecoration: "none" }}
              onMouseEnter={e => e.currentTarget.style.textDecoration="underline"}
              onMouseLeave={e => e.currentTarget.style.textDecoration="none"}
            >
              Amitalmiya
            </a>
          </p>
        </div>
      </div>

    </footer>
  );
};

export default Footer;