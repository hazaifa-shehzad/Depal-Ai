"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FiCheck, FiChevronDown } from "react-icons/fi";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface ResolvedRoadmapWeek {
  week: number;
  title: string;
  objective: string;
  whatToDoThisWeek: string;
  tasks: string[];
  estimatedHours: number;
  evidence: string;
  resources: string[];
  successCriteria: string;
  aiTip: string;
}

interface RoadmapWeekAccordionProps {
  item: ResolvedRoadmapWeek;
  isCompleted: boolean;
  isExpanded: boolean;
  onComplete: (week: number) => void;
  onToggle: (week: number) => void;
}

export function RoadmapWeekAccordion({
  item,
  isCompleted,
  isExpanded,
  onComplete,
  onToggle,
}: RoadmapWeekAccordionProps) {
  const reducedMotion = useReducedMotion() ?? false;

  return (
    <motion.article
      layout={!reducedMotion}
      className="rounded-3xl border border-slate-200 bg-white shadow-sm"
      transition={{
        duration: reducedMotion ? 0 : 0.28,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <motion.button
        type="button"
        className="flex w-full items-start gap-4 p-4 text-left sm:p-5"
        onClick={() => onToggle(item.week)}
        aria-expanded={isExpanded}
        whileTap={reducedMotion ? undefined : { scale: 0.995 }}
      >
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-sm font-black text-blue-700">
          W{item.week}
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-black text-slate-950">{item.title}</h3>
            {isCompleted ? <Badge variant="success">Completed</Badge> : null}
          </div>

          <p className="mt-1 text-sm leading-6 text-slate-600">{item.objective}</p>
          <p className="mt-2 text-xs font-bold uppercase tracking-wide text-slate-500">
            {item.estimatedHours} hrs | Evidence: {item.evidence}
          </p>
        </div>

        <motion.span
          className="mt-1 shrink-0 text-slate-400"
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
        >
          <FiChevronDown className="h-5 w-5" />
        </motion.span>
      </motion.button>

      <AnimatePresence initial={false}>
        {isExpanded ? (
          <motion.div
            key="details"
            initial={reducedMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
            animate={reducedMotion ? { opacity: 1 } : { height: "auto", opacity: 1 }}
            exit={reducedMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="border-t border-slate-100 px-4 pb-4 pt-4 sm:px-5 sm:pb-5">
              <div className="grid gap-4 md:grid-cols-2">
                <DetailCard
                  label="Objective"
                  content={item.objective}
                />
                <DetailCard
                  label="What to do this week"
                  content={item.whatToDoThisWeek}
                />
              </div>

              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <ListCard label="Checklist tasks" items={item.tasks} />
                <ListCard label="Recommended resources" items={item.resources} />
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <MetaCard label="Estimated hours" value={`${item.estimatedHours} hrs`} />
                <MetaCard label="Evidence required" value={item.evidence} />
              </div>

              <DetailCard
                className="mt-4"
                label="Success criteria"
                content={item.successCriteria}
              />

              <DetailCard
                className="mt-4"
                label="AI learning tip"
                content={item.aiTip}
                tone="blue"
              />

              <div className="mt-5 flex justify-end">
                <Button
                  type="button"
                  onClick={() => onComplete(item.week)}
                  disabled={isCompleted}
                  className={cn(
                    isCompleted
                      ? "bg-emerald-600 hover:bg-emerald-600"
                      : "bg-blue-600 hover:bg-blue-700",
                  )}
                >
                  {isCompleted ? (
                    <>
                      <FiCheck className="h-4 w-4" />
                      Completed
                    </>
                  ) : (
                    "Mark as complete"
                  )}
                </Button>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.article>
  );
}

function DetailCard({
  label,
  content,
  className,
  tone = "default",
}: {
  label: string;
  content: string;
  className?: string;
  tone?: "default" | "blue";
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border p-4",
        tone === "blue" ? "border-blue-100 bg-blue-50/70" : "border-slate-100 bg-slate-50/80",
        className,
      )}
    >
      <p className="text-xs font-black uppercase tracking-[0.18em] text-slate-500">{label}</p>
      <p className="mt-2 text-sm leading-6 text-slate-700">{content}</p>
    </div>
  );
}

function ListCard({ label, items }: { label: string; items: string[] }) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-slate-50/80 p-4">
      <p className="text-xs font-black uppercase tracking-[0.18em] text-slate-500">{label}</p>
      <ul className="mt-3 space-y-2">
        {items.map((item) => (
          <li key={item} className="flex gap-2 text-sm leading-6 text-slate-700">
            <span className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function MetaCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-4">
      <p className="text-xs font-black uppercase tracking-[0.18em] text-slate-500">{label}</p>
      <p className="mt-2 text-sm font-semibold leading-6 text-slate-700">{value}</p>
    </div>
  );
}
