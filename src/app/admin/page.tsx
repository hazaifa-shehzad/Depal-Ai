"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useMergedLearners } from "@/hooks/use-merged-learners";
import { AnimatedCard } from "@/components/motion/animated-card";
import { AnimatedGrid } from "@/components/motion/animated-grid";
import { AnimatedLink } from "@/components/motion/animated-link";
import { AnimatedProgressBar } from "@/components/motion/animated-progress-bar";
import { PageTransition } from "@/components/motion/page-transition";
import { CountUpValue } from "@/components/shared/count-up-value";
import type { StoredCohortLearner } from "@/types/ai";

type Course = {
  id: string;
  title: string;
  category: string;
  durationWeeks: number;
  enrolled: number;
  completionRate: number;
};

type SentimentSummary = {
  positive: number;
  neutral: number;
  negative: number;
  trend: string;
};

type DynamicCourse = Course;

function normalizeTrackKey(value: string): string {
  return value.trim().toLowerCase();
}

function roundAverage(values: number[]): number {
  if (!values.length) return 0;
  return Math.round(values.reduce((total, value) => total + value, 0) / values.length);
}

function inferCategoryFromTrack(track: string): string {
  if (/data|analytics|analyst/i.test(track)) return "Data";
  if (/machine learning|ml|ai/i.test(track)) return "AI";
  if (/web|stack|engineering/i.test(track)) return "Engineering";
  if (/cloud|devops/i.test(track)) return "Cloud";
  if (/product/i.test(track)) return "Product";
  return "Adaptive";
}

function buildDynamicCourses(courses: Course[], learners: StoredCohortLearner[]): DynamicCourse[] {
  const groupedLearners = new Map<string, StoredCohortLearner[]>();

  learners.forEach((learner) => {
    const key = normalizeTrackKey(learner.track);
    const currentGroup = groupedLearners.get(key) ?? [];
    currentGroup.push(learner);
    groupedLearners.set(key, currentGroup);
  });

  const mergedCourses = courses.map((course) => {
    const key = normalizeTrackKey(course.title);
    const matchedLearners = groupedLearners.get(key) ?? [];
    groupedLearners.delete(key);

    if (!matchedLearners.length) {
      return course;
    }

    const enrolled = course.enrolled + matchedLearners.length;
    const learnerCompletionRate = roundAverage(matchedLearners.map((learner) => learner.progress));
    const completionRate = Math.round(
      (course.completionRate * course.enrolled + learnerCompletionRate * matchedLearners.length) / enrolled,
    );

    return {
      ...course,
      enrolled,
      completionRate,
    };
  });

  groupedLearners.forEach((trackLearners, trackKey) => {
    const track = trackLearners[0]?.track || "Personalized Learning Track";
    mergedCourses.push({
      id: `dynamic-${trackKey.replace(/[^a-z0-9]+/g, "-")}`,
      title: track,
      category: inferCategoryFromTrack(track),
      durationWeeks: roundAverage(
        trackLearners.map((learner) => learner.learningPath.durationWeeks ?? 6).filter((value) => Number.isFinite(value)),
      ),
      enrolled: trackLearners.length,
      completionRate: roundAverage(trackLearners.map((learner) => learner.progress)),
    });
  });

  return mergedCourses;
}

export default function AdminPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [sentiment, setSentiment] = useState<SentimentSummary | null>(null);
  const [isApiLoading, setIsApiLoading] = useState(true);
  const {
    learners,
    totalLearners,
    avgProgress,
    avgEngagement,
    highRiskCount,
    isReady,
  } = useMergedLearners();

  useEffect(() => {
    async function loadAdminData() {
      setIsApiLoading(true);
      const [coursesResponse, sentimentResponse] = await Promise.all([
        fetch("/api/courses"),
        fetch("/api/ai/sentiment"),
      ]);

      const coursesPayload = (await coursesResponse.json()) as { courses?: Course[] };
      const sentimentPayload = (await sentimentResponse.json()) as { summary?: SentimentSummary };

      setCourses(coursesPayload.courses ?? []);
      setSentiment(sentimentPayload.summary ?? null);
      setIsApiLoading(false);
    }

    loadAdminData().catch(() => setIsApiLoading(false));
  }, []);

  const courseRows = useMemo(() => buildDynamicCourses(courses, learners), [courses, learners]);
  const metricCards = [
    { label: "Total learners", value: totalLearners, helper: "Across active programs" },
    { label: "Avg progress", value: avgProgress, helper: "Learning completion", suffix: "%" },
    { label: "Engagement", value: avgEngagement, helper: "Platform activity", suffix: "%" },
    { label: "High risk", value: highRiskCount, helper: "Needs intervention" },
  ];
  const isLoading = !isReady || isApiLoading;

  return (
    <main className="page-shell">
      <PageTransition className="content-wrap">
        <header className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <Link href="/" className="text-sm font-bold text-blue-600 hover:text-blue-700">
              {"< Back to home"}
            </Link>
            <h1 className="heading-lg mt-3">Admin analytics</h1>
            <p className="body-muted mt-2 max-w-2xl">
              Monitor learning outcomes, course health, risk distribution, feedback sentiment, and operational decisions at scale.
            </p>
            <span className="mt-3 inline-flex rounded-full bg-blue-50 px-4 py-2 text-xs font-black uppercase tracking-[0.2em] text-blue-700">
              Demo cohort + onboarded learners
            </span>
          </div>
          <AnimatedLink href="/demo" className="secondary-btn">
            API demo
          </AnimatedLink>
        </header>

        {isLoading ? (
          <AnimatedGrid className="grid gap-4 md:grid-cols-4">
            {[1, 2, 3, 4].map((item) => (
              <AnimatedCard key={item} className="h-36 rounded-3xl bg-white/80 shadow-soft" />
            ))}
          </AnimatedGrid>
        ) : (
          <div className="space-y-6">
            <AnimatedGrid as="section" className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {metricCards.map((metric) => (
                <AnimatedCard key={metric.label} as="article" className="metric-card">
                  <p className="text-sm font-bold text-slate-500">{metric.label}</p>
                  <p className="mt-2 text-4xl font-black text-slate-950">
                    <CountUpValue value={metric.value} suffix={metric.suffix ?? ""} />
                  </p>
                  <p className="mt-2 text-sm text-slate-500">{metric.helper}</p>
                </AnimatedCard>
              ))}
            </AnimatedGrid>

            <section className="grid gap-6 lg:grid-cols-[1fr_0.85fr]">
              <AnimatedCard className="glass-card p-6">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <div>
                    <p className="section-label">Program performance</p>
                    <h2 className="heading-lg mt-2">Course health</h2>
                  </div>
                  <span className="status-pill bg-blue-50 text-blue-700">Mock data connected</span>
                </div>

                <AnimatedGrid className="mt-6 overflow-hidden rounded-3xl border border-slate-200">
                  <div className="grid grid-cols-12 bg-slate-50 px-4 py-3 text-xs font-black uppercase tracking-wide text-slate-500">
                    <span className="col-span-5">Course</span>
                    <span className="col-span-2">Category</span>
                    <span className="col-span-2">Learners</span>
                    <span className="col-span-3">Completion</span>
                  </div>
                  {courseRows.map((course) => (
                    <AnimatedCard key={course.id} className="grid grid-cols-12 items-center border-t border-slate-200 px-4 py-4 text-sm">
                      <div className="col-span-5">
                        <p className="font-black text-slate-950">{course.title}</p>
                        <p className="mt-1 text-xs font-semibold text-slate-500">{course.durationWeeks} weeks</p>
                      </div>
                      <span className="col-span-2 font-semibold text-slate-600">{course.category}</span>
                      <span className="col-span-2 font-semibold text-slate-600">
                        <CountUpValue value={course.enrolled} />
                      </span>
                      <div className="col-span-3">
                        <div className="mb-1 flex justify-between text-xs font-bold text-slate-500">
                          <span>Rate</span>
                          <span>{course.completionRate}%</span>
                        </div>
                        <AnimatedProgressBar
                          value={course.completionRate}
                          indicatorClassName="bg-blue-600"
                          ariaLabel={`${course.title} completion rate`}
                        />
                      </div>
                    </AnimatedCard>
                  ))}
                </AnimatedGrid>
              </AnimatedCard>

              <AnimatedGrid as="aside" className="space-y-6">
                <AnimatedCard className="dark-card p-6">
                  <p className="text-sm font-bold text-cyan-200">Feedback sentiment</p>
                  <h2 className="mt-2 text-2xl font-black">Learner voice</h2>
                  <AnimatedGrid className="mt-5 space-y-4">
                    {[
                      ["Positive", sentiment?.positive ?? 0],
                      ["Neutral", sentiment?.neutral ?? 0],
                      ["Negative", sentiment?.negative ?? 0],
                    ].map(([label, value]) => (
                      <AnimatedCard key={String(label)}>
                        <div className="mb-2 flex justify-between text-sm font-bold text-slate-200">
                          <span>{label}</span>
                          <span>{value}%</span>
                        </div>
                        <AnimatedProgressBar
                          className="bg-white/10"
                          indicatorClassName="bg-cyan-300"
                          value={Number(value)}
                          ariaLabel={`${String(label)} sentiment`}
                        />
                      </AnimatedCard>
                    ))}
                  </AnimatedGrid>
                  <p className="mt-5 text-sm leading-6 text-slate-300">{sentiment?.trend}</p>
                </AnimatedCard>

                <AnimatedCard className="glass-card p-6">
                  <p className="section-label">Admin decisions</p>
                  <AnimatedGrid as="section" className="mt-4 space-y-3">
                    {[
                      "Prioritize instructor support for courses with high negative feedback.",
                      "Compare completion rate by course category before expanding programs.",
                      "Track risk score movement weekly to validate intervention quality.",
                    ].map((decision) => (
                      <AnimatedCard
                        key={decision}
                        as="article"
                        className="rounded-2xl bg-slate-50 p-4 text-sm font-semibold leading-6 text-slate-700"
                      >
                        {decision}
                      </AnimatedCard>
                    ))}
                  </AnimatedGrid>
                </AnimatedCard>
              </AnimatedGrid>
            </section>
          </div>
        )}
      </PageTransition>
    </main>
  );
}
