import Link from "next/link";
import { AnimatedCard } from "@/components/motion/animated-card";
import { AnimatedGrid } from "@/components/motion/animated-grid";
import { AnimatedLink } from "@/components/motion/animated-link";
import { AnimatedProgressBar } from "@/components/motion/animated-progress-bar";
import { PageTransition } from "@/components/motion/page-transition";

const navItems = [
  { label: "Onboarding", href: "/onboarding" },
  { label: "Student", href: "/student" },
  { label: "Instructor", href: "/instructor" },
  { label: "Admin", href: "/admin" },
  { label: "Demo", href: "/demo" }
];

const pillars = [
  {
    title: "Personalized learner onboarding",
    description:
      "Capture learner goals, experience level, preferred style, and time availability to generate an adaptive starting path."
  },
  {
    title: "Adaptive student dashboard",
    description:
      "Show progress, recommended next actions, risk level, micro-learning tasks, and an assistant for guidance."
  },
  {
    title: "Instructor intelligence",
    description:
      "Surface struggling concepts, at-risk learners, sentiment signals, and suggested interventions for each cohort."
  },
  {
    title: "Admin outcome analytics",
    description:
      "Track course performance, completion rates, engagement, risk distribution, and program-level decisions."
  }
];

const metrics = [
  { label: "Personalized paths", value: "1:1" },
  { label: "Risk detection", value: "Early" },
  { label: "Instructor actions", value: "Smart" },
  { label: "Demo ready APIs", value: "7" }
];

export default function HomePage() {
  return (
    <main className="page-shell">
      <PageTransition className="content-wrap">
        <nav className="mb-8 flex flex-col gap-4 rounded-3xl border border-white/70 bg-white/80 px-5 py-4 shadow-soft backdrop-blur md:flex-row md:items-center md:justify-between">
          <Link href="/" className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600 text-lg font-black text-white">
              A
            </span>
            <span>
              <span className="block text-base font-black text-slate-950">AtomPath AI</span>
              <span className="block text-xs font-semibold text-slate-500">Smart Adaptive LMS</span>
            </span>
          </Link>

          <div className="flex flex-wrap gap-2">
            {navItems.map((item) => (
              <AnimatedLink
                key={item.href}
                href={item.href}
                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-700 transition hover:border-blue-200 hover:text-blue-700"
              >
                {item.label}
              </AnimatedLink>
            ))}
          </div>
        </nav>

        <section className="grid gap-6 lg:grid-cols-[1.08fr_0.92fr] lg:items-stretch">
          <div className="glass-card p-6 sm:p-8 lg:p-10">
            <p className="section-label">Hackathon MVP for atomcamp</p>
            <h1 className="heading-xl mt-4 max-w-4xl">
              A smart LMS that adapts learning paths, detects risk, and helps instructors act early.
            </h1>
            <p className="body-muted mt-5 max-w-2xl">
              AtomPath AI connects onboarding, course progress, feedback, risk prediction, and instructor intelligence into one unified learning system. It is built as a demo-ready Next.js MVP with clean App Router pages and API routes.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <AnimatedLink href="/onboarding" className="primary-btn">
                Start learner onboarding
              </AnimatedLink>
              <AnimatedLink href="/demo" className="secondary-btn">
                View live API demo
              </AnimatedLink>
            </div>

            <AnimatedGrid className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {metrics.map((metric) => (
                <AnimatedCard key={metric.label} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-2xl font-black text-slate-950">{metric.value}</p>
                  <p className="mt-1 text-xs font-bold uppercase tracking-wide text-slate-500">{metric.label}</p>
                </AnimatedCard>
              ))}
            </AnimatedGrid>
          </div>

          <div className="dark-card overflow-hidden p-6 sm:p-8">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-bold text-cyan-200">Adaptive engine snapshot</p>
                  <h2 className="mt-2 text-2xl font-black">Learner risk and next action</h2>
                </div>
                <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-black text-emerald-200">
                  LIVE
                </span>
              </div>

              <div className="mt-6 space-y-4">
                {[
                  ["Progress", 68],
                  ["Quiz average", 74],
                  ["Engagement", 72]
                ].map(([label, value]) => (
                  <div key={label}>
                    <div className="mb-2 flex justify-between text-sm font-bold text-slate-200">
                      <span>{label}</span>
                      <span>{value}%</span>
                    </div>
                    <AnimatedProgressBar
                      className="bg-white/10"
                      indicatorClassName="bg-cyan-300"
                      value={Number(value)}
                      ariaLabel={`${label} progress`}
                    />
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-2xl border border-amber-300/20 bg-amber-300/10 p-4">
                <p className="text-xs font-black uppercase tracking-wide text-amber-200">Recommendation</p>
                <p className="mt-2 text-sm leading-6 text-slate-100">
                  Send targeted revision resources, add a short mentor check-in, and monitor the next two activities.
                </p>
              </div>
            </div>
          </div>
        </section>

        <AnimatedGrid as="section" className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar) => (
            <AnimatedCard key={pillar.title} as="article" className="metric-card">
              <h3 className="text-lg font-black text-slate-950">{pillar.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{pillar.description}</p>
            </AnimatedCard>
          ))}
        </AnimatedGrid>
      </PageTransition>
    </main>
  );
}
