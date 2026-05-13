"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { AnimatedButton } from "@/components/motion/animated-button";

interface RawJsonToggleProps {
  payload: unknown;
}

export function RawJsonToggle({ payload }: RawJsonToggleProps) {
  const json = JSON.stringify(payload, null, 2) ?? "{}";
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="mt-4 rounded-2xl border border-white/10 bg-slate-950/50 p-4">
      <AnimatedButton
        type="button"
        onClick={() => setIsOpen((current) => !current)}
        className="text-left text-xs font-black uppercase tracking-[0.2em] text-cyan-200"
      >
        View raw JSON
      </AnimatedButton>

      <AnimatePresence initial={false}>
        {isOpen ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <pre className="mt-4 overflow-x-auto rounded-2xl bg-slate-950 p-4 text-xs leading-6 text-cyan-50">{json}</pre>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
