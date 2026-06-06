import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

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
];

const TOOLS = [
  "VS Code","Figma (basics)","Postman","GitHub Pages",
  "Linux CLI","NumPy","Pandas","SQLite","Chrome DevTools","Markdown",
];

const STATS = [
  { label: "Projects Completed", value: "12+" },
  { label: "Technologies Known",  value: "10+" },
  { label: "Years of Learning",   value: "4"   },
  { label: "GitHub Repos",        value: "20+" },
];

const PROJECTS = [
  {
    title: "Portfolio Website",
    desc:  "Responsive personal portfolio built with React.js and Tailwind CSS, featuring smooth animations and clean design.",
    tags:  ["React", "Tailwind", "React Router"],
    accent: "#2563eb",
    num:  "01",
  },
  {
    title: "Django Blog Platform",
    desc:  "Full-stack blog with authentication, CRUD operations, comment system, and admin dashboard.",
    tags:  ["Python", "Django", "SQLite"],
    accent: "#059669",
    num:  "02",
  },
  {
    title: "Weather Dashboard",
    desc:  "Real-time weather app consuming OpenWeatherMap API, with 5-day forecast and location search.",
    tags:  ["JavaScript", "REST API", "CSS3"],
    accent: "#7c3aed",
    num:  "03",
  },
];

const EDUCATION = [
  {
    degree: "B.Tech — Computer Science & Engineering",
    school: "Nanhi Pari Seemant Engineering Institute, Pithoragarh",
    board:  "Uttarakhand Technical University (UTU)",
    year:   "2024",
  },
  {
    degree: "Intermediate — 12th Grade (PCM)",
    school: "Vivekanand Vidya Mandir Inter College, Pithoragarh",
    board:  "Uttarakhand Board of School Education (UBSE)",
    year:   "2020",
  },
  {
    degree: "High School — 10th Grade",
    school: "Vivekanand Vidya Mandir Inter College, Pithoragarh",
    board:  "Uttarakhand Board of School Education (UBSE)",
    year:   "2018",
  },
];

const CONTACT_INFO = [
  {
    label: "Email",
    value: "amitkumar@example.com",
    href:  "mailto:amitkumar@example.com",
  },
  {
    label: "Location",
    value: "Pithoragarh, Uttarakhand, India",
    href:  null,
  },
  {
    label: "GitHub",
    value: "github.com/amitkumar",
    href:  "https://github.com/amitkumar",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/amitkumar",
    href:  "https://linkedin.com/in/amitkumar",
  },
];

/* ═══════════════════════════════════════
   GLOBAL STYLES  (injected once)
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

  body { font-family: var(--sans); background: var(--paper); color: var(--ink); }

  .ak-reveal {
    opacity: 0;
    transform: translateY(28px);
    transition: opacity 0.7s ease, transform 0.7s ease;
  }
  .ak-reveal.is-visible {
    opacity: 1;
    transform: translateY(0);
  }

  /* Skill bar fill animation */
  .skill-fill {
    transition: width 1.1s cubic-bezier(0.22,1,0.36,1);
  }

  /* Hover underline */
  .ak-link {
    position: relative;
    display: inline-block;
  }
  .ak-link::after {
    content: '';
    position: absolute;
    left: 0; bottom: -2px;
    width: 0; height: 2px;
    background: var(--blue);
    transition: width 0.25s ease;
  }
  .ak-link:hover::after { width: 100%; }

  /* Ticker marquee */
  @keyframes marquee {
    from { transform: translateX(0); }
    to   { transform: translateX(-50%); }
  }
  .marquee-track {
    animation: marquee 22s linear infinite;
  }

  /* Pulse dot */
  @keyframes pulse-ring {
    0%   { transform: scale(1);   opacity: .7; }
    70%  { transform: scale(1.9); opacity: 0;  }
    100% { transform: scale(1);   opacity: 0;  }
  }
  .pulse-ring {
    animation: pulse-ring 1.8s ease-out infinite;
  }

  /* Floating blob */
  @keyframes blob-drift {
    0%,100% { transform: translate(0,0) scale(1); }
    33%      { transform: translate(30px,-20px) scale(1.04); }
    66%      { transform: translate(-20px,15px) scale(0.97); }
  }
  .blob { animation: blob-drift 12s ease-in-out infinite; }
  .blob-2 { animation: blob-drift 15s ease-in-out infinite reverse; }

  /* Number counter fade */
  .stat-num {
    font-family: var(--serif);
    font-style: italic;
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
      background: light ? "#93c5fd" : "var(--blue)",
      flexShrink: 0,
    }} />
    <span style={{
      fontFamily: "var(--sans)",
      fontSize: 11,
      fontWeight: 600,
      letterSpacing: "0.22em",
      textTransform: "uppercase",
      color: light ? "#93c5fd" : "var(--blue)",
    }}>
      {text}
    </span>
  </div>
);

/* ═══════════════════════════════════════
   HERO
═══════════════════════════════════════ */
const Hero = () => (
  <section style={{
    minHeight: "100vh",
    background: "var(--ink)",
    position: "relative",
    overflow: "hidden",
    display: "flex",
    alignItems: "center",
  }}>
    {/* Background blobs */}
    <div className="blob" style={{
      position: "absolute", top: "-120px", right: "-80px",
      width: 520, height: 520,
      borderRadius: "50%",
      background: "radial-gradient(circle, rgba(29,78,216,0.28) 0%, transparent 70%)",
      pointerEvents: "none",
    }} />
    <div className="blob-2" style={{
      position: "absolute", bottom: "-160px", left: "30%",
      width: 400, height: 400,
      borderRadius: "50%",
      background: "radial-gradient(circle, rgba(124,58,237,0.18) 0%, transparent 70%)",
      pointerEvents: "none",
    }} />

    {/* Fine grid overlay */}
    <div style={{
      position: "absolute", inset: 0, pointerEvents: "none",
      backgroundImage:
        "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
      backgroundSize: "60px 60px",
    }} />

    <div style={{ maxWidth: 1200, margin: "0 auto", padding: "120px 40px 80px", width: "100%", position: "relative", zIndex: 1 }}>
      <Eyebrow text="Welcome to My Portfolio" light />

      {/* Big headline */}
      <h1 style={{
        fontFamily: "var(--serif)",
        fontSize: "clamp(3rem, 8vw, 6.5rem)",
        fontWeight: 900,
        lineHeight: 1.0,
        color: "#fff",
        marginBottom: 28,
        maxWidth: 820,
      }}>
        Creative &amp;<br />
        <span style={{ fontStyle: "italic", color: "#60a5fa" }}>Passionate</span><br />
        Web Developer
      </h1>

      <p style={{
        fontFamily: "var(--sans)",
        fontSize: 17,
        fontWeight: 300,
        color: "rgba(255,255,255,0.6)",
        maxWidth: 480,
        lineHeight: 1.75,
        marginBottom: 48,
      }}>
        I design and build modern, responsive web apps using{" "}
        <strong style={{ color: "#fff", fontWeight: 500 }}>React, Django & Python</strong> — turning
        ideas into real-world applications with great user experiences.
      </p>

      {/* CTA row */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
        <Link
          to="/contact"
          style={{
            display: "inline-flex", alignItems: "center", gap: 10,
            padding: "14px 32px",
            background: "var(--blue)",
            color: "#fff",
            fontFamily: "var(--sans)",
            fontWeight: 600,
            fontSize: 14,
            letterSpacing: "0.04em",
            borderRadius: 4,
            textDecoration: "none",
            transition: "background 0.2s, transform 0.2s",
          }}
          onMouseEnter={e => { e.currentTarget.style.background="#1e40af"; e.currentTarget.style.transform="translateY(-2px)"; }}
          onMouseLeave={e => { e.currentTarget.style.background="var(--blue)"; e.currentTarget.style.transform="translateY(0)"; }}
        >
          Let's Work Together
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3" />
          </svg>
        </Link>
        <Link
          to="/about"
          style={{
            display: "inline-flex", alignItems: "center", gap: 10,
            padding: "14px 32px",
            background: "transparent",
            color: "rgba(255,255,255,0.8)",
            fontFamily: "var(--sans)",
            fontWeight: 500,
            fontSize: 14,
            letterSpacing: "0.04em",
            border: "1px solid rgba(255,255,255,0.18)",
            borderRadius: 4,
            textDecoration: "none",
            transition: "border-color 0.2s, color 0.2s, transform 0.2s",
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor="rgba(255,255,255,0.5)"; e.currentTarget.style.color="#fff"; e.currentTarget.style.transform="translateY(-2px)"; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor="rgba(255,255,255,0.18)"; e.currentTarget.style.color="rgba(255,255,255,0.8)"; e.currentTarget.style.transform="translateY(0)"; }}
        >
          View My Work
        </Link>
      </div>

      {/* Scroll hint */}
      <div style={{
        position: "absolute", bottom: 36, left: "50%", transform: "translateX(-50%)",
        display: "flex", flexDirection: "column", alignItems: "center", gap: 6,
        color: "rgba(255,255,255,0.25)", fontFamily: "var(--sans)", fontSize: 10,
        letterSpacing: "0.2em", textTransform: "uppercase",
      }}>
        scroll
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} style={{ animation: "bounce 1.4s ease-in-out infinite" }}>
          <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
        </svg>
      </div>
    </div>
  </section>
);

/* ═══════════════════════════════════════
   TICKER / MARQUEE STRIP
═══════════════════════════════════════ */
const TICKER_ITEMS = ["React.js","Django","Python","JavaScript","Tailwind CSS","REST APIs","Git & GitHub","HTML5","CSS3","Bootstrap"];
const TickerStrip = () => {
  const repeated = [...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS];
  return (
    <div style={{
      background: "var(--blue)",
      overflow: "hidden",
      padding: "14px 0",
      whiteSpace: "nowrap",
    }}>
      <div className="marquee-track" style={{ display: "inline-flex", gap: 0 }}>
        {repeated.map((item, i) => (
          <span key={i} style={{
            display: "inline-flex", alignItems: "center", gap: 20,
            fontFamily: "var(--sans)", fontSize: 13, fontWeight: 600,
            color: "#fff", letterSpacing: "0.08em", textTransform: "uppercase",
            padding: "0 32px",
          }}>
            {item}
            <span style={{ width: 4, height: 4, background: "rgba(255,255,255,0.4)", borderRadius: "50%", flexShrink: 0 }} />
          </span>
        ))}
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════
   STATS
═══════════════════════════════════════ */
const StatsSection = () => {
  const [ref, visible] = useReveal();
  return (
    <section ref={ref} style={{ background: "var(--paper)", padding: "80px 40px", borderBottom: "1px solid var(--rule)" }}>
      {/* <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{
          display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 40,
        }}>
          {STATS.map(({ label, value }, i) => (
            <div key={label} style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(24px)",
              transition: `opacity 0.6s ${i * 100}ms, transform 0.6s ${i * 100}ms`,
              padding: "32px 24px",
              borderLeft: "3px solid var(--blue)",
            }}>
              <div className="stat-num" style={{
                fontSize: "clamp(2.8rem,5vw,4rem)",
                fontWeight: 900,
                color: "var(--ink)",
                lineHeight: 1,
                marginBottom: 8,
              }}>
                {value}
              </div>
              <div style={{
                fontFamily: "var(--sans)", fontSize: 13, fontWeight: 500,
                color: "#6b7280", letterSpacing: "0.1em", textTransform: "uppercase",
              }}>
                {label}
              </div>
            </div>
          ))}
        </div>
      </div> */}
    </section>
  );
};

/* ═══════════════════════════════════════
   ABOUT
═══════════════════════════════════════ */
const AboutSection = () => {
  const [ref, visible] = useReveal();
  const features = [
    "Responsive Web Design","Django-Based Projects",
    "Front-End Frameworks","Python OOP Concepts",
    "Team Collaboration","RESTful API Integration",
  ];
  return (
    <section ref={ref} id="about" style={{ background: "#fff", padding: "100px 40px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{
          display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center",
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(30px)",
          transition: "opacity 0.7s, transform 0.7s",
        }}>
          {/* Image side */}
          <div style={{ position: "relative" }}>
            {/* Offset decoration */}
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
                objectFit: "cover", borderRadius: 2,
                display: "block",
              }}
            />
            {/* Accent badge */}
            <div style={{
              position: "absolute", zIndex: 2, bottom: 32, right: -24,
              background: "var(--ink)", color: "#fff",
              padding: "18px 24px", borderRadius: 2,
              fontFamily: "var(--sans)",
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

            {/* Feature list */}
            <div style={{
              display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px 20px", marginBottom: 36,
            }}>
              {features.map((f) => (
                <div key={f} style={{
                  display: "flex", alignItems: "center", gap: 10,
                  fontFamily: "var(--sans)", fontSize: 13, fontWeight: 500, color: "#374151",
                }}>
                  <span style={{
                    width: 6, height: 6, borderRadius: "50%",
                    background: "var(--blue)", flexShrink: 0,
                  }} />
                  {f}
                </div>
              ))}
            </div>

            <Link
              to="/about"
              style={{
                display: "inline-flex", alignItems: "center", gap: 10,
                padding: "12px 28px",
                background: "var(--ink)",
                color: "#fff",
                fontFamily: "var(--sans)", fontWeight: 600, fontSize: 13,
                letterSpacing: "0.05em",
                borderRadius: 2,
                textDecoration: "none",
                transition: "background 0.2s, transform 0.2s",
              }}
              onMouseEnter={e => { e.currentTarget.style.background="var(--blue)"; e.currentTarget.style.transform="translateY(-2px)"; }}
              onMouseLeave={e => { e.currentTarget.style.background="var(--ink)"; e.currentTarget.style.transform="translateY(0)"; }}
            >
              More About Me
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ═══════════════════════════════════════
   EDUCATION
═══════════════════════════════════════ */
const EducationSection = () => {
  const [ref, visible] = useReveal();
  return (
    <section ref={ref} id="education" style={{ background: "var(--paper)", padding: "100px 40px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <Eyebrow text="Academic Background" />
        <h2 style={{
          fontFamily: "var(--serif)", fontSize: "clamp(2rem,4vw,3rem)",
          fontWeight: 900, color: "var(--ink)", marginBottom: 60,
        }}>
          Education
        </h2>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 }}>
          {EDUCATION.map(({ degree, school, board, year }, i) => (
            <div
              key={i}
              style={{
                background: "#fff",
                border: "1px solid var(--rule)",
                borderTop: `3px solid var(--blue)`,
                padding: 32,
                borderRadius: 2,
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(24px)",
                transition: `opacity 0.6s ${i * 120}ms, transform 0.6s ${i * 120}ms`,
              }}
            >
              <div style={{
                display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12, marginBottom: 12,
              }}>
                <p style={{
                  fontFamily: "var(--sans)", fontSize: 14, fontWeight: 700,
                  color: "var(--ink)", lineHeight: 1.35, flex: 1,
                }}>
                  {degree}
                </p>
                <span style={{
                  flexShrink: 0,
                  fontFamily: "var(--serif)", fontStyle: "italic",
                  fontSize: 22, fontWeight: 700, color: "var(--blue)", lineHeight: 1,
                }}>
                  {year}
                </span>
              </div>
              <p style={{ fontFamily: "var(--sans)", fontSize: 13, color: "#6b7280", marginBottom: 4 }}>{school}</p>
              <p style={{ fontFamily: "var(--sans)", fontSize: 12, color: "#9ca3af" }}>{board}</p>
            </div>
          ))}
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
        style={{
          height: "100%",
          width: visible ? `${pct}%` : "0%",
          background: color,
          transitionDelay: delay,
          borderRadius: 2,
        }}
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

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 80px", marginBottom: 60 }}>
          <div>{SKILLS.slice(0, half).map((s, i) => <SkillBar key={s.name} {...s} visible={visible} delay={`${i * 80}ms`} />)}</div>
          <div>{SKILLS.slice(half).map((s, i) => <SkillBar key={s.name} {...s} visible={visible} delay={`${(i + half) * 80}ms`} />)}</div>
        </div>

        {/* Tool cloud */}
        <div style={{
          paddingTop: 48, borderTop: "1px solid var(--rule)",
          opacity: visible ? 1 : 0,
          transition: "opacity 0.7s 600ms",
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
                border: "1px solid #e5e7eb", borderRadius: 2,
                background: "var(--paper)",
                cursor: "default",
                transition: "border-color 0.2s, color 0.2s",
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

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24 }}>
          {PROJECTS.map(({ title, desc, tags, accent, num }, i) => (
            <div
              key={title}
              style={{
                background: "#fff",
                border: "1px solid var(--rule)",
                padding: 36,
                borderRadius: 2,
                position: "relative",
                overflow: "hidden",
                cursor: "default",
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(30px)",
                transition: `opacity 0.6s ${i * 120}ms, transform 0.6s ${i * 120}ms, box-shadow 0.25s`,
              }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = `0 16px 48px rgba(0,0,0,0.1)`; e.currentTarget.style.transform = "translateY(-4px)"; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.transform = "translateY(0)"; }}
            >
              {/* Big ghost number */}
              <div style={{
                position: "absolute", top: -10, right: 16,
                fontFamily: "var(--serif)", fontSize: 120, fontWeight: 900, fontStyle: "italic",
                color: `${accent}10`, lineHeight: 1, userSelect: "none", pointerEvents: "none",
              }}>
                {num}
              </div>

              {/* Accent line */}
              <div style={{ width: 36, height: 3, background: accent, borderRadius: 1, marginBottom: 24 }} />

              <h3 style={{
                fontFamily: "var(--serif)", fontSize: 22, fontWeight: 700,
                color: "var(--ink)", marginBottom: 14, lineHeight: 1.2,
              }}>
                {title}
              </h3>
              <p style={{
                fontFamily: "var(--sans)", fontSize: 14, color: "#6b7280",
                lineHeight: 1.75, marginBottom: 24,
              }}>
                {desc}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {tags.map((tag) => (
                  <span key={tag} style={{
                    fontFamily: "var(--sans)", fontSize: 11, fontWeight: 600,
                    letterSpacing: "0.06em",
                    color: accent,
                    padding: "4px 12px",
                    border: `1px solid ${accent}40`,
                    borderRadius: 2,
                    background: `${accent}08`,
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
            href="https://github.com/amitkumar"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex", alignItems: "center", gap: 10,
              padding: "12px 28px",
              background: "transparent",
              border: "1px solid var(--rule)",
              color: "var(--ink)",
              fontFamily: "var(--sans)", fontWeight: 600, fontSize: 13,
              letterSpacing: "0.05em",
              borderRadius: 2,
              textDecoration: "none",
              transition: "border-color 0.2s, color 0.2s, background 0.2s",
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor="var(--blue)"; e.currentTarget.style.color="var(--blue)"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor="var(--rule)"; e.currentTarget.style.color="var(--ink)"; }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
            </svg>
            View All on GitHub
          </a>
        </div>
      </div>
    </section>
  );
};

/* ═══════════════════════════════════════
   CONTACT
═══════════════════════════════════════ */
const ContactSection = () => {
  const [ref, visible] = useReveal();
  const [form,   setForm]   = useState({ name: "", email: "", subject: "", message: "" });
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

  const inputStyle = {
    width: "100%",
    padding: "11px 16px",
    fontFamily: "var(--sans)",
    fontSize: 14,
    color: "var(--ink)",
    background: "var(--paper)",
    border: "1px solid #d1d5db",
    borderRadius: 2,
    outline: "none",
    transition: "border-color 0.2s",
  };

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

        <div style={{
          display: "grid", gridTemplateColumns: "2fr 3fr", gap: 60,
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(30px)",
          transition: "opacity 0.7s, transform 0.7s",
        }}>
          {/* Left */}
          <div>
            <p style={{ fontFamily: "var(--sans)", fontSize: 15, color: "#6b7280", lineHeight: 1.8, marginBottom: 36 }}>
              Have a project in mind, a question, or just want to say hello?
              Feel free to reach out — I'll get back to you as soon as possible.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {CONTACT_INFO.map(({ label, value, href }) => (
                <div key={label}>
                  <div style={{
                    fontFamily: "var(--sans)", fontSize: 10, fontWeight: 600,
                    letterSpacing: "0.2em", textTransform: "uppercase", color: "#9ca3af", marginBottom: 4,
                  }}>
                    {label}
                  </div>
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="ak-link"
                      style={{
                        fontFamily: "var(--sans)", fontSize: 14, fontWeight: 500,
                        color: "var(--ink)", textDecoration: "none",
                      }}
                    >
                      {value}
                    </a>
                  ) : (
                    <p style={{ fontFamily: "var(--sans)", fontSize: 14, fontWeight: 500, color: "var(--ink)" }}>{value}</p>
                  )}
                </div>
              ))}
            </div>

            {/* Availability */}
            <div style={{
              marginTop: 36, display: "flex", alignItems: "center", gap: 12,
              padding: "14px 20px",
              background: "#f0fdf4", border: "1px solid #bbf7d0",
              borderRadius: 2,
            }}>
              <div style={{ position: "relative", width: 10, height: 10, flexShrink: 0 }}>
                <span className="pulse-ring" style={{
                  position: "absolute", inset: 0,
                  borderRadius: "50%", background: "#4ade80",
                }} />
                <span style={{
                  position: "absolute", inset: 0,
                  borderRadius: "50%", background: "#22c55e",
                }} />
              </div>
              <p style={{ fontFamily: "var(--sans)", fontSize: 13, fontWeight: 600, color: "#15803d" }}>
                Available for freelance &amp; full-time roles
              </p>
            </div>
          </div>

          {/* Right — form */}
          <div style={{
            background: "var(--paper)",
            border: "1px solid var(--rule)",
            borderRadius: 2,
            padding: 40,
          }}>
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
                <button
                  onClick={() => setStatus("idle")}
                  style={{
                    fontFamily: "var(--sans)", fontSize: 13, fontWeight: 600,
                    color: "var(--blue)", background: "none", border: "none",
                    cursor: "pointer", marginTop: 8, textDecoration: "underline",
                  }}
                >
                  Send another message →
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                <h3 style={{ fontFamily: "var(--serif)", fontSize: 22, fontWeight: 700, color: "var(--ink)", marginBottom: 4 }}>
                  Send a Message
                </h3>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                  {[
                    { id: "name", label: "Full Name", type: "text", ph: "Amit Kumar" },
                    { id: "email", label: "Email", type: "email", ph: "you@example.com" },
                  ].map(({ id, label, type, ph }) => (
                    <div key={id}>
                      <label style={{ display: "block", fontFamily: "var(--sans)", fontSize: 11, fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "#6b7280", marginBottom: 6 }}>
                        {label} <span style={{ color: "#ef4444" }}>*</span>
                      </label>
                      <input
                        id={id} name={id} type={type} required
                        value={form[id]} onChange={handleChange} placeholder={ph}
                        style={inputStyle}
                        onFocus={e => e.target.style.borderColor = "var(--blue)"}
                        onBlur={e => e.target.style.borderColor = "#d1d5db"}
                      />
                    </div>
                  ))}
                </div>

                <div>
                  <label style={{ display: "block", fontFamily: "var(--sans)", fontSize: 11, fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "#6b7280", marginBottom: 6 }}>
                    Subject <span style={{ color: "#ef4444" }}>*</span>
                  </label>
                  <input
                    id="subject" name="subject" type="text" required
                    value={form.subject} onChange={handleChange}
                    placeholder="Project inquiry / Collaboration / Other"
                    style={inputStyle}
                    onFocus={e => e.target.style.borderColor = "var(--blue)"}
                    onBlur={e => e.target.style.borderColor = "#d1d5db"}
                  />
                </div>

                <div>
                  <label style={{ display: "block", fontFamily: "var(--sans)", fontSize: 11, fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "#6b7280", marginBottom: 6 }}>
                    Message <span style={{ color: "#ef4444" }}>*</span>
                  </label>
                  <textarea
                    id="message" name="message" rows={5} required
                    value={form.message} onChange={handleChange}
                    placeholder="Tell me about your project or just say hello…"
                    style={{ ...inputStyle, resize: "none" }}
                    onFocus={e => e.target.style.borderColor = "var(--blue)"}
                    onBlur={e => e.target.style.borderColor = "#d1d5db"}
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "sending"}
                  style={{
                    display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
                    padding: "13px 0",
                    background: status === "sending" ? "#93c5fd" : "var(--ink)",
                    color: "#fff",
                    fontFamily: "var(--sans)", fontWeight: 600, fontSize: 13, letterSpacing: "0.06em",
                    border: "none", borderRadius: 2, cursor: status === "sending" ? "not-allowed" : "pointer",
                    transition: "background 0.2s",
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
  <section style={{
    background: "var(--ink)",
    padding: "100px 40px",
    position: "relative",
    overflow: "hidden",
  }}>
    {/* Decorative rule lines */}
    <div style={{
      position: "absolute", top: 0, left: 0, right: 0,
      height: 3,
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
      <Link
        to="/contact"
        style={{
          display: "inline-flex", alignItems: "center", gap: 10,
          padding: "14px 36px",
          background: "var(--blue)",
          color: "#fff",
          fontFamily: "var(--sans)", fontWeight: 600, fontSize: 14,
          letterSpacing: "0.05em",
          borderRadius: 2,
          textDecoration: "none",
          transition: "background 0.2s, transform 0.2s",
        }}
        onMouseEnter={e => { e.currentTarget.style.background="#1e40af"; e.currentTarget.style.transform="translateY(-2px)"; }}
        onMouseLeave={e => { e.currentTarget.style.background="var(--blue)"; e.currentTarget.style.transform="translateY(0)"; }}
      >
        Get In Touch
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3" />
        </svg>
      </Link>
    </div>
  </section>
);

/* ═══════════════════════════════════════
   HOME — root export
═══════════════════════════════════════ */
const Home = () => (
  <>
    <GlobalStyles />
    <Hero />
    <TickerStrip />
    <StatsSection />
    <AboutSection />
    <EducationSection />
    <SkillsSection />
    <ProjectsSection />
    <ContactSection />
    <CTABanner />
  </>
);

export default Home;