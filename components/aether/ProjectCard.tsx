"use client";

import { ArrowUpRight } from "lucide-react";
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
    <svg
      className={`project-diagram ${index % 2 === 0 ? "is-round" : "is-linear"}`}
      viewBox="0 0 520 360"
      aria-hidden="true"
    >
      <g className="diagram-grid">
        <path d="M0 90H520M0 180H520M0 270H520M130 0V360M260 0V360M390 0V360" />
      </g>
      <g className="diagram-orbits">
        <circle cx="286" cy="178" r="112" />
        <circle cx="286" cy="178" r="74" />
        <ellipse cx="286" cy="178" rx="160" ry="72" transform="rotate(-24 286 178)" />
      </g>
      <g className="diagram-ticks">
        <path d="M80 64h30M80 64v30M440 296h-30M440 296v-30" />
        <path d="M286 44v20M286 292v20M152 178h20M400 178h20" />
      </g>
      <path className="diagram-path" d="M106 270C178 238 212 122 286 178S370 286 432 102" />
      <circle className="diagram-node" cx="432" cy="102" r="4" />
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
    if (reduceMotion || event.pointerType !== "mouse") {
      return;
    }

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
      className={`project-entry ${index === 0 ? "is-featured" : ""}`.trim()}
      initial={{ opacity: 0, y: 46 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.9, ease: EASE }}
    >
      <motion.div
        className="project-card"
        style={
          {
            "--tone": project.tone,
            "--mx": "50%",
            "--my": "50%",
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
        <div className="project-rail">
          <span className="project-number">{String(index + 1).padStart(2, "0")}</span>
          <span className="project-type">{project.type}</span>
        </div>

        <div className="project-info">
          <h3>{project.name}</h3>
          <p>{project.summary}</p>
          <ul className="project-stack" aria-label={`${project.name} technology stack`}>
            {project.stack.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
          {project.demoUrl ? (
            <a
              className="project-link"
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
              data-cursor="hover"
            >
              View live
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          ) : null}
        </div>

        <div className="project-visual" aria-hidden="true">
          {project.image ? (
            <Image
              src={project.image}
              alt=""
              fill
              sizes="(max-width: 900px) 100vw, 38vw"
              className="project-image"
            />
          ) : (
            <ProjectDiagram index={index} />
          )}
          <span className="project-visual-label">
            FIG. {String(index + 1).padStart(2, "0")} / {project.type}
          </span>
          <span className="project-visual-index">{String(index + 1).padStart(2, "0")}</span>
        </div>
      </motion.div>
    </motion.article>
  );
}
