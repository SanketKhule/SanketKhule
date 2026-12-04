"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import type { ReactNode, PointerEvent } from "react";
import { useEffect, useRef } from "react";

type MagneticButtonProps = {
  children: ReactNode;
  href: string;
  variant?: "primary" | "ghost" | "soft";
  download?: boolean;
  className?: string;
};

export default function MagneticButton({
  children,
  href,
  variant = "primary",
  download = false,
  className = "",
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement | null>(null);
  const reduceMotion = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 240, damping: 20, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 240, damping: 20, mass: 0.4 });
  const rippleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (rippleTimer.current) clearTimeout(rippleTimer.current);
    },
    [],
  );

  const handlePointerMove = (event: PointerEvent<HTMLAnchorElement>) => {
    if (reduceMotion || event.pointerType !== "mouse" || !ref.current) {
      return;
    }

    const rect = ref.current.getBoundingClientRect();
    x.set((event.clientX - (rect.left + rect.width / 2)) * 0.18);
    y.set((event.clientY - (rect.top + rect.height / 2)) * 0.24);
  };

  const resetPosition = () => {
    x.set(0);
    y.set(0);
  };

  const handlePointerDown = (event: PointerEvent<HTMLAnchorElement>) => {
    const element = event.currentTarget;
    const rect = element.getBoundingClientRect();
    element.style.setProperty("--ripple-x", `${event.clientX - rect.left}px`);
    element.style.setProperty("--ripple-y", `${event.clientY - rect.top}px`);
    element.classList.remove("is-rippling");
    void element.offsetWidth;
    element.classList.add("is-rippling");

    if (rippleTimer.current) clearTimeout(rippleTimer.current);
    rippleTimer.current = setTimeout(() => element.classList.remove("is-rippling"), 700);
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      download={download}
      tabIndex={0}
      className={`magnetic-button magnetic-button--${variant} ${className}`.trim()}
      style={{ x: springX, y: springY }}
      onPointerMove={handlePointerMove}
      onPointerDown={handlePointerDown}
      onPointerLeave={resetPosition}
      onBlur={resetPosition}
      whileTap={reduceMotion ? undefined : { scale: 0.985 }}
      data-cursor="hover"
    >
      <span className="magnetic-button-inner">{children}</span>
    </motion.a>
  );
}
