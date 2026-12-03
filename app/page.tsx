"use client";

import {
  ArrowUp,
  ArrowUpRight,
  Code2,
  Database,
  Download,
  Mail,
  MapPin,
  Menu,
  Phone,
  Server,
  Smartphone,
  Sparkles,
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

import {
  AtmosphericHeading,
  EASE,
  SectionHeading,
} from "@/components/aether/AtmosphericHeading";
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

const navItems = ["Home", "About", "Projects", "Experience", "Skills", "Contact"];

const projects: Project[] = [
  {
    name: "AI Powered Job Portal",
    type: "AI Platform",
    summary:
      "A smart hiring platform with candidate matching, role discovery, dashboards, and scalable API flows for recruiters and applicants.",
    stack: ["React", "Node.js", "Express", "MongoDB", "AI Integration"],
    tone: "230, 244, 174",
  },
  {
    name: "Car Modification & Garage App",
    type: "Mobile / Full Stack",
    summary:
      "A garage management and car customization experience built for bookings, services, user profiles, and real-world workshop workflows.",
    stack: ["React Native", "Expo", "Node.js", "MongoDB"],
    tone: "212, 155, 133",
  },
  {
    name: "Expense Tracker + Data Analytics Dashboard",
    type: "Analytics",
    summary:
      "A finance dashboard with expense categorization, visual analytics, trend tracking, and clean reporting for smarter decisions.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Data Analysis"],
    tone: "166, 185, 175",
  },
  {
    name: "Real-Time Chat App",
    type: "MERN Stack",
    summary:
      "A real-time messaging product with authentication, live conversations, responsive UI, and backend APIs designed for speed.",
    stack: ["React", "Node.js", "Express", "MongoDB", "Socket APIs"],
    tone: "230, 244, 174",
  },
  {
    name: "Food Delivery / E-Commerce App",
    type: "Commerce",
    summary:
      "A modern ordering platform with product browsing, cart flows, checkout-ready architecture, and mobile-first interface patterns.",
    stack: ["React", "Redux", "Tailwind CSS", "Node.js"],
    tone: "212, 155, 133",
  },
  {
    name: "Habit Tracker",
    type: "Full Stack",
    summary:
      "A full stack habit tracking app for managing routines, monitoring daily progress, and building consistent streaks with a clean dashboard experience.",
    stack: ["Next.js", "MongoDB", "Express", "React"],
    tone: "166, 185, 175",
    demoUrl: "https://habit-flow-sand.vercel.app/",
    image: "/Habit_Tracker.png",
  },
  {
    name: "Construction Website",
    type: "Live Project",
    summary:
      "A construction company website with project showcases, service listings, contact forms, and a responsive design for client engagement.",
    stack: ["Next.js", "MongoDB", "Express"],
    tone: "230, 244, 174",
    demoUrl: "https://5dunitedbuilders.site/",
  },
];

const stats = [
  { value: "6+", label: "Projects Shipped" },
  { value: "2", label: "Databases" },
  { value: "2026", label: "Portfolio Edition" },
  { value: "3", label: "Languages" },
];

const skillGroups = [
  {
    title: "Frontend",
    icon: Code2,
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
    items: ["Node.js", "Express.js", "API Integration", "Performance Optimization", "REST Architecture"],
  },
  {
    title: "Database",
    icon: Database,
    items: ["MongoDB", "PostgreSQL", "Data Modeling", "Database Management"],
  },
  {
    title: "Mobile & Tools",
    icon: Smartphone,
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
    period: "2025 - 2026",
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
    year: "2020 - 2024",
  },
  {
    title: "Full Stack Development",
    org: "SkillHub Classes, Chhatrapati Sambhajinagar",
    year: "2025 - 2026",
  },
];

const identityLoop = [
  "Full Stack Developer",
  "MERN Stack",
  "Next.js",
  "React Native",
  "API Builder",
  "Database Design",
  "Clean UI/UX",
  "Data Analysis",
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32, filter: "blur(10px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.85, ease: EASE },
  },
};

const stagger: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.085,
    },
  },
};

const clipReveal: Variants = {
  hidden: { opacity: 0, y: 32, clipPath: "inset(0 0 100% 0)" },
  visible: {
    opacity: 1,
    y: 0,
    clipPath: "inset(0 0 0% 0)",
    transition: { duration: 1.05, ease: EASE },
  },
};

const heroLine: Variants = {
  hidden: { opacity: 0, y: "0.55em", rotateX: -16, filter: "blur(16px)" },
  visible: {
    opacity: 1,
    y: "0em",
    rotateX: 0,
    filter: "blur(0px)",
    transition: { duration: 1.05, ease: EASE },
  },
};

const heroTitleStagger: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.11,
    },
  },
};

function useLiquidHeading<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const element = ref.current;
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!element || !finePointer.matches || reducedMotion.matches) {
      return;
    }

    let frame = 0;

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") {
        return;
      }

      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        const rect = element.getBoundingClientRect();
        const position = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
        element.style.setProperty("--liquid-track", `${(-0.034 - position * 0.018).toFixed(4)}em`);
      });
    };

    const resetTracking = () => {
      element.style.setProperty("--liquid-track", "-0.034em");
    };

    element.addEventListener("pointermove", handlePointerMove, { passive: true });
    element.addEventListener("pointerleave", resetTracking);

    return () => {
      window.cancelAnimationFrame(frame);
      element.removeEventListener("pointermove", handlePointerMove);
      element.removeEventListener("pointerleave", resetTracking);
    };
  }, []);

  return ref;
}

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
          second: "2-digit",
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
      <span>{greeting}</span>
      <strong>It&apos;s {time} IST</strong>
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

    if (!video) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = entry.isIntersecting && entry.intersectionRatio > 0.2;
        setIsInView(visible);

        if (visible) {
          if (!wasInViewRef.current) {
            video.currentTime = 0;
          }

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

    if (!video) {
      return;
    }

    video.muted = !soundOn;
    video.volume = soundOn ? 0.8 : 0;

    if (isInView) {
      video.play().catch(() => undefined);
    }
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

        if (isInView) {
          video.play().catch(() => undefined);
        }
      }}
    />
  );
}

export default function Home() {
  const heroRef = useRef<HTMLElement | null>(null);
  const liquidTitleRef = useLiquidHeading<HTMLHeadingElement>();
  const [soundOn, setSoundOn] = useState(false);
  const [showSoundToggle, setShowSoundToggle] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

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
  const portraitY = useTransform(heroProgress, [0, 1], [0, 96]);
  const portraitScale = useTransform(heroProgress, [0, 1], [1, 1.045]);
  const orbitalY = useTransform(heroProgress, [0, 1], [0, 150]);

  useEffect(() => {
    const videos = Array.from(document.querySelectorAll<HTMLVideoElement>("[data-scroll-video]"));
    const visibleVideos = new Set<HTMLVideoElement>();

    if (videos.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target as HTMLVideoElement;

          if (entry.isIntersecting && entry.intersectionRatio > 0.2) {
            visibleVideos.add(video);
          } else {
            visibleVideos.delete(video);
          }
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
    if (!menuOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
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

      if (nextSoundState) {
        video.play().catch(() => undefined);
      }
    });
  };

  return (
    <MotionConfig reducedMotion="user">
      <main className="home-main">
        <SignatureCursor />

        <div className="page-atmosphere" aria-hidden="true">
          <span className="atmosphere-layer atmosphere-layer--one" />
          <span className="atmosphere-layer atmosphere-layer--two" />
          <span className="atmosphere-grid" />
        </div>

        <motion.div className="scroll-progress" style={{ scaleX: progressScale }} />

        <button
          type="button"
          className={`sound-toggle ${soundOn ? "is-on" : ""} ${
            showSoundToggle ? "is-visible" : ""
          }`.trim()}
          onClick={toggleSound}
          aria-pressed={soundOn}
          aria-label={soundOn ? "Turn video sound off" : "Turn video sound on"}
          aria-hidden={!showSoundToggle}
          tabIndex={showSoundToggle ? 0 : -1}
        >
          {soundOn ? <Volume2 size={16} /> : <VolumeX size={16} />}
          <span>{soundOn ? "Sound on" : "Sound off"}</span>
        </button>

        <header className="site-header">
          <a href="#home" className="brand-mark" aria-label="Sanket Khule home">
            <span className="brand-monogram">SK</span>
            <span className="brand-meta">
              <span>Sanket Khule</span>
              <span>Aether / 09</span>
            </span>
          </a>

          <nav aria-label="Main navigation">
            {navItems.map((item, index) => (
              <a key={item} href={`#${item.toLowerCase()}`}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {item}
              </a>
            ))}
          </nav>

          <a href="mailto:sanketkhule5@gmail.com" className="header-cta">
            <span>Email me</span>
            <ArrowUpRight size={14} />
          </a>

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
        </header>

        <AnimatePresence>
          {menuOpen ? (
            <motion.div
              id="mobile-nav"
              className="mobile-nav"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: EASE }}
            >
              <div className="mobile-nav-orbit" aria-hidden="true">
                <OrbitalArtwork />
              </div>
              <motion.nav
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 24 }}
                transition={{ duration: 0.55, ease: EASE }}
                aria-label="Mobile navigation"
              >
                {navItems.map((item, index) => (
                  <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    {item}
                  </a>
                ))}
                <a
                  className="mobile-nav-cta"
                  href="mailto:sanketkhule5@gmail.com"
                  onClick={() => setMenuOpen(false)}
                >
                  Email me
                  <ArrowUpRight size={18} />
                </a>
              </motion.nav>
              <div className="mobile-nav-footer">
                <span>Aether / 09</span>
                <span>Organic Futurism</span>
                <IndiaClock />
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>

        <section className="hero-section" id="home" ref={heroRef}>
          <div className="hero-topline">
            <span>Aether / 09 — Organic Futurism</span>
            <span className="hero-topline-right">
              <span>Portfolio / 2026</span>
              <IndiaClock />
            </span>
          </div>

          <span className="hero-vertical-label" aria-hidden="true">
            Obsidian Moss — Atmospheric Index
          </span>

          <div className="hero-layout">
            <motion.div className="hero-content" initial="hidden" animate="visible" variants={stagger}>
              <motion.div className="availability-pill" variants={fadeUp}>
                <span className="availability-dot" aria-hidden="true" />
                Open for freelance &amp; full-time
              </motion.div>

              <motion.p className="hero-kicker" variants={fadeUp}>
                <span>Full Stack Developer</span>
                <span>MERN</span>
                <span>React Native</span>
              </motion.p>

              <motion.h1
                ref={liquidTitleRef}
                className="hero-title liquid-heading"
                variants={heroTitleStagger}
                aria-label="Sanket Khule"
              >
                <motion.span className="hero-title-line" variants={heroLine} aria-hidden="true">
                  Sanket
                </motion.span>
                <motion.span
                  className="hero-title-line hero-title-line--italic"
                  variants={heroLine}
                  aria-hidden="true"
                >
                  Khule
                </motion.span>
              </motion.h1>

              <div className="hero-lower">
                <motion.p className="hero-copy" variants={fadeUp}>
                  Building responsive, scalable, and user-friendly web and mobile applications with
                  clean UI/UX, robust APIs, and performance-first engineering.
                </motion.p>

                <motion.div className="hero-actions" variants={fadeUp}>
                  <MagneticButton href="#projects">
                    View Projects
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </MagneticButton>
                  <MagneticButton href="/Sanket%20Khule%20CV.pdf" variant="ghost" download>
                    Download CV
                    <Download size={16} aria-hidden="true" />
                  </MagneticButton>
                  <MagneticButton href="#contact" variant="soft">
                    Let&apos;s Talk
                  </MagneticButton>
                </motion.div>
              </div>

              <motion.div className="hero-meta" variants={fadeUp}>
                <span>
                  <MapPin size={14} aria-hidden="true" />
                  Maharashtra, India
                </span>
                <span className="hero-meta-rule" aria-hidden="true" />
                <span>
                  <span className="status-dot" aria-hidden="true" />
                  Remote friendly
                </span>
              </motion.div>
            </motion.div>

            <motion.div
              className="hero-portrait-stage"
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 1.15, ease: EASE }}
            >
              <motion.div className="hero-orbit-field" style={{ y: orbitalY }} aria-hidden="true">
                <OrbitalArtwork />
              </motion.div>

              <motion.div
                className="hero-portrait"
                initial={{ clipPath: "inset(0 0 100% 0)" }}
                animate={{ clipPath: "inset(0 0 0% 0)" }}
                transition={{ delay: 0.35, duration: 1.15, ease: EASE }}
                style={{ y: portraitY, scale: portraitScale }}
              >
                <Image
                  src="/Sk.png"
                  alt="Sanket Khule in a developer workspace"
                  fill
                  sizes="(max-width: 900px) 100vw, 42vw"
                  priority
                  className="object-cover"
                />
                <div className="hero-portrait-grade" aria-hidden="true" />
                <span className="portrait-coordinate" aria-hidden="true">
                  Fig. 01 / Self
                </span>
                <div className="hero-portrait-label">
                  <span>Based in</span>
                  <strong>Chhatrapati Sambhajinagar</strong>
                </div>
              </motion.div>

              <motion.div
                className="hero-card"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.9, ease: EASE }}
              >
                <HeroStatusCard />
              </motion.div>

              <span className="hero-coordinate" aria-hidden="true">
                19.8762° N / 75.3433° E
              </span>
            </motion.div>
          </div>

          <div className="scroll-cue" aria-hidden="true">
            <span>Scroll to explore</span>
            <i />
          </div>
        </section>

        <section className="ticker-section" aria-label="Developer identity loop">
          <div className="ticker-track" aria-hidden="true">
            {[...identityLoop, ...identityLoop].map((item, index) => (
              <span className="ticker-item" key={`${item}-${index}`}>
                {item}
              </span>
            ))}
          </div>
        </section>

        <section className="section about-section" id="about">
          <div className="section-shell">
            <SectionHeading index="01" eyebrow="Who I Am" title="Full stack craft with a product mindset." />

            <div className="about-grid">
              <motion.div
                className="about-copy"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-12% 0px" }}
                variants={stagger}
              >
                <motion.p className="about-lead" variants={fadeUp}>
                  I am a Full Stack Web Developer with strong hands-on experience in modern frontend
                  and backend development, API integration, database management, and performance
                  optimization.
                </motion.p>
                <motion.p variants={fadeUp}>
                  My focus is simple: create real-world software that feels polished to use and
                  reliable behind the scenes, from responsive interfaces to scalable application
                  architecture.
                </motion.p>
                <motion.div className="about-signature" variants={fadeUp}>
                  <span className="signature-monogram" aria-hidden="true">
                    SK
                  </span>
                  <span className="signature-copy">
                    <strong>Sanket Khule</strong>
                    <span>Full Stack Developer</span>
                  </span>
                </motion.div>
              </motion.div>

              <motion.figure
                className="about-media"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-12% 0px" }}
                variants={clipReveal}
              >
                <span className="media-index">Fig. 01 — Identity</span>
                <div className="media-frame">
                  <ScrollPlayVideo src="/about_me.mp4" soundOn={soundOn} />
                  <div className="media-frame-grid" aria-hidden="true" />
                  <span className="media-frame-label">Atmospheric field / Studio</span>
                </div>
                <figcaption className="media-caption">
                  <Sparkles size={15} aria-hidden="true" />
                  Modern web and mobile systems
                </figcaption>
              </motion.figure>
            </div>

            <motion.div
              className="stats-rail"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-10% 0px" }}
              variants={stagger}
            >
              {stats.map((stat, index) => (
                <motion.div className="stat-item" key={stat.label} variants={fadeUp}>
                  <span className="stat-index">{String(index + 1).padStart(2, "0")}</span>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <div className="section-shell">
            <SectionHeading
              index="02"
              eyebrow="Selected Work"
              title="Products built for real use, not just demos."
            />

            <div className="project-list">
              {projects.map((project, index) => (
                <ProjectCard project={project} index={index} key={project.name} />
              ))}
            </div>

            <div className="project-list-meta">
              <span>07 / Selected systems</span>
              <span>2025 — 2026</span>
            </div>
          </div>
        </section>

        <section className="section experience-section" id="experience">
          <div className="section-shell">
            <SectionHeading
              index="03"
              eyebrow="Experience"
              title="Where business awareness meets execution."
            />

            <div className="experience-list">
              {experiences.map((item, index) => (
                <motion.article
                  className="experience-entry"
                  key={item.company}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-10% 0px" }}
                  transition={{ duration: 0.85, ease: EASE, delay: index * 0.08 }}
                >
                  <span className="experience-number">{String(index + 1).padStart(2, "0")}</span>
                  <div className="experience-period">
                    <strong>{item.period}</strong>
                    <span>{item.location}</span>
                  </div>
                  <div className="experience-main">
                    <h3>{item.company}</h3>
                    <p className="experience-role">{item.role}</p>
                    <ul className="experience-details">
                      {item.details.map((detail) => (
                        <li key={detail}>{detail}</li>
                      ))}
                    </ul>
                    {item.certificateUrl ? (
                      <a
                        className="project-link experience-link"
                        href={item.certificateUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`View ${item.role} certificate`}
                      >
                        View certificate
                        <ArrowUpRight size={16} aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <div className="section-shell">
            <SectionHeading
              index="04"
              eyebrow="Toolkit"
              title="A stack tuned for shipping end to end."
            />

            <div className="skills-matrix">
              {skillGroups.map((group, index) => {
                const Icon = group.icon;

                return (
                  <motion.article
                    className="skill-row"
                    key={group.title}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-10% 0px" }}
                    transition={{ duration: 0.75, ease: EASE, delay: index * 0.06 }}
                  >
                    <span className="skill-index">{String(index + 1).padStart(2, "0")}</span>
                    <div className="skill-title">
                      <Icon size={20} aria-hidden="true" />
                      <h3>{group.title}</h3>
                    </div>
                    <ul className="skill-list">
                      {group.items.map((skill) => (
                        <li key={skill}>{skill}</li>
                      ))}
                    </ul>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section education-section" id="education">
          <div className="section-shell">
            <SectionHeading
              index="05"
              eyebrow="Education"
              title="A computer science base, sharpened with modern training."
            />

            <div className="education-grid">
              {education.map((item, index) => (
                <motion.article
                  className="education-entry"
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-10% 0px" }}
                  transition={{ duration: 0.85, ease: EASE, delay: index * 0.1 }}
                >
                  <span className="education-index">EDU / {String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <span className="education-year">{item.year}</span>
                    <h3>{item.title}</h3>
                    <p>{item.org}</p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-media" aria-hidden="true">
            <ScrollPlayVideo src="/footer-video.mp4" soundOn={soundOn} />
            <div className="contact-overlay" />
          </div>

          <div className="contact-orbital" aria-hidden="true">
            <OrbitalArtwork />
          </div>

          <div className="contact-inner">
            <motion.div
              className="contact-kicker"
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-12% 0px" }}
              transition={{ duration: 0.8, ease: EASE }}
            >
              <span>06 / Contact</span>
              <span className="contact-rule" aria-hidden="true" />
              <span>Open channel</span>
            </motion.div>

            <AtmosphericHeading
              text="Let's build something sharp, scalable, and alive."
              className="contact-title"
            />

            <motion.p
              className="contact-intro"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.85, ease: EASE, delay: 0.15 }}
            >
              Open to freelance and full-time opportunities across web apps, mobile apps, dashboards,
              APIs, and modern product experiences.
            </motion.p>

            <motion.div
              className="contact-list"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.25 }}
            >
              <a className="contact-row" href="mailto:sanketkhule5@gmail.com">
                <Mail size={18} aria-hidden="true" />
                <span className="contact-label">Email</span>
                <span className="contact-value">sanketkhule5@gmail.com</span>
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
              <a className="contact-row" href="tel:+917887636352">
                <Phone size={18} aria-hidden="true" />
                <span className="contact-label">Phone</span>
                <span className="contact-value">+91 7887636352</span>
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
              <div className="contact-row contact-row--static">
                <MapPin size={18} aria-hidden="true" />
                <span className="contact-label">Location</span>
                <span className="contact-value">Hirapur, Chhatrapati Sambhajinagar</span>
              </div>
            </motion.div>

            <div className="contact-note">
              <span>Available worldwide / Remote friendly</span>
              <span>India — IST / UTC +5:30</span>
            </div>
          </div>
        </section>

        <footer className="site-footer">
          <span className="footer-watermark" aria-hidden="true">
            AETHER
          </span>
          <div className="footer-inner">
            <div className="footer-top">
              <div className="footer-brand">
                <span>Aether / 09 — Organic Futurism</span>
                <strong>Sanket Khule</strong>
              </div>
              <a href="#home" className="back-to-top">
                Back to top
                <ArrowUp size={15} aria-hidden="true" />
              </a>
            </div>
            <div className="footer-bottom">
              <span>Full Stack Developer</span>
              <span>© 2026 Sanket Khule</span>
              <span>Designed and developed with precision</span>
            </div>
          </div>
        </footer>
      </main>
    </MotionConfig>
  );
}
