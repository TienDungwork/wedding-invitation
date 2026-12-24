"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

interface EditorialRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}

/**
 * Calm GPU-composited scroll reveal.
 * Fail-safe guarantee (EC-04): uses `viewport={{ once: true, amount: 0.08 }}`
 * and gracefully collapses to instant visibility under `prefers-reduced-motion`.
 */
export function EditorialReveal({
  children,
  className,
  delay = 0,
  yOffset = 18,
}: EditorialRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
