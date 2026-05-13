"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { InstructorSuggestionModal } from "@/components/instructor/instructor-suggestion-modal";
import { useMergedLearners } from "@/hooks/use-merged-learners";
import { AnimatedCard } from "@/components/motion/animated-card";
import { AnimatedGrid } from "@/components/motion/animated-grid";
import { AnimatedLink } from "@/components/motion/animated-link";
import { PageTransition } from "@/components/motion/page-transition";
import { CountUpValue } from "@/components/shared/count-up-value";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  createInstructorSuggestion,
  getAllInstructorSuggestions,
} from "@/features/instructor-intelligence/instructor-suggestions.service";
import type {
  CreateInstructorSuggestionInput,
  InstructorSuggestion,
} from "@/features/instructor-intelligence/instructor.types";
import { APP_CONFIG } from "@/lib/constants/app-config";
import { isFirebaseConfigured } from "@/lib/firebase";
import type { StoredCohortLearner } from "@/types/ai";

type Alert = {
  severity: "high" | "medium" | "low" | string;
  title: string;
  detail: string;
  action: string;
};

type Insights = {
  cohort: string;
  alerts: Alert[];
  recommendedInterventions: string[];
  strugglingConcepts: string[];
};

function severityClass(severity: string) {
  if (severity === "high") return "border-rose-200 bg-rose-50 text-rose-800";
  if (severity === "medium") return "border-amber-200 bg-amber-50 text-amber-800";
  return "border-emerald-200 bg-emerald-50 text-emerald-800";
}

function getCompletionRate(learners: StoredCohortLearner[]): number {
  if (!learners.length) return 0;
  return Math.round((learners.filter((learner) => learner.progress >= 70).length / learners.length) * 100);
}

function getAtRiskLearners(learners: StoredCohortLearner[]): StoredCohortLearner[] {
  return [...learners]
    .filter((learner) => learner.riskLevel !== "low" || learner.progress < 40)
    .sort((firstLearner, secondLearner) => secondLearner.riskScore - firstLearner.riskScore);
}

function getPriorityBadgeVariant(priority: InstructorSuggestion["priority"]): "info" | "warning" | "danger" {
  if (priority === "high") return "danger";
  if (priority === "medium") return "warning";
  return "info";
}

function formatSuggestionDate(isoDate: string): string {
  const parsedDate = new Date(isoDate);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Just now";
  }

  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
  }).format(parsedDate);
}

const DEFAULT_INSTRUCTOR_NAME = `${APP_CONFIG.shortName} Instructor`;

export default function InstructorPage() {
  const [insights, setInsights] = useState<Insights | null>(null);
  const [isInsightsLoading, setIsInsightsLoading] = useState(true);
  const [suggestions, setSuggestions] = useState<InstructorSuggestion[]>([]);
  const [selectedLearner, setSelectedLearner] = useState<StoredCohortLearner | null>(null);
  const [isSubmittingSuggestion, setIsSubmittingSuggestion] = useState(false);
  const {
    learners,
    totalLearners,
    avgQuiz,
    highRiskCount,
    mediumRiskCount,
    isReady,
  } = useMergedLearners();

  useEffect(() => {
    async function loadInsights() {
      setIsInsightsLoading(true);
      const insightsResponse = await fetch("/api/ai/instructor-insights");
      const insightsPayload = (await insightsResponse.json()) as { insights?: Insights };
      setInsights(insightsPayload.insights ?? null);
      setIsInsightsLoading(false);
    }

    loadInsights().catch(() => setIsInsightsLoading(false));
  }, []);

  useEffect(() => {
    if (!isFirebaseConfigured) return;

    let isMounted = true;

    async function loadSuggestions() {
      try {
        const savedSuggestions = await getAllInstructorSuggestions();
        if (isMounted) {
          setSuggestions(savedSuggestions);
        }
      } catch {
        if (isMounted) {
          setSuggestions([]);
        }
      }
    }

    loadSuggestions().catch(() => {
      if (isMounted) {
        setSuggestions([]);
      }
    });

    return () => {
      isMounted = false;
    };
  }, []);

  const atRiskLearners = useMemo(() => getAtRiskLearners(learners), [learners]);
  const completionRate = useMemo(() => getCompletionRate(learners), [learners]);
  const latestSuggestionsByLearnerId = useMemo(() => {
    const suggestionMap = new Map<string, InstructorSuggestion>();

    suggestions.forEach((suggestion) => {
      if (!suggestionMap.has(suggestion.learnerId)) {
        suggestionMap.set(suggestion.learnerId, suggestion);
      }
    });

    return suggestionMap;
  }, [suggestions]);
  const isLoading = !isReady || isInsightsLoading;
  const summaryMetrics = [
    { label: "Active learners", value: totalLearners },
    { label: "Completion", value: completionRate, suffix: "%" },
    { label: "Avg quiz", value: avgQuiz, suffix: "%" },
    { label: "High risk", value: highRiskCount },
    { label: "Medium risk", value: mediumRiskCount },
    { label: "Total learners", value: totalLearners },
  ];

  function handleOpenSuggestionModal(learner: StoredCohortLearner) {
    setSelectedLearner(learner);
  }

  function handleCloseSuggestionModal() {
    if (isSubmittingSuggestion) return;
    setSelectedLearner(null);
  }

  async function handleCreateSuggestion(input: CreateInstructorSuggestionInput) {
    setIsSubmittingSuggestion(true);

    try {
      const createdSuggestion = await createInstructorSuggestion(input);
      setSuggestions((currentSuggestions) => [createdSuggestion, ...currentSuggestions]);
      setSelectedLearner(null);
      toast.success(`Suggestion saved for ${input.learnerName}.`);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Unable to save the instructor suggestion right now.";
      toast.error(message);
    } finally {
      setIsSubmittingSuggestion(false);
    }
  }

  return (
    <main className="page-shell">
      <PageTransition className="content-wrap">
        <header className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <Link href="/" className="text-sm font-bold text-blue-600 hover:text-blue-700">
              {"< Back to home"}
            </Link>
            <h1 className="heading-lg mt-3">Instructor intelligence</h1>
            <p className="body-muted mt-2 max-w-2xl">
              Identify who is struggling, why they are struggling, and what intervention should happen next.
            </p>
            <span className="mt-3 inline-flex rounded-full bg-blue-50 px-4 py-2 text-xs font-black uppercase tracking-[0.2em] text-blue-700">
              Demo cohort + onboarded learners
            </span>
          </div>
          <AnimatedLink href="/admin" className="secondary-btn">
            Admin analytics
          </AnimatedLink>
        </header>

        {isLoading ? (
          <AnimatedGrid className="grid gap-4 md:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <AnimatedCard key={item} className="h-44 rounded-3xl bg-white/80 shadow-soft" />
            ))}
          </AnimatedGrid>
        ) : (
          <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
            <AnimatedGrid as="section" className="space-y-6">
              <AnimatedCard className="dark-card p-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm font-bold text-cyan-200">{insights?.cohort ?? "Adaptive Learning Cohort"}</p>
                    <h2 className="mt-2 text-3xl font-black">Cohort health snapshot</h2>
                  </div>
                  <span className="status-pill bg-white/10 text-cyan-100">Merged cohort</span>
                </div>
                <AnimatedGrid className="mt-6 grid gap-3 sm:grid-cols-3">
                  {summaryMetrics.map((metric) => (
                    <AnimatedCard key={metric.label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                      <p className="text-2xl font-black">
                        <CountUpValue value={metric.value} suffix={metric.suffix ?? ""} />
                      </p>
                      <p className="mt-1 text-xs font-bold uppercase tracking-wide text-slate-400">{metric.label}</p>
                    </AnimatedCard>
                  ))}
                </AnimatedGrid>
              </AnimatedCard>

              <AnimatedCard className="glass-card p-6">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="section-label">AI alerts</p>
                    <h2 className="heading-lg mt-2">Teaching interventions</h2>
                  </div>
                  <span className="status-pill bg-cyan-50 text-cyan-700">Actionable</span>
                </div>

                <AnimatedGrid className="mt-5 grid gap-4">
                  {insights?.alerts.map((alert) => (
                    <AnimatedCard key={alert.title} as="article" className={`rounded-3xl border p-5 ${severityClass(alert.severity)}`}>
                      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                        <h3 className="text-lg font-black">{alert.title}</h3>
                        <span className="rounded-full bg-white/70 px-3 py-1 text-xs font-black uppercase">{alert.severity}</span>
                      </div>
                      <p className="mt-2 text-sm leading-6 opacity-90">{alert.detail}</p>
                      <p className="mt-3 text-sm font-bold leading-6">Action: {alert.action}</p>
                    </AnimatedCard>
                  ))}
                </AnimatedGrid>
              </AnimatedCard>
            </AnimatedGrid>

            <AnimatedGrid as="aside" className="space-y-6">
              <AnimatedCard className="glass-card p-6">
                <div className="flex items-center justify-between gap-4">
                  <p className="section-label">At-risk learners</p>
                  <span className="status-pill bg-amber-50 text-amber-700">{atRiskLearners.length} flagged</span>
                </div>
                <AnimatedGrid className="mt-5 space-y-3">
                  {atRiskLearners.map((learner) => (
                    <AnimatedCard key={learner.id} className="rounded-3xl border border-slate-200 bg-white p-4">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="font-black text-slate-950">{learner.name}</h3>
                          <p className="mt-1 text-xs font-bold uppercase tracking-wide text-slate-500">{learner.track}</p>
                        </div>
                        <span
                          className={`status-pill ${
                            learner.riskLevel === "high" || learner.progress < 30
                              ? "bg-rose-50 text-rose-700"
                              : "bg-amber-50 text-amber-700"
                          }`}
                        >
                          {learner.riskLevel}
                        </span>
                      </div>
                      <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                        <div className="rounded-2xl bg-slate-50 p-3">
                          <p className="font-black text-slate-950">
                            <CountUpValue value={learner.progress} suffix="%" />
                          </p>
                          <p className="text-[10px] font-bold uppercase text-slate-500">Progress</p>
                        </div>
                        <div className="rounded-2xl bg-slate-50 p-3">
                          <p className="font-black text-slate-950">
                            <CountUpValue value={learner.quizAverage} suffix="%" />
                          </p>
                          <p className="text-[10px] font-bold uppercase text-slate-500">Quiz</p>
                        </div>
                        <div className="rounded-2xl bg-slate-50 p-3">
                          <p className="font-black text-slate-950">
                            <CountUpValue value={learner.attendance} suffix="%" />
                          </p>
                          <p className="text-[10px] font-bold uppercase text-slate-500">Attendance</p>
                        </div>
                      </div>

                      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <Button
                          type="button"
                          variant="secondary"
                          className="w-full border-blue-200 text-blue-700 hover:bg-blue-50 sm:w-auto"
                          onClick={() => handleOpenSuggestionModal(learner)}
                          disabled={!isFirebaseConfigured}
                        >
                          Add suggestion
                        </Button>
                        {latestSuggestionsByLearnerId.get(learner.id) ? (
                          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                            Latest update {formatSuggestionDate(latestSuggestionsByLearnerId.get(learner.id)?.createdAt ?? "")}
                          </p>
                        ) : null}
                      </div>

                      {latestSuggestionsByLearnerId.get(learner.id) ? (
                        <div className="mt-4 rounded-3xl border border-blue-100 bg-blue-50/70 p-4">
                          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                            <div>
                              <p className="text-xs font-black uppercase tracking-[0.18em] text-blue-700">Latest suggestion</p>
                              <p className="mt-2 text-sm font-semibold leading-6 text-slate-700">
                                {latestSuggestionsByLearnerId.get(learner.id)?.suggestion}
                              </p>
                            </div>
                            <Badge variant={getPriorityBadgeVariant(latestSuggestionsByLearnerId.get(learner.id)?.priority ?? "low")}>
                              {(latestSuggestionsByLearnerId.get(learner.id)?.priority ?? "low").toUpperCase()} priority
                            </Badge>
                          </div>
                          <div className="mt-3 flex flex-wrap gap-2 text-xs font-bold text-slate-500">
                            <span>{latestSuggestionsByLearnerId.get(learner.id)?.actionType}</span>
                            <span>•</span>
                            <span>{latestSuggestionsByLearnerId.get(learner.id)?.instructorName}</span>
                            <span>•</span>
                            <span>Status: pending</span>
                          </div>
                        </div>
                      ) : null}
                    </AnimatedCard>
                  ))}
                </AnimatedGrid>
              </AnimatedCard>

              <AnimatedCard className="glass-card p-6">
                <p className="section-label">Concept intelligence</p>
                <h2 className="mt-2 text-xl font-black text-slate-950">Struggling concepts</h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {insights?.strugglingConcepts.map((concept) => (
                    <span key={concept} className="rounded-full bg-slate-100 px-4 py-2 text-sm font-bold text-slate-700">
                      {concept}
                    </span>
                  ))}
                </div>

                <h2 className="mt-6 text-xl font-black text-slate-950">Recommended interventions</h2>
                <ul className="mt-3 space-y-3">
                  {insights?.recommendedInterventions.map((intervention) => (
                    <li key={intervention} className="rounded-2xl bg-blue-50 p-4 text-sm font-semibold leading-6 text-blue-900">
                      {intervention}
                    </li>
                  ))}
                </ul>
              </AnimatedCard>
            </AnimatedGrid>
          </div>
        )}
      </PageTransition>

      <InstructorSuggestionModal
        learner={selectedLearner}
        instructorName={DEFAULT_INSTRUCTOR_NAME}
        isSaving={isSubmittingSuggestion}
        open={Boolean(selectedLearner)}
        onClose={handleCloseSuggestionModal}
        onSubmit={handleCreateSuggestion}
      />
    </main>
  );
}
