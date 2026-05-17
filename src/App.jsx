import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import {
  FiGithub, FiLinkedin, FiMail, FiExternalLink,
  FiCode, FiCpu, FiDatabase, FiCloud, FiMenu, FiX,
  FiChevronDown, FiSend
} from "react-icons/fi";
import {
  SiPython, SiJavascript, SiCplusplus,
  SiTensorflow, SiReact, SiTailwindcss,
  SiMongodb, SiDocker, SiGithub
} from "react-icons/si";

/* ─── Typing Effect Hook ─────────────────────────────────────── */
function useTypingEffect(words, speed = 80, pause = 1800) {
  const [display, setDisplay] = useState("");
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIdx];
    const timeout = setTimeout(() => {
      if (!deleting) {
        setDisplay(current.slice(0, charIdx + 1));
        if (charIdx + 1 === current.length) {
          setTimeout(() => setDeleting(true), pause);
        } else {
          setCharIdx(c => c + 1);
        }
      } else {
        setDisplay(current.slice(0, charIdx - 1));
        if (charIdx - 1 === 0) {
          setDeleting(false);
          setWordIdx(i => (i + 1) % words.length);
          setCharIdx(0);
        } else {
          setCharIdx(c => c - 1);
        }
      }
    }, deleting ? speed / 2 : speed);
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, wordIdx, words, speed, pause]);

  return display;
}

/* ─── Particle Background ────────────────────────────────────── */
function ParticleCanvas() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    const particles = Array.from({ length: 70 }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      r: Math.random() * 1.5 + 0.5,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
    }));
    let raf;
    function draw() {
      ctx.clearRect(0, 0, w, h);
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = w; if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h; if (p.y > h) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(99,102,241,0.5)";
        ctx.fill();
      });
      particles.forEach((a, i) => {
        particles.slice(i + 1).forEach(b => {
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 130) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(99,102,241,${0.15 * (1 - d / 130)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });
      raf = requestAnimationFrame(draw);
    }
    draw();
    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", resize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);
  return (
    <canvas ref={canvasRef}
      style={{ position: "fixed", top: 0, left: 0, zIndex: 0, pointerEvents: "none" }} />
  );
}

/* ─── Scroll Progress Bar ────────────────────────────────────── */
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  return (
    <motion.div style={{
      scaleX, transformOrigin: "0%",
      position: "fixed", top: 0, left: 0, right: 0, height: 3, zIndex: 9999,
      background: "linear-gradient(90deg,#6366f1,#a855f7,#ec4899)"
    }} />
  );
}

/* ─── Nav ────────────────────────────────────────────────────── */
const navLinks = ["About","Skills","Projects","Experience","Contact"];

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  const scrollTo = id => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };
  return (
    <motion.nav
      initial={{ y: -80 }} animate={{ y: 0 }} transition={{ duration: 0.6 }}
      style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
        background: scrolled ? "rgba(9,9,18,0.85)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
        transition: "all 0.4s ease",
        padding: "0 2rem",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        height: 64
      }}>
      <span style={{
        fontFamily: "'Poppins', sans-serif", fontWeight: 700,
        fontSize: 20, background: "linear-gradient(135deg,#6366f1,#a855f7)",
        WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
      }}>LR</span>

      {/* Desktop */}
      <div style={{ display: "flex", gap: 32, alignItems: "center" }}
        className="desktop-nav">
        {navLinks.map(n => (
          <button key={n} onClick={() => scrollTo(n.toLowerCase())}
            style={{
              background: "none", border: "none", cursor: "pointer",
              color: "#94a3b8", fontFamily: "'Poppins',sans-serif",
              fontSize: 14, fontWeight: 500, letterSpacing: "0.04em",
              transition: "color 0.2s"
            }}
            onMouseEnter={e => e.target.style.color = "#a5b4fc"}
            onMouseLeave={e => e.target.style.color = "#94a3b8"}>
            {n}
          </button>
        ))}
      </div>

      {/* Hamburger */}
      <button onClick={() => setOpen(!open)}
        style={{
          background: "none", border: "none", color: "#94a3b8",
          cursor: "pointer", display: "none"
        }} className="hamburger">
        {open ? <FiX size={22}/> : <FiMenu size={22}/>}
      </button>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            style={{
              position: "absolute", top: 64, left: 0, right: 0,
              background: "rgba(9,9,18,0.97)",
              backdropFilter: "blur(20px)",
              borderBottom: "1px solid rgba(255,255,255,0.06)",
              display: "flex", flexDirection: "column",
              padding: "1.5rem 2rem", gap: 20
            }}>
            {navLinks.map(n => (
              <button key={n} onClick={() => scrollTo(n.toLowerCase())}
                style={{
                  background: "none", border: "none", cursor: "pointer",
                  color: "#e2e8f0", fontFamily: "'Poppins',sans-serif",
                  fontSize: 16, fontWeight: 500, textAlign: "left"
                }}>{n}</button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

/* ─── Section Wrapper ────────────────────────────────────────── */
function Section({ id, children, style = {} }) {
  return (
    <motion.section id={id}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      style={{ position: "relative", zIndex: 2, ...style }}>
      {children}
    </motion.section>
  );
}

function SectionTitle({ children }) {
  return (
    <div style={{ textAlign: "center", marginBottom: 56 }}>
      <h2 style={{
        fontFamily: "'Poppins',sans-serif", fontWeight: 700,
        fontSize: "clamp(28px,4vw,40px)", color: "#f1f5f9",
        margin: 0
      }}>{children}</h2>
      <div style={{
        margin: "12px auto 0", width: 56, height: 3,
        background: "linear-gradient(90deg,#6366f1,#a855f7)",
        borderRadius: 99
      }}/>
    </div>
  );
}

/* ─── Glass Card ─────────────────────────────────────────────── */
function GlassCard({ children, style = {}, tilt = false }) {
  const ref = useRef(null);
  const handleMove = e => {
    if (!tilt) return;
    const el = ref.current;
    const { left, top, width, height } = el.getBoundingClientRect();
    const x = (e.clientX - left) / width - 0.5;
    const y = (e.clientY - top) / height - 0.5;
    el.style.transform = `perspective(600px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg) scale(1.02)`;
  };
  const handleLeave = () => {
    if (!tilt) return;
    ref.current.style.transform = "perspective(600px) rotateY(0deg) rotateX(0deg) scale(1)";
  };
  return (
    <motion.div 
      ref={ref} 
      onMouseMove={handleMove} 
      onMouseLeave={handleLeave}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ 
        boxShadow: "0 8px 30px rgba(99,102,241,0.15)",
        borderColor: "rgba(99,102,241,0.3)"
      }}
      style={{
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: 16,
        backdropFilter: "blur(12px)",
        transition: "all 0.3s ease",
        ...style
      }}>
      {children}
    </motion.div>
  );
}

/* ─── Hero ───────────────────────────────────────────────────── */
function Hero() {
  const typed = useTypingEffect([
    "Building Intelligent Systems",
    "Solving Real-World Problems",
    "Exploring AI & Data Science",
    "Crafting Scalable Solutions"
  ]);

  const scrollTo = id => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <Section id="hero" style={{
      minHeight: "100vh", display: "flex", alignItems: "center",
      justifyContent: "center", flexDirection: "column",
      textAlign: "center", padding: "6rem 2rem 4rem"
    }}>
      {/* Avatar */}
      <motion.div
        initial={{ scale: 0 }} animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
        style={{
          width: 140, height: 140, borderRadius: "50%",
          marginBottom: 32,
          background: "linear-gradient(135deg,#6366f1,#a855f7,#ec4899)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 52, fontWeight: 800, color: "#fff",
          fontFamily: "'Poppins',sans-serif",
          boxShadow: "0 0 60px rgba(99,102,241,0.4)"
        }}>
        LR
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
        style={{
          fontFamily: "'Poppins',sans-serif", color: "#818cf8",
          fontSize: 14, fontWeight: 600, letterSpacing: "0.15em",
          textTransform: "uppercase", marginBottom: 16
        }}>
        Welcome to my portfolio
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        style={{
          fontFamily: "'Poppins',sans-serif", fontWeight: 800,
          fontSize: "clamp(36px,6vw,72px)", lineHeight: 1.1,
          margin: "0 0 16px",
          background: "linear-gradient(135deg,#f1f5f9 40%,#a5b4fc)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
        }}>
        Hi, I'm LOGESHWAR R
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
        style={{
          fontFamily: "'Poppins',sans-serif", color: "#94a3b8",
          fontSize: "clamp(14px,2vw,18px)", fontWeight: 400,
          marginBottom: 8, maxWidth: 560
        }}>
        B.Tech Undergraduate · Artificial Intelligence & Data Science
      </motion.p>

      {/* Typing */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}
        style={{
          fontFamily: "'Poppins',sans-serif", fontWeight: 600,
          fontSize: "clamp(16px,2.5vw,22px)",
          color: "#a5b4fc", minHeight: 36, marginBottom: 40
        }}>
        {typed}<span style={{
          borderRight: "2px solid #6366f1",
          marginLeft: 2, animation: "blink 1s step-end infinite"
        }}/>
      </motion.div>

      {/* CTAs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        style={{ display: "flex", gap: 16, flexWrap: "wrap", justifyContent: "center" }}>
        <button onClick={() => scrollTo("projects")}
          style={{
            padding: "14px 32px", borderRadius: 50,
            background: "linear-gradient(135deg,#6366f1,#a855f7)",
            border: "none", color: "#fff",
            fontFamily: "'Poppins',sans-serif", fontWeight: 600,
            fontSize: 15, cursor: "pointer",
            boxShadow: "0 0 30px rgba(99,102,241,0.4)",
            transition: "transform 0.2s, box-shadow 0.2s"
          }}
          onMouseEnter={e => { e.target.style.transform="scale(1.05)"; e.target.style.boxShadow="0 0 45px rgba(99,102,241,0.6)"; }}
          onMouseLeave={e => { e.target.style.transform="scale(1)"; e.target.style.boxShadow="0 0 30px rgba(99,102,241,0.4)"; }}>
          View Projects
        </button>
        <button onClick={() => scrollTo("contact")}
          style={{
            padding: "14px 32px", borderRadius: 50,
            background: "transparent",
            border: "1.5px solid rgba(99,102,241,0.5)",
            color: "#a5b4fc",
            fontFamily: "'Poppins',sans-serif", fontWeight: 600,
            fontSize: 15, cursor: "pointer",
            transition: "all 0.2s"
          }}
          onMouseEnter={e => { e.target.style.background="rgba(99,102,241,0.15)"; e.target.style.borderColor="#6366f1"; }}
          onMouseLeave={e => { e.target.style.background="transparent"; e.target.style.borderColor="rgba(99,102,241,0.5)"; }}>
          Contact Me
        </button>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2 }}
        onClick={() => scrollTo("about")}
        style={{ marginTop: 60, color: "#475569", cursor: "pointer" }}>
        <FiChevronDown size={28}/>
      </motion.div>
    </Section>
  );
}

/* ─── About ──────────────────────────────────────────────────── */
function About() {
  return (
    <Section id="about" style={{ maxWidth: 1000, margin: "0 auto", padding: "6rem 2rem" }}>
      <SectionTitle>About Me</SectionTitle>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 24, alignItems: "stretch" }}>
        <GlassCard style={{ padding: "2rem", display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 36, marginBottom: 16, color: "#6366f1" }}><FiCode/></div>
          <h3 style={{
            fontFamily: "'Poppins',sans-serif", color: "#e2e8f0",
            fontWeight: 600, fontSize: 18, margin: "0 0 12px"
          }}>Who I Am</h3>
          <p style={{
            fontFamily: "'Inter',sans-serif", color: "#94a3b8",
            lineHeight: 1.8, fontSize: 14, margin: 0, flex: 1
          }}>
            I'm a passionate B.Tech student specializing in Artificial Intelligence and Data Science.
            I love building intelligent systems that bridge the gap between data and meaningful outcomes.
          </p>
        </GlassCard>
        <GlassCard style={{ padding: "2rem", display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 36, marginBottom: 16, color: "#a855f7" }}><FiCpu/></div>
          <h3 style={{
            fontFamily: "'Poppins',sans-serif", color: "#e2e8f0",
            fontWeight: 600, fontSize: 18, margin: "0 0 12px"
          }}>What I Do</h3>
          <p style={{
            fontFamily: "'Inter',sans-serif", color: "#94a3b8",
            lineHeight: 1.8, fontSize: 14, margin: 0, flex: 1
          }}>
            I work on Machine Learning, Deep Learning, NLP, and RAG-based architectures.
            I enjoy solving complex problems with scalable, production-ready AI solutions.
          </p>
        </GlassCard>
        <GlassCard style={{ padding: "2rem", display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 36, marginBottom: 16, color: "#ec4899" }}><FiDatabase/></div>
          <h3 style={{
            fontFamily: "'Poppins',sans-serif", color: "#e2e8f0",
            fontWeight: 600, fontSize: 18, margin: "0 0 12px"
          }}>My Goal</h3>
          <p style={{
            fontFamily: "'Inter',sans-serif", color: "#94a3b8",
            lineHeight: 1.8, fontSize: 14, margin: 0, flex: 1
          }}>
            To contribute to cutting-edge AI research and engineering, building systems
            that are not just smart — but genuinely useful and impactful in the real world.
          </p>
        </GlassCard>
      </div>
    </Section>
  );
}

/* ─── Skills ─────────────────────────────────────────────────── */
const skillGroups = [
  {
    label: "Programming", icon: <FiCode/>,
    skills: [
      { name: "Python", icon: <SiPython/>, pct: 90, color: "#3b82f6" },
      { name: "JavaScript", icon: <SiJavascript/>, pct: 75, color: "#eab308" },
      { name: "C++", icon: <SiCplusplus/>, pct: 65, color: "#6366f1" },
    ]
  },
  {
    label: "AI / ML", icon: <FiCpu/>,
    skills: [
      { name: "Machine Learning", icon: <SiTensorflow/>, pct: 85, color: "#f97316" },
      { name: "Deep Learning", icon: <SiTensorflow/>, pct: 80, color: "#ec4899" },
      { name: "NLP", pct: 78, color: "#a855f7" },
      { name: "RAG", pct: 82, color: "#14b8a6" },
    ]
  },
  {
    label: "Tools & Cloud", icon: <FiCloud/>,
    skills: [
      { name: "AWS", icon: <FiCloud/>, pct: 70, color: "#f97316" },
      { name: "Docker", icon: <SiDocker/>, pct: 65, color: "#0ea5e9" },
      { name: "GitHub", icon: <SiGithub/>, pct: 88, color: "#94a3b8" },
    ]
  },
  {
    label: "Web & DB", icon: <FiDatabase/>,
    skills: [
      { name: "React", icon: <SiReact/>, pct: 72, color: "#38bdf8" },
      { name: "Tailwind CSS", icon: <SiTailwindcss/>, pct: 80, color: "#06b6d4" },
      { name: "MongoDB", icon: <SiMongodb/>, pct: 70, color: "#22c55e" },
      { name: "SQL", pct: 74, color: "#f59e0b" },
    ]
  },
];

function SkillBar({ name, icon, pct, color }) {
  const [animated, setAnimated] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setAnimated(true); }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} style={{ marginBottom: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, color: "#cbd5e1", fontFamily: "'Inter',sans-serif", fontSize: 13 }}>
          {icon && <span style={{ color, fontSize: 16 }}>{icon}</span>}
          {name}
        </div>
        <span style={{ color: "#64748b", fontSize: 12, fontFamily: "'Poppins',sans-serif" }}>{pct}%</span>
      </div>
      <div style={{ height: 6, background: "rgba(255,255,255,0.06)", borderRadius: 99, overflow: "hidden" }}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: animated ? `${pct}%` : 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          style={{ height: "100%", borderRadius: 99, background: `linear-gradient(90deg,${color},${color}88)` }}/>
      </div>
    </div>
  );
}

function Skills() {
  return (
    <Section id="skills" style={{ maxWidth: 1200, margin: "0 auto", padding: "6rem 2rem" }}>
      <SectionTitle>Skills</SectionTitle>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 24, alignItems: "start" }}>
        {skillGroups.map(g => (
          <GlassCard key={g.label} style={{ padding: "1.5rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
              <span style={{ color: "#818cf8", fontSize: 18 }}>{g.icon}</span>
              <h3 style={{
                fontFamily: "'Poppins',sans-serif", color: "#e2e8f0",
                fontWeight: 600, fontSize: 16, margin: 0
              }}>{g.label}</h3>
            </div>
            {g.skills.map(s => <SkillBar key={s.name} {...s}/>)}
          </GlassCard>
        ))}
      </div>
    </Section>
  );
}

/* ─── Projects ───────────────────────────────────────────────── */
const projects = [
  {
    title: "DocuVault",
    desc: "Cloud-Native Semantic Document Intelligence Platform using RAG. Enables intelligent document retrieval, semantic search, and knowledge extraction at scale.",
    tags: ["RAG","LLM","AWS","Python","Semantic Search"],
    color: "#6366f1",
    icon: <FiDatabase/>,
    github: "https://github.com/Logeshwar13",
    demo: "#"
  },
  {
    title: "AI Sentiment Analyzer",
    desc: "Real-time NLP pipeline that analyzes user sentiment from text data using fine-tuned transformer models with a React dashboard.",
    tags: ["NLP","HuggingFace","React","FastAPI"],
    color: "#a855f7",
    icon: <FiCpu/>,
    github: "https://github.com/Logeshwar13",
    demo: "#"
  },
  {
    title: "Predictive Analytics Dashboard",
    desc: "ML-powered dashboard for forecasting trends using time-series models, deployed on AWS with interactive visualizations.",
    tags: ["ML","Time-Series","AWS","D3.js"],
    color: "#ec4899",
    icon: <FiCode/>,
    github: "https://github.com/Logeshwar13",
    demo: "#"
  },
  {
    title: "Smart Resume Screener",
    desc: "AI-powered resume screening tool that matches candidates to job descriptions using embedding similarity and LLM reasoning.",
    tags: ["LLM","Embeddings","Python","MongoDB"],
    color: "#14b8a6",
    icon: <FiCloud/>,
    github: "https://github.com/Logeshwar13",
    demo: "#"
  },
];

function ProjectCard({ project }) {
  return (
    <GlassCard tilt style={{ padding: "1.75rem", display: "flex", flexDirection: "column", height: "100%" }}>
      <div style={{ fontSize: 36, marginBottom: 12, color: project.color }}>{project.icon}</div>
      <div style={{
        width: 40, height: 3, background: project.color,
        borderRadius: 99, marginBottom: 16
      }}/>
      <h3 style={{
        fontFamily: "'Poppins',sans-serif", color: "#f1f5f9",
        fontWeight: 700, fontSize: 18, margin: "0 0 10px"
      }}>{project.title}</h3>
      <p style={{
        fontFamily: "'Inter',sans-serif", color: "#94a3b8",
        fontSize: 13, lineHeight: 1.75, margin: "0 0 16px", flex: 1
      }}>{project.desc}</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 20 }}>
        {project.tags.map(t => (
          <span key={t} style={{
            padding: "4px 10px", borderRadius: 99,
            background: `${project.color}22`,
            border: `1px solid ${project.color}44`,
            color: project.color, fontSize: 11,
            fontFamily: "'Poppins',sans-serif", fontWeight: 500
          }}>{t}</span>
        ))}
      </div>
      <div style={{ display: "flex", gap: 12 }}>
        <a href={project.github} target="_blank" rel="noopener noreferrer"
          style={{
            flex: 1, display: "flex", alignItems: "center", justifyContent: "center",
            gap: 6, padding: "8px 0", borderRadius: 8,
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.08)",
            color: "#94a3b8", fontSize: 13,
            fontFamily: "'Poppins',sans-serif", cursor: "pointer",
            transition: "all 0.2s", textDecoration: "none"
          }}
          onMouseEnter={e => { e.currentTarget.style.background=`${project.color}22`; e.currentTarget.style.color=project.color; }}
          onMouseLeave={e => { e.currentTarget.style.background="rgba(255,255,255,0.05)"; e.currentTarget.style.color="#94a3b8"; }}>
          <FiGithub/> GitHub
        </a>
        <a href={project.demo} target="_blank" rel="noopener noreferrer"
          style={{
            flex: 1, display: "flex", alignItems: "center", justifyContent: "center",
            gap: 6, padding: "8px 0", borderRadius: 8,
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.08)",
            color: "#94a3b8", fontSize: 13,
            fontFamily: "'Poppins',sans-serif", cursor: "pointer",
            transition: "all 0.2s", textDecoration: "none"
          }}
          onMouseEnter={e => { e.currentTarget.style.background=`${project.color}22`; e.currentTarget.style.color=project.color; }}
          onMouseLeave={e => { e.currentTarget.style.background="rgba(255,255,255,0.05)"; e.currentTarget.style.color="#94a3b8"; }}>
          <FiExternalLink/> Demo
        </a>
      </div>
    </GlassCard>
  );
}

function Projects() {
  return (
    <Section id="projects" style={{ maxWidth: 1200, margin: "0 auto", padding: "6rem 2rem" }}>
      <SectionTitle>Projects</SectionTitle>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 24, alignItems: "stretch" }}>
        {projects.map(p => <ProjectCard key={p.title} project={p}/>)}
      </div>
    </Section>
  );
}

/* ─── Experience ─────────────────────────────────────────────── */
const experiences = [
  { icon: <FiCode/>, title: "Class Representative", org: "B.Tech AI & DS", desc: "Bridging communication between students and faculty, coordinating academic events, and managing class logistics." },
  { icon: <FiCpu/>, title: "Technical Team Member", org: "College Events", desc: "Handled WiFi infrastructure, AV setup, and screening coordination for college-level technical and cultural events." },
  { icon: <FiCloud/>, title: "AWS Community Event", org: "Participant", desc: "Attended AWS community cloud computing sessions, gaining hands-on exposure to cloud-native architectures and services." },
  { icon: <FiDatabase/>, title: "NSS Volunteer", org: "National Service Scheme", desc: "Actively participated in social service initiatives and community development activities through NSS." },
];

function Experience() {
  return (
    <Section id="experience" style={{ maxWidth: 900, margin: "0 auto", padding: "6rem 2rem" }}>
      <SectionTitle>Experience & Activities</SectionTitle>
      <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
        {experiences.map((e, i) => (
          <motion.div 
            key={e.title} 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            style={{ display: "flex", gap: 20 }}>
            {/* Timeline */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 40, flexShrink: 0 }}>
              <motion.div 
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 + 0.2, type: "spring", stiffness: 200 }}
                style={{
                  width: 40, height: 40, borderRadius: "50%",
                  background: "rgba(99,102,241,0.15)",
                  border: "1.5px solid rgba(99,102,241,0.4)",
                  display: "flex", alignItems: "center", justifyContent: "center", 
                  fontSize: 18, flexShrink: 0, color: "#818cf8"
                }}>{e.icon}</motion.div>
              {i < experiences.length - 1 && (
                <motion.div 
                  initial={{ height: 0 }}
                  whileInView={{ height: "100%" }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 + 0.3, duration: 0.4 }}
                  style={{ width: 1.5, flex: 1, minHeight: 24, background: "rgba(99,102,241,0.2)", margin: "6px 0" }}/>
              )}
            </div>
            <GlassCard style={{ padding: "1.25rem 1.5rem", marginBottom: 16, flex: 1 }}>
              <h3 style={{ fontFamily: "'Poppins',sans-serif", color: "#e2e8f0", fontWeight: 600, fontSize: 16, margin: "0 0 4px" }}>{e.title}</h3>
              <p style={{ color: "#818cf8", fontSize: 12, fontFamily: "'Poppins',sans-serif", fontWeight: 500, margin: "0 0 8px", textTransform: "uppercase", letterSpacing: "0.08em" }}>{e.org}</p>
              <p style={{ color: "#94a3b8", fontSize: 13, lineHeight: 1.7, margin: 0, fontFamily: "'Inter',sans-serif" }}>{e.desc}</p>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* ─── Contact ────────────────────────────────────────────────── */
function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const handle = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = e => { e.preventDefault(); setSent(true); };

  const socials = [
    { icon: <FiMail size={20}/>, label: "logeshwarofficialmail@gmail.com", href: "mailto:logeshwarofficialmail@gmail.com" },
    { icon: <FiLinkedin size={20}/>, label: "linkedin.com/in/logeshwar-r", href: "https://www.linkedin.com/in/logeshwar-r" },
    { icon: <FiGithub size={20}/>, label: "github.com/Logeshwar13", href: "https://github.com/Logeshwar13" },
  ];

  const inp = {
    width: "100%", boxSizing: "border-box",
    padding: "12px 16px", borderRadius: 10,
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.1)",
    color: "#e2e8f0", fontFamily: "'Inter',sans-serif", fontSize: 14,
    outline: "none", transition: "border-color 0.2s"
  };

  return (
    <Section id="contact" style={{ maxWidth: 900, margin: "0 auto", padding: "6rem 2rem" }}>
      <SectionTitle>Get In Touch</SectionTitle>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 32 }}>
        {/* Info */}
        <div>
          <p style={{ color: "#94a3b8", fontFamily: "'Inter',sans-serif", fontSize: 15, lineHeight: 1.8, marginBottom: 32 }}>
            I'm open to collaborations, internships, and exciting AI projects.
            Let's build something great together!
          </p>
          {socials.map(s => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
              style={{
                display: "flex", alignItems: "center", gap: 14,
                padding: "12px 16px", borderRadius: 10, marginBottom: 12,
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.07)",
                color: "#94a3b8", textDecoration: "none",
                fontFamily: "'Inter',sans-serif", fontSize: 13,
                transition: "all 0.2s"
              }}
              onMouseEnter={e => { e.currentTarget.style.background="rgba(99,102,241,0.12)"; e.currentTarget.style.color="#a5b4fc"; }}
              onMouseLeave={e => { e.currentTarget.style.background="rgba(255,255,255,0.04)"; e.currentTarget.style.color="#94a3b8"; }}>
              {s.icon} {s.label}
            </a>
          ))}
        </div>

        {/* Form */}
        <GlassCard style={{ padding: "1.75rem" }}>
          {sent ? (
            <div style={{ textAlign: "center", padding: "2rem 0" }}>
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200 }}
                style={{ fontSize: 48, marginBottom: 16, color: "#22c55e" }}>
                <FiSend/>
              </motion.div>
              <h3 style={{ color: "#e2e8f0", fontFamily: "'Poppins',sans-serif", fontWeight: 600 }}>Message Sent!</h3>
              <p style={{ color: "#94a3b8", fontFamily: "'Inter',sans-serif", fontSize: 14 }}>I'll get back to you soon.</p>
            </div>
          ) : (
            <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <input name="name" placeholder="Your Name" required value={form.name} onChange={handle} style={inp}
                onFocus={e => e.target.style.borderColor="#6366f1"}
                onBlur={e => e.target.style.borderColor="rgba(255,255,255,0.1)"}/>
              <input name="email" type="email" placeholder="Your Email" required value={form.email} onChange={handle} style={inp}
                onFocus={e => e.target.style.borderColor="#6366f1"}
                onBlur={e => e.target.style.borderColor="rgba(255,255,255,0.1)"}/>
              <textarea name="message" placeholder="Your Message" required rows={4} value={form.message} onChange={handle}
                style={{ ...inp, resize: "vertical" }}
                onFocus={e => e.target.style.borderColor="#6366f1"}
                onBlur={e => e.target.style.borderColor="rgba(255,255,255,0.1)"}/>
              <button type="submit"
                style={{
                  padding: "12px", borderRadius: 10,
                  background: "linear-gradient(135deg,#6366f1,#a855f7)",
                  border: "none", color: "#fff",
                  fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 15,
                  cursor: "pointer", display: "flex", alignItems: "center",
                  justifyContent: "center", gap: 8,
                  boxShadow: "0 0 20px rgba(99,102,241,0.3)",
                  transition: "opacity 0.2s"
                }}
                onMouseEnter={e => e.currentTarget.style.opacity="0.9"}
                onMouseLeave={e => e.currentTarget.style.opacity="1"}>
                <FiSend/> Send Message
              </button>
            </form>
          )}
        </GlassCard>
      </div>
    </Section>
  );
}

/* ─── Footer ─────────────────────────────────────────────────── */
function Footer() {
  return (
    <footer style={{
      position: "relative", zIndex: 2,
      borderTop: "1px solid rgba(255,255,255,0.06)",
      padding: "2rem", textAlign: "center"
    }}>
      <p style={{ color: "#475569", fontFamily: "'Poppins',sans-serif", fontSize: 13, margin: 0 }}>
        © {new Date().getFullYear()} <span style={{ color: "#818cf8", fontWeight: 600 }}>LOGESHWAR R</span>. Built with love and knowledge.
      </p>
    </footer>
  );
}

/* ─── Loading Screen ─────────────────────────────────────────── */
function Loader({ onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 2200);
    return () => clearTimeout(t);
  }, [onDone]);
  return (
    <motion.div
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.5 }}
      style={{
        position: "fixed", inset: 0, zIndex: 99999,
        background: "#09090b",
        display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center", gap: 24
      }}>
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
        style={{
          width: 56, height: 56, borderRadius: "50%",
          border: "3px solid rgba(99,102,241,0.2)",
          borderTopColor: "#6366f1"
        }}/>
      <motion.p
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
        style={{
          color: "#818cf8", fontFamily: "'Poppins',sans-serif",
          fontWeight: 600, fontSize: 14, letterSpacing: "0.1em",
          textTransform: "uppercase"
        }}>Loading Portfolio...</motion.p>
    </motion.div>
  );
}

/* ─── Root App ───────────────────────────────────────────────── */
function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      <style>{`
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { background: #09090b; color: #e2e8f0; overflow-x: hidden; }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        .desktop-nav { display: flex !important; }
        .hamburger { display: none !important; }
        @media (max-width: 640px) {
          .desktop-nav { display: none !important; }
          .hamburger { display: block !important; }
        }
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-track { background: #09090b; }
        ::-webkit-scrollbar-thumb { background: #6366f1; border-radius: 99px; }
      `}</style>

      <AnimatePresence mode="wait">
        {loading && <Loader key="loader" onDone={() => setLoading(false)}/>}
      </AnimatePresence>

      {!loading && (
        <>
          <ScrollProgress/>
          <ParticleCanvas/>
          {/* Gradient blobs */}
          <div style={{
            position: "fixed", top: "10%", left: "5%",
            width: 400, height: 400, borderRadius: "50%",
            background: "radial-gradient(circle,rgba(99,102,241,0.12) 0%,transparent 70%)",
            filter: "blur(40px)", pointerEvents: "none", zIndex: 0
          }}/>
          <div style={{
            position: "fixed", bottom: "10%", right: "5%",
            width: 500, height: 500, borderRadius: "50%",
            background: "radial-gradient(circle,rgba(168,85,247,0.1) 0%,transparent 70%)",
            filter: "blur(40px)", pointerEvents: "none", zIndex: 0
          }}/>

          <Navbar/>
          <main>
            <Hero/>
            <About/>
            <Skills/>
            <Projects/>
            <Experience/>
            <Contact/>
          </main>
          <Footer/>
        </>
      )}
    </>
  );
}

export default App;
