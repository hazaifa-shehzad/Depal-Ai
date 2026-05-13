"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { createFadeUpVariants } from "@/components/motion/motion-presets";

type AnimatedCardElement = "article" | "div" | "li";

interface AnimatedCardProps {
  children?: ReactNode;
  className?: string;
  as?: AnimatedCardElement;
  layout?: boolean;
}

const motionElements = {
  article: motion.article,
  div: motion.div,
  li: motion.li,
} as const;

export function AnimatedCard({ children, className, as = "div", layout }: AnimatedCardProps) {
  const reducedMotion = useReducedMotion() ?? false;
  const Component = motionElements[as];

  return (
    <Component className={cn(className)} layout={layout} variants={createFadeUpVariants(reducedMotion)}>
      {children}
    </Component>
  );
}
