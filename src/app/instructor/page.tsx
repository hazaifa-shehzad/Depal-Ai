"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatedCard } from "@/components/motion/animated-card";
import { AnimatedGrid } from "@/components/motion/animated-grid";
import { AnimatedLink } from "@/components/motion/animated-link";
import { PageTransition } from "@/components/motion/page-transition";
import { CountUpValue } from "@/components/shared/count-up-value";

type Alert = {
  severity: "high" | "medium" | "low" | string;
  title: string;
  detail: string;
  action: string;
};

type Insights = {
  cohort: string;
  summary: {
    totalLearners: number;
    activeLearners: number;
    completionRate: number;
    averageQuizScore: number;
    highRiskLearners: number;
    mediumRiskLearners: number;
  };
  alerts: Alert[];
  recommendedInterventions: string[];
  strugglingConcepts: string[];
  topPerformingSegments: string[];
};

type Learner = {
  id: string;
  name: string;
  track: string;
  progress: number;
  quizAverage: number;
  attendance: number;
  risk: string;
};

function severityClass(severity: string) {
  if (severity === "high") return "border-rose-200 bg-rose-50 text-rose-800";
  if (severity === "medium") return "border-amber-200 bg-amber-50 text-amber-800";
  return "border-emerald-200 bg-emerald-50 text-emerald-800";
}

export default function InstructorPage() {
  const [insights, setInsights] = useState<Insights | null>(null);
  const [learners, setLearners] = useState<Learner[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      setIsLoading(true);
      const [insightsResponse, learnersResponse] = await Promise.all([
        fetch("/api/ai/instructor-insights"),
        fetch("/api/learners"),
      ]);
      const insightsPayload = await insightsResponse.json();
      const learnersPayload = await learnersResponse.json();
      setInsights(insightsPayload.insights);
      setLearners(learnersPayload.learners ?? []);
      setIsLoading(false);
    }

    loadData().catch(() => setIsLoading(false));
  }, []);

  const atRiskLearners = learners.filter((learner) => learner.risk !== "low");
  const summaryMetrics = [
    { label: "Active learners", value: insights?.summary.activeLearners ?? 0 },
    { label: "Completion", value: insights?.summary.completionRate ?? 0, suffix: "%" },
    { label: "Avg quiz", value: insights?.summary.averageQuizScore ?? 0, suffix: "%" },
    { label: "High risk", value: insights?.summary.highRiskLearners ?? 0 },
    { label: "Medium risk", value: insights?.summary.mediumRiskLearners ?? 0 },
    { label: "Total learners", value: insights?.summary.totalLearners ?? 0 },
  ];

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
                <p className="text-sm font-bold text-cyan-200">{insights?.cohort}</p>
                <h2 className="mt-2 text-3xl font-black">Cohort health snapshot</h2>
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
                <p className="section-label">At-risk learners</p>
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
                            learner.risk === "high" ? "bg-rose-50 text-rose-700" : "bg-amber-50 text-amber-700"
                          }`}
                        >
                          {learner.risk}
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
    </main>
  );
}
