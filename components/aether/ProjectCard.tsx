"use client";

import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import type { CSSProperties, PointerEvent } from "react";

import { EASE } from "./AtmosphericHeading";

export type Project = {
  name: string;
  type: string;
  summary: string;
  stack: string[];
  tone: string;
  demoUrl?: string;
  image?: string;
};

type ProjectCardProps = {
  project: Project;
  index: number;
};

function ProjectDiagram({ index }: { index: number }) {
  return (
    <svg className="project-diagram" viewBox="0 0 600 420" aria-hidden="true">
      <defs>
        <linearGradient id={`prism-${index}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="currentColor" stopOpacity="0.08" />
          <stop offset="0.5" stopColor="currentColor" stopOpacity="0.7" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0.12" />
        </linearGradient>
        <filter id={`soft-${index}`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="12" />
        </filter>
      </defs>
      <g className="diagram-grid">
        <path d="M0 105H600M0 210H600M0 315H600M150 0V420M300 0V420M450 0V420" />
      </g>
      <ellipse className="diagram-glow" cx="300" cy="212" rx="128" ry="82" filter={`url(#soft-${index})`} />
      <g className="diagram-lens">
        <ellipse cx="300" cy="210" rx="168" ry="112" transform="rotate(-18 300 210)" />
        <ellipse cx="300" cy="210" rx="118" ry="168" transform="rotate(38 300 210)" />
        <circle cx="300" cy="210" r="82" />
      </g>
      <path className="diagram-prism" fill={`url(#prism-${index})`} d="M300 88 414 285H186L300 88Z" />
      <path className="diagram-beam" d="M84 258C196 238 220 143 301 210s144 42 215-30" />
      <circle className="diagram-node" cx="516" cy="180" r="5" />
    </svg>
  );
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const reduceMotion = useReducedMotion();
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springRotateX = useSpring(rotateX, { stiffness: 180, damping: 22, mass: 0.4 });
  const springRotateY = useSpring(rotateY, { stiffness: 180, damping: 22, mass: 0.4 });

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || event.pointerType !== "mouse") return;

    const rect = event.currentTarget.getBoundingClientRect();
    const relativeX = (event.clientX - rect.left) / rect.width;
    const relativeY = (event.clientY - rect.top) / rect.height;

    rotateX.set((0.5 - relativeY) * 3.2);
    rotateY.set((relativeX - 0.5) * 4.2);
    event.currentTarget.style.setProperty("--mx", `${relativeX * 100}%`);
    event.currentTarget.style.setProperty("--my", `${relativeY * 100}%`);
  };

  const resetTilt = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.article
      className={`project-entry ${index === 0 || index === 5 ? "is-wide" : ""}`.trim()}
      initial={{ opacity: 0, y: 42, filter: "blur(9px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 0.85, ease: EASE, delay: (index % 2) * 0.06 }}
    >
      <motion.div
        className="project-card"
        style={
          {
            "--tone": project.tone,
            "--mx": "50%",
            "--my": "30%",
            rotateX: springRotateX,
            rotateY: springRotateY,
            transformPerspective: 1400,
          } as CSSProperties
        }
        onPointerMove={handlePointerMove}
        onPointerLeave={resetTilt}
        onBlur={resetTilt}
        data-cursor="hover"
      >
        <span className="project-refraction" aria-hidden="true" />

        <div className="project-visual" aria-hidden="true">
          {project.image ? (
            <Image
              src={project.image}
              alt=""
              fill
              sizes="(max-width: 800px) 100vw, 52vw"
              className="project-image"
            />
          ) : (
            <ProjectDiagram index={index} />
          )}
          <div className="project-visual-grade" />
          <span className="project-type">{project.type}</span>
        </div>

        <div className="project-info">
          <div>
            <span className="project-kicker">Selected system</span>
            <h3>{project.name}</h3>
          </div>
          <p>{project.summary}</p>
          <ul className="project-stack" aria-label={`${project.name} technology stack`}>
            {project.stack.map((tech) => <li key={tech}>{tech}</li>)}
          </ul>
          {project.demoUrl ? (
            <a className="text-link" href={project.demoUrl} target="_blank" rel="noreferrer">
              Visit live project
            </a>
          ) : (
            <span className="project-private">Case study available on request</span>
          )}
        </div>
      </motion.div>
    </motion.article>
  );
}
