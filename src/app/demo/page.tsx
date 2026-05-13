"use client";

import Link from "next/link";
import { useState } from "react";
import { ApiResponseCard } from "@/components/demo/api-response-card";
import { DemoResponseContent, type DemoEndpoint } from "@/components/demo/response-renderers";
import { AnimatedButton } from "@/components/motion/animated-button";
import { AnimatedGrid } from "@/components/motion/animated-grid";
import { PageTransition } from "@/components/motion/page-transition";

interface DemoCall {
  title: string;
  endpoint: DemoEndpoint;
  method: "GET" | "POST";
  body?: Record<string, unknown>;
}

interface DemoResult {
  id: string;
  title: string;
  endpoint: DemoEndpoint;
  method: DemoCall["method"];
  status: number;
  ok: boolean;
  payload: unknown;
}

const demoCalls: DemoCall[] = [
  {
    title: "Generate learning path",
    endpoint: "/api/ai/learning-path",
    method: "POST",
    body: {
      name: "Hackathon Learner",
      goal: "Learn full stack web development and build a portfolio project",
      experience: "intermediate",
      weeklyHours: 8,
      preferredStyle: "hands-on",
    },
  },
  {
    title: "Analyze risk",
    endpoint: "/api/risk-prediction",
    method: "POST",
    body: {
      progress: 42,
      quizAverage: 55,
      attendance: 62,
      engagement: 48,
      sentimentScore: -0.35,
    },
  },
  {
    title: "Instructor insights",
    endpoint: "/api/ai/instructor-insights",
    method: "GET",
  },
  {
    title: "Sentiment analysis",
    endpoint: "/api/ai/sentiment",
    method: "POST",
    body: {
      text: "I am confused and stuck on SQL joins, but the instructor examples were helpful.",
    },
  },
  {
    title: "Assistant response",
    endpoint: "/api/ai/assistant",
    method: "POST",
    body: {
      role: "instructor",
      message: "Which learners are struggling and what should I do next?",
    },
  },
  {
    title: "Learners list",
    endpoint: "/api/learners",
    method: "GET",
  },
  {
    title: "Courses list",
    endpoint: "/api/courses",
    method: "GET",
  },
];

export default function DemoPage() {
  const [results, setResults] = useState<DemoResult[]>([]);
  const [activeEndpoint, setActiveEndpoint] = useState<DemoEndpoint | null>(null);

  async function runDemo(call: DemoCall) {
    setActiveEndpoint(call.endpoint);

    const response = await fetch(call.endpoint, {
      method: call.method,
      headers: call.method === "POST" ? { "Content-Type": "application/json" } : undefined,
      body: call.method === "POST" ? JSON.stringify(call.body) : undefined,
    });

    const payload: unknown = await response.json();
    const result: DemoResult = {
      id: `${call.endpoint}-${Date.now()}`,
      title: call.title,
      endpoint: call.endpoint,
      method: call.method,
      status: response.status,
      ok: response.ok,
      payload,
    };

    setResults((current) => [result, ...current.slice(0, 5)]);
    setActiveEndpoint(null);
  }

  async function runAll() {
    setResults([]);
    for (const call of demoCalls) {
      await runDemo(call);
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
            <h1 className="heading-lg mt-3">Demo console</h1>
            <p className="body-muted mt-2 max-w-2xl">
              Run the core API routes from one screen to present the hackathon flow clearly without opening Postman.
            </p>
          </div>
          <AnimatedButton onClick={runAll} className="primary-btn">
            Run complete demo
          </AnimatedButton>
        </header>

        <section className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="glass-card p-6">
            <p className="section-label">Available routes</p>
            <AnimatedGrid className="mt-5 grid gap-3">
              {demoCalls.map((call) => (
                <AnimatedButton
                  key={call.endpoint + call.title}
                  onClick={() => runDemo(call)}
                  className="rounded-3xl border border-slate-200 bg-white p-4 text-left transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-soft"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h2 className="font-black text-slate-950">{call.title}</h2>
                      <p className="mt-1 font-mono text-xs font-semibold text-slate-500">
                        {call.method} {call.endpoint}
                      </p>
                    </div>
                    <span className="status-pill bg-blue-50 text-blue-700">
                      {activeEndpoint === call.endpoint ? "Running" : "Run"}
                    </span>
                  </div>
                </AnimatedButton>
              ))}
            </AnimatedGrid>
          </div>

          <div className="dark-card p-6">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <p className="text-sm font-bold text-cyan-200">API output</p>
                <h2 className="mt-2 text-2xl font-black">Latest responses</h2>
              </div>
              <span className="rounded-full bg-white/10 px-4 py-2 text-xs font-black text-slate-200">{results.length} results</span>
            </div>

            <AnimatedGrid className="mt-5 space-y-4" staggerChildren={0.06}>
              {results.length ? (
                results.map((result) => (
                  <ApiResponseCard
                    key={result.id}
                    title={result.title}
                    endpoint={result.endpoint}
                    method={result.method}
                    status={result.status}
                    ok={result.ok}
                    payload={result.payload}
                  >
                    <DemoResponseContent endpoint={result.endpoint} payload={result.payload} />
                  </ApiResponseCard>
                ))
              ) : (
                <div className="flex min-h-[28rem] flex-col items-center justify-center rounded-3xl border border-dashed border-white/15 bg-white/5 p-8 text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-3xl bg-cyan-300 text-xl font-black text-slate-950">
                    API
                  </span>
                  <h2 className="mt-5 text-2xl font-black">No route executed yet</h2>
                  <p className="mt-3 max-w-md text-sm leading-6 text-slate-300">
                    Click any route on the left or run the complete demo to show the complete adaptive LMS workflow.
                  </p>
                  </div>
              )}
            </AnimatedGrid>
          </div>
        </section>
      </PageTransition>
    </main>
  );
}
