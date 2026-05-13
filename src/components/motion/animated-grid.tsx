"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { createStaggerVariants } from "@/components/motion/motion-presets";

type AnimatedGridElement = "div" | "section" | "aside" | "nav";

interface AnimatedGridProps {
  children: ReactNode;
  className?: string;
  as?: AnimatedGridElement;
  staggerChildren?: number;
  delayChildren?: number;
}

const motionElements = {
  aside: motion.aside,
  div: motion.div,
  nav: motion.nav,
  section: motion.section,
} as const;

export function AnimatedGrid({
  children,
  className,
  as = "div",
  staggerChildren = 0.08,
  delayChildren = 0.04,
}: AnimatedGridProps) {
  const reducedMotion = useReducedMotion() ?? false;
  const Component = motionElements[as];

  return (
    <Component
      className={cn(className)}
      initial="hidden"
      animate="visible"
      variants={createStaggerVariants(reducedMotion, staggerChildren, delayChildren)}
    >
      {children}
    </Component>
  );
}
