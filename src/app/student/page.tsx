"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useMemo, useState } from "react";
import { AnimatedButton } from "@/components/motion/animated-button";
import { AnimatedCard } from "@/components/motion/animated-card";
import { AnimatedGrid } from "@/components/motion/animated-grid";
import { AnimatedLink } from "@/components/motion/animated-link";
import { AnimatedProgressBar } from "@/components/motion/animated-progress-bar";
import { PageTransition } from "@/components/motion/page-transition";
import { CountUpValue } from "@/components/shared/count-up-value";
import { APP_ROUTES } from "@/lib/constants/routes";
import { clearStoredActiveLearner, readStoredActiveLearner } from "@/lib/utils/active-learner-storage";
import type { StoredActiveLearner } from "@/types/ai";

type DashboardLearner = {
  name: string;
  goal: string;
  track: string;
  pathTitle: string;
  level: string;
  weeklyHours: number;
  progress: number;
  quizAverage: number;
  attendance: number;
  engagement: number;
  sentimentScore: number;
};

type Prediction = {
  riskScore: number;
  riskLevel: string;
  drivers: string[];
  recommendedAction: string;
};

type AssistantMessage = {
  sender: "student" | "assistant";
  text: string;
};

const FALLBACK_PREDICTION: Prediction = {
  riskScore: 32,
  riskLevel: "low",
  drivers: [],
  recommendedAction: "Keep the learner on the current path and review the first milestone after the next study session.",
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function clampNumber(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function formatExperienceLevel(value: string): string {
  const normalized = value.trim().toLowerCase();

  if (normalized === "advanced") return "Advanced";
  if (normalized === "intermediate") return "Intermediate";
  return "Beginner";
}

function getBaseQuizAverage(level: string): number {
  if (level === "advanced") return 84;
  if (level === "intermediate") return 78;
  return 72;
}

function deriveTrackFromTitle(title: string): string {
  const normalized = title.replace(/\s*adaptive path$/i, "").trim();
  return normalized || "Personalized Learning Track";
}

function progressColor(level: string) {
  if (level === "high") return "bg-rose-500";
  if (level === "medium") return "bg-amber-500";
  return "bg-emerald-500";
}

function buildDashboardLearner(activeLearner: StoredActiveLearner): DashboardLearner {
  const experienceLevel = String(activeLearner.profile.experienceLevel || "beginner").trim().toLowerCase();
  const weeklyHours = clampNumber(
    Number(activeLearner.profile.weeklyHours || activeLearner.learningPath.weeklyHours || 6),
    2,
    20,
  );
  const startingProgress = 24;
  const pathTitle = activeLearner.learningPath.title || "Personalized Adaptive Path";
  const track = activeLearner.learningPath.recommendedTrack || deriveTrackFromTitle(pathTitle);

  return {
    name: activeLearner.profile.name || activeLearner.learningPath.learnerName || "Learner",
    goal: activeLearner.profile.goal || "Build a personalized learning path",
    track,
    pathTitle,
    level: formatExperienceLevel(experienceLevel),
    weeklyHours,
    progress: startingProgress,
    quizAverage: getBaseQuizAverage(experienceLevel),
    attendance: 92,
    engagement: clampNumber(62 + weeklyHours * 3, 70, 90),
    sentimentScore: 0.15,
  };
}

function buildRoadmapActions(activeLearner: StoredActiveLearner, learner: DashboardLearner): string[] {
  const roadmap = (activeLearner.learningPath.roadmap ?? []).slice(0, 2).map((milestone) => {
    const detail = milestone.objective ? ` - ${milestone.objective}` : "";
    return `Week ${milestone.week}: ${milestone.title}${detail}`;
  });
  const recommendations = (activeLearner.learningPath.recommendations ?? []).slice(0, Math.max(0, 3 - roadmap.length));
  const combined = [...roadmap, ...recommendations];

  if (combined.length > 0) {
    return combined;
  }

  return [
    `Start the ${learner.pathTitle} and protect ${learner.weeklyHours} study hours this week.`,
    `Focus first on the ${learner.track} fundamentals before taking on stretch work.`,
    "Review progress at the end of the week and adapt the next milestone based on what felt difficult.",
  ];
}

function parsePrediction(payload: unknown): Prediction {
  if (!isRecord(payload) || !isRecord(payload.prediction)) {
    return FALLBACK_PREDICTION;
  }

  const predictionRecord = payload.prediction;
  const riskScore = clampNumber(Number(predictionRecord.riskScore ?? FALLBACK_PREDICTION.riskScore), 0, 100);
  const riskLevel =
    typeof predictionRecord.riskLevel === "string" && predictionRecord.riskLevel.trim()
      ? predictionRecord.riskLevel.trim().toLowerCase()
      : FALLBACK_PREDICTION.riskLevel;
  const drivers = Array.isArray(predictionRecord.drivers)
    ? predictionRecord.drivers.filter((item): item is string => typeof item === "string" && item.trim().length > 0)
    : [];
  const recommendedAction =
    typeof predictionRecord.recommendedAction === "string" && predictionRecord.recommendedAction.trim()
      ? predictionRecord.recommendedAction.trim()
      : FALLBACK_PREDICTION.recommendedAction;

  return {
    riskScore,
    riskLevel,
    drivers,
    recommendedAction,
  };
}

export default function StudentPage() {
  const router = useRouter();
  const [activeLearner, setActiveLearner] = useState<StoredActiveLearner | null>(null);
  const [prediction, setPrediction] = useState<Prediction | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [question, setQuestion] = useState("How should I improve my learning path this week?");
  const [messages, setMessages] = useState<AssistantMessage[]>([
    {
      sender: "assistant",
      text: "Welcome back. I can help you understand your progress, next module, and weak areas.",
    },
  ]);

  const learner = useMemo(() => (activeLearner ? buildDashboardLearner(activeLearner) : null), [activeLearner]);

  const nextActions = useMemo(() => {
    if (!activeLearner || !learner) return [];
    return buildRoadmapActions(activeLearner, learner);
  }, [activeLearner, learner]);

  function handleStartNewOnboarding() {
    clearStoredActiveLearner();
    setActiveLearner(null);
    setPrediction(null);
    router.push(APP_ROUTES.onboarding);
  }

  useEffect(() => {
    let isMounted = true;

    async function loadDashboard() {
      setIsLoading(true);

      const storedLearner = readStoredActiveLearner();
      if (!storedLearner) {
        if (isMounted) {
          setActiveLearner(null);
          setPrediction(null);
          setIsLoading(false);
        }
        return;
      }

      const dashboardLearner = buildDashboardLearner(storedLearner);

      if (isMounted) {
        setActiveLearner(storedLearner);
      }

      try {
        const riskResponse = await fetch("/api/risk-prediction", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            progress: dashboardLearner.progress,
            quizAverage: dashboardLearner.quizAverage,
            attendance: dashboardLearner.attendance,
            engagement: dashboardLearner.engagement,
            sentimentScore: dashboardLearner.sentimentScore,
          }),
        });

        const riskPayload: unknown = await riskResponse.json();

        if (isMounted) {
          setPrediction(parsePrediction(riskPayload));
        }
      } catch {
        if (isMounted) {
          setPrediction(FALLBACK_PREDICTION);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadDashboard().catch(() => {
      if (isMounted) {
        setPrediction(FALLBACK_PREDICTION);
        setIsLoading(false);
      }
    });

    return () => {
      isMounted = false;
    };
  }, []);

  async function askAssistant(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedQuestion = question.trim();
    if (!trimmedQuestion || !activeLearner || !learner) return;

    setMessages((current) => [...current, { sender: "student", text: trimmedQuestion }]);
    setQuestion("");

    const response = await fetch("/api/ai/assistant", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        role: "student",
        message: trimmedQuestion,
        context: {
          profile: activeLearner.profile,
          learningPath: activeLearner.learningPath,
          dashboard: learner,
        },
      }),
    });
    const payload = (await response.json()) as { assistant?: { answer?: string } };

    setMessages((current) => [
      ...current,
      {
        sender: "assistant",
        text: payload.assistant?.answer ?? "I could not generate a response right now.",
      },
    ]);
  }

  if (isLoading) {
    return (
      <main className="page-shell">
        <PageTransition className="content-wrap">
          <AnimatedGrid className="grid gap-4 md:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <AnimatedCard key={item} className="h-40 rounded-3xl bg-white/80 shadow-soft" />
            ))}
          </AnimatedGrid>
        </PageTransition>
      </main>
    );
  }

  if (!activeLearner || !learner) {
    return (
      <main className="page-shell">
        <PageTransition className="content-wrap">
          <header className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div>
              <Link href={APP_ROUTES.home} className="text-sm font-bold text-blue-600 hover:text-blue-700">
                {"< Back to home"}
              </Link>
              <h1 className="heading-lg mt-3">Student dashboard</h1>
              <p className="body-muted mt-2 max-w-2xl">
                A learner-facing view for progress, adaptive recommendations, risk awareness, and AI support.
              </p>
            </div>
            <AnimatedLink href={APP_ROUTES.onboarding} className="secondary-btn">
              Start onboarding
            </AnimatedLink>
          </header>

            <div className="glass-card flex min-h-[32rem] flex-col items-center justify-center p-8 text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-3xl bg-blue-100 text-2xl font-black text-blue-700">AI</span>
              <h2 className="mt-5 text-2xl font-black text-slate-950">No learner onboarding found</h2>
              <p className="body-muted mt-3 max-w-xl">
                Complete onboarding to generate a personalized path, load your student dashboard, and keep the learner profile available after refresh.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <AnimatedLink href={APP_ROUTES.onboarding} className="primary-btn">
                  Complete onboarding
                </AnimatedLink>
                <AnimatedLink href={APP_ROUTES.home} className="secondary-btn">
                  Back to home
                </AnimatedLink>
              </div>
            </div>
        </PageTransition>
      </main>
    );
  }

  return (
    <main className="page-shell">
      <PageTransition className="content-wrap">
        <header className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <Link href={APP_ROUTES.home} className="text-sm font-bold text-blue-600 hover:text-blue-700">
              {"< Back to home"}
            </Link>
            <h1 className="heading-lg mt-3">Student dashboard</h1>
            <p className="body-muted mt-2 max-w-2xl">
              A learner-facing view for progress, adaptive recommendations, risk awareness, and AI support.
            </p>
          </div>
          <div className="flex flex-col items-start gap-3 sm:items-end">
            <AnimatedLink href={APP_ROUTES.instructor} className="secondary-btn">
              Instructor view
            </AnimatedLink>
            <AnimatedButton
              type="button"
              onClick={handleStartNewOnboarding}
              className="text-sm font-bold text-blue-600 hover:text-blue-700"
            >
                Start new onboarding
            </AnimatedButton>
          </div>
        </header>

        <section className="grid gap-6 lg:grid-cols-[1fr_0.92fr]">
          <AnimatedGrid className="space-y-6">
            <AnimatedCard className="dark-card p-6">
              <p className="text-sm font-bold text-cyan-200">Active learner</p>
              <h2 className="mt-2 text-3xl font-black">{learner.name}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-300">{learner.goal}</p>
              <div className="mt-4">
                <p className="text-xs font-black uppercase tracking-[0.24em] text-cyan-200">Current path</p>
                <p className="mt-2 text-lg font-black text-white">{learner.pathTitle}</p>
                <p className="mt-1 text-sm text-slate-300">
                  {learner.level} | {learner.weeklyHours} hrs/week
                </p>
              </div>

              <div className="mt-4">
                <div className="mb-2 flex justify-between text-xs font-black uppercase tracking-[0.2em] text-slate-400">
                  <span>Path progress</span>
                  <span>{learner.progress}%</span>
                </div>
                <AnimatedProgressBar
                  className="bg-white/10"
                  indicatorClassName="bg-cyan-300"
                  value={learner.progress}
                  ariaLabel="Learner path progress"
                />
              </div>

              <AnimatedGrid className="mt-6 grid gap-3 sm:grid-cols-4">
                {[
                  { label: "Progress", value: learner.progress, suffix: "%" },
                  { label: "Quiz avg", value: learner.quizAverage, suffix: "%" },
                  { label: "Attendance", value: learner.attendance, suffix: "%" },
                  { label: "Engagement", value: learner.engagement, suffix: "%" },
                ].map((metric) => (
                  <AnimatedCard key={metric.label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-2xl font-black">
                      <CountUpValue value={metric.value} suffix={metric.suffix} />
                    </p>
                    <p className="mt-1 text-xs font-bold uppercase tracking-wide text-slate-400">{metric.label}</p>
                  </AnimatedCard>
                ))}
              </AnimatedGrid>
            </AnimatedCard>

            <AnimatedCard className="glass-card p-6">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                  <p className="section-label">Adaptive path</p>
                  <h2 className="heading-lg mt-2">Recommended next actions</h2>
                  <p className="mt-2 text-sm font-semibold text-slate-500">{learner.pathTitle}</p>
                </div>
                <span className="status-pill bg-blue-50 text-blue-700">{learner.track}</span>
              </div>

              <AnimatedGrid className="mt-5 grid gap-3">
                {nextActions.map((action, index) => (
                  <AnimatedCard key={action} className="flex items-start gap-4 rounded-3xl border border-slate-200 bg-white p-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-sm font-black text-blue-700">
                      {index + 1}
                    </span>
                    <p className="text-sm font-semibold leading-6 text-slate-700">{action}</p>
                  </AnimatedCard>
                ))}
              </AnimatedGrid>

              <div className="mt-5 rounded-3xl bg-slate-50 p-4">
                <p className="text-xs font-black uppercase tracking-wide text-slate-500">Success metric</p>
                <p className="mt-2 text-sm leading-6 text-slate-700">
                  {activeLearner.learningPath.successMetric ||
                    "Stay consistent each week and complete the next milestone on schedule."}
                </p>
              </div>
            </AnimatedCard>
          </AnimatedGrid>

          <AnimatedGrid as="aside" className="space-y-6">
            <AnimatedCard className="glass-card p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="section-label">Risk prediction</p>
                  <h2 className="mt-2 text-2xl font-black text-slate-950">
                    {(prediction?.riskLevel ?? FALLBACK_PREDICTION.riskLevel).toUpperCase()} risk
                  </h2>
                </div>
                <span
                  className={`rounded-2xl px-4 py-2 text-sm font-black text-white ${progressColor(
                    prediction?.riskLevel ?? FALLBACK_PREDICTION.riskLevel,
                  )}`}
                >
                  {prediction?.riskScore ?? FALLBACK_PREDICTION.riskScore}/100
                </span>
              </div>

              <AnimatedProgressBar
                className="mt-5"
                indicatorClassName={progressColor(prediction?.riskLevel ?? FALLBACK_PREDICTION.riskLevel)}
                value={prediction?.riskScore ?? FALLBACK_PREDICTION.riskScore}
                ariaLabel="Risk score"
              />

              <div className="mt-5 rounded-2xl bg-slate-50 p-4">
                <p className="text-xs font-black uppercase tracking-wide text-slate-500">Instructor-visible reason</p>
                <p className="mt-2 text-sm leading-6 text-slate-700">
                  {(prediction?.drivers.length ?? 0) > 0
                    ? prediction?.drivers.join(", ")
                    : "No major risk drivers detected."}
                </p>
              </div>

              <p className="mt-4 text-sm leading-6 text-slate-700">
                {prediction?.recommendedAction ?? FALLBACK_PREDICTION.recommendedAction}
              </p>
            </AnimatedCard>

            <AnimatedCard className="glass-card p-6">
              <p className="section-label">AI study assistant</p>
              <div className="mt-4 max-h-72 space-y-3 overflow-auto pr-1">
                <AnimatePresence initial={false}>
                  {messages.map((message, index) => (
                    <motion.div
                      key={`${message.sender}-${index}-${message.text}`}
                      layout
                      initial={{ opacity: 0, y: 12, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className={`rounded-3xl p-4 text-sm leading-6 ${
                        message.sender === "student" ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-700"
                      }`}
                    >
                      {message.text}
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              <form onSubmit={askAssistant} className="mt-4 flex gap-2">
                <input
                  className="input-field"
                  value={question}
                  onChange={(event) => setQuestion(event.target.value)}
                  placeholder="Ask about your path..."
                />
                <AnimatedButton type="submit" className="primary-btn shrink-0">
                  Ask
                </AnimatedButton>
              </form>
            </AnimatedCard>
          </AnimatedGrid>
        </section>
      </PageTransition>
    </main>
  );
}
