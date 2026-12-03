"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState, useSyncExternalStore } from "react";

const POINTER_QUERY = "(pointer: fine) and (prefers-reduced-motion: no-preference)";

function subscribeToPointer(callback: () => void) {
  const media = window.matchMedia(POINTER_QUERY);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function getPointerSnapshot() {
  return window.matchMedia(POINTER_QUERY).matches;
}

export default function SignatureCursor() {
  const enabled = useSyncExternalStore(subscribeToPointer, getPointerSnapshot, () => false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);

  const dotX = useMotionValue(-100);
  const dotY = useMotionValue(-100);
  const ringX = useSpring(dotX, { stiffness: 180, damping: 24, mass: 0.35 });
  const ringY = useSpring(dotY, { stiffness: 180, damping: 24, mass: 0.35 });

  useEffect(() => {
    if (!enabled) {
      return;
    }

    document.documentElement.classList.add("has-custom-cursor");

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      dotX.set(event.clientX);
      dotY.set(event.clientY);
      setVisible(true);
    };

    const handleOver = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const target = event.target as HTMLElement | null;
      setHovering(
        Boolean(
          target?.closest(
            "a, button, [data-cursor='hover'], [data-cursor='view'], input, textarea, select",
          ),
        ),
      );
    };

    const handleLeave = () => {
      setVisible(false);
      setHovering(false);
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerover", handleOver, { passive: true });
    document.documentElement.addEventListener("pointerleave", handleLeave);
    window.addEventListener("blur", handleLeave);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerover", handleOver);
      document.documentElement.removeEventListener("pointerleave", handleLeave);
      window.removeEventListener("blur", handleLeave);
    };
  }, [dotX, dotY, enabled]);

  if (!enabled) {
    return null;
  }

  return (
    <>
      <motion.div
        className={`cursor-dot ${visible ? "is-visible" : ""} ${hovering ? "is-hovering" : ""}`.trim()}
        style={{ x: dotX, y: dotY }}
        aria-hidden="true"
      >
        <span />
      </motion.div>
      <motion.div
        className={`cursor-ring ${visible ? "is-visible" : ""} ${
          hovering ? "is-hovering" : ""
        }`.trim()}
        style={{ x: ringX, y: ringY }}
        aria-hidden="true"
      >
        <span />
      </motion.div>
    </>
  );
}
