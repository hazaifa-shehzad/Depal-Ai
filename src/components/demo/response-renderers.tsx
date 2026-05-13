import { Badge } from "@/components/ui/badge";
import { formatNumber } from "@/lib/utils";
import { normalizeGeneratedLearningPath } from "@/lib/utils/active-learner-storage";
import type { ActiveLearnerProfile } from "@/types/ai";

export type DemoEndpoint =
  | "/api/ai/learning-path"
  | "/api/risk-prediction"
  | "/api/ai/instructor-insights"
  | "/api/ai/sentiment"
  | "/api/ai/assistant"
  | "/api/learners"
  | "/api/courses";

interface DemoResponseContentProps {
  endpoint: DemoEndpoint;
  payload: unknown;
}

type RiskBadgeVariant = "success" | "warning" | "danger";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function getString(value: unknown, fallback: string): string {
  return typeof value === "string" && value.trim() ? value.trim() : fallback;
}

function getNumber(value: unknown, fallback: number): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function getStringArray(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string" && item.trim().length > 0) : [];
}

function getRecordArray(value: unknown): Record<string, unknown>[] {
  return Array.isArray(value) ? value.filter((item): item is Record<string, unknown> => isRecord(item)) : [];
}

function titleCase(value: string): string {
  if (!value.trim()) return "Unknown";
  return value
    .split(/[\s-]+/)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function getRiskVariant(level: string): RiskBadgeVariant {
  if (level === "high") return "danger";
  if (level === "medium") return "warning";
  return "success";
}

function getRiskTone(level: string): string {
  if (level === "high") return "border-rose-200 bg-rose-50 text-rose-900";
  if (level === "medium") return "border-amber-200 bg-amber-50 text-amber-900";
  return "border-emerald-200 bg-emerald-50 text-emerald-900";
}

function getSentimentVariant(label: string): "success" | "warning" | "danger" | "info" {
  if (label === "positive") return "success";
  if (label === "negative") return "danger";
  if (label === "neutral") return "warning";
  return "info";
}

function getLearningPathFallbackProfile(payload: unknown): ActiveLearnerProfile {
  const root = isRecord(payload) ? payload : {};
  const learner = isRecord(root.learner) ? root.learner : {};

  return {
    name: getString(learner.name, "Learner"),
    goal: getString(learner.goal, "Build a personalized learning path"),
    experienceLevel: getString(learner.experience, "beginner"),
    weeklyHours: getNumber(learner.weeklyHours, 6),
    preferredLearningStyle: getString(learner.preferredStyle, "balanced"),
  };
}

function getErrorMessage(payload: unknown): string | null {
  if (!isRecord(payload)) return null;
  if (payload.success === false) {
    return getString(payload.message, "The request did not complete successfully.");
  }
  return null;
}

function EmptySummary({ title, detail }: { title: string; detail: string }) {
  return (
    <div className="rounded-3xl border border-dashed border-white/15 bg-white/5 p-6 text-sm leading-6 text-slate-300">
      <p className="text-base font-black text-white">{title}</p>
      <p className="mt-2">{detail}</p>
    </div>
  );
}

function ErrorSummary({ message }: { message: string }) {
  return (
    <div className="rounded-3xl border border-rose-300/20 bg-rose-400/10 p-5">
      <div className="flex items-center gap-3">
        <Badge variant="danger">API Error</Badge>
        <p className="text-sm font-black text-rose-100">The route returned an error response.</p>
      </div>
      <p className="mt-3 text-sm leading-6 text-rose-50">{message}</p>
    </div>
  );
}

export function LearningPathResponse({ payload }: { payload: unknown }) {
  const normalized = normalizeGeneratedLearningPath(payload, getLearningPathFallbackProfile(payload));
  const milestones = normalized.path.milestones;
  const recommendations = normalized.path.recommendations;

  return (
    <div className="space-y-5">
      <div className="rounded-3xl bg-white p-5 text-slate-900">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.24em] text-blue-600">Generated Learning Path</p>
            <h3 className="mt-3 text-2xl font-black">{normalized.path.title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Personalized for {normalized.learner.name} and aligned to the goal: {normalized.learner.goal}
            </p>
          </div>
          <Badge variant="info" className="self-start">
            {normalized.path.track}
          </Badge>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-xs font-black uppercase tracking-wide text-slate-500">Learner</p>
            <p className="mt-2 text-lg font-black text-slate-950">{normalized.learner.name}</p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-xs font-black uppercase tracking-wide text-slate-500">Duration</p>
            <p className="mt-2 text-lg font-black text-slate-950">{normalized.path.durationWeeks} weeks</p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-xs font-black uppercase tracking-wide text-slate-500">Weekly Hours</p>
            <p className="mt-2 text-lg font-black text-slate-950">{normalized.learner.weeklyHours} hrs/week</p>
          </div>
        </div>
      </div>

      <div className="rounded-3xl bg-white p-5 text-slate-900">
        <div className="flex items-center justify-between gap-3">
          <h4 className="text-lg font-black">Weekly roadmap</h4>
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">{milestones.length} milestones</span>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {milestones.map((milestone) => (
            <article key={`${milestone.week}-${milestone.title}`} className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-blue-600 text-sm font-black text-white">
                  W{milestone.week}
                </span>
                <div>
                  <h5 className="font-black text-slate-950">{milestone.title}</h5>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{milestone.objective}</p>
                  <p className="mt-3 text-xs font-bold uppercase tracking-wide text-slate-500">
                    {milestone.estimatedHours} hrs | {milestone.evidence}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="rounded-3xl bg-white p-5 text-slate-900">
          <h4 className="text-lg font-black">Recommendations</h4>
          <ul className="mt-4 space-y-3">
            {recommendations.map((recommendation) => (
              <li key={recommendation} className="rounded-2xl bg-slate-50 p-4 text-sm font-semibold leading-6 text-slate-700">
                {recommendation}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl border border-emerald-300/40 bg-emerald-50 p-5 text-emerald-950">
          <p className="text-xs font-black uppercase tracking-[0.24em] text-emerald-700">Success Metric</p>
          <p className="mt-3 text-base font-semibold leading-7">{normalized.path.successMetric}</p>
        </div>
      </div>
    </div>
  );
}

export function RiskPredictionResponse({ payload }: { payload: unknown }) {
  const root = isRecord(payload) ? payload : {};
  const prediction = isRecord(root.prediction) ? root.prediction : {};
  const riskLevel = getString(prediction.riskLevel, "low").toLowerCase();
  const riskScore = getNumber(prediction.riskScore, 0);
  const drivers = getStringArray(prediction.drivers);
  const recommendedAction = getString(
    prediction.recommendedAction,
    "Monitor the learner and follow up with a targeted recovery plan if risk rises.",
  );

  return (
    <div className="space-y-4 rounded-3xl bg-white p-5 text-slate-900">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.24em] text-blue-600">Risk prediction</p>
          <h3 className="mt-3 text-2xl font-black text-slate-950">{titleCase(riskLevel)} risk learner</h3>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant={getRiskVariant(riskLevel)}>{titleCase(riskLevel)}</Badge>
          <div className={`rounded-2xl border px-4 py-3 ${getRiskTone(riskLevel)}`}>
            <p className="text-xs font-black uppercase tracking-wide">Risk score</p>
            <p className="mt-1 text-xl font-black">{riskScore}/100</p>
          </div>
        </div>
      </div>

      <div className="rounded-2xl bg-slate-50 p-4">
        <p className="text-xs font-black uppercase tracking-wide text-slate-500">Main reasons</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {(drivers.length ? drivers : ["No major risk drivers detected."]).map((reason) => (
            <span key={reason} className="rounded-full bg-white px-3 py-2 text-sm font-semibold text-slate-700 ring-1 ring-slate-200">
              {reason}
            </span>
          ))}
        </div>
      </div>

      <div className={`rounded-2xl border p-4 ${getRiskTone(riskLevel)}`}>
        <p className="text-xs font-black uppercase tracking-wide">Suggested instructor action</p>
        <p className="mt-2 text-sm font-semibold leading-6">{recommendedAction}</p>
      </div>
    </div>
  );
}

export function InstructorInsightsResponse({ payload }: { payload: unknown }) {
  const root = isRecord(payload) ? payload : {};
  const insights = isRecord(root.insights) ? root.insights : {};
  const summary = isRecord(insights.summary) ? insights.summary : {};
  const highRiskLearners = getNumber(summary.highRiskLearners, 0);
  const mediumRiskLearners = getNumber(summary.mediumRiskLearners, 0);
  const atRiskLearners = highRiskLearners + mediumRiskLearners;
  const strugglingConcepts = getStringArray(insights.strugglingConcepts);
  const interventions = getStringArray(insights.recommendedInterventions);

  return (
    <div className="space-y-4">
      <div className="rounded-3xl bg-white p-5 text-slate-900">
        <p className="text-xs font-black uppercase tracking-[0.24em] text-blue-600">Cohort health summary</p>
        <h3 className="mt-3 text-2xl font-black">{getString(insights.cohort, "Adaptive learning cohort")}</h3>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {[
            ["Active learners", formatNumber(getNumber(summary.activeLearners, 0))],
            ["Completion rate", `${getNumber(summary.completionRate, 0)}%`],
            ["Avg quiz score", `${getNumber(summary.averageQuizScore, 0)}%`],
            ["At-risk learners", formatNumber(atRiskLearners)],
          ].map(([label, value]) => (
            <div key={label} className="rounded-2xl bg-slate-50 p-4">
              <p className="text-xs font-black uppercase tracking-wide text-slate-500">{label}</p>
              <p className="mt-2 text-xl font-black text-slate-950">{value}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="rounded-3xl bg-white p-5 text-slate-900">
          <h4 className="text-lg font-black">Weak topics</h4>
          <div className="mt-4 flex flex-wrap gap-2">
            {(strugglingConcepts.length ? strugglingConcepts : ["No weak topics identified"]).map((concept) => (
              <span key={concept} className="rounded-full bg-amber-50 px-4 py-2 text-sm font-bold text-amber-800">
                {concept}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-3xl bg-white p-5 text-slate-900">
          <h4 className="text-lg font-black">Suggested interventions</h4>
          <ul className="mt-4 space-y-3">
            {(interventions.length ? interventions : ["No interventions suggested"]).map((intervention) => (
              <li key={intervention} className="rounded-2xl bg-slate-50 p-4 text-sm font-semibold leading-6 text-slate-700">
                {intervention}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function SentimentResponse({ payload }: { payload: unknown }) {
  const root = isRecord(payload) ? payload : {};
  const sentiment = isRecord(root.sentiment) ? root.sentiment : null;
  const summary = isRecord(root.summary) ? root.summary : null;

  if (sentiment) {
    const label = getString(sentiment.label, "neutral").toLowerCase();
    const score = getNumber(sentiment.score, 0);
    const confidence = Math.round(Math.abs(score) * 100);
    const reason = getString(
      sentiment.recommendedAction,
      "Ask a clarifying follow-up question to understand the learner's intent.",
    );

    return (
      <div className="space-y-4 rounded-3xl bg-white p-5 text-slate-900">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.24em] text-blue-600">Sentiment analysis</p>
            <h3 className="mt-3 text-2xl font-black text-slate-950">Learner feedback signal</h3>
          </div>
          <Badge variant={getSentimentVariant(label)}>{titleCase(label)}</Badge>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-xs font-black uppercase tracking-wide text-slate-500">Confidence score</p>
            <p className="mt-2 text-xl font-black text-slate-950">{confidence}%</p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-xs font-black uppercase tracking-wide text-slate-500">Sentiment score</p>
            <p className="mt-2 text-xl font-black text-slate-950">{score}</p>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-xs font-black uppercase tracking-wide text-slate-500">Summary</p>
          <p className="mt-2 text-sm font-semibold leading-6 text-slate-700">{reason}</p>
        </div>
      </div>
    );
  }

  if (summary) {
    return (
      <div className="space-y-4 rounded-3xl bg-white p-5 text-slate-900">
        <p className="text-xs font-black uppercase tracking-[0.24em] text-blue-600">Sentiment analysis</p>
        <h3 className="text-2xl font-black text-slate-950">Cohort feedback overview</h3>
        <div className="grid gap-3 sm:grid-cols-3">
          {[
            { label: "Positive", value: `${getNumber(summary.positive, 0)}%`, variant: "success" as const },
            { label: "Neutral", value: `${getNumber(summary.neutral, 0)}%`, variant: "warning" as const },
            { label: "Negative", value: `${getNumber(summary.negative, 0)}%`, variant: "danger" as const },
          ].map((item) => (
            <div key={item.label} className="rounded-2xl bg-slate-50 p-4">
              <Badge variant={item.variant}>{item.label}</Badge>
              <p className="mt-3 text-xl font-black text-slate-950">{item.value}</p>
            </div>
          ))}
        </div>
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-xs font-black uppercase tracking-wide text-slate-500">Summary</p>
          <p className="mt-2 text-sm font-semibold leading-6 text-slate-700">
            {getString(summary.trend, "Feedback trend is not available.")}
          </p>
        </div>
      </div>
    );
  }

  return <EmptySummary title="No sentiment summary available" detail="The response did not contain a readable sentiment payload." />;
}

export function AssistantResponse({ payload }: { payload: unknown }) {
  const root = isRecord(payload) ? payload : {};
  const assistant = isRecord(root.assistant) ? root.assistant : {};
  const answer = getString(assistant.answer, "No assistant response was returned.");
  const suggestions = getStringArray(assistant.suggestions);

  return (
    <div className="space-y-4 rounded-3xl bg-white p-5 text-slate-900">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.24em] text-blue-600">Assistant response</p>
          <h3 className="mt-2 text-2xl font-black text-slate-950">AI guidance</h3>
        </div>
        <Badge variant="info">{titleCase(getString(assistant.role, "assistant"))}</Badge>
      </div>

      <div className="rounded-[1.75rem] bg-blue-50 p-5 text-sm font-semibold leading-7 text-slate-800">
        {answer}
      </div>

      <div className="rounded-2xl bg-slate-50 p-4">
        <p className="text-xs font-black uppercase tracking-wide text-slate-500">Suggested next action</p>
        <p className="mt-2 text-sm font-semibold leading-6 text-slate-700">
          {suggestions[0] ?? "Continue with the next recommended path step and ask a follow-up question if needed."}
        </p>
      </div>

      {suggestions.length > 1 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-black uppercase tracking-wide text-slate-500">Other prompts</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {suggestions.slice(1).map((suggestion) => (
              <span key={suggestion} className="rounded-full bg-slate-100 px-3 py-2 text-sm font-semibold text-slate-700">
                {suggestion}
              </span>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}

export function LearnersResponse({ payload }: { payload: unknown }) {
  const root = isRecord(payload) ? payload : {};
  const learners = getRecordArray(root.learners).slice(0, 5);
  const count = getNumber(root.count, learners.length);

  return (
    <div className="space-y-4">
      <div className="rounded-3xl bg-white p-5 text-slate-900">
        <p className="text-xs font-black uppercase tracking-[0.24em] text-blue-600">Learners overview</p>
        <h3 className="mt-3 text-2xl font-black text-slate-950">{formatNumber(count)} total learners</h3>
        <p className="mt-2 text-sm leading-6 text-slate-600">Previewing the most relevant learner profiles for the hackathon demo.</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {learners.map((learner) => {
          const name = getString(learner.name, "Learner");
          const risk = getString(learner.risk, "low").toLowerCase();

          return (
            <article key={getString(learner.id, name)} className="rounded-3xl bg-white p-5 text-slate-900">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h4 className="font-black text-slate-950">{name}</h4>
                  <p className="mt-1 text-xs font-bold uppercase tracking-wide text-slate-500">
                    {getString(learner.track, "Personalized track")}
                  </p>
                </div>
                <Badge variant={getRiskVariant(risk)}>{titleCase(risk)}</Badge>
              </div>

              <p className="mt-4 text-sm leading-6 text-slate-600">{getString(learner.goal, "Goal not provided.")}</p>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl bg-slate-50 p-3">
                  <p className="text-xs font-black uppercase tracking-wide text-slate-500">Progress</p>
                  <p className="mt-2 text-lg font-black text-slate-950">{getNumber(learner.progress, 0)}%</p>
                </div>
                <div className="rounded-2xl bg-slate-50 p-3">
                  <p className="text-xs font-black uppercase tracking-wide text-slate-500">Level</p>
                  <p className="mt-2 text-lg font-black text-slate-950">{getString(learner.level, "Beginner")}</p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

export function CoursesResponse({ payload }: { payload: unknown }) {
  const root = isRecord(payload) ? payload : {};
  const courses = getRecordArray(root.courses);
  const count = getNumber(root.count, courses.length);

  return (
    <div className="space-y-4">
      <div className="rounded-3xl bg-white p-5 text-slate-900">
        <p className="text-xs font-black uppercase tracking-[0.24em] text-blue-600">Courses overview</p>
        <h3 className="mt-3 text-2xl font-black text-slate-950">{formatNumber(count)} total courses</h3>
        <p className="mt-2 text-sm leading-6 text-slate-600">A quick preview of the tracks, difficulty, duration, and modules available in AtomPath AI.</p>
      </div>

      <div className="grid gap-3 xl:grid-cols-2">
        {courses.map((course) => {
          const title = getString(course.title, "Untitled course");
          const modules = getStringArray(course.modules);
          return (
            <article key={getString(course.id, title)} className="rounded-3xl bg-white p-5 text-slate-900">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h4 className="text-lg font-black text-slate-950">{title}</h4>
                  <p className="mt-1 text-sm font-semibold text-slate-500">{getString(course.category, "General track")}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="info">{getString(course.difficulty, "Beginner")}</Badge>
                  <Badge variant="default">{getNumber(course.durationWeeks, 0)} weeks</Badge>
                </div>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl bg-slate-50 p-3">
                  <p className="text-xs font-black uppercase tracking-wide text-slate-500">Enrolled</p>
                  <p className="mt-2 text-lg font-black text-slate-950">{formatNumber(getNumber(course.enrolled, 0))}</p>
                </div>
                <div className="rounded-2xl bg-slate-50 p-3">
                  <p className="text-xs font-black uppercase tracking-wide text-slate-500">Completion rate</p>
                  <p className="mt-2 text-lg font-black text-slate-950">{getNumber(course.completionRate, 0)}%</p>
                </div>
              </div>

              <div className="mt-4">
                <p className="text-xs font-black uppercase tracking-wide text-slate-500">Modules</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {(modules.length ? modules.slice(0, 4) : ["No modules listed"]).map((module) => (
                    <span key={module} className="rounded-full bg-slate-100 px-3 py-2 text-sm font-semibold text-slate-700">
                      {module}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

function GenericResponse({ payload }: { payload: unknown }) {
  const keys = isRecord(payload) ? Object.keys(payload).slice(0, 6) : [];

  return (
    <div className="rounded-3xl bg-white p-5 text-slate-900">
      <p className="text-xs font-black uppercase tracking-[0.24em] text-blue-600">Response summary</p>
      <h3 className="mt-3 text-2xl font-black text-slate-950">Readable preview</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">
        This response does not have a custom summary yet, but the key fields are still available below.
      </p>
      {keys.length ? (
        <div className="mt-4 flex flex-wrap gap-2">
          {keys.map((key) => (
            <span key={key} className="rounded-full bg-slate-100 px-3 py-2 text-sm font-semibold text-slate-700">
              {key}
            </span>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export function DemoResponseContent({ endpoint, payload }: DemoResponseContentProps) {
  const errorMessage = getErrorMessage(payload);
  if (errorMessage) {
    return <ErrorSummary message={errorMessage} />;
  }

  switch (endpoint) {
    case "/api/ai/learning-path":
      return <LearningPathResponse payload={payload} />;
    case "/api/risk-prediction":
      return <RiskPredictionResponse payload={payload} />;
    case "/api/ai/instructor-insights":
      return <InstructorInsightsResponse payload={payload} />;
    case "/api/ai/sentiment":
      return <SentimentResponse payload={payload} />;
    case "/api/ai/assistant":
      return <AssistantResponse payload={payload} />;
    case "/api/learners":
      return <LearnersResponse payload={payload} />;
    case "/api/courses":
      return <CoursesResponse payload={payload} />;
    default:
      return <GenericResponse payload={payload} />;
  }
}
