"use client";

import CountUp from "react-countup";
import { useReducedMotion } from "framer-motion";

interface CountUpValueProps {
  value: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

export function CountUpValue({ value, duration = 0.9, prefix = "", suffix = "", className }: CountUpValueProps) {
  const reducedMotion = useReducedMotion() ?? false;

  if (reducedMotion) {
    return (
      <span className={className}>
        {prefix}
        {value.toLocaleString()}
        {suffix}
      </span>
    );
  }

  return (
    <CountUp
      duration={duration}
      end={value}
      preserveValue
      separator=","
      className={className}
      prefix={prefix}
      suffix={suffix}
    />
  );
}
