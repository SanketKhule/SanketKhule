"use client";

import { motion } from "framer-motion";
import type { Variants } from "framer-motion";

export const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const wordVariants: Variants = {
  hidden: {
    opacity: 0,
    y: "0.65em",
    rotateX: -18,
    filter: "blur(14px)",
  },
  visible: {
    opacity: 1,
    y: "0em",
    rotateX: 0,
    filter: "blur(0px)",
    transition: { duration: 0.95, ease: EASE },
  },
};

type AtmosphericHeadingProps = {
  text: string;
  className?: string;
  accentLast?: boolean;
};

export function AtmosphericHeading({
  text,
  className = "",
  accentLast = true,
}: AtmosphericHeadingProps) {
  const words = text.split(" ");

  return (
    <motion.h2
      className={`atmospheric-heading ${className}`.trim()}
      aria-label={text}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-12% 0px" }}
      variants={{
        visible: { transition: { staggerChildren: 0.055 } },
      }}
    >
      {words.map((word, index) => (
        <span className="atmospheric-word" key={`${word}-${index}`} aria-hidden="true">
          <motion.span
            className={`atmospheric-word-inner ${
              accentLast && index === words.length - 1 ? "is-accent" : ""
            }`.trim()}
            variants={wordVariants}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </motion.h2>
  );
}

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <motion.div
        className="section-meta"
        initial={{ opacity: 0, x: -24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-12% 0px" }}
        transition={{ duration: 0.8, ease: EASE }}
      >
        <span className="section-spark" aria-hidden="true" />
        <span className="section-rule" aria-hidden="true" />
        <span className="section-eyebrow">{eyebrow}</span>
      </motion.div>
      <AtmosphericHeading text={title} />
      {description ? <p className="section-description">{description}</p> : null}
    </div>
  );
}
