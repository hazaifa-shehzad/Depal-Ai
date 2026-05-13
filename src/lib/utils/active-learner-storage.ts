import type {
  ActiveLearnerProfile,
  AdaptivePathApiResponse,
  AdaptivePathMilestone,
  StoredLearningPathSummary,
  StoredActiveLearner,
} from "@/types/ai";

export const ACTIVE_LEARNER_STORAGE_KEY = "atompath_active_learner";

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

function normalizeWeeklyHours(value: unknown, fallback = 6): number {
  const hours = getNumber(value, fallback);
  return Math.min(20, Math.max(2, Math.round(hours)));
}

function normalizeProfile(value: unknown): ActiveLearnerProfile {
  const record = isRecord(value) ? value : {};

  return {
    name: getString(record.name, "Learner"),
    goal: getString(record.goal, "Build a personalized learning path"),
    experienceLevel: getString(record.experienceLevel, "beginner"),
    weeklyHours: normalizeWeeklyHours(record.weeklyHours),
    preferredLearningStyle: getString(record.preferredLearningStyle, "balanced"),
  };
}

function normalizeMilestone(value: unknown, index: number, weeklyHours: number): AdaptivePathMilestone {
  const record = isRecord(value) ? value : {};
  const week = Math.max(1, Math.round(getNumber(record.week, index + 1)));
  const tasks = Array.isArray(record.tasks)
    ? record.tasks.filter((item): item is string => typeof item === "string" && item.trim().length > 0)
    : undefined;
  const resources = Array.isArray(record.resources)
    ? record.resources.filter((item): item is string => typeof item === "string" && item.trim().length > 0)
    : undefined;

  return {
    week,
    title: getString(record.title, `Week ${week} milestone`),
    objective: getString(record.objective, "Complete focused lessons, hands-on practice, and a checkpoint review."),
    estimatedHours: Math.max(1, Math.round(getNumber(record.estimatedHours, Math.ceil(weeklyHours / 2)))),
    evidence: getString(record.evidence, "practice task"),
    tasks,
    resources,
    successCriteria: typeof record.successCriteria === "string" ? record.successCriteria.trim() : undefined,
    aiTip: typeof record.aiTip === "string" ? record.aiTip.trim() : undefined,
  };
}

function normalizeSkillGaps(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((item): item is string => typeof item === "string" && item.trim().length > 0).map((item) => item.trim())
    : [];
}

function buildReasoning(profile: ActiveLearnerProfile, track: string): string {
  return `This path was generated from the learner goal, ${profile.experienceLevel} experience level, ${profile.weeklyHours} weekly hours, and ${profile.preferredLearningStyle} learning style for the ${track} track.`;
}

export function normalizeGeneratedLearningPath(
  payload: unknown,
  profileInput: ActiveLearnerProfile,
): AdaptivePathApiResponse {
  const profile = normalizeProfile(profileInput);
  const root = isRecord(payload) ? payload : {};
  const learnerRecord = isRecord(root.learner) ? root.learner : {};
  const pathRecord = isRecord(root.path) ? root.path : {};

  const pathTitle = getString(pathRecord.title, "Personalized Adaptive Path");
  const trackFallback = pathTitle.replace(/\s*adaptive path$/i, "").trim() || "Personalized Learning Track";
  const weeklyHours = normalizeWeeklyHours(learnerRecord.weeklyHours, profile.weeklyHours);
  const rawMilestones = Array.isArray(pathRecord.milestones) ? pathRecord.milestones : [];
  const milestones = rawMilestones.map((milestone, index) => normalizeMilestone(milestone, index, weeklyHours));
  const recommendations =
    (Array.isArray(pathRecord.recommendations) ? pathRecord.recommendations : [])
      .filter((item): item is string => typeof item === "string" && item.trim().length > 0)
      .map((item) => item.trim()) || [];

  return {
    success: root.success !== false,
    generatedAt: getString(root.generatedAt, new Date().toISOString()),
    learner: {
      name: getString(learnerRecord.name, profile.name),
      goal: getString(learnerRecord.goal, profile.goal),
      experience: getString(learnerRecord.experience, profile.experienceLevel),
      weeklyHours,
      preferredStyle: getString(learnerRecord.preferredStyle, profile.preferredLearningStyle),
    },
    path: {
      title: pathTitle,
      durationWeeks: Math.max(1, Math.round(getNumber(pathRecord.durationWeeks, milestones.length || 6))),
      track: getString(pathRecord.track, trackFallback),
      milestones,
      recommendations:
        recommendations.length > 0
          ? recommendations
          : ["Follow the first milestone, reflect on your progress weekly, and adapt the next sprint as you improve."],
      successMetric: getString(
        pathRecord.successMetric,
        "Complete the first milestone, maintain weekly study momentum, and review your progress each week.",
      ),
    },
  };
}

function normalizeStoredLearningPath(
  value: unknown,
  profile: ActiveLearnerProfile,
): StoredLearningPathSummary {
  if (isRecord(value) && (isRecord(value.learner) || isRecord(value.path))) {
    const normalizedApiResponse = normalizeGeneratedLearningPath(value, profile);

    return {
      learnerName: normalizedApiResponse.learner.name,
      recommendedTrack: normalizedApiResponse.path.track,
      title: normalizedApiResponse.path.title,
      durationWeeks: normalizedApiResponse.path.durationWeeks,
      weeklyHours: normalizedApiResponse.learner.weeklyHours,
      reasoning: buildReasoning(profile, normalizedApiResponse.path.track),
      skillGaps: [],
      roadmap: normalizedApiResponse.path.milestones,
      recommendations: normalizedApiResponse.path.recommendations,
      successMetric: normalizedApiResponse.path.successMetric,
    };
  }

  const record = isRecord(value) ? value : {};
  const title = getString(record.title, "Personalized Adaptive Path");
  const recommendedTrack = getString(record.recommendedTrack, title.replace(/\s*adaptive path$/i, "").trim() || "Personalized Learning Track");
  const weeklyHours = normalizeWeeklyHours(record.weeklyHours, profile.weeklyHours);
  const rawRoadmap = Array.isArray(record.roadmap) ? record.roadmap : [];
  const roadmap = rawRoadmap.map((milestone, index) => normalizeMilestone(milestone, index, weeklyHours));
  const recommendations = normalizeSkillGaps(record.recommendations);

  return {
    learnerName: getString(record.learnerName, profile.name),
    recommendedTrack,
    title,
    durationWeeks: Math.max(1, Math.round(getNumber(record.durationWeeks, roadmap.length || 6))),
    weeklyHours,
    reasoning: getString(record.reasoning, buildReasoning(profile, recommendedTrack)),
    skillGaps: normalizeSkillGaps(record.skillGaps),
    roadmap,
    recommendations:
      recommendations.length > 0
        ? recommendations
        : ["Follow the first milestone, reflect weekly, and adapt the next sprint based on progress."],
    successMetric: getString(
      record.successMetric,
      "Complete the first milestone, maintain weekly study momentum, and review your progress each week.",
    ),
  };
}

export function createStoredActiveLearner(
  profileInput: ActiveLearnerProfile,
  payload: unknown,
): StoredActiveLearner {
  const profile = normalizeProfile(profileInput);

  return {
    profile,
    learningPath: normalizeStoredLearningPath(payload, profile),
  };
}

export function writeStoredActiveLearner(value: StoredActiveLearner): void {
  if (typeof window === "undefined") return;

  window.localStorage.setItem(ACTIVE_LEARNER_STORAGE_KEY, JSON.stringify(value));
}

export function clearStoredActiveLearner(): void {
  if (typeof window === "undefined") return;

  window.localStorage.removeItem(ACTIVE_LEARNER_STORAGE_KEY);
}

export function readStoredActiveLearner(): StoredActiveLearner | null {
  if (typeof window === "undefined") return null;

  const rawValue = window.localStorage.getItem(ACTIVE_LEARNER_STORAGE_KEY);
  if (!rawValue) return null;

  try {
    const parsed = JSON.parse(rawValue) as unknown;
    if (!isRecord(parsed)) return null;

    return createStoredActiveLearner(normalizeProfile(parsed.profile), parsed.learningPath);
  } catch {
    return null;
  }
}
