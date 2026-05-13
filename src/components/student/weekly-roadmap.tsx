"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatedGrid } from "@/components/motion/animated-grid";
import { RoadmapWeekAccordion, type ResolvedRoadmapWeek } from "@/components/student/roadmap-week-accordion";
import { cn } from "@/lib/utils";
import type { RoadmapItem } from "@/types/ai";

const COMPLETED_WEEKS_STORAGE_KEY = "atompath_completed_weeks";

type WeekIntent =
  | "foundation"
  | "guided-practice"
  | "goal-mapping"
  | "core-skills"
  | "project-sprint"
  | "deployment-qa"
  | "general";

type CompletedWeeksStore = Record<string, number[]>;

interface WeeklyRoadmapProps {
  items: RoadmapItem[];
  learnerName?: string;
  goal?: string;
  track?: string;
  weeklyHours?: number;
  className?: string;
}

function normalizeText(value: string | undefined): string {
  return (value ?? "").trim();
}

function createRoadmapScopeKey({ learnerName, track, items }: WeeklyRoadmapProps): string {
  const firstWeekTitle = items[0]?.title ?? "path";
  return [learnerName ?? "learner", track ?? "track", firstWeekTitle]
    .join("::")
    .toLowerCase()
    .replace(/[^a-z0-9:]+/g, "-");
}

function readCompletedWeeksStore(): CompletedWeeksStore {
  if (typeof window === "undefined") return {};

  const rawValue = window.localStorage.getItem(COMPLETED_WEEKS_STORAGE_KEY);
  if (!rawValue) return {};

  try {
    const parsed = JSON.parse(rawValue) as unknown;
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
      return {};
    }

    return Object.fromEntries(
      Object.entries(parsed).map(([key, value]) => [
        key,
        Array.isArray(value)
          ? value
              .map((item) => Number(item))
              .filter((item) => Number.isFinite(item))
              .map((item) => Math.round(item))
          : [],
      ]),
    );
  } catch {
    return {};
  }
}

function writeCompletedWeeks(scopeKey: string, weeks: number[]) {
  if (typeof window === "undefined") return;

  const store = readCompletedWeeksStore();
  store[scopeKey] = Array.from(new Set(weeks)).sort((firstWeek, secondWeek) => firstWeek - secondWeek);
  window.localStorage.setItem(COMPLETED_WEEKS_STORAGE_KEY, JSON.stringify(store));
}

function detectWeekIntent(item: RoadmapItem): WeekIntent {
  const signature = `${item.title} ${item.objective}`.toLowerCase();

  if (signature.includes("foundation") || signature.includes("refresh") || signature.includes("diagnostic")) {
    return "foundation";
  }
  if (signature.includes("guided") || signature.includes("practice") || signature.includes("exercise")) {
    return "guided-practice";
  }
  if (signature.includes("goal mapping") || signature.includes("goal map") || signature.includes("outcome")) {
    return "goal-mapping";
  }
  if (signature.includes("core technical") || signature.includes("technical skill") || signature.includes("skill drill")) {
    return "core-skills";
  }
  if (signature.includes("project sprint") || signature.includes("capstone") || signature.includes("applied project")) {
    return "project-sprint";
  }
  if (signature.includes("deployment") || signature.includes("qa") || signature.includes("polish") || signature.includes("submission")) {
    return "deployment-qa";
  }

  return "general";
}

function buildFallbackDetails(
  item: RoadmapItem,
  {
    goal,
    track,
    weeklyHours,
  }: Pick<WeeklyRoadmapProps, "goal" | "track" | "weeklyHours">,
): Omit<ResolvedRoadmapWeek, "week" | "title" | "objective" | "estimatedHours" | "evidence"> {
  const intent = detectWeekIntent(item);
  const safeTrack = normalizeText(track) || "your learning track";
  const safeGoal = normalizeText(goal) || "your learning goal";
  const safeHours = Math.max(1, Math.round(weeklyHours ?? item.estimatedHours ?? 4));

  switch (intent) {
    case "foundation":
      return {
        whatToDoThisWeek: `Refresh the core ${safeTrack.toLowerCase()} basics, run a quick diagnostic check, and identify the concepts that need revision before moving forward.`,
        tasks: [
          `Review the baseline concepts linked to ${safeGoal}.`,
          "Complete a short diagnostic checkpoint and note weak areas.",
          "Rework one basic practice task without relying on hints.",
          "Capture two priority topics to revisit next week.",
        ],
        resources: [
          "Foundation lesson notes",
          "Diagnostic checkpoint quiz",
          "Quick revision worksheet",
        ],
        successCriteria: `Use your ${safeHours} study hours to finish the diagnostic review and clearly identify the top revision gaps before the next milestone.`,
        aiTip: "Start with hands-on recall before rereading notes so you can focus only on the basics that still feel weak.",
      };
    case "guided-practice":
      return {
        whatToDoThisWeek: `Turn this concept into practice by working through guided exercises, reviewing feedback, and completing one short applied task.`,
        tasks: [
          "Watch or review the guided concept walkthrough.",
          "Complete the core exercise set from start to finish.",
          "Submit one mini task and review the feedback carefully.",
          "Retry the hardest question after correcting mistakes.",
        ],
        resources: [
          "Guided exercise pack",
          "Feedback notes from the mini task",
          "Checkpoint practice quiz",
        ],
        successCriteria: "Complete the exercise set, submit the mini task, and show cleaner reasoning or fewer repeated errors by the end of the week.",
        aiTip: "Do one full attempt before checking the solution so feedback tells you what you actually need to improve.",
      };
    case "goal-mapping":
      return {
        whatToDoThisWeek: `Connect your weekly work to ${safeGoal} by mapping current modules to the outcomes, skills, and evidence you want to build.`,
        tasks: [
          `List the top skills needed for ${safeGoal}.`,
          `Match this week's work to one concrete ${safeTrack.toLowerCase()} outcome.`,
          "Write down how each task supports the final goal.",
          "Choose one measurable checkpoint for the next week.",
        ],
        resources: [
          "Track outcomes overview",
          "Goal-to-skill mapping sheet",
          "Weekly planning template",
        ],
        successCriteria: "Finish the mapping sheet with clear links between the weekly work, the track outcome, and the next measurable checkpoint.",
        aiTip: "When motivation drops, reconnect the current task to the exact skill or role outcome it unlocks.",
      };
    case "core-skills":
      return {
        whatToDoThisWeek: `Spend most of your time on deliberate practice for the main technical skill in this milestone, then validate it with one checkpoint or build task.`,
        tasks: [
          `Practice the core ${safeTrack.toLowerCase()} skill in short focused sessions.`,
          "Complete one implementation task without skipping setup steps.",
          "Review mistakes and repeat the hardest drill once more.",
          "Finish a short checkpoint to validate understanding.",
        ],
        resources: [
          "Core skill lesson notes",
          "Hands-on practice worksheet",
          "Checkpoint challenge",
        ],
        successCriteria: `Use the full ${safeHours}-hour budget to complete the main practice task and finish the checkpoint with working output or correct reasoning.`,
        aiTip: "Prioritize repetition on one core skill instead of spreading effort across too many tools in the same week.",
      };
    case "project-sprint":
      return {
        whatToDoThisWeek: `Apply what you have learned in a compact build sprint and produce something that demonstrates real progress toward ${safeGoal}.`,
        tasks: [
          "Break the mini project into two or three small deliverables.",
          "Build the first version before polishing details.",
          "Test the output against the project brief or rubric.",
          "Write a short reflection on what still needs improvement.",
        ],
        resources: [
          "Mini project brief",
          "Submission checklist",
          "Reflection template",
        ],
        successCriteria: "Ship a working mini project or capstone slice, validate it against the brief, and document the next improvement step.",
        aiTip: "Aim for a complete small deliverable first; polish becomes more useful once the full flow is working end to end.",
      };
    case "deployment-qa":
      return {
        whatToDoThisWeek: "Polish the final output, run quality checks, and prepare a clean submission with a short reflection on what you learned.",
        tasks: [
          "Run through the QA checklist from start to finish.",
          "Fix the top issues affecting clarity or correctness.",
          "Prepare the final submission or shareable output.",
          "Write a short reflection with one improvement target.",
        ],
        resources: [
          "QA checklist",
          "Submission rubric",
          "Reflection prompt sheet",
        ],
        successCriteria: "Complete the final review, resolve the major issues, and submit work that meets the rubric with a clear reflection attached.",
        aiTip: "Use a final checklist instead of memory so your last review catches avoidable quality issues before submission.",
      };
    default:
      return {
        whatToDoThisWeek: `Use this week to make steady progress on ${item.title.toLowerCase()} by following the objective, completing the key task, and reviewing feedback before moving on.`,
        tasks: [
          "Review the weekly lesson or notes.",
          "Complete the main practice task for this milestone.",
          "Attempt a checkpoint and record what felt difficult.",
          "Review feedback and plan the next adjustment.",
        ],
        resources: [
          "Weekly lesson notes",
          "Practice worksheet",
          "Checkpoint quiz",
        ],
        successCriteria: "Complete the main task, attempt the checkpoint, and end the week with clear notes on what improved and what needs another pass.",
        aiTip: "Finish the practice task before switching to revision so your review is based on real mistakes instead of guesses.",
      };
  }
}

function resolveRoadmapItem(
  item: RoadmapItem,
  context: Pick<WeeklyRoadmapProps, "goal" | "track" | "weeklyHours">,
): ResolvedRoadmapWeek {
  const fallback = buildFallbackDetails(item, context);

  return {
    week: item.week,
    title: item.title,
    objective: item.objective,
    estimatedHours: item.estimatedHours,
    evidence: item.evidence,
    whatToDoThisWeek: fallback.whatToDoThisWeek,
    tasks: item.tasks?.length ? item.tasks : fallback.tasks,
    resources: item.resources?.length ? item.resources : fallback.resources,
    successCriteria: normalizeText(item.successCriteria) || fallback.successCriteria,
    aiTip: normalizeText(item.aiTip) || fallback.aiTip,
  };
}

export function WeeklyRoadmap({
  items,
  learnerName,
  goal,
  track,
  weeklyHours,
  className,
}: WeeklyRoadmapProps) {
  const [expandedWeek, setExpandedWeek] = useState<number | null>(null);
  const [completedWeeks, setCompletedWeeks] = useState<number[]>([]);

  const scopeKey = useMemo(
    () => createRoadmapScopeKey({ items, learnerName, goal, track, weeklyHours }),
    [goal, items, learnerName, track, weeklyHours],
  );

  const resolvedItems = useMemo(
    () => items.map((item) => resolveRoadmapItem(item, { goal, track, weeklyHours })),
    [goal, items, track, weeklyHours],
  );

  useEffect(() => {
    function syncCompletedWeeks() {
      const store = readCompletedWeeksStore();
      setCompletedWeeks(store[scopeKey] ?? []);
    }

    syncCompletedWeeks();
    window.addEventListener("storage", syncCompletedWeeks);

    return () => {
      window.removeEventListener("storage", syncCompletedWeeks);
    };
  }, [scopeKey]);

  function handleToggle(week: number) {
    setExpandedWeek((currentWeek) => (currentWeek === week ? null : week));
  }

  function handleComplete(week: number) {
    setCompletedWeeks((currentWeeks) => {
      if (currentWeeks.includes(week)) {
        return currentWeeks;
      }

      const nextWeeks = [...currentWeeks, week];
      writeCompletedWeeks(scopeKey, nextWeeks);
      return nextWeeks;
    });
  }

  if (resolvedItems.length === 0) return null;

  return (
    <AnimatedGrid className={cn("grid gap-3", className)}>
      {resolvedItems.map((item) => (
        <RoadmapWeekAccordion
          key={`${item.week}-${item.title}`}
          item={item}
          isCompleted={completedWeeks.includes(item.week)}
          isExpanded={expandedWeek === item.week}
          onComplete={handleComplete}
          onToggle={handleToggle}
        />
      ))}
    </AnimatedGrid>
  );
}
