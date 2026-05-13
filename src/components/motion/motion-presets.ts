import type { Transition, Variants } from "framer-motion";

export const subtleEase = [0.22, 1, 0.36, 1] as const;

export const subtleTransition: Transition = {
  duration: 0.34,
  ease: subtleEase,
};

export function createFadeUpVariants(reducedMotion: boolean): Variants {
  if (reducedMotion) {
    return {
      hidden: { opacity: 1 },
      visible: { opacity: 1 },
    };
  }

  return {
    hidden: {
      opacity: 0,
      y: 18,
      scale: 0.97,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: subtleTransition,
    },
  };
}

export function createStaggerVariants(
  reducedMotion: boolean,
  staggerChildren = 0.08,
  delayChildren = 0.04,
): Variants {
  if (reducedMotion) {
    return {
      hidden: { opacity: 1 },
      visible: { opacity: 1 },
    };
  }

  return {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren,
        delayChildren,
      },
    },
  };
}

export function createButtonMotion(reducedMotion: boolean) {
  if (reducedMotion) {
    return {
      whileHover: undefined,
      whileTap: undefined,
    };
  }

  return {
    whileHover: { y: -2 },
    whileTap: { scale: 0.97 },
  };
}
