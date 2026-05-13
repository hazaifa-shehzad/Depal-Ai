import { NextResponse } from "next/server";
import { generateGeminiText } from "@/lib/ai/gemini";
import { parseAIJson } from "@/lib/ai/ai-response-parser";
import type { AssistantApiResponse, AssistantLearnerContext, AssistantStructuredResponse } from "@/types/ai";

type AssistantRequestBody = {
  question?: string;
  message?: string;
  role?: "student" | "instructor" | "admin" | string;
  learnerContext?: unknown;
  context?: unknown;
};

const FALLBACK_SUCCESS_METRIC =
  "Stay consistent each week and complete the next milestone on schedule.";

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

function clampMetric(value: number, min = 0, max = 100): number {
  return Math.min(max, Math.max(min, Math.round(value)));
}

function clampWeeklyHours(value: number): number {
  return Math.min(20, Math.max(2, Math.round(value)));
}

function getStringArray(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((item): item is string => typeof item === "string" && item.trim().length > 0)
    : [];
}

function normalizeRoadmap(value: unknown): AssistantLearnerContext["roadmap"] {
  if (!Array.isArray(value)) return [];

  return value
    .filter((item): item is Record<string, unknown> => isRecord(item))
    .map((item, index) => ({
      week: Math.max(1, Math.round(getNumber(item.week, index + 1))),
      title: getString(item.title, `Week ${index + 1} milestone`),
      objective: getString(item.objective, "Complete focused lessons and hands-on practice."),
      estimatedHours: Math.max(1, Math.round(getNumber(item.estimatedHours, 3))),
      evidence: getString(item.evidence, "practice task"),
    }));
}

function deriveRiskLevel(riskScore: number): "low" | "medium" | "high" {
  if (riskScore >= 65) return "high";
  if (riskScore >= 38) return "medium";
  return "low";
}

function normalizeRiskLevel(value: unknown, riskScore: number): "low" | "medium" | "high" {
  const normalized = typeof value === "string" ? value.trim().toLowerCase() : "";

  if (normalized === "high" || normalized === "medium" || normalized === "low") {
    return normalized;
  }

  return deriveRiskLevel(riskScore);
}

function normalizeLearnerContext(value: unknown): AssistantLearnerContext {
  const root = isRecord(value) ? value : {};
  const profile = isRecord(root.profile) ? root.profile : {};
  const learningPath = isRecord(root.learningPath) ? root.learningPath : {};
  const dashboard = isRecord(root.dashboard) ? root.dashboard : {};

  const riskScore = clampMetric(getNumber(root.riskScore ?? dashboard.riskScore, 37));

  return {
    name: getString(root.name ?? profile.name, "Learner"),
    goal: getString(root.goal ?? profile.goal, "Build a personalized learning path"),
    experienceLevel: getString(root.experienceLevel ?? profile.experienceLevel, "beginner"),
    weeklyHours: clampWeeklyHours(getNumber(root.weeklyHours ?? profile.weeklyHours, 6)),
    preferredLearningStyle: getString(
      root.preferredLearningStyle ?? profile.preferredLearningStyle,
      "balanced",
    ),
    learningPathTitle: getString(
      root.learningPathTitle ?? root.title ?? learningPath.title,
      "Personalized Adaptive Path",
    ),
    recommendedTrack: getString(
      root.recommendedTrack ?? root.track ?? learningPath.recommendedTrack ?? dashboard.track,
      "Personalized Learning Track",
    ),
    roadmap: normalizeRoadmap(root.roadmap ?? learningPath.roadmap),
    recommendations: getStringArray(root.recommendations ?? learningPath.recommendations),
    successMetric: getString(root.successMetric ?? learningPath.successMetric, FALLBACK_SUCCESS_METRIC),
    progress: clampMetric(getNumber(root.progress ?? dashboard.progress, 24)),
    quizAverage: clampMetric(getNumber(root.quizAverage ?? dashboard.quizAverage, 72)),
    attendance: clampMetric(getNumber(root.attendance ?? dashboard.attendance, 92)),
    engagement: clampMetric(getNumber(root.engagement ?? dashboard.engagement, 80)),
    riskScore,
    riskLevel: normalizeRiskLevel(root.riskLevel ?? dashboard.riskLevel, riskScore),
  };
}

function roadmapSummary(context: AssistantLearnerContext) {
  return context.roadmap.length
    ? context.roadmap
        .slice(0, 4)
        .map(
          (milestone) =>
            `Week ${milestone.week}: ${milestone.title} | objective: ${milestone.objective} | ${milestone.estimatedHours} hrs | evidence: ${milestone.evidence}`,
        )
        .join("\n")
    : "No roadmap milestones available.";
}

function recommendationSummary(context: AssistantLearnerContext) {
  return context.recommendations.length
    ? context.recommendations.map((recommendation, index) => `${index + 1}. ${recommendation}`).join("\n")
    : "No additional recommendations available.";
}

function buildAssistantPrompt(question: string, role: string, learnerContext: AssistantLearnerContext) {
  return `
You are AtomPath AI, an adaptive LMS coach inside a learning platform.

Your job:
- Explain progress in plain language
- Recommend the next module or weekly action
- Suggest study plans
- Explain weak areas and risk in a supportive way
- Stay strictly focused on the learner's learning journey

Rules:
- Use only the learner context provided below
- Do not invent courses, modules, scores, or goals that are not in the context
- If the user asks for medical, legal, or unrelated advice, redirect back to learning support briefly
- Be specific, actionable, and personalized
- Mention the learner name, goal, progress, weekly hours, and path when relevant
- If asked for a 7-day plan, include a day-by-day plan in the answer string
- Return JSON only with this exact shape:
{
  "answer": "string",
  "suggestedActions": ["string", "string", "string"],
  "focusArea": "string",
  "confidence": 0.0
}
- "confidence" must be a number between 0 and 1

Current role: ${role}
Learner context:
${JSON.stringify(
    {
      ...learnerContext,
      roadmap: roadmapSummary(learnerContext),
      recommendations: recommendationSummary(learnerContext),
    },
    null,
    2,
  )}

Question:
${question}
`.trim();
}

function createApiResponse(
  role: string,
  response: AssistantStructuredResponse,
): AssistantApiResponse {
  return {
    success: true,
    source: response.source,
    answer: response.answer,
    suggestedActions: response.suggestedActions,
    focusArea: response.focusArea,
    confidence: response.confidence,
    assistant: {
      role,
      answer: response.answer,
      suggestions: response.suggestedActions,
      focusArea: response.focusArea,
      confidence: response.confidence,
      source: response.source,
    },
  };
}

function normalizeAssistantResponse(
  value: unknown,
  fallback: AssistantStructuredResponse,
): AssistantStructuredResponse {
  if (!isRecord(value)) return fallback;

  const answer = getString(value.answer, fallback.answer);
  const suggestedActions = getStringArray(value.suggestedActions).slice(0, 3);
  const confidence = Math.min(1, Math.max(0, getNumber(value.confidence, fallback.confidence)));

  return {
    answer,
    suggestedActions:
      suggestedActions.length > 0 ? suggestedActions : fallback.suggestedActions,
    focusArea: getString(value.focusArea, fallback.focusArea),
    confidence,
    source: fallback.source,
  };
}

function buildFallbackAssistantResponse(
  question: string,
  learnerContext: AssistantLearnerContext,
): AssistantStructuredResponse {
  const normalizedQuestion = question.toLowerCase();
  const nextMilestone = learnerContext.roadmap[0];
  const followUpMilestone = learnerContext.roadmap[1];
  const dailyStudyWindow = Math.max(1, Math.floor(learnerContext.weeklyHours / 6));
  const pathLabel = learnerContext.learningPathTitle || learnerContext.recommendedTrack;
  const commonActions = [
    `Protect ${learnerContext.weeklyHours} study hours this week.`,
    `Complete ${nextMilestone?.title ?? "the next roadmap milestone"} before starting new material.`,
    `Review one weak concept and finish one short practice task before your next check-in.`,
  ];

  if (normalizedQuestion.includes("7-day") || normalizedQuestion.includes("study plan")) {
    return {
      answer: `${learnerContext.name}, based on your goal to ${learnerContext.goal.toLowerCase()} and your ${learnerContext.weeklyHours} hours per week in ${pathLabel}, here is a 7-day plan:
Day 1: Review ${nextMilestone?.title ?? learnerContext.recommendedTrack} and outline what success looks like.
Day 2: Spend ${dailyStudyWindow} hour on the core concept from ${nextMilestone?.objective ?? "your first milestone"}.
Day 3: Do hands-on practice and capture what felt confusing.
Day 4: Revisit weak points and compare them with the recommendations in your path.
Day 5: Complete a short quiz or checkpoint and note your score.
Day 6: Study ${followUpMilestone?.title ?? "the next milestone"} for progression and continuity.
Day 7: Reflect on progress, update your notes, and prepare the next weekly sprint.`,
      suggestedActions: [
        `Start with ${nextMilestone?.title ?? learnerContext.recommendedTrack}.`,
        "Reserve one checkpoint day for quiz practice.",
        "End the week with a short reflection and plan update.",
      ],
      focusArea: "7-day study plan",
      confidence: 0.62,
      source: "fallback",
    };
  }

  if (normalizedQuestion.includes("quiz")) {
    return {
      answer: `${learnerContext.name}, your quiz average is currently ${learnerContext.quizAverage}%. The fastest improvement path is to focus on the first roadmap step in ${pathLabel}, revise one weak concept at a time, and use short practice loops before attempting another checkpoint. Because you have ${learnerContext.weeklyHours} hours this week, prioritize revision plus one applied task instead of spreading time too thin.`,
      suggestedActions: [
        `Revisit ${nextMilestone?.title ?? "your current module"} before the next quiz.`,
        "Turn missed quiz areas into short revision notes.",
        "Do one focused practice session before retaking any checkpoint.",
      ],
      focusArea: "Quiz improvement",
      confidence: 0.64,
      source: "fallback",
    };
  }

  if (normalizedQuestion.includes("risk")) {
    return {
      answer: `${learnerContext.name}, your current risk level is ${learnerContext.riskLevel} with a score of ${learnerContext.riskScore}/100. That estimate is based on your progress (${learnerContext.progress}%), quiz average (${learnerContext.quizAverage}%), attendance (${learnerContext.attendance}%), and engagement (${learnerContext.engagement}%). The best way to keep risk low or move it down is to stay consistent with ${nextMilestone?.title ?? learnerContext.recommendedTrack}, finish the next checkpoint on time, and avoid missed study days.`,
      suggestedActions: commonActions,
      focusArea: "Risk explanation",
      confidence: 0.6,
      source: "fallback",
    };
  }

  return {
    answer: `${learnerContext.name}, you are working toward ${learnerContext.goal.toLowerCase()} through ${pathLabel}. With ${learnerContext.progress}% progress and ${learnerContext.weeklyHours} study hours this week, your best next step is to focus on ${nextMilestone?.title ?? learnerContext.recommendedTrack}. Start with ${nextMilestone?.objective ?? "the current milestone objective"}, then use the path recommendations to prepare for the next checkpoint and keep your momentum steady.`,
    suggestedActions: commonActions,
    focusArea: "Next study step",
    confidence: 0.63,
    source: "fallback",
  };
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as AssistantRequestBody;
    const question = getString(body.question ?? body.message, "");

    if (!question) {
      return NextResponse.json(
        { success: false, message: "Question is required." },
        { status: 400 },
      );
    }

    const role = getString(body.role, "student");
    const learnerContext = normalizeLearnerContext(body.learnerContext ?? body.context);
    const fallbackResponse = buildFallbackAssistantResponse(question, learnerContext);

    try {
      const prompt = buildAssistantPrompt(question, role, learnerContext);
      const rawText = await generateGeminiText(prompt);
      const parsed = parseAIJson<Omit<AssistantStructuredResponse, "source">>(rawText);

      const normalizedResponse = normalizeAssistantResponse(parsed.data, {
        ...fallbackResponse,
        source: "gemini",
      });

      return NextResponse.json(createApiResponse(role, { ...normalizedResponse, source: "gemini" }));
    } catch {
      return NextResponse.json(createApiResponse(role, fallbackResponse));
    }
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid JSON body." },
      { status: 400 },
    );
  }
}
