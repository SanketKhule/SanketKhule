"use client";

import {
  Code2,
  Database,
  Download,
  Mail,
  MapPin,
  Menu,
  Moon,
  Phone,
  Server,
  Smartphone,
  Sparkles,
  Sun,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import type { Variants } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import Feedback from "@/components/Feedback";
import {
  AtmosphericHeading,
  EASE,
  SectionHeading,
} from "@/components/aether/AtmosphericHeading";
import GlassPanel from "@/components/aether/GlassPanel";
import MagneticButton from "@/components/aether/MagneticButton";
import OrbitalArtwork from "@/components/aether/OrbitalArtwork";
import ProjectCard, { type Project } from "@/components/aether/ProjectCard";
import SignatureCursor from "@/components/aether/SignatureCursor";

type Experience = {
  role: string;
  company: string;
  period: string;
  location: string;
  details: string[];
  certificateUrl?: string;
};

type Theme = "dark" | "light";

const navItems = ["Home", "About", "Projects", "Experience", "Skills", "Feedback", "Contact"];

const projects: Project[] = [
  {
    name: "AI Powered Job Portal",
    type: "AI Platform",
    summary:
      "A smart hiring platform with candidate matching, role discovery, dashboards, and scalable API flows for recruiters and applicants.",
    stack: ["React", "Node.js", "Express", "MongoDB", "AI Integration"],
    tone: "142, 167, 199",
  },
  {
    name: "Car Modification & Garage App",
    type: "Mobile / Full Stack",
    summary:
      "A garage management and car customization experience built for bookings, services, user profiles, and real-world workshop workflows.",
    stack: ["React Native", "Expo", "Node.js", "MongoDB"],
    tone: "196, 178, 216",
  },
  {
    name: "Expense Tracker + Data Analytics Dashboard",
    type: "Analytics",
    summary:
      "A finance dashboard with expense categorization, visual analytics, trend tracking, and clean reporting for smarter decisions.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Data Analysis"],
    tone: "220, 234, 245",
  },
  {
    name: "Real-Time Chat App",
    type: "MERN Stack",
    summary:
      "A real-time messaging product with authentication, live conversations, responsive UI, and backend APIs designed for speed.",
    stack: ["React", "Node.js", "Express", "MongoDB", "Socket APIs"],
    tone: "142, 167, 199",
  },
  {
    name: "Food Delivery / E-Commerce App",
    type: "Commerce",
    summary:
      "A modern ordering platform with product browsing, cart flows, checkout-ready architecture, and mobile-first interface patterns.",
    stack: ["React", "Redux", "Tailwind CSS", "Node.js"],
    tone: "196, 178, 216",
  },
  {
    name: "Habit Tracker",
    type: "Full Stack",
    summary:
      "A full stack habit tracking app for managing routines, monitoring daily progress, and building consistent streaks with a clean dashboard experience.",
    stack: ["Next.js", "MongoDB", "Express", "React"],
    tone: "220, 234, 245",
    demoUrl: "https://habit-flow-sand.vercel.app/",
    image: "/Habit_Tracker.png",
  },
  {
    name: "Construction Website",
    type: "Live Project",
    summary:
      "A construction company website with project showcases, service listings, contact forms, and a responsive design for client engagement.",
    stack: ["Next.js", "MongoDB", "Express"],
    tone: "142, 167, 199",
    demoUrl: "https://5dunitedbuilders.site/",
    image: "/Construction_Website.png",
  },
];

const stats = [
  { value: "07", label: "Selected builds" },
  { value: "02", label: "Database systems" },
  { value: "04", label: "Product disciplines" },
  { value: "24/7", label: "Curiosity online" },
];

const skillGroups = [
  {
    title: "Frontend",
    icon: Code2,
    description: "Interfaces with clarity, speed, and composable architecture.",
    items: [
      "HTML5",
      "CSS3",
      "JavaScript ES6+",
      "TypeScript",
      "React.js",
      "Redux",
      "Next.js",
      "Bootstrap",
      "Tailwind CSS",
    ],
  },
  {
    title: "Backend",
    icon: Server,
    description: "Reliable services and APIs shaped around real product flows.",
    items: ["Node.js", "Express.js", "API Integration", "Performance Optimization", "REST Architecture"],
  },
  {
    title: "Database",
    icon: Database,
    description: "Thoughtful schemas, durable data, and efficient queries.",
    items: ["MongoDB", "PostgreSQL", "Data Modeling", "Database Management"],
  },
  {
    title: "Mobile & Tools",
    icon: Smartphone,
    description: "Cross-platform delivery from prototype through deployment.",
    items: ["React Native", "Expo", "Python", "GitHub", "Vercel", "DSA", "Data Science"],
  },
];

const experiences: Experience[] = [
  {
    role: "Front End Development",
    company: "Ashwerra Vision X Technology",
    period: "2026",
    location: "Remote",
    details: [
      "Built responsive, accessible web interfaces with modern frontend frameworks and reusable component systems.",
      "Collaborated on UI implementation, state management, API integration, and performance-focused improvements.",
    ],
  },
  {
    role: "Full Stack Development",
    company: "SkillHub Classes, Chhatrapati Sambhajinagar",
    period: "2025 — 2026",
    location: "Maharashtra, India",
    details: [
      "Focused on modern MERN and Next.js application development with responsive UI, backend APIs, and database workflows.",
      "Built real-world projects across e-commerce, analytics, chat, social platforms, and mobile applications.",
    ],
    certificateUrl: "/certificate.pdf",
  },
];

const education = [
  {
    title: "Bachelor of Computer Science",
    org: "Dr. Babasaheb Ambedkar University, Chhatrapati Sambhajinagar",
    year: "2020 — 2024",
  },
  {
    title: "Full Stack Development",
    org: "SkillHub Classes, Chhatrapati Sambhajinagar",
    year: "2025 — 2026",
  },
];

const identityLoop = [
  "Full Stack Developer",
  "MERN Stack",
  "Next.js",
  "React Native",
  "API Architecture",
  "Database Design",
  "Clean UI/UX",
  "Data Analysis",
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28, filter: "blur(10px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.85, ease: EASE },
  },
};

const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
};

function useIndiaTime() {
  const [time, setTime] = useState("INDIA TIME");
  const [greeting, setGreeting] = useState("Hello");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const hour = Number(
        new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          hour12: false,
        }).format(now),
      );

      setTime(
        new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(now),
      );
      setGreeting(hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening");
    };

    update();
    const interval = window.setInterval(update, 1000);
    return () => window.clearInterval(interval);
  }, []);

  return { time, greeting };
}

function IndiaClock() {
  const { time } = useIndiaTime();
  return <span>{time} IST</span>;
}

function HeroStatusCard() {
  const { time, greeting } = useIndiaTime();

  return (
    <>
      <span className="status-card-kicker">{greeting}</span>
      <strong>{time} IST</strong>
      <p>Available for web, mobile, and API product work.</p>
    </>
  );
}

function ScrollPlayVideo({ src, soundOn }: { src: string; soundOn: boolean }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const wasInViewRef = useRef(false);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = entry.isIntersecting && entry.intersectionRatio > 0.2;
        setIsInView(visible);

        if (visible) {
          if (!wasInViewRef.current) video.currentTime = 0;
          wasInViewRef.current = true;
          video.play().catch(() => undefined);
        } else {
          wasInViewRef.current = false;
          video.pause();
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: [0, 0.2, 0.5, 0.8] },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = !soundOn;
    video.volume = soundOn ? 0.8 : 0;
    if (isInView) video.play().catch(() => undefined);
  }, [isInView, soundOn]);

  return (
    <video
      ref={videoRef}
      data-scroll-video
      src={src}
      muted={!soundOn}
      loop
      playsInline
      preload="metadata"
      onLoadedData={(event) => {
        const video = event.currentTarget;
        video.muted = !soundOn;
        if (isInView) video.play().catch(() => undefined);
      }}
    />
  );
}

export default function Home() {
  const heroRef = useRef<HTMLElement | null>(null);
  const [soundOn, setSoundOn] = useState(false);
  const [showSoundToggle, setShowSoundToggle] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [theme, setTheme] = useState<Theme>("dark");
  const [themeReady, setThemeReady] = useState(false);

  const { scrollYProgress } = useScroll();
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const progressScale = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    mass: 0.4,
  });
  const portraitY = useTransform(heroProgress, [0, 1], [0, 72]);
  const lensY = useTransform(heroProgress, [0, 1], [0, 110]);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const saved = window.localStorage.getItem("aether-theme");
      const preferred = window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
      setTheme(saved === "light" || saved === "dark" ? saved : preferred);
      setThemeReady(true);
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (!themeReady) return;
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("aether-theme", theme);
  }, [theme, themeReady]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.toLowerCase()))
      .filter((section): section is HTMLElement => Boolean(section));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActiveSection(visible.target.id);
      },
      { rootMargin: "-32% 0px -58% 0px", threshold: [0.01, 0.2, 0.6] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const videos = Array.from(document.querySelectorAll<HTMLVideoElement>("[data-scroll-video]"));
    const visibleVideos = new Set<HTMLVideoElement>();
    if (videos.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target as HTMLVideoElement;
          if (entry.isIntersecting && entry.intersectionRatio > 0.2) visibleVideos.add(video);
          else visibleVideos.delete(video);
        });
        setShowSoundToggle(visibleVideos.size > 0);
      },
      { rootMargin: "0px 0px -12% 0px", threshold: [0, 0.2, 0.5, 0.8] },
    );

    videos.forEach((video) => observer.observe(video));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  const toggleSound = () => {
    const nextSoundState = !soundOn;
    setSoundOn(nextSoundState);
    document.querySelectorAll<HTMLVideoElement>("[data-scroll-video]").forEach((video) => {
      video.muted = !nextSoundState;
      video.volume = nextSoundState ? 0.8 : 0;
      if (nextSoundState) video.play().catch(() => undefined);
    });
  };

  return (
    <MotionConfig reducedMotion="user">
      <main className="home-main" data-theme={theme}>
        <SignatureCursor />

        <div className="aether-background" aria-hidden="true">
          <span className="mesh-orb mesh-orb--silver" />
          <span className="mesh-orb mesh-orb--lavender" />
          <span className="mesh-orb mesh-orb--blue" />
          <span className="caustic caustic--one" />
          <span className="caustic caustic--two" />
          <span className="grain" />
        </div>

        <motion.div className="scroll-progress" style={{ scaleX: progressScale }} />

        <button
          type="button"
          className={`sound-toggle ${soundOn ? "is-on" : ""} ${showSoundToggle ? "is-visible" : ""}`.trim()}
          onClick={toggleSound}
          aria-pressed={soundOn}
          aria-label={soundOn ? "Turn video sound off" : "Turn video sound on"}
          aria-hidden={!showSoundToggle}
          tabIndex={showSoundToggle ? 0 : -1}
        >
          {soundOn ? <Volume2 size={16} /> : <VolumeX size={16} />}
          <span>{soundOn ? "Sound on" : "Sound off"}</span>
        </button>

        <header className={`site-header ${isScrolled ? "is-scrolled" : ""}`.trim()}>
          <a href="#home" className="brand-mark" aria-label="Sanket Khule home">
            <span className="brand-prism" aria-hidden="true"><i /></span>
            <span className="brand-copy">
              <strong>Portfolio</strong>
            </span>
          </a>

          <nav className="desktop-nav" aria-label="Main navigation">
            {navItems.map((item) => {
              const slug = item.toLowerCase();
              const active = activeSection === slug;
              return (
                <a key={item} href={`#${slug}`} aria-current={active ? "page" : undefined}>
                  {active ? <motion.span className="nav-active" layoutId="nav-active" /> : null}
                  <span className="nav-label">{item}</span>
                </a>
              );
            })}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="theme-toggle"
              onClick={() => setTheme((current) => (current === "dark" ? "light" : "dark"))}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            >
              <span className="theme-icon">
                {theme === "dark" ? <Moon size={15} /> : <Sun size={15} />}
              </span>
            </button>
            <a href="mailto:sanketkhule5@gmail.com" className="header-cta">Start a project</a>
            <button
              type="button"
              className="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </header>

        <AnimatePresence>
          {menuOpen ? (
            <motion.div
              id="mobile-nav"
              className="mobile-nav"
              initial={{ opacity: 0, clipPath: "circle(0% at 92% 6%)" }}
              animate={{ opacity: 1, clipPath: "circle(150% at 92% 6%)" }}
              exit={{ opacity: 0, clipPath: "circle(0% at 92% 6%)" }}
              transition={{ duration: 0.55, ease: EASE }}
            >
              <div className="mobile-nav-lens" aria-hidden="true"><OrbitalArtwork /></div>
              <nav aria-label="Mobile navigation">
                {navItems.map((item, index) => (
                  <motion.a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    onClick={() => setMenuOpen(false)}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 + index * 0.05, duration: 0.5, ease: EASE }}
                  >
                    {item}
                  </motion.a>
                ))}
                <a className="mobile-nav-cta" href="mailto:sanketkhule5@gmail.com" onClick={() => setMenuOpen(false)}>
                  Start a project
                </a>
              </nav>
              <div className="mobile-nav-footer">
                <span>Chhatrapati Sambhajinagar, India</span>
                <IndiaClock />
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>

        <section className="hero-section" id="home" ref={heroRef}>
          <div className="hero-shell">
            <div className="hero-copy-block">
              <div className="hero-eyebrow">
                <span className="availability-dot" aria-hidden="true" />
                <span>Full Stack Developer</span>
                <i aria-hidden="true" />
                <span>Portfolio 2026</span>
              </div>

              <h1 className="hero-title">
                <span>Sanket</span>
                <span className="hero-title-iridescent">Khule.</span>
              </h1>

              <p className="hero-statement">
                I engineer responsive web and mobile products where clean interfaces meet robust,
                scalable systems.
              </p>

              <div className="hero-actions">
                <MagneticButton href="#projects">
                  <Sparkles size={15} aria-hidden="true" />
                  Explore my work
                </MagneticButton>
                <MagneticButton href="/Sanket%20Khule%20CV.pdf" variant="ghost" download>
                  <Download size={15} aria-hidden="true" />
                  Download CV
                </MagneticButton>
              </div>

              <div className="hero-meta">
                <span><MapPin size={14} aria-hidden="true" /> Maharashtra, India</span>
                <span>Open to freelance &amp; full-time</span>
              </div>
            </div>

            <div className="hero-visual">
              <motion.div className="hero-lens-orbit" style={{ y: lensY }} aria-hidden="true">
                <OrbitalArtwork />
              </motion.div>

              <motion.div className="portrait-glass" style={{ y: portraitY }}>
                <div className="portrait-refraction portrait-refraction--top" aria-hidden="true" />
                <div className="portrait-refraction portrait-refraction--bottom" aria-hidden="true" />
                <Image
                  src="/Sk.png"
                  alt="Sanket Khule in a developer workspace"
                  fill
                  sizes="(max-width: 900px) 88vw, 42vw"
                  priority
                  className="portrait-image"
                />
                <div className="portrait-grade" aria-hidden="true" />
                <div className="portrait-caption">
                  <span>Based in</span>
                  <strong>Chhatrapati Sambhajinagar</strong>
                </div>
              </motion.div>

              <GlassPanel className="hero-status" reveal={false} tilt={false}>
                <HeroStatusCard />
              </GlassPanel>

              <GlassPanel className="hero-discipline" reveal={false} tilt={false}>
                <span>Focus</span>
                <strong>Web · Mobile · APIs</strong>
              </GlassPanel>
            </div>
          </div>

          <div className="scroll-cue" aria-hidden="true"><span /><p>Scroll to enter</p></div>
        </section>

        <section className="ticker-section" aria-label="Developer disciplines">
          <div className="ticker-track" aria-hidden="true">
            {[...identityLoop, ...identityLoop].map((item, index) => (
              <span className="ticker-item" key={`${item}-${index}`}>
                <i />{item}
              </span>
            ))}
          </div>
        </section>

        <section className="section about-section" id="about">
          <div className="section-shell">
            <SectionHeading
              eyebrow="About / Perspective"
              title="Built with logic. Finished with feeling."
              description="I think across the full product surface—from the first interaction to the system carrying it underneath."
            />

            <div className="about-grid">
              <motion.div className="about-copy" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-12% 0px" }} variants={stagger}>
                <motion.p className="about-lead" variants={fadeUp}>
                  I am a Full Stack Web Developer with hands-on experience across modern frontend,
                  backend development, API integration, database management, and performance optimization.
                </motion.p>
                <motion.p variants={fadeUp}>
                  My focus is straightforward: create real-world software that feels polished to use
                  and reliable behind the scenes, from responsive interfaces to scalable application architecture.
                </motion.p>
                <motion.div className="about-signature" variants={fadeUp}>
                  <span className="signature-prism" aria-hidden="true" />
                  <span><strong>Sanket Khule</strong><small>Full Stack Developer</small></span>
                </motion.div>
              </motion.div>

              <GlassPanel className="about-media" tilt={false}>
                <div className="media-frame">
                  <ScrollPlayVideo src="/about_me.mp4" soundOn={soundOn} />
                  <div className="media-glaze" aria-hidden="true" />
                  <span className="media-label"><Sparkles size={14} /> Product-minded engineering</span>
                </div>
              </GlassPanel>
            </div>

            <div className="stats-grid">
              {stats.map((stat, index) => (
                <GlassPanel className="stat-card" key={stat.label} delay={index * 0.06}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </GlassPanel>
              ))}
            </div>
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <div className="section-shell">
            <SectionHeading
              eyebrow="Selected Work / Systems"
              title="Products made to work in the real world."
              description="A cross-section of full stack platforms, mobile experiences, analytics tools, and live production work."
            />
            <div className="project-list">
              {projects.map((project, index) => (
                <ProjectCard project={project} index={index} key={project.name} />
              ))}
            </div>
          </div>
        </section>

        <section className="section experience-section" id="experience">
          <div className="section-shell">
            <SectionHeading
              eyebrow="Experience / Practice"
              title="Business awareness, translated into execution."
              description="Experience shaped by reusable systems, close collaboration, and attention to how products perform after launch."
            />

            <div className="experience-list">
              {experiences.map((item, index) => (
                <GlassPanel className="experience-card" key={item.company} delay={index * 0.08}>
                  <article>
                    <div className="experience-meta">
                      <span>{item.period}</span>
                      <span>{item.location}</span>
                    </div>
                    <div className="experience-main">
                      <p className="experience-role">{item.role}</p>
                      <h3>{item.company}</h3>
                      <ul>
                        {item.details.map((detail) => <li key={detail}>{detail}</li>)}
                      </ul>
                      {item.certificateUrl ? (
                        <a className="text-link" href={item.certificateUrl} target="_blank" rel="noreferrer">
                          View certificate
                        </a>
                      ) : null}
                    </div>
                  </article>
                </GlassPanel>
              ))}
            </div>
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <div className="section-shell">
            <SectionHeading
              eyebrow="Capabilities / Toolkit"
              title="A stack tuned for end-to-end delivery."
              description="Tools are selected for the problem, then organized into systems that stay understandable as the product grows."
            />

            <div className="skills-grid">
              {skillGroups.map((group, index) => {
                const Icon = group.icon;
                return (
                  <GlassPanel className="skill-card" key={group.title} delay={index * 0.06}>
                    <article>
                      <div className="skill-icon"><Icon size={21} aria-hidden="true" /></div>
                      <h3>{group.title}</h3>
                      <p>{group.description}</p>
                      <ul>
                        {group.items.map((skill) => <li key={skill}>{skill}</li>)}
                      </ul>
                    </article>
                  </GlassPanel>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section education-section" id="education">
          <div className="section-shell">
            <SectionHeading
              eyebrow="Education / Foundation"
              title="Computer science at the core, modern craft on top."
            />
            <div className="education-grid">
              {education.map((item, index) => (
                <GlassPanel className="education-card" key={item.title} delay={index * 0.08}>
                  <article>
                    <span>{item.year}</span>
                    <h3>{item.title}</h3>
                    <p>{item.org}</p>
                  </article>
                </GlassPanel>
              ))}
            </div>
          </div>
        </section>

        <Feedback />

        <section className="contact-section" id="contact">
          <div className="contact-media" aria-hidden="true">
            <ScrollPlayVideo src="/footer-video.mp4" soundOn={soundOn} />
            <div className="contact-video-grade" />
          </div>
          <div className="contact-orbit" aria-hidden="true"><OrbitalArtwork /></div>

          <div className="contact-shell">
            <GlassPanel className="contact-panel" tilt={false}>
              <span className="contact-eyebrow"><i /> Open channel</span>
              <AtmosphericHeading text="Have an ambitious idea? Let's make it tangible." className="contact-title" />
              <p className="contact-intro">
                Open to freelance and full-time opportunities across web apps, mobile apps,
                dashboards, APIs, and modern product experiences.
              </p>
              <div className="contact-actions">
                <MagneticButton href="mailto:sanketkhule5@gmail.com">
                  <Mail size={15} aria-hidden="true" /> Email Sanket
                </MagneticButton>
                <MagneticButton href="tel:+917887636352" variant="ghost">
                  <Phone size={15} aria-hidden="true" /> Call me
                </MagneticButton>
              </div>
              <div className="contact-details">
                <a href="mailto:sanketkhule5@gmail.com"><span>Email</span><strong>sanketkhule5@gmail.com</strong></a>
                <a href="tel:+917887636352"><span>Phone</span><strong>+91 7887636352</strong></a>
                <div><span>Location</span><strong>Hirapur, Chhatrapati Sambhajinagar</strong></div>
              </div>
            </GlassPanel>
          </div>
        </section>

        <footer className="site-footer">
          <div className="footer-shell">
            <div className="footer-brand">
              <span className="brand-prism" aria-hidden="true"><i /></span>
              <div><strong>Portfolio</strong><span>Designed &amp; developed by Sanket Khule</span></div>
            </div>
            <p>Full Stack Developer · Maharashtra, India</p>
            <a href="#home" className="back-to-top">Back to top</a>
          </div>
          <div className="footer-base"><span>© 2026 Sanket Khule</span><span>Clarity in every layer.</span></div>
        </footer>
      </main>
    </MotionConfig>
  );
}
