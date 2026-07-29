"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/** Thin brand-gradient bar pinned under the navbar as the article scrolls. */
export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="bg-brand-gradient fixed inset-x-0 top-0 z-[1100] h-[3px] origin-left"
    />
  );
}
