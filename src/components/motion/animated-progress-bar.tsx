"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { subtleEase } from "@/components/motion/motion-presets";

interface AnimatedProgressBarProps {
  value: number;
  className?: string;
  indicatorClassName?: string;
  ariaLabel?: string;
}

function clampValue(value: number) {
  return Math.min(100, Math.max(0, value));
}

export function AnimatedProgressBar({
  value,
  className,
  indicatorClassName,
  ariaLabel = "Progress",
}: AnimatedProgressBarProps) {
  const reducedMotion = useReducedMotion();
  const clampedValue = clampValue(value);

  return (
    <div
      aria-label={ariaLabel}
      aria-valuemax={100}
      aria-valuemin={0}
      aria-valuenow={clampedValue}
      className={cn("h-3 overflow-hidden rounded-full bg-slate-100", className)}
      role="progressbar"
    >
      <motion.div
        className={cn("h-full rounded-full", indicatorClassName)}
        initial={{ width: reducedMotion ? `${clampedValue}%` : 0 }}
        animate={{ width: `${clampedValue}%` }}
        transition={{ duration: reducedMotion ? 0 : 0.8, ease: subtleEase }}
      />
    </div>
  );
}
