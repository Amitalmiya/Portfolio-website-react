import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Mail, MapPin } from "lucide-react"
import { FaGithub, FaLinkedin } from "react-icons/fa";
import ScrollArrow from "../components/ScrollArrow";

/* ═══════════════════════════════════════
   INTERSECTION-OBSERVER HOOK
═══════════════════════════════════════ */
function useReveal(threshold = 0.12) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) { setVisible(true); obs.disconnect(); }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

/* ═══════════════════════════════════════
   DATA
═══════════════════════════════════════ */
const SKILLS = [
  { name: "HTML5 & CSS3",         pct: 95, color: "#f97316" },
  { name: "JavaScript (ES6+)",    pct: 85, color: "#eab308" },
  { name: "React.js",             pct: 82, color: "#38bdf8" },
  { name: "Bootstrap / Tailwind", pct: 88, color: "#818cf8" },
  { name: "Python",               pct: 88, color: "#34d399" },
  { name: "Django",               pct: 80, color: "#10b981" },
  { name: "Git & GitHub",         pct: 85, color: "#f472b6" },
  { name: "REST APIs",            pct: 75, color: "#fb923c" },
  { name: "MySQL",                pct: 72, color: "#a200ff" },
  { name: "OOPS",                 pct: 70, color: "#cbff0a" },
];

const TOOLS = [
  "VS Code","NodeJs","PHP","GitHub Pages",
  "Laravel","PostSQL","Shopify","MongoDB","Chrome DevTools","NextJs",
];

const PROJECTS = [
  {
    title: "Portfolio Website",
    desc: "Responsive personal portfolio built with React.js and Tailwind CSS, featuring smooth animations and clean design.",
    tags: ["React", "Tailwind", "React Router"],
    accent: "#2563EB", // Blue
    num: "01",
  },
  {
    title: "Django Blog Platform",
    desc: "Full-stack blog with authentication, CRUD operations, comment system, and admin dashboard.",
    tags: ["Python", "Django", "SQLite"],
    accent: "#10B981", // Emerald
    num: "02",
  },
  {
    title: "Weather Dashboard",
    desc: "Real-time weather app consuming OpenWeatherMap API, with 5-day forecast and location search.",
    tags: ["JavaScript", "REST API", "CSS3"],
    accent: "#F59E0B", // Amber
    num: "03",
  },
  {
    title: "E-Commerce Website",
    desc: "Modern online shopping platform with product catalog, cart, checkout, and payment integration.",
    tags: ["React", "Node.js", "MongoDB"],
    accent: "#EF4444", // Red
    num: "04",
  },
  {
    title: "Gym Website",
    desc: "Fitness website featuring workout plans, trainer profiles, membership management, and responsive UI.",
    tags: ["React", "Bootstrap", "Firebase"],
    accent: "#8B5CF6", // Violet
    num: "05",
  },
  {
    title: "Smart Task Manager",
    desc: "Task management application with drag-and-drop functionality, reminders, and productivity analytics.",
    tags: ["React", "Express", "MySQL"],
    accent: "#06B6D4", // Cyan
    num: "06",
  },
];

const EDUCATION = [
  {
    degree: "B.Tech — Computer Science & Engineering",
    school: "Nanhi Pari Seemant Engineering Institute, Pithoragarh",
    board:  "Uttarakhand Technical University (UTU)",
    year:   "2024",
    gpa:    "7.8 CGPA",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>
      </svg>
    ),
  },
  {
    degree: "Intermediate — 12th Grade (PCM)",
    school: "Vivekanand Vidya Mandir Inter College, Pithoragarh",
    board:  "Uttarakhand Board of School Education (UBSE)",
    year:   "2020",
    gpa:    "72%",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>
      </svg>
    ),
  },
  {
    degree: "High School — 10th Grade",
    school: "Vivekanand Vidya Mandir Inter College, Pithoragarh",
    board:  "Uttarakhand Board of School Education (UBSE)",
    year:   "2018",
    gpa:    "68%",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>
      </svg>
    ),
  },
];

const CONTACT_INFO = [
  {
    icon: <Mail size={17} />,
    label: "Email",
    value: "amitalm777@gmail.com",
    href:  "mailto:amitalm777@gmail.com",
  },
  {
    icon: <MapPin size={17} />,
    label: "Location",
    value: "Chandigarh, India",
    href:  null,
  },
  {
    icon: <FaGithub size={17} />,
    label: "GitHub",
    value: "github.com/Amitalmiya",
    href:  "https://github.com/Amitalmiya",
  },
  {
    icon: <FaLinkedin size={17} />,
    label: "LinkedIn",
    value: "linkedin.com/in/amitalmiya07",
    href:  "https://www.linkedin.com/in/amitalmiya07",
  },
];

/* ═══════════════════════════════════════
   GLOBAL STYLES  (includes new responsive + modal CSS)
═══════════════════════════════════════ */
const globalCSS = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=DM+Sans:wght@300;400;500;600&display=swap');

  :root {
    --ink:   #0a0a0f;
    --paper: #f5f2ed;
    --mid:   #1a1a2e;
    --blue:  #1d4ed8;
    --blue2: #3b82f6;
    --rule:  rgba(10,10,15,0.12);
    --serif: 'Playfair Display', Georgia, serif;
    --sans:  'DM Sans', system-ui, sans-serif;
  }

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body { font-family: var(--sans); background: var(--paper); color: var(--ink); }

  .ak-reveal {
    opacity: 0; transform: translateY(28px);
    transition: opacity 0.7s ease, transform 0.7s ease;
  }
  .ak-reveal.is-visible { opacity: 1; transform: translateY(0); }

  .skill-fill { transition: width 1.1s cubic-bezier(0.22,1,0.36,1); }

  .ak-link { position: relative; display: inline-block; }
  .ak-link::after {
    content: ''; position: absolute; left: 0; bottom: -2px;
    width: 0; height: 2px; background: var(--blue);
    transition: width 0.25s ease;
  }
  .ak-link:hover::after { width: 100%; }

  @keyframes marquee {
    from { transform: translateX(0); }
    to   { transform: translateX(-50%); }
  }
  .marquee-track { animation: marquee 22s linear infinite; }

  @keyframes pulse-ring {
    0%   { transform: scale(1);   opacity: .7; }
    70%  { transform: scale(1.9); opacity: 0;  }
    100% { transform: scale(1);   opacity: 0;  }
  }
  .pulse-ring { animation: pulse-ring 1.8s ease-out infinite; }

  @keyframes blob-drift {
    0%,100% { transform: translate(0,0) scale(1); }
    33%      { transform: translate(30px,-20px) scale(1.04); }
    66%      { transform: translate(-20px,15px) scale(0.97); }
  }
  .blob   { animation: blob-drift 12s ease-in-out infinite; }
  .blob-2 { animation: blob-drift 15s ease-in-out infinite reverse; }
  .blob-3 { animation: blob-drift 18s ease-in-out infinite 3s; }

  .stat-num { font-family: var(--serif); font-style: italic; }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(32px); }
    to   { opacity: 1; transform: translateY(0);    }
  }
  .hero-line-1 { animation: fadeUp 0.8s cubic-bezier(0.22,1,0.36,1) 0.1s both; }
  .hero-line-2 { animation: fadeUp 0.8s cubic-bezier(0.22,1,0.36,1) 0.25s both; }
  .hero-line-3 { animation: fadeUp 0.8s cubic-bezier(0.22,1,0.36,1) 0.40s both; }
  .hero-line-4 { animation: fadeUp 0.8s cubic-bezier(0.22,1,0.36,1) 0.55s both; }
  .hero-line-5 { animation: fadeUp 0.8s cubic-bezier(0.22,1,0.36,1) 0.70s both; }
  .hero-line-6 { animation: fadeUp 0.8s cubic-bezier(0.22,1,0.36,1) 0.85s both; }

  @keyframes bob {
    0%,100% { transform: translateY(0) translateX(-50%); }
    50%      { transform: translateY(8px) translateX(-50%); }
  }

  .hero-stripes {
    background-image: repeating-linear-gradient(
      -45deg, transparent, transparent 40px,
      rgba(255,255,255,0.012) 40px, rgba(255,255,255,0.012) 41px
    );
  }

  /* ── Contact bar items ── */
  .contact-bar-item {
    display: flex; align-items: center; gap: 12px;
    padding: 18px 28px;
    border-right: 1px solid rgba(255,255,255,0.08);
    transition: background 0.2s;
    cursor: default;
    flex: 1;
    min-width: 180px;
  }
  .contact-bar-item:last-child { border-right: none; }
  .contact-bar-item.clickable { cursor: pointer; text-decoration: none; }
  .contact-bar-item.clickable:hover { background: rgba(255,255,255,0.04); }

  /* ── Footer shimmer ── */
  @keyframes shimmer {
    0%   { background-position: -200% center; }
    100% { background-position:  200% center; }
  }
  .shimmer-text {
    background: linear-gradient(90deg, #60a5fa 0%, #fff 40%, #60a5fa 60%, #fff 100%);
    background-size: 200% auto;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    animation: shimmer 4s linear infinite;
  }

  /* ── Process card ── */
  .process-card {
    transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
  }
  .process-card:hover {
    transform: translateY(-6px);
    box-shadow: 0 20px 48px rgba(0,0,0,0.08);
    border-color: rgba(29,78,216,0.25) !important;
  }

  /* ── Education timeline ── */
  .edu-card {
    transition: transform 0.25s ease, box-shadow 0.25s ease;
  }
  .edu-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 16px 40px rgba(0,0,0,0.08);
  }

  /* ── Modal overlay ── */
  @keyframes modalIn {
    from { opacity: 0; transform: scale(0.95) translateY(16px); }
    to   { opacity: 1; transform: scale(1) translateY(0); }
  }
  .modal-panel { animation: modalIn 0.35s cubic-bezier(0.22,1,0.36,1) both; }

  /* ── Contact input icons wrapper ── */
  .input-icon-wrap { position: relative; }
  .input-icon-wrap svg {
    position: absolute; left: 14px; top: 50%; transform: translateY(-50%);
    color: #9ca3af; pointer-events: none;
  }
  .input-icon-wrap textarea ~ svg {
    top: 14px; transform: none;
  }
  .input-with-icon { padding-left: 42px !important; }
  .textarea-with-icon { padding-left: 42px !important; padding-top: 12px !important; }

  /* ══════════════════════════════════════
     RESPONSIVE BREAKPOINTS
  ══════════════════════════════════════ */

  /* Tablet ≤ 900px */
  @media (max-width: 900px) {
    .about-grid       { grid-template-columns: 1fr !important; gap: 48px !important; }
    .about-img-side   { display: none !important; }
    .contact-grid     { grid-template-columns: 1fr !important; gap: 40px !important; }
    .skills-grid      { grid-template-columns: 1fr !important; gap: 0 !important; }
    .edu-timeline     { flex-direction: column !important; }
    .edu-connector    { display: none !important; }
    .hero-cta-row     { gap: 10px !important; }
  }

  /* Mobile ≤ 640px */
  @media (max-width: 640px) {
    section { padding-left: 20px !important; padding-right: 20px !important; }
    .hero-pad { padding: 100px 20px 80px !important; }
    .hero-name { font-size: clamp(2.6rem, 13vw, 4rem) !important; }
    .contact-bar-wrap { flex-direction: column !important; }
    .contact-bar-item { border-right: none !important; border-bottom: 1px solid rgba(255,255,255,0.07); }
    .contact-bar-item:last-child { border-bottom: none; }
    .projects-grid { grid-template-columns: 1fr !important; }
    .edu-cards-grid { grid-template-columns: 1fr !important; }
    .process-grid  { grid-template-columns: 1fr !important; }
    .footer-strip  { flex-direction: column !important; align-items: flex-start !important; gap: 16px !important; }
    .form-name-email { grid-template-columns: 1fr !important; }
    .cta-section   { padding: 64px 20px !important; }
    .modal-panel   { margin: 16px !important; max-height: calc(100vh - 32px) !important; }
    .modal-body    { grid-template-columns: 1fr !important; }
    .ticker-item   { padding: 0 16px !important; }
    .hero-vert-text{ display: none !important; }
    .contact-info-grid { grid-template-columns: 1fr !important; }
  }

  @media (min-width: 641px) and (max-width: 900px) {
    .hero-pad { padding: 120px 32px 90px !important; }
    .projects-grid { grid-template-columns: repeat(2, 1fr) !important; }
    .edu-cards-grid { grid-template-columns: 1fr !important; }
    .contact-info-grid { grid-template-columns: 1fr 1fr !important; }
  }
`;

function GlobalStyles() {
  useEffect(() => {
    const id = "ak-home-styles";
    if (document.getElementById(id)) return;
    const tag = document.createElement("style");
    tag.id = id;
    tag.textContent = globalCSS;
    document.head.appendChild(tag);
    return () => tag.remove();
  }, []);
  return null;
}

/* ═══════════════════════════════════════
   SECTION EYEBROW
═══════════════════════════════════════ */
const Eyebrow = ({ text, light = false }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
    <span style={{
      display: "block", width: 32, height: 2,
      background: light ? "#93c5fd" : "var(--blue)", flexShrink: 0,
    }} />
    <span style={{
      fontFamily: "var(--sans)", fontSize: 11, fontWeight: 600,
      letterSpacing: "0.22em", textTransform: "uppercase",
      color: light ? "#93c5fd" : "var(--blue)",
    }}>
      {text}
    </span>
  </div>
);

/* ═══════════════════════════════════════
   SVG ICONS
═══════════════════════════════════════ */
const IconEmail = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2"/>
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
  </svg>
);
const IconLocation = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
);
const IconGitHub = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
  </svg>
);
const IconLinkedIn = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);
const IconBrandLinkedin = IconLinkedIn;
const IconArrow = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3" />
  </svg>
);
const IconUser = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
  </svg>
);
const IconMessage = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
  </svg>
);
const IconTag = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2H2v10l9.29 9.29a1 1 0 0 0 1.41 0l7.29-7.29a1 1 0 0 0 0-1.41z"/><circle cx="7" cy="7" r="1.5"/>
  </svg>
);
const IconClose = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
    <path d="M18 6 6 18M6 6l12 12"/>
  </svg>
);
const IconCode = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
    <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
  </svg>
);
const IconBriefcase = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>
  </svg>
);
const IconHeart = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
  </svg>
);

/* ═══════════════════════════════════════
   MORE ABOUT ME MODAL
═══════════════════════════════════════ */
const AboutModal = ({ open, onClose }) => {
  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  if (!open) return null;

  const highlights = [
    { icon: <IconCode size={18} />, color: "#2563eb", label: "Frontend", desc: "React, Tailwind, Bootstrap, HTML5, CSS3, JavaScript ES6+" },
    { icon: <IconCode size={18} />, color: "#059669", label: "Backend", desc: "Python, Django, REST APIs, MySQL, SQLite" },
    { icon: <IconBriefcase size={18} />, color: "#7c3aed", label: "Experience", desc: "Internship projects, freelance web development, college-level team projects" },
    { icon: <IconHeart size={18} />, color: "#e11d48", label: "Interests", desc: "Open-source contributions, UI/UX design, exploring cloud platforms" },
  ];

  const timeline = [
    { year: "2018", event: "Completed 10th Grade with distinction from VVMIC, Pithoragarh" },
    { year: "2020", event: "Passed 12th Grade (PCM) and discovered a passion for coding" },
    { year: "2020", event: "Started B.Tech in Computer Science & Engineering at NPSEI, UTU" },
    { year: "2022", event: "Built first full-stack Django project; explored React ecosystem" },
    { year: "2023", event: "Completed internship; contributed to team projects using Git & APIs" },
    { year: "2024", event: "Graduated B.Tech (7.8 CGPA); began professional portfolio work" },
  ];

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed", inset: 0, zIndex: 9999,
        background: "rgba(10,10,15,0.72)",
        backdropFilter: "blur(6px)",
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: 24,
      }}
    >
      <div
        className="modal-panel"
        onClick={e => e.stopPropagation()}
        style={{
          background: "#fff",
          borderRadius: 8,
          maxWidth: 860,
          width: "100%",
          maxHeight: "90vh",
          overflowY: "auto",
          position: "relative",
          boxShadow: "0 32px 80px rgba(0,0,0,0.28)",
        }}
      >
        {/* Header */}
        <div style={{
          background: "var(--ink)",
          padding: "36px 40px",
          position: "relative",
          overflow: "hidden",
        }}>
          <div style={{
            position: "absolute", top: -60, right: -60,
            width: 240, height: 240, borderRadius: "50%",
            background: "radial-gradient(circle, rgba(29,78,216,0.25) 0%, transparent 70%)",
            pointerEvents: "none",
          }} />
          <div style={{ position: "relative", zIndex: 1 }}>
            <Eyebrow text="Full Profile" light />
            <h2 style={{
              fontFamily: "var(--serif)", fontSize: "clamp(1.6rem,3vw,2.4rem)",
              fontWeight: 900, color: "#fff", lineHeight: 1.1, marginBottom: 8,
            }}>
              Amit <span style={{ fontStyle: "italic", color: "#60a5fa" }}>Kumar</span>
            </h2>
            <p style={{ fontFamily: "var(--sans)", fontSize: 14, color: "rgba(255,255,255,0.55)", fontWeight: 300 }}>
              Full-Stack Web Developer · B.Tech CSE · Pithoragarh, Uttarakhand
            </p>
          </div>
          <button
            onClick={onClose}
            style={{
              position: "absolute", top: 20, right: 20,
              width: 40, height: 40, borderRadius: "50%",
              background: "rgba(255,255,255,0.08)",
              border: "1px solid rgba(255,255,255,0.14)",
              color: "rgba(255,255,255,0.7)",
              display: "flex", alignItems: "center", justifyContent: "center",
              cursor: "pointer",
              transition: "background 0.2s",
            }}
            onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.16)"}
            onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.08)"}
          >
            <IconClose size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="modal-body" style={{
          padding: "36px 40px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 32,
        }}>
          {/* Left column */}
          <div>
            {/* Summary */}
            <h3 style={{
              fontFamily: "var(--serif)", fontSize: 18, fontWeight: 700,
              color: "var(--ink)", marginBottom: 12,
            }}>
              About Me
            </h3>
            <p style={{ fontFamily: "var(--sans)", fontSize: 14, lineHeight: 1.8, color: "#4b5563", marginBottom: 24 }}>
              I'm a passionate full-stack web developer who loves turning ideas into polished, real-world applications. With a B.Tech in Computer Science from UTU and hands-on experience across the full development stack, I bring both technical depth and a designer's eye to every project.
            </p>
            <p style={{ fontFamily: "var(--sans)", fontSize: 14, lineHeight: 1.8, color: "#4b5563", marginBottom: 28 }}>
              I thrive in collaborative environments and enjoy solving complex UI/UX challenges. Whether it's a pixel-perfect React interface or a robust Django backend, I care deeply about code quality, performance, and user experience.
            </p>

            {/* Highlights grid */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {highlights.map(({ icon, color, label, desc }) => (
                <div key={label} style={{
                  padding: 16, background: "var(--paper)",
                  border: "1px solid var(--rule)", borderRadius: 6,
                  borderTop: `3px solid ${color}`,
                }}>
                  <div style={{ color, marginBottom: 8 }}>{icon}</div>
                  <div style={{ fontFamily: "var(--sans)", fontSize: 12, fontWeight: 700, color: "var(--ink)", marginBottom: 4 }}>{label}</div>
                  <div style={{ fontFamily: "var(--sans)", fontSize: 12, color: "#6b7280", lineHeight: 1.6 }}>{desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right column — timeline */}
          <div>
            <h3 style={{
              fontFamily: "var(--serif)", fontSize: 18, fontWeight: 700,
              color: "var(--ink)", marginBottom: 20,
            }}>
              Journey
            </h3>
            <div style={{ position: "relative", paddingLeft: 28 }}>
              {/* Vertical line */}
              <div style={{
                position: "absolute", left: 6, top: 6, bottom: 6,
                width: 2, background: "linear-gradient(to bottom, var(--blue), #e5e7eb)",
                borderRadius: 1,
              }} />
              {timeline.map(({ year, event }, i) => (
                <div key={i} style={{ position: "relative", marginBottom: i < timeline.length - 1 ? 24 : 0 }}>
                  {/* Dot */}
                  <div style={{
                    position: "absolute", left: -22, top: 4,
                    width: 12, height: 12, borderRadius: "50%",
                    background: i === timeline.length - 1 ? "var(--blue)" : "#fff",
                    border: `2px solid ${i === timeline.length - 1 ? "var(--blue)" : "#d1d5db"}`,
                  }} />
                  <div style={{
                    fontFamily: "var(--serif)", fontStyle: "italic",
                    fontSize: 15, fontWeight: 700, color: "var(--blue)", marginBottom: 3,
                  }}>
                    {year}
                  </div>
                  <div style={{ fontFamily: "var(--sans)", fontSize: 13, color: "#374151", lineHeight: 1.6 }}>
                    {event}
                  </div>
                </div>
              ))}
            </div>

            {/* Quick stats */}
            <div style={{
              marginTop: 28,
              padding: 20, background: "var(--ink)",
              borderRadius: 6,
              display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16,
              textAlign: "center",
            }}>
              {[
                { num: "3+", label: "Projects" },
                { num: "7.8", label: "CGPA" },
                { num: "9+", label: "Skills" },
              ].map(({ num, label }) => (
                <div key={label}>
                  <div style={{
                    fontFamily: "var(--serif)", fontStyle: "italic",
                    fontSize: 26, fontWeight: 900, color: "#60a5fa",
                  }}>
                    {num}
                  </div>
                  <div style={{ fontFamily: "var(--sans)", fontSize: 10, fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(255,255,255,0.4)", marginTop: 2 }}>
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div style={{
          padding: "20px 40px",
          borderTop: "1px solid var(--rule)",
          display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12,
        }}>
          <p style={{ fontFamily: "var(--sans)", fontSize: 12, color: "#9ca3af" }}>
            Open to freelance, internships &amp; full-time opportunities
          </p>
          <a
            href="mailto:amitalm777@gmail.com"
            style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              padding: "9px 20px", background: "var(--blue)", color: "#fff",
              fontFamily: "var(--sans)", fontWeight: 600, fontSize: 12,
              borderRadius: 4, textDecoration: "none",
              transition: "background 0.2s",
            }}
            onMouseEnter={e => e.currentTarget.style.background = "#1e40af"}
            onMouseLeave={e => e.currentTarget.style.background = "var(--blue)"}
          >
            <IconEmail size={14} />
            Get In Touch
          </a>
        </div>
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════
   ① HERO
═══════════════════════════════════════ */
const Hero = () => {
  const roles = ["Web Developer", "React Specialist", "Django Engineer", "UI Builder"];
  const [roleIdx, setRoleIdx] = useState(0);
  const [fadeRole, setFadeRole] = useState(true);

  useEffect(() => {
    const iv = setInterval(() => {
      setFadeRole(false);
      setTimeout(() => {
        setRoleIdx(i => (i + 1) % roles.length);
        setFadeRole(true);
      }, 350);
    }, 2800);
    return () => clearInterval(iv);
  }, []);

  return (
    <section style={{
      minHeight: "100vh",
      background: "var(--ink)",
      position: "relative",
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
    }}>
      <div className="blob" style={{
        position: "absolute", top: "-160px", right: "-100px",
        width: 640, height: 640, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(29,78,216,0.22) 0%, transparent 68%)",
        pointerEvents: "none",
      }} />
      <div className="blob-2" style={{
        position: "absolute", bottom: "-200px", left: "20%",
        width: 480, height: 480, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(124,58,237,0.15) 0%, transparent 68%)",
        pointerEvents: "none",
      }} />
      <div className="blob-3" style={{
        position: "absolute", top: "40%", left: "-120px",
        width: 360, height: 360, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(6,182,212,0.10) 0%, transparent 68%)",
        pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        backgroundImage:
          "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)",
        backgroundSize: "72px 72px",
      }} />
      <div className="hero-stripes" style={{ position: "absolute", inset: 0, pointerEvents: "none" }} />
      <div style={{
        position: "absolute", top: 0, left: 0,
        width: 180, height: 180, pointerEvents: "none",
        background: "linear-gradient(135deg, rgba(29,78,216,0.18) 0%, transparent 60%)",
      }} />
      <div style={{
        position: "absolute", bottom: 0, right: 0,
        width: 240, height: 240, pointerEvents: "none",
        background: "linear-gradient(315deg, rgba(124,58,237,0.12) 0%, transparent 60%)",
      }} />

      <div className="hero-pad" style={{
        maxWidth: 1200, margin: "0 auto",
        padding: "140px 40px 100px",
        width: "100%", position: "relative", zIndex: 1,
      }}>
        <div className="hero-line-1" style={{
          display: "inline-flex", alignItems: "center", gap: 10,
          padding: "7px 16px 7px 10px",
          background: "rgba(34,197,94,0.1)",
          border: "1px solid rgba(34,197,94,0.22)",
          borderRadius: 99,
          marginBottom: 36,
        }}>
          <span style={{ position: "relative", width: 8, height: 8, flexShrink: 0 }}>
            <span className="pulse-ring" style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "#4ade80" }} />
            <span style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "#22c55e" }} />
          </span>
          <span style={{ fontFamily: "var(--sans)", fontSize: 12, fontWeight: 600, color: "#4ade80", letterSpacing: "0.08em" }}>
            Available for new opportunities
          </span>
        </div>

        <div className="hero-line-2" style={{ marginBottom: 8 }}>
          <span style={{
            fontFamily: "var(--sans)", fontSize: "clamp(13px,1.4vw,15px)",
            fontWeight: 400, letterSpacing: "0.3em", textTransform: "uppercase",
            color: "rgba(255,255,255,0.35)",
          }}>
            Hello, I'm
          </span>
        </div>

        <h1 className="hero-line-3 hero-name" style={{
          fontFamily: "var(--serif)",
          fontSize: "clamp(3.2rem, 8.5vw, 7rem)",
          fontWeight: 900,
          lineHeight: 0.95,
          color: "#fff",
          marginBottom: 20,
          letterSpacing: "-0.02em",
        }}>
          Amit<br />
          <span style={{ fontStyle: "italic", color: "#60a5fa" }}>Kumar</span>
        </h1>

        <div className="hero-line-4" style={{
          display: "flex", alignItems: "center", gap: 16, marginBottom: 32,
        }}>
          <div style={{
            width: 44, height: 1,
            background: "linear-gradient(90deg, var(--blue), transparent)",
          }} />
          <span style={{
            fontFamily: "var(--sans)", fontSize: "clamp(15px,2vw,19px)",
            fontWeight: 400, color: "rgba(255,255,255,0.55)",
            transition: "opacity 0.35s ease",
            opacity: fadeRole ? 1 : 0,
            minWidth: 220,
          }}>
            {roles[roleIdx]}
          </span>
        </div>

        <p className="hero-line-5" style={{
          fontFamily: "var(--sans)", fontSize: 16, fontWeight: 300,
          color: "rgba(255,255,255,0.52)", maxWidth: 460,
          lineHeight: 1.85, marginBottom: 52,
        }}>
          I design and build modern, responsive web apps using{" "}
          <strong style={{ color: "rgba(255,255,255,0.85)", fontWeight: 500 }}>React, Django & Python</strong>{" "}
          — turning ideas into real-world applications with great user experiences.
        </p>

        <div className="hero-line-6 hero-cta-row" style={{ display: "flex", flexWrap: "wrap", gap: 14, alignItems: "center" }}>
          <a
            href="#contact"
            onClick={e => { e.preventDefault(); document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }); }}
            style={{
              display: "inline-flex", alignItems: "center", gap: 10,
              padding: "14px 34px",
              background: "var(--blue)", color: "#fff",
              fontFamily: "var(--sans)", fontWeight: 600, fontSize: 14,
              letterSpacing: "0.04em", borderRadius: 3, textDecoration: "none",
              transition: "background 0.2s, transform 0.2s, box-shadow 0.2s",
              boxShadow: "0 4px 24px rgba(29,78,216,0.35)",
              cursor: "pointer",
            }}
            onMouseEnter={e => { e.currentTarget.style.background="#1e40af"; e.currentTarget.style.transform="translateY(-2px)"; e.currentTarget.style.boxShadow="0 8px 32px rgba(29,78,216,0.5)"; }}
            onMouseLeave={e => { e.currentTarget.style.background="var(--blue)"; e.currentTarget.style.transform="translateY(0)"; e.currentTarget.style.boxShadow="0 4px 24px rgba(29,78,216,0.35)"; }}
          >
            Let's Work Together
            <IconArrow />
          </a>

          <a
            href="#projects"
            onClick={e => { e.preventDefault(); document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" }); }}
            style={{
              display: "inline-flex", alignItems: "center", gap: 10,
              padding: "14px 34px", background: "transparent",
              color: "rgba(255,255,255,0.72)",
              fontFamily: "var(--sans)", fontWeight: 500, fontSize: 14,
              letterSpacing: "0.04em", border: "1px solid rgba(255,255,255,0.15)",
              borderRadius: 3, textDecoration: "none",
              transition: "border-color 0.2s, color 0.2s, transform 0.2s",
              cursor: "pointer",
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor="rgba(255,255,255,0.42)"; e.currentTarget.style.color="#fff"; e.currentTarget.style.transform="translateY(-2px)"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor="rgba(255,255,255,0.15)"; e.currentTarget.style.color="rgba(255,255,255,0.72)"; e.currentTarget.style.transform="translateY(0)"; }}
          >
            View My Work
          </a>

          <a
            href="https://github.com/Amitalmiya"
            target="_blank" rel="noopener noreferrer"
            style={{
              display: "inline-flex", alignItems: "center", justifyContent: "center",
              width: 48, height: 48,
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: 3, color: "rgba(255,255,255,0.65)", textDecoration: "none",
              transition: "background 0.2s, color 0.2s, transform 0.2s",
            }}
            onMouseEnter={e => { e.currentTarget.style.background="rgba(255,255,255,0.12)"; e.currentTarget.style.color="#fff"; e.currentTarget.style.transform="translateY(-2px)"; }}
            onMouseLeave={e => { e.currentTarget.style.background="rgba(255,255,255,0.06)"; e.currentTarget.style.color="rgba(255,255,255,0.65)"; e.currentTarget.style.transform="translateY(0)"; }}
            aria-label="GitHub"
          >
            <IconGitHub size={18} />
          </a>

          <a
            href="https://www.linkedin.com/in/amitalmiya07"
            target="_blank" rel="noopener noreferrer"
            style={{
              display: "inline-flex", alignItems: "center", justifyContent: "center",
              width: 48, height: 48,
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: 3, color: "rgba(255,255,255,0.65)", textDecoration: "none",
              transition: "background 0.2s, color 0.2s, transform 0.2s",
            }}
            onMouseEnter={e => { e.currentTarget.style.background="rgba(255,255,255,0.12)"; e.currentTarget.style.color="#fff"; e.currentTarget.style.transform="translateY(-2px)"; }}
            onMouseLeave={e => { e.currentTarget.style.background="rgba(255,255,255,0.06)"; e.currentTarget.style.color="rgba(255,255,255,0.65)"; e.currentTarget.style.transform="translateY(0)"; }}
            aria-label="LinkedIn"
          >
            <IconLinkedIn size={18} />
          </a>
        </div>
      </div>

      {/* Vertical text */}
      <div className="hero-vert-text" style={{
        position: "absolute", right: 28, top: "50%",
        transform: "translateY(-50%) rotate(90deg)",
        transformOrigin: "center center",
        fontFamily: "var(--sans)", fontSize: 10, fontWeight: 600,
        letterSpacing: "0.3em", textTransform: "uppercase",
        color: "rgba(255,255,255,0.16)",
        userSelect: "none", pointerEvents: "none",
        whiteSpace: "nowrap",
      }}>
        Portfolio · 2026
      </div>

      {/* Scroll hint */}
      <div style={{
        position: "absolute", bottom: 32, left: "50%",
        transform: "translateX(-50%)",
        display: "flex", flexDirection: "column", alignItems: "center", gap: 8,
        color: "rgba(255,255,255,0.22)", fontFamily: "var(--sans)", fontSize: 9,
        letterSpacing: "0.28em", textTransform: "uppercase",
        animation: "bob 2.2s ease-in-out infinite",
      }}>
        <span>scroll</span>
        <svg width="14" height="20" viewBox="0 0 14 20" fill="none">
          <rect x="1" y="1" width="12" height="18" rx="6" stroke="currentColor" strokeWidth="1.4"/>
          <rect x="5.5" y="4" width="3" height="5" rx="1.5" fill="currentColor"/>
        </svg>
      </div>
    </section>
  );
};

/* ═══════════════════════════════════════
   ② CONTACT INFO BAR
═══════════════════════════════════════ */
const ContactBar = () => {
  const items = [
    { icon: <IconEmail size={17} />, label: "Email", value: "amitalm777@gmail.com", href: "mailto:amitalm777@gmail.com", color: "#60a5fa" },
    { icon: <IconLocation size={17} />, label: "Location", value: "Chandigarh, India", href: null, color: "#34d399" },
    { icon: <IconGitHub size={17} />, label: "GitHub", value: "github.com/Amitalmiya", href: "https://github.com/Amitalmiya", color: "#e2e8f0" },
    { icon: <IconLinkedIn size={17} />, label: "LinkedIn", value: "linkedin.com/in/amitalmiya07", href: "https://www.linkedin.com/in/amitalmiya07", color: "#60a5fa" },
  ];

  return (
    <div style={{ background: "#111118", borderBottom: "1px solid rgba(255,255,255,0.07)", overflow: "hidden" }}>
      <div className="contact-bar-wrap" style={{ maxWidth: 1200, margin: "0 auto", display: "flex", flexWrap: "wrap" }}>
        {items.map(({ icon, label, value, href, color }) => {
          const Inner = (
            <>
              <span style={{
                width: 36, height: 36, borderRadius: "50%",
                background: `${color}14`, border: `1px solid ${color}28`,
                display: "flex", alignItems: "center", justifyContent: "center",
                color: color, flexShrink: 0,
              }}>
                {icon}
              </span>
              <span style={{ display: "flex", flexDirection: "column", gap: 1, minWidth: 0 }}>
                <span style={{
                  fontFamily: "var(--sans)", fontSize: 10, fontWeight: 600,
                  letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(255,255,255,0.3)",
                }}>
                  {label}
                </span>
                <span style={{
                  fontFamily: "var(--sans)", fontSize: 13, fontWeight: 500,
                  color: "rgba(255,255,255,0.72)",
                  overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                }}>
                  {value}
                </span>
              </span>
            </>
          );

          return href ? (
            <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer" className="contact-bar-item clickable"
              style={{ display: "flex", textDecoration: "none" }}>
              {Inner}
            </a>
          ) : (
            <div key={label} className="contact-bar-item" style={{ display: "flex" }}>{Inner}</div>
          );
        })}
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════
   TICKER STRIP
═══════════════════════════════════════ */
const TICKER_ITEMS = ["React.js","Django","Python","JavaScript","Tailwind CSS","REST APIs","Git & GitHub","HTML5","CSS3","Bootstrap"];
const TickerStrip = () => {
  const repeated = [...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS];
  return (
    <div style={{ background: "var(--blue)", overflow: "hidden", padding: "13px 0", whiteSpace: "nowrap" }}>
      <div className="marquee-track" style={{ display: "inline-flex", gap: 0 }}>
        {repeated.map((item, i) => (
          <span key={i} className="ticker-item" style={{
            display: "inline-flex", alignItems: "center", gap: 20,
            fontFamily: "var(--sans)", fontSize: 12, fontWeight: 600,
            color: "#fff", letterSpacing: "0.08em", textTransform: "uppercase",
            padding: "0 28px",
          }}>
            {item}
            <span style={{ width: 3, height: 3, background: "rgba(255,255,255,0.4)", borderRadius: "50%", flexShrink: 0 }} />
          </span>
        ))}
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════
   ABOUT  — with modal trigger
═══════════════════════════════════════ */
const AboutSection = () => {
  const [ref, visible] = useReveal();
  const [modalOpen, setModalOpen] = useState(false);

  const features = [
    "Responsive Web Design","Django-Based Projects",
    "Front-End Frameworks","Python OOP Concepts",
    "Team Collaboration","RESTful API Integration",
  ];

  return (
    <>
      <AboutModal open={modalOpen} onClose={() => setModalOpen(false)} />
      <section ref={ref} id="about" style={{ background: "#fff", padding: "100px 40px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div className="about-grid" style={{
            display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center",
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(30px)",
            transition: "opacity 0.7s, transform 0.7s",
          }}>
            {/* Image side */}
            <div className="about-img-side" style={{ position: "relative" }}>
              <div style={{
                position: "absolute", top: 20, left: 20, right: -20, bottom: -20,
                border: "1px solid var(--rule)", borderRadius: 2, zIndex: 0,
              }} />
              <img
                src="https://www.avanse.com/blogs/images/10feb-blog-2023.jpg"
                alt="Amit Kumar"
                style={{
                  position: "relative", zIndex: 1,
                  width: "100%", height: 480,
                  objectFit: "cover", borderRadius: 2, display: "block",
                }}
              />
              <div style={{
                position: "absolute", zIndex: 2, bottom: 32, right: -24,
                background: "var(--ink)", color: "#fff",
                padding: "18px 24px", borderRadius: 2, fontFamily: "var(--sans)",
              }}>
                <div style={{ fontFamily: "var(--serif)", fontSize: 28, fontWeight: 700, fontStyle: "italic" }}>B.Tech</div>
                <div style={{ fontSize: 11, opacity: 0.6, letterSpacing: "0.12em", textTransform: "uppercase", marginTop: 2 }}>CSE Graduate · UTU</div>
              </div>
            </div>

            {/* Text side */}
            <div>
              <Eyebrow text="About Me" />
              <h2 style={{
                fontFamily: "var(--serif)", fontSize: "clamp(2rem,4vw,3.2rem)",
                fontWeight: 900, lineHeight: 1.1, color: "var(--ink)", marginBottom: 24,
              }}>
                Hello, I'm<br />
                <span style={{ fontStyle: "italic", color: "var(--blue)" }}>Amit Kumar</span>
              </h2>
              <p style={{ fontFamily: "var(--sans)", fontSize: 15, lineHeight: 1.8, color: "#4b5563", marginBottom: 16 }}>
                A passionate front-end developer with a solid foundation in{" "}
                <strong style={{ color: "var(--ink)" }}>HTML, CSS, JavaScript, Bootstrap, and React JS</strong>.
                I also have strong command of <strong style={{ color: "var(--ink)" }}>Python</strong> (OOP)
                and hands-on experience with <strong style={{ color: "var(--ink)" }}>Django</strong> for
                building dynamic, full-stack web applications.
              </p>
              <p style={{ fontFamily: "var(--sans)", fontSize: 15, lineHeight: 1.8, color: "#4b5563", marginBottom: 36 }}>
                I hold a B.Tech from{" "}
                <strong style={{ color: "var(--ink)" }}>Nanhi Pari Seemant Engineering Institute, Pithoragarh (UTU)</strong>{" "}
                and come from Pithoragarh, Uttarakhand, India.
              </p>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px 20px", marginBottom: 36 }}>
                {features.map((f) => (
                  <div key={f} style={{
                    display: "flex", alignItems: "center", gap: 10,
                    fontFamily: "var(--sans)", fontSize: 13, fontWeight: 500, color: "#374151",
                  }}>
                    <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--blue)", flexShrink: 0 }} />
                    {f}
                  </div>
                ))}
              </div>

              {/* Two CTA buttons */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                <button
                  onClick={() => setModalOpen(true)}
                  style={{
                    display: "inline-flex", alignItems: "center", gap: 10,
                    padding: "12px 28px", background: "var(--ink)", color: "#fff",
                    fontFamily: "var(--sans)", fontWeight: 600, fontSize: 13,
                    letterSpacing: "0.05em", borderRadius: 2,
                    border: "none", cursor: "pointer",
                    transition: "background 0.2s, transform 0.2s",
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background="var(--blue)"; e.currentTarget.style.transform="translateY(-2px)"; }}
                  onMouseLeave={e => { e.currentTarget.style.background="var(--ink)"; e.currentTarget.style.transform="translateY(0)"; }}
                >
                  More About Me
                  <IconArrow />
                </button>

                <a
                  href="#contact"
                  onClick={e => { e.preventDefault(); document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }); }}
                  style={{
                    display: "inline-flex", alignItems: "center", gap: 10,
                    padding: "12px 28px", background: "transparent",
                    border: "1px solid var(--rule)", color: "var(--ink)",
                    fontFamily: "var(--sans)", fontWeight: 600, fontSize: 13,
                    letterSpacing: "0.05em", borderRadius: 2, textDecoration: "none",
                    cursor: "pointer",
                    transition: "border-color 0.2s, color 0.2s, transform 0.2s",
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor="var(--blue)"; e.currentTarget.style.color="var(--blue)"; e.currentTarget.style.transform="translateY(-2px)"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor="var(--rule)"; e.currentTarget.style.color="var(--ink)"; e.currentTarget.style.transform="translateY(0)"; }}
                >
                  Hire Me
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

/* ═══════════════════════════════════════
   EDUCATION  — redesigned professional timeline
═══════════════════════════════════════ */
const EducationSection = () => {
  const [ref, visible] = useReveal();

  return (
    <section ref={ref} id="education" style={{ background: "var(--paper)", padding: "100px 40px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <Eyebrow text="Academic Background" />
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: 20, marginBottom: 60 }}>
          <h2 style={{
            fontFamily: "var(--serif)", fontSize: "clamp(2rem,4vw,3rem)",
            fontWeight: 900, color: "var(--ink)",
          }}>
            Education
          </h2>
          <p style={{ fontFamily: "var(--sans)", fontSize: 14, color: "#6b7280", maxWidth: 360, lineHeight: 1.7 }}>
            A strong academic foundation in Computer Science, built step by step.
          </p>
        </div>

        {/* Timeline layout */}
        <div style={{ position: "relative" }}>
          {/* Vertical spine */}
          <div className="edu-connector" style={{
            position: "absolute", left: 20, top: 24, bottom: 24,
            width: 2,
            background: "linear-gradient(to bottom, var(--blue) 0%, #c7d2fe 60%, #e5e7eb 100%)",
            borderRadius: 1,
          }} />

          <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
            {EDUCATION.map(({ degree, school, board, year, gpa, icon }, i) => (
              <div
                key={i}
                className="edu-card"
                style={{
                  display: "flex", gap: 0, alignItems: "stretch",
                  opacity: visible ? 1 : 0, transform: visible ? "translateX(0)" : "translateX(-24px)",
                  transition: `opacity 0.6s ${i * 150}ms, transform 0.6s ${i * 150}ms`,
                }}
              >
                {/* Timeline dot + connector */}
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginRight: 28, flexShrink: 0 }}>
                  <div style={{
                    width: 42, height: 42, borderRadius: "50%",
                    background: i === 0 ? "var(--blue)" : "#fff",
                    border: `2px solid ${i === 0 ? "var(--blue)" : "#d1d5db"}`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: i === 0 ? "#fff" : "#6b7280",
                    boxShadow: i === 0 ? "0 0 0 6px rgba(29,78,216,0.12)" : "none",
                    flexShrink: 0,
                    zIndex: 1,
                    position: "relative",
                    transition: "box-shadow 0.2s",
                  }}>
                    {icon}
                  </div>
                </div>

                {/* Card */}
                <div style={{
                  flex: 1,
                  background: "#fff",
                  border: "1px solid var(--rule)",
                  borderLeft: `4px solid ${i === 0 ? "var(--blue)" : i === 1 ? "#818cf8" : "#34d399"}`,
                  borderRadius: "0 6px 6px 0",
                  padding: "24px 28px",
                  position: "relative",
                  overflow: "hidden",
                }}>
                  {/* Ghost year */}
                  <div style={{
                    position: "absolute", right: 16, top: -8,
                    fontFamily: "var(--serif)", fontStyle: "italic",
                    fontSize: 80, fontWeight: 900,
                    color: "rgba(0,0,0,0.035)", lineHeight: 1,
                    userSelect: "none", pointerEvents: "none",
                  }}>
                    {year}
                  </div>

                  <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12, marginBottom: 8 }}>
                    <div style={{ flex: 1 }}>
                      <div style={{
                        fontFamily: "var(--sans)", fontSize: 10, fontWeight: 700,
                        letterSpacing: "0.18em", textTransform: "uppercase",
                        color: i === 0 ? "var(--blue)" : i === 1 ? "#818cf8" : "#34d399",
                        marginBottom: 6,
                      }}>
                        {i === 0 ? "Higher Education" : i === 1 ? "Senior Secondary" : "Secondary"}
                      </div>
                      <h3 style={{
                        fontFamily: "var(--sans)", fontSize: 16, fontWeight: 700,
                        color: "var(--ink)", lineHeight: 1.3,
                      }}>
                        {degree}
                      </h3>
                    </div>
                    {/* Year badge */}
                    <div style={{ flexShrink: 0, textAlign: "right" }}>
                      <span style={{
                        display: "inline-block",
                        padding: "4px 12px",
                        background: i === 0 ? "rgba(29,78,216,0.08)" : "rgba(0,0,0,0.04)",
                        border: `1px solid ${i === 0 ? "rgba(29,78,216,0.2)" : "var(--rule)"}`,
                        borderRadius: 99,
                        fontFamily: "var(--serif)", fontStyle: "italic",
                        fontSize: 14, fontWeight: 700,
                        color: i === 0 ? "var(--blue)" : "#6b7280",
                      }}>
                        {year}
                      </span>
                    </div>
                  </div>

                  <p style={{ fontFamily: "var(--sans)", fontSize: 13, fontWeight: 500, color: "#374151", marginBottom: 3 }}>
                    {school}
                  </p>
                  <p style={{ fontFamily: "var(--sans)", fontSize: 12, color: "#9ca3af", marginBottom: 14 }}>
                    {board}
                  </p>

                  {/* Bottom meta row */}
                  <div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
                    <div style={{
                      display: "inline-flex", alignItems: "center", gap: 6,
                      padding: "4px 12px",
                      background: "var(--paper)",
                      border: "1px solid var(--rule)", borderRadius: 4,
                      fontFamily: "var(--sans)", fontSize: 12, fontWeight: 600, color: "#374151",
                    }}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/>
                      </svg>
                      {gpa}
                    </div>
                    {i === 0 && (
                      <span style={{
                        display: "inline-flex", alignItems: "center", gap: 5,
                        fontFamily: "var(--sans)", fontSize: 11, fontWeight: 600,
                        color: "#22c55e",
                        padding: "4px 10px",
                        background: "rgba(34,197,94,0.08)",
                        border: "1px solid rgba(34,197,94,0.2)",
                        borderRadius: 4,
                      }}>
                        <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#22c55e", display: "inline-block" }} />
                        Graduated
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

/* ═══════════════════════════════════════
   SKILLS
═══════════════════════════════════════ */
const SkillBar = ({ name, pct, color, visible, delay }) => (
  <div style={{ marginBottom: 20 }}>
    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
      <span style={{ fontFamily: "var(--sans)", fontSize: 13, fontWeight: 500, color: "#374151" }}>{name}</span>
      <span style={{ fontFamily: "var(--sans)", fontSize: 12, fontWeight: 700, color: "#9ca3af" }}>{pct}%</span>
    </div>
    <div style={{ height: 4, background: "#e5e7eb", borderRadius: 2, overflow: "hidden" }}>
      <div
        className="skill-fill"
        style={{ height: "100%", width: visible ? `${pct}%` : "0%", background: color, transitionDelay: delay, borderRadius: 2 }}
      />
    </div>
  </div>
);

const SkillsSection = () => {
  const [ref, visible] = useReveal(0.1);
  const half = Math.ceil(SKILLS.length / 2);
  return (
    <section ref={ref} id="skills" style={{ background: "#fff", padding: "100px 40px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <Eyebrow text="What I Know" />
        <h2 style={{
          fontFamily: "var(--serif)", fontSize: "clamp(2rem,4vw,3rem)",
          fontWeight: 900, color: "var(--ink)", marginBottom: 60,
        }}>
          My Skills
        </h2>
        <div className="skills-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 80px", marginBottom: 60 }}>
          <div>{SKILLS.slice(0, half).map((s, i) => <SkillBar key={s.name} {...s} visible={visible} delay={`${i * 80}ms`} />)}</div>
          <div>{SKILLS.slice(half).map((s, i) => <SkillBar key={s.name} {...s} visible={visible} delay={`${(i + half) * 80}ms`} />)}</div>
        </div>
        <div style={{
          paddingTop: 48, borderTop: "1px solid var(--rule)",
          opacity: visible ? 1 : 0, transition: "opacity 0.7s 600ms",
        }}>
          <p style={{
            fontFamily: "var(--sans)", fontSize: 11, fontWeight: 600,
            letterSpacing: "0.2em", textTransform: "uppercase", color: "#9ca3af",
            textAlign: "center", marginBottom: 20,
          }}>
            Also Familiar With
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 10 }}>
            {TOOLS.map((t) => (
              <span key={t} style={{
                fontFamily: "var(--sans)", fontSize: 12, fontWeight: 500,
                color: "#4b5563", padding: "7px 16px",
                border: "1px solid #e5e7eb", borderRadius: 2, background: "var(--paper)",
                cursor: "default", transition: "border-color 0.2s, color 0.2s",
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor="var(--blue)"; e.currentTarget.style.color="var(--blue)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor="#e5e7eb"; e.currentTarget.style.color="#4b5563"; }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

/* ═══════════════════════════════════════
   PROJECTS
═══════════════════════════════════════ */
const ProjectsSection = () => {
  const [ref, visible] = useReveal();
  return (
    <section ref={ref} id="projects" style={{ background: "var(--paper)", padding: "100px 40px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <Eyebrow text="What I've Built" />
        <h2 style={{
          fontFamily: "var(--serif)", fontSize: "clamp(2rem,4vw,3rem)",
          fontWeight: 900, color: "var(--ink)", marginBottom: 60,
        }}>
          Featured Projects
        </h2>
        <div className="projects-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24 }}>
          {PROJECTS.map(({ title, desc, tags, accent, num }, i) => (
            <div
              key={title}
              style={{
                background: "#fff", border: "1px solid var(--rule)",
                padding: 36, borderRadius: 2, position: "relative", overflow: "hidden",
                cursor: "default",
                opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(30px)",
                transition: `opacity 0.6s ${i * 120}ms, transform 0.6s ${i * 120}ms, box-shadow 0.25s`,
              }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow="0 16px 48px rgba(0,0,0,0.1)"; e.currentTarget.style.transform="translateY(-4px)"; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow="none"; e.currentTarget.style.transform="translateY(0)"; }}
            >
              <div style={{
                position: "absolute", top: -10, right: 16,
                fontFamily: "var(--serif)", fontSize: 120, fontWeight: 900, fontStyle: "italic",
                color: `${accent}10`, lineHeight: 1, userSelect: "none", pointerEvents: "none",
              }}>
                {num}
              </div>
              <div style={{ width: 36, height: 3, background: accent, borderRadius: 1, marginBottom: 24 }} />
              <h3 style={{
                fontFamily: "var(--serif)", fontSize: 22, fontWeight: 700,
                color: "var(--ink)", marginBottom: 14, lineHeight: 1.2,
              }}>
                {title}
              </h3>
              <p style={{ fontFamily: "var(--sans)", fontSize: 14, color: "#6b7280", lineHeight: 1.75, marginBottom: 24 }}>
                {desc}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {tags.map((tag) => (
                  <span key={tag} style={{
                    fontFamily: "var(--sans)", fontSize: 11, fontWeight: 600,
                    letterSpacing: "0.06em", color: accent,
                    padding: "4px 12px", border: `1px solid ${accent}40`,
                    borderRadius: 2, background: `${accent}08`,
                  }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: 48 }}>
          <a
            href="https://github.com/Amitalmiya"
            target="_blank" rel="noopener noreferrer"
            style={{
              display: "inline-flex", alignItems: "center", gap: 10,
              padding: "12px 28px", background: "transparent",
              border: "1px solid var(--rule)", color: "var(--ink)",
              fontFamily: "var(--sans)", fontWeight: 600, fontSize: 13,
              letterSpacing: "0.05em", borderRadius: 2, textDecoration: "none",
              transition: "border-color 0.2s, color 0.2s",
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor="var(--blue)"; e.currentTarget.style.color="var(--blue)"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor="var(--rule)"; e.currentTarget.style.color="var(--ink)"; }}
          >
            <IconGitHub size={16} />
            View All on GitHub
          </a>
        </div>
      </div>
    </section>
  );
};

/* ═══════════════════════════════════════
   CONTACT  — with icons on inputs & info
═══════════════════════════════════════ */
const ContactSection = () => {
  const [ref, visible] = useReveal();
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState("idle");

  const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("sending");
    setTimeout(() => {
      setStatus("success");
      setForm({ name: "", email: "", subject: "", message: "" });
    }, 1600);
  };

  const baseInput = {
    width: "100%", padding: "11px 16px 11px 42px",
    fontFamily: "var(--sans)", fontSize: 14, color: "var(--ink)",
    background: "var(--paper)", border: "1px solid #d1d5db",
    borderRadius: 2, outline: "none", transition: "border-color 0.2s",
  };

  /* Icon-wrapped field helper */
  const Field = ({ id, label, icon, type = "text", placeholder, required = true, isTextarea = false, rows }) => (
    <div>
      <label style={{
        display: "block", fontFamily: "var(--sans)", fontSize: 11, fontWeight: 600,
        letterSpacing: "0.15em", textTransform: "uppercase", color: "#6b7280", marginBottom: 6,
      }}>
        {label}{required && <span style={{ color: "#ef4444", marginLeft: 3 }}>*</span>}
      </label>
      <div style={{ position: "relative" }}>
        <span style={{
          position: "absolute", left: 13, top: isTextarea ? 13 : "50%",
          transform: isTextarea ? "none" : "translateY(-50%)",
          color: "#9ca3af", pointerEvents: "none",
          display: "flex",
        }}>
          {icon}
        </span>
        {isTextarea ? (
          <textarea
            id={id} name={id} rows={rows || 5} required={required}
            value={form[id]} onChange={handleChange} placeholder={placeholder}
            style={{ ...baseInput, resize: "none", paddingTop: 12 }}
            onFocus={e => e.target.style.borderColor = "var(--blue)"}
            onBlur={e => e.target.style.borderColor = "#d1d5db"}
          />
        ) : (
          <input
            id={id} name={id} type={type} required={required}
            value={form[id]} onChange={handleChange} placeholder={placeholder}
            style={baseInput}
            onFocus={e => e.target.style.borderColor = "var(--blue)"}
            onBlur={e => e.target.style.borderColor = "#d1d5db"}
          />
        )}
      </div>
    </div>
  );

  return (
    <section ref={ref} id="contact" style={{ background: "#fff", padding: "100px 40px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <Eyebrow text="Get In Touch" />
        <h2 style={{
          fontFamily: "var(--serif)", fontSize: "clamp(2rem,4vw,3rem)",
          fontWeight: 900, color: "var(--ink)", marginBottom: 60,
        }}>
          Contact Me
        </h2>
        <div className="contact-grid" style={{
          display: "grid", gridTemplateColumns: "2fr 3fr", gap: 60,
          opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(30px)",
          transition: "opacity 0.7s, transform 0.7s",
        }}>
          {/* Left — info */}
          <div>
            <p style={{ fontFamily: "var(--sans)", fontSize: 15, color: "#6b7280", lineHeight: 1.8, marginBottom: 36 }}>
              Have a project in mind, a question, or just want to say hello?
              Feel free to reach out — I'll get back to you as soon as possible.
            </p>

            <div className="contact-info-grid" style={{ display: "grid", gridTemplateColumns: "1fr", gap: 20 }}>
              {CONTACT_INFO.map(({ icon, label, value, href }) => (
                <div key={label} style={{
                  display: "flex", alignItems: "center", gap: 14,
                  padding: "14px 18px",
                  background: "var(--paper)",
                  border: "1px solid var(--rule)",
                  borderRadius: 6,
                  transition: "border-color 0.2s, box-shadow 0.2s",
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor="rgba(29,78,216,0.25)"; e.currentTarget.style.boxShadow="0 4px 16px rgba(0,0,0,0.06)"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor="var(--rule)"; e.currentTarget.style.boxShadow="none"; }}
                >
                  {/* Icon circle */}
                  <span style={{
                    width: 40, height: 40, borderRadius: "50%",
                    background: "rgba(29,78,216,0.08)",
                    border: "1px solid rgba(29,78,216,0.15)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: "var(--blue)", flexShrink: 0,
                  }}>
                    {icon}
                  </span>
                  <div style={{ minWidth: 0 }}>
                    <div style={{
                      fontFamily: "var(--sans)", fontSize: 10, fontWeight: 700,
                      letterSpacing: "0.2em", textTransform: "uppercase", color: "#9ca3af", marginBottom: 2,
                    }}>
                      {label}
                    </div>
                    {href ? (
                      <a href={href} target={href.startsWith("http") ? "_blank" : undefined}
                        rel="noopener noreferrer" className="ak-link"
                        style={{ fontFamily: "var(--sans)", fontSize: 13, fontWeight: 500, color: "var(--ink)", textDecoration: "none" }}>
                        {value}
                      </a>
                    ) : (
                      <p style={{ fontFamily: "var(--sans)", fontSize: 13, fontWeight: 500, color: "var(--ink)" }}>{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div style={{
              marginTop: 28, display: "flex", alignItems: "center", gap: 12,
              padding: "14px 20px", background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: 6,
            }}>
              <div style={{ position: "relative", width: 10, height: 10, flexShrink: 0 }}>
                <span className="pulse-ring" style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "#4ade80" }} />
                <span style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "#22c55e" }} />
              </div>
              <p style={{ fontFamily: "var(--sans)", fontSize: 13, fontWeight: 600, color: "#15803d" }}>
                Available for freelance &amp; full-time roles
              </p>
            </div>
          </div>

          {/* Right — form */}
          <div style={{ background: "var(--paper)", border: "1px solid var(--rule)", borderRadius: 2, padding: 40 }}>
            {status === "success" ? (
              <div style={{
                display: "flex", flexDirection: "column", alignItems: "center",
                justifyContent: "center", padding: "60px 20px", textAlign: "center", gap: 16,
              }}>
                <div style={{
                  width: 64, height: 64, borderRadius: "50%",
                  background: "#f0fdf4", border: "1px solid #bbf7d0",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                  </svg>
                </div>
                <h3 style={{ fontFamily: "var(--serif)", fontSize: 24, fontWeight: 700, fontStyle: "italic" }}>Message Sent!</h3>
                <p style={{ fontFamily: "var(--sans)", fontSize: 14, color: "#6b7280", maxWidth: 260 }}>
                  Thanks for reaching out. I'll reply within 24 hours.
                </p>
                <button onClick={() => setStatus("idle")} style={{
                  fontFamily: "var(--sans)", fontSize: 13, fontWeight: 600,
                  color: "var(--blue)", background: "none", border: "none",
                  cursor: "pointer", marginTop: 8, textDecoration: "underline",
                }}>
                  Send another message →
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                <h3 style={{ fontFamily: "var(--serif)", fontSize: 22, fontWeight: 700, color: "var(--ink)", marginBottom: 4 }}>
                  Send a Message
                </h3>

                {/* Name + Email row */}
                <div className="form-name-email" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                  <Field id="name" label="Full Name" icon={<IconUser size={15} />} type="text" placeholder="Amit Kumar" />
                  <Field id="email" label="Email" icon={<IconEmail size={15} />} type="email" placeholder="you@example.com" />
                </div>

                <Field id="subject" label="Subject" icon={<IconTag size={15} />} type="text" placeholder="Project inquiry / Collaboration / Other" />

                <Field id="message" label="Message" icon={<IconMessage size={15} />} isTextarea rows={5} placeholder="Tell me about your project or just say hello…" />

                <button type="submit" disabled={status === "sending"} style={{
                  display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
                  padding: "13px 0",
                  background: status === "sending" ? "#93c5fd" : "var(--ink)",
                  color: "#fff", fontFamily: "var(--sans)", fontWeight: 600, fontSize: 13,
                  letterSpacing: "0.06em", border: "none", borderRadius: 2,
                  cursor: status === "sending" ? "not-allowed" : "pointer", transition: "background 0.2s",
                }}
                  onMouseEnter={e => { if (status !== "sending") e.currentTarget.style.background = "var(--blue)"; }}
                  onMouseLeave={e => { if (status !== "sending") e.currentTarget.style.background = "var(--ink)"; }}
                >
                  {status === "sending" ? (
                    <>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style={{ animation: "spin 1s linear infinite" }}>
                        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth={4} style={{ opacity: 0.25 }} />
                        <path fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" style={{ opacity: 0.75 }} />
                      </svg>
                      Sending…
                    </>
                  ) : (
                    <>
                      Send Message
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12zm0 0h7.5" />
                      </svg>
                    </>
                  )}
                </button>
                <p style={{ fontFamily: "var(--sans)", fontSize: 11, color: "#9ca3af", textAlign: "center" }}>
                  I typically respond within 24 hours. Your info is never shared.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

/* ═══════════════════════════════════════
   CTA BANNER
═══════════════════════════════════════ */
const CTABanner = () => (
  <section className="cta-section" style={{
    background: "var(--ink)", padding: "100px 40px",
    position: "relative", overflow: "hidden",
  }}>
    <div style={{
      position: "absolute", top: 0, left: 0, right: 0, height: 3,
      background: "linear-gradient(90deg, transparent, var(--blue), transparent)",
    }} />
    <div style={{
      position: "absolute", inset: 0, pointerEvents: "none",
      backgroundImage:
        "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)",
      backgroundSize: "60px 60px",
    }} />
    <div style={{ maxWidth: 700, margin: "0 auto", textAlign: "center", position: "relative", zIndex: 1 }}>
      <h2 style={{
        fontFamily: "var(--serif)", fontSize: "clamp(2rem,4vw,3.2rem)",
        fontWeight: 900, fontStyle: "italic",
        color: "#fff", marginBottom: 20, lineHeight: 1.15,
      }}>
        Ready to build something<br />
        <span style={{ color: "#60a5fa" }}>great together?</span>
      </h2>
      <p style={{
        fontFamily: "var(--sans)", fontSize: 15, fontWeight: 300,
        color: "rgba(255,255,255,0.55)", marginBottom: 40, lineHeight: 1.7,
      }}>
        I'm open to freelance projects, internships, and full-time roles. Let's connect!
      </p>
      <a
        href="#contact"
        style={{
          display: "inline-flex", alignItems: "center", gap: 10,
          padding: "14px 36px", background: "var(--blue)", color: "#fff",
          fontFamily: "var(--sans)", fontWeight: 600, fontSize: 14,
          letterSpacing: "0.05em", borderRadius: 2, textDecoration: "none",
          transition: "background 0.2s, transform 0.2s",
        }}
        onMouseEnter={e => { e.currentTarget.style.background="#1e40af"; e.currentTarget.style.transform="translateY(-2px)"; }}
        onMouseLeave={e => { e.currentTarget.style.background="var(--blue)"; e.currentTarget.style.transform="translateY(0)"; }}
      >
        Get In Touch
        <IconArrow />
      </a>
    </div>
  </section>
);

/* ═══════════════════════════════════════
   PROCESS SECTION
═══════════════════════════════════════ */
const ProcessSection = () => {
  const [ref, visible] = useReveal(0.08);

  const steps = [
    {
      num: "01", title: "Discover",
      desc: "Understanding your goals, audience, and requirements before a single line of code is written.",
      icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>,
      color: "#60a5fa",
    },
    {
      num: "02", title: "Design",
      desc: "Wireframing and prototyping a clean, intuitive UI before moving to implementation.",
      icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>,
      color: "#818cf8",
    },
    {
      num: "03", title: "Develop",
      desc: "Writing clean, scalable React & Django code with full responsiveness and performance in mind.",
      icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>,
      color: "#34d399",
    },
    {
      num: "04", title: "Deliver",
      desc: "Testing, refining, and shipping — with documentation and post-launch support included.",
      icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>,
      color: "#fb923c",
    },
  ];

  return (
    <section ref={ref} style={{ background: "var(--paper)", padding: "96px 40px 80px", borderTop: "1px solid var(--rule)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{
          display: "flex", flexDirection: "column", alignItems: "center",
          textAlign: "center", marginBottom: 64,
          opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(20px)",
          transition: "opacity 0.6s, transform 0.6s",
        }}>
          <Eyebrow text="How I Work" />
          <h2 style={{
            fontFamily: "var(--serif)", fontSize: "clamp(1.8rem,3.5vw,2.8rem)",
            fontWeight: 900, color: "var(--ink)", lineHeight: 1.15, marginBottom: 16,
          }}>
            My <span style={{ fontStyle: "italic", color: "var(--blue)" }}>Process</span>
          </h2>
          <p style={{
            fontFamily: "var(--sans)", fontSize: 15, color: "#6b7280",
            maxWidth: 480, lineHeight: 1.75,
          }}>
            From the first conversation to the final deployment — a structured, transparent workflow
            that keeps projects on track and clients informed.
          </p>
        </div>

        <div className="process-grid" style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
          gap: 20,
        }}>
          {steps.map(({ num, title, desc, icon, color }, i) => (
            <div
              key={num}
              className="process-card"
              style={{
                background: "#fff", border: "1px solid var(--rule)",
                borderRadius: 4, padding: "32px 28px",
                position: "relative", overflow: "hidden",
                opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(28px)",
                transition: `opacity 0.6s ${i * 110}ms, transform 0.6s ${i * 110}ms`,
              }}
            >
              <div style={{
                position: "absolute", top: -12, right: 12,
                fontFamily: "var(--serif)", fontStyle: "italic",
                fontSize: 88, fontWeight: 900, color: `${color}0d`, lineHeight: 1,
                userSelect: "none", pointerEvents: "none",
              }}>
                {num}
              </div>
              <div style={{
                width: 48, height: 48, borderRadius: 3,
                background: `${color}14`, border: `1px solid ${color}28`,
                display: "flex", alignItems: "center", justifyContent: "center",
                color: color, marginBottom: 20,
              }}>
                {icon}
              </div>
              <div style={{
                fontFamily: "var(--sans)", fontSize: 10, fontWeight: 700,
                letterSpacing: "0.2em", textTransform: "uppercase",
                color: color, marginBottom: 8,
              }}>
                Step {num}
              </div>
              <h3 style={{
                fontFamily: "var(--serif)", fontSize: 20, fontWeight: 700,
                color: "var(--ink)", marginBottom: 12, lineHeight: 1.2,
              }}>
                {title}
              </h3>
              <p style={{ fontFamily: "var(--sans)", fontSize: 13.5, color: "#6b7280", lineHeight: 1.72 }}>
                {desc}
              </p>
              <div style={{
                position: "absolute", bottom: 0, left: 0, right: 0,
                height: 2, background: `linear-gradient(90deg, ${color}60, transparent)`,
              }} />
            </div>
          ))}
        </div>

        {/* Footer strip */}
        <div className="footer-strip" style={{
          marginTop: 72, paddingTop: 36, borderTop: "1px solid var(--rule)",
          display: "flex", flexWrap: "wrap", alignItems: "center",
          justifyContent: "space-between", gap: 20,
          opacity: visible ? 1 : 0, transition: "opacity 0.6s 500ms",
        }}>
          <div>
            <p style={{ fontFamily: "var(--serif)", fontStyle: "italic", fontSize: 18, fontWeight: 700, color: "var(--ink)" }}>
              Amit Kumar
            </p>
            <p style={{ fontFamily: "var(--sans)", fontSize: 11, color: "#9ca3af", letterSpacing: "0.14em", textTransform: "uppercase", marginTop: 3 }}>
              Web Developer · Pithoragarh, India
            </p>
          </div>

          <div style={{ display: "flex", gap: 12 }}>
            {[
              { href: "mailto:amitalm777@gmail.com", icon: <IconEmail size={15} />, label: "Email" },
              { href: "https://github.com/Amitalmiya", icon: <IconGitHub size={15} />, label: "GitHub" },
              { href: "https://www.linkedin.com/in/amitalmiya07", icon: <IconLinkedIn size={15} />, label: "LinkedIn" },
            ].map(({ href, icon, label }) => (
              <a
                key={label} href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer" aria-label={label}
                style={{
                  width: 38, height: 38, borderRadius: 2,
                  background: "transparent", border: "1px solid var(--rule)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "#6b7280", textDecoration: "none",
                  transition: "border-color 0.2s, color 0.2s, background 0.2s",
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor="var(--blue)"; e.currentTarget.style.color="var(--blue)"; e.currentTarget.style.background="rgba(29,78,216,0.05)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor="var(--rule)"; e.currentTarget.style.color="#6b7280"; e.currentTarget.style.background="transparent"; }}
              >
                {icon}
              </a>
            ))}
          </div>

          <p style={{ fontFamily: "var(--sans)", fontSize: 12, color: "#9ca3af" }}>
            © {new Date().getFullYear()} · Built with React & Django
          </p>
        </div>
      </div>
    </section>
  );
};

/* ═══════════════════════════════════════
   HOME — root export
═══════════════════════════════════════ */
const Home = () => (
  <>
    <GlobalStyles />
    <Hero />
    <ContactBar />
    <TickerStrip />
    <AboutSection />
    <EducationSection />
    <SkillsSection />
    <ProjectsSection />
    <ContactSection />
    <CTABanner />
    <ProcessSection />
    <ScrollArrow />
  </>
);

export default Home;