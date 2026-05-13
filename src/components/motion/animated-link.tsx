"use client";

import type { ReactNode } from "react";
import Link, { type LinkProps } from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { createButtonMotion, subtleTransition } from "@/components/motion/motion-presets";

interface AnimatedLinkProps extends LinkProps {
  children: ReactNode;
  className?: string;
}

export function AnimatedLink({ children, className, ...props }: AnimatedLinkProps) {
  const reducedMotion = useReducedMotion() ?? false;
  const linkMotion = createButtonMotion(reducedMotion);

  return (
    <motion.span className="inline-flex" transition={subtleTransition} whileHover={linkMotion.whileHover} whileTap={linkMotion.whileTap}>
      <Link className={cn(className)} {...props}>
        {children}
      </Link>
    </motion.span>
  );
}
