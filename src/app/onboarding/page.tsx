"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FormEvent, useState } from "react";
import { AnimatedButton } from "@/components/motion/animated-button";
import { AnimatedCard } from "@/components/motion/animated-card";
import { AnimatedGrid } from "@/components/motion/animated-grid";
import { AnimatedLink } from "@/components/motion/animated-link";
import { PageTransition } from "@/components/motion/page-transition";
import { APP_ROUTES } from "@/lib/constants/routes";
import {
  createStoredActiveLearner,
  normalizeGeneratedLearningPath,
  writeStoredActiveLearner,
} from "@/lib/utils/active-learner-storage";
import type { AdaptivePathApiResponse, ExperienceLevel, PreferredLearningStyle } from "@/types/ai";

type OnboardingFormState = {
  name: string;
  goal: string;
  experience: ExperienceLevel;
  weeklyHours: string;
  preferredStyle: PreferredLearningStyle;
};

const initialForm: OnboardingFormState = {
  name: "",
  goal: "",
  experience: "beginner",
  weeklyHours: "6",
  preferredStyle: "hands-on",
};

export default function OnboardingPage() {
  const [form, setForm] = useState(initialForm);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AdaptivePathApiResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(APP_ROUTES.api.learningPath, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          weeklyHours: Number(form.weeklyHours),
        }),
      });

      const payload: unknown = await response.json();

      if (!response.ok) {
        const message =
          typeof payload === "object" && payload !== null && "message" in payload && typeof payload.message === "string"
            ? payload.message
            : "Unable to generate learning path.";
        throw new Error(message);
      }

      const activeLearner = createStoredActiveLearner(
        {
          name: form.name,
          goal: form.goal,
          experienceLevel: form.experience,
          weeklyHours: Number(form.weeklyHours),
          preferredLearningStyle: form.preferredStyle,
        },
        payload,
      );
      const generatedPath = normalizeGeneratedLearningPath(payload, activeLearner.profile);

      writeStoredActiveLearner(activeLearner);
      setResult(generatedPath);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Something went wrong.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="page-shell">
      <PageTransition className="content-wrap">
        <header className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <Link href={APP_ROUTES.home} className="text-sm font-bold text-blue-600 hover:text-blue-700">
              {"< Back to home"}
            </Link>
            <h1 className="heading-lg mt-3">Learner onboarding</h1>
            <p className="body-muted mt-2 max-w-2xl">
              Capture the learner profile and generate a personalized path that connects goals, skill level, weekly availability, and learning style.
            </p>
          </div>
          <AnimatedLink href={APP_ROUTES.student} className="secondary-btn">
            Open student dashboard
          </AnimatedLink>
        </header>

        <section className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <form onSubmit={handleSubmit} className="glass-card p-5 sm:p-6">
            <div className="grid gap-4">
              <label className="grid gap-2 text-sm font-bold text-slate-700">
                Learner name
                <input
                  className="input-field"
                  value={form.name}
                  onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
                  placeholder="Enter learner name"
                />
              </label>

              <label className="grid gap-2 text-sm font-bold text-slate-700">
                Learning goal
                <textarea
                  className="input-field min-h-28 resize-none"
                  value={form.goal}
                  onChange={(event) => setForm((current) => ({ ...current, goal: event.target.value }))}
                  placeholder="Example: I want to become a data analyst"
                />
              </label>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-2 text-sm font-bold text-slate-700">
                  Experience level
                  <select
                    className="select-field"
                    value={form.experience}
                    onChange={(event) =>
                      setForm((current) => ({ ...current, experience: event.target.value as ExperienceLevel }))
                    }
                  >
                    <option value="beginner">Beginner</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="advanced">Advanced</option>
                  </select>
                </label>

                <label className="grid gap-2 text-sm font-bold text-slate-700">
                  Weekly hours
                  <input
                    className="input-field"
                    type="number"
                    min="2"
                    max="20"
                    value={form.weeklyHours}
                    onChange={(event) => setForm((current) => ({ ...current, weeklyHours: event.target.value }))}
                  />
                </label>
              </div>

              <label className="grid gap-2 text-sm font-bold text-slate-700">
                Preferred learning style
                <select
                  className="select-field"
                  value={form.preferredStyle}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, preferredStyle: event.target.value as PreferredLearningStyle }))
                  }
                >
                  <option value="balanced">Balanced</option>
                  <option value="hands-on">Hands-on</option>
                  <option value="video-first">Video-first</option>
                </select>
              </label>

              {error ? (
                <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm font-semibold text-rose-700">
                  {error}
                </div>
              ) : null}

              <AnimatedButton type="submit" className="primary-btn w-full" disabled={isLoading}>
                {isLoading ? "Generating path..." : "Generate adaptive path"}
              </AnimatedButton>
            </div>
          </form>

          <div className="glass-card min-h-[34rem] p-5 sm:p-6">
            {isLoading ? (
              <div className="flex h-full min-h-[30rem] flex-col justify-center rounded-3xl border border-dashed border-blue-200 bg-blue-50/70 p-8">
                <div className="mx-auto flex max-w-md flex-col items-center text-center">
                  <motion.div
                    className="flex h-16 w-16 items-center justify-center rounded-3xl bg-blue-100 text-2xl font-black text-blue-700"
                    animate={{ opacity: [0.72, 1, 0.72], scale: [0.98, 1, 0.98] }}
                    transition={{ duration: 1.2, ease: "easeInOut", repeat: Number.POSITIVE_INFINITY }}
                  >
                    AI
                  </motion.div>
                  <h2 className="mt-5 text-2xl font-black text-slate-950">Generating your adaptive path</h2>
                  <p className="body-muted mt-3">
                    Building weekly milestones, recommendations, and a success metric based on the learner profile.
                  </p>
                </div>

                <AnimatedGrid className="mt-8 grid gap-3">
                  {[1, 2, 3].map((item) => (
                    <AnimatedCard key={item} className="rounded-3xl border border-blue-100 bg-white/85 p-4">
                      <div className="h-3 w-24 rounded-full bg-blue-100" />
                      <div className="mt-4 h-5 w-3/5 rounded-full bg-slate-100" />
                      <div className="mt-3 h-3 w-full rounded-full bg-slate-100" />
                      <div className="mt-2 h-3 w-4/5 rounded-full bg-slate-100" />
                    </AnimatedCard>
                  ))}
                </AnimatedGrid>
              </div>
            ) : result ? (
              <div>
                <div className="flex flex-col justify-between gap-4 rounded-3xl bg-slate-950 p-5 text-white sm:flex-row sm:items-start">
                  <div>
                    <p className="text-xs font-black uppercase tracking-[0.24em] text-cyan-200">Generated path</p>
                    <h2 className="mt-3 text-2xl font-black">{result.path.title}</h2>
                    <p className="mt-2 text-sm leading-6 text-slate-300">
                      {result.learner.name} | {result.path.durationWeeks} weeks | {result.learner.weeklyHours} hrs/week
                    </p>
                  </div>
                  <span className="rounded-full bg-blue-500 px-4 py-2 text-xs font-black text-white">{result.path.track}</span>
                </div>

                <AnimatedGrid className="mt-5 grid gap-3">
                  {result.path.milestones.map((milestone) => (
                    <AnimatedCard
                      key={`${milestone.week}-${milestone.title}`}
                      as="article"
                      className="rounded-3xl border border-slate-200 bg-white p-4"
                    >
                      <div className="flex items-start gap-4">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-sm font-black text-blue-700">
                          W{milestone.week}
                        </span>
                        <div>
                          <h3 className="font-black text-slate-950">{milestone.title}</h3>
                          <p className="mt-1 text-sm leading-6 text-slate-600">{milestone.objective}</p>
                          <p className="mt-2 text-xs font-bold uppercase tracking-wide text-slate-500">
                            {milestone.estimatedHours} hrs | Evidence: {milestone.evidence}
                          </p>
                        </div>
                      </div>
                    </AnimatedCard>
                  ))}
                </AnimatedGrid>

                <div className="mt-5 rounded-3xl border border-emerald-200 bg-emerald-50 p-5">
                  <h3 className="text-sm font-black uppercase tracking-wide text-emerald-800">Success metric</h3>
                  <p className="mt-2 text-sm leading-6 text-emerald-900">{result.path.successMetric}</p>
                </div>
              </div>
            ) : (
              <div className="flex h-full min-h-[30rem] flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-3xl bg-blue-100 text-2xl font-black text-blue-700">AI</span>
                <h2 className="mt-5 text-2xl font-black text-slate-950">Adaptive path preview</h2>
                <p className="body-muted mt-3 max-w-md">
                  Submit the onboarding form to generate a structured learning path with weekly milestones, checkpoints, and personalized recommendations.
                </p>
              </div>
            )}
          </div>
        </section>
      </PageTransition>
    </main>
  );
}
