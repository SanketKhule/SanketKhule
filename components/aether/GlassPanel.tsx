"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import type { CSSProperties, PointerEvent, ReactNode } from "react";

import { EASE } from "./AtmosphericHeading";

type GlassPanelProps = {
  children: ReactNode;
  className?: string;
  tilt?: boolean;
  reveal?: boolean;
  delay?: number;
};

export default function GlassPanel({
  children,
  className = "",
  tilt = true,
  reveal = true,
  delay = 0,
}: GlassPanelProps) {
  const reduceMotion = useReducedMotion();
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 180, damping: 24, mass: 0.45 });
  const springY = useSpring(rotateY, { stiffness: 180, damping: 24, mass: 0.45 });

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const element = event.currentTarget;

    if (reduceMotion || event.pointerType !== "mouse") return;

    const rect = element.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    element.style.setProperty("--glass-x", `${x * 100}%`);
    element.style.setProperty("--glass-y", `${y * 100}%`);

    if (tilt) {
      rotateX.set((0.5 - y) * 3);
      rotateY.set((x - 0.5) * 3.8);
    }
  };

  const reset = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      className={`glass-panel ${className}`.trim()}
      style={
        {
          "--glass-x": "50%",
          "--glass-y": "0%",
          rotateX: springX,
          rotateY: springY,
          transformPerspective: 1400,
        } as CSSProperties
      }
      initial={reveal ? { opacity: 0, y: 30, filter: "blur(8px)" } : false}
      whileInView={reveal ? { opacity: 1, y: 0, filter: "blur(0px)" } : undefined}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 0.8, delay, ease: EASE }}
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
      onBlur={reset}
    >
      <span className="glass-panel__refraction" aria-hidden="true" />
      <div className="glass-panel__content">{children}</div>
    </motion.div>
  );
}
