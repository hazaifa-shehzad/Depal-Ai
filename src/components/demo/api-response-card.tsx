"use client";

import type { ReactNode } from "react";
import { AnimatedCard } from "@/components/motion/animated-card";
import { RawJsonToggle } from "@/components/demo/raw-json-toggle";

interface ApiResponseCardProps {
  title: string;
  endpoint: string;
  method: string;
  status: number;
  ok: boolean;
  payload: unknown;
  children: ReactNode;
}

export function ApiResponseCard({ title, endpoint, method, status, ok, payload, children }: ApiResponseCardProps) {
  return (
    <AnimatedCard as="article" layout className="overflow-hidden rounded-3xl border border-white/10 bg-white/5">
      <div className="border-b border-white/10 px-4 py-4 sm:px-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-sm font-black text-white">{title}</p>
            <p className="mt-1 font-mono text-xs text-slate-400">
              {method} {endpoint}
            </p>
          </div>
          <span
            className={`inline-flex rounded-full px-3 py-1 text-xs font-black ${
              ok ? "bg-emerald-400/15 text-emerald-200" : "bg-rose-400/15 text-rose-200"
            }`}
          >
            {ok ? `Success ${status}` : `Error ${status}`}
          </span>
        </div>
      </div>

      <div className="p-4 sm:p-5">
        {children}
        <RawJsonToggle payload={payload} />
      </div>
    </AnimatedCard>
  );
}
