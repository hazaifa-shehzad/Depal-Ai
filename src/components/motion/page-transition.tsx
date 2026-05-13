"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { createFadeUpVariants } from "@/components/motion/motion-presets";

interface PageTransitionProps {
  children: ReactNode;
  className?: string;
}

export function PageTransition({ children, className }: PageTransitionProps) {
  const reducedMotion = useReducedMotion() ?? false;

  return (
    <motion.div
      className={cn(className)}
      initial="hidden"
      animate="visible"
      variants={createFadeUpVariants(reducedMotion)}
    >
      {children}
    </motion.div>
  );
}
