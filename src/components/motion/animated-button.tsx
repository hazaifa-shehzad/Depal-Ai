"use client";

import type { ReactNode } from "react";
import type { HTMLMotionProps } from "framer-motion";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { createButtonMotion, subtleTransition } from "@/components/motion/motion-presets";

type AnimatedButtonProps = HTMLMotionProps<"button"> & {
  children?: ReactNode;
};

export function AnimatedButton({ children, className, type = "button", ...props }: AnimatedButtonProps) {
  const reducedMotion = useReducedMotion() ?? false;
  const buttonMotion = createButtonMotion(reducedMotion);

  return (
    <motion.button
      type={type}
      className={cn(className)}
      transition={subtleTransition}
      whileHover={buttonMotion.whileHover}
      whileTap={buttonMotion.whileTap}
      {...props}
    >
      {children}
    </motion.button>
  );
}
