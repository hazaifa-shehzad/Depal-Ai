import { getCourseById } from "@/data/atomcamp-courses";
import { learners as seedLearnerProfiles } from "@/data/learners";
import type { ActiveLearnerProfile, StoredActiveLearner, StoredCohortLearner, StoredLearningPathSummary } from "@/types/ai";
import type { LearnerProfile as SeedLearnerProfile } from "@/data/learners";

export const ACTIVE_LEARNER_STORAGE_KEY = "atompath_active_learner";
export const STORED_LEARNERS_STORAGE_KEY = "atompath_learners";

const DEFAULT_PROGRESS = 24;
const DEFAULT_QUIZ_AVERAGE = 72;
const DEFAULT_ATTENDANCE = 92;
const DEFAULT_ENGAGEMENT = 80;
const DEFAULT_RISK_SCORE = 37;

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

function clampMetric(value: number): number {
  return Math.min(100, Math.max(0, Math.round(value)));
}

export function deriveRiskLevel(riskScore: number): "low" | "medium" | "high" {
  if (riskScore >= 65) return "high";
  if (riskScore >= 38) return "medium";
  return "low";
}

export function createLearnerId(name: string): string {
  const slug = name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return slug ? `onboarded-${slug}` : `onboarded-${Date.now()}`;
}

function normalizeRoadmap(value: unknown) {
  if (!Array.isArray(value)) return [];

  return value
    .filter((item): item is Record<string, unknown> => isRecord(item))
    .map((item, index) => {
      const tasks = Array.isArray(item.tasks)
        ? item.tasks.filter((task): task is string => typeof task === "string" && task.trim().length > 0)
        : undefined;
      const resources = Array.isArray(item.resources)
        ? item.resources.filter((resource): resource is string => typeof resource === "string" && resource.trim().length > 0)
        : undefined;

      return {
        week: Math.max(1, Math.round(getNumber(item.week, index + 1))),
        title: getString(item.title, `Week ${index + 1} milestone`),
        objective: getString(item.objective, "Complete focused lessons and applied practice."),
        estimatedHours: Math.max(1, Math.round(getNumber(item.estimatedHours, 3))),
        evidence: getString(item.evidence, "practice task"),
        tasks,
        resources,
        successCriteria: typeof item.successCriteria === "string" ? item.successCriteria.trim() : undefined,
        aiTip: typeof item.aiTip === "string" ? item.aiTip.trim() : undefined,
      };
    });
}

function normalizeLearningPath(value: unknown, profile: ActiveLearnerProfile): StoredLearningPathSummary {
  const record = isRecord(value) ? value : {};
  const title = getString(record.title, "Personalized Adaptive Path");
  const recommendedTrack = getString(
    record.recommendedTrack,
    title.replace(/\s*adaptive path$/i, "").trim() || "Personalized Learning Track",
  );

  return {
    learnerName: getString(record.learnerName, profile.name),
    recommendedTrack,
    title,
    durationWeeks: Math.max(1, Math.round(getNumber(record.durationWeeks, 6))),
    weeklyHours: Math.max(2, Math.min(20, Math.round(getNumber(record.weeklyHours, profile.weeklyHours || 6)))),
    reasoning: getString(
      record.reasoning,
      `Generated from the learner goal, experience level, and weekly availability for the ${recommendedTrack} track.`,
    ),
    skillGaps: Array.isArray(record.skillGaps)
      ? record.skillGaps.filter((item): item is string => typeof item === "string" && item.trim().length > 0)
      : [],
    roadmap: normalizeRoadmap(record.roadmap),
    recommendations: Array.isArray(record.recommendations)
      ? record.recommendations.filter((item): item is string => typeof item === "string" && item.trim().length > 0)
      : [],
    successMetric: getString(
      record.successMetric,
      "Stay consistent each week and complete the next milestone on schedule.",
    ),
  };
}

function normalizeActiveLearner(value: unknown): StoredActiveLearner | null {
  if (!isRecord(value) || !isRecord(value.profile)) return null;

  const profileRecord = value.profile;
  const profile: ActiveLearnerProfile = {
    name: getString(profileRecord.name, "Learner"),
    goal: getString(profileRecord.goal, "Build a personalized learning path"),
    experienceLevel: getString(profileRecord.experienceLevel, "beginner"),
    weeklyHours: Math.max(2, Math.min(20, Math.round(getNumber(profileRecord.weeklyHours, 6)))),
    preferredLearningStyle: getString(profileRecord.preferredLearningStyle, "balanced"),
  };

  return {
    profile,
    learningPath: normalizeLearningPath(value.learningPath, profile),
  };
}

function normalizeStoredLearner(value: unknown): StoredCohortLearner | null {
  if (!isRecord(value)) return null;

  const profile: ActiveLearnerProfile = {
    name: getString(value.name, "Learner"),
    goal: getString(value.goal, "Build a personalized learning path"),
    experienceLevel: getString(value.experienceLevel, "beginner"),
    weeklyHours: Math.max(2, Math.min(20, Math.round(getNumber(value.weeklyHours, 6)))),
    preferredLearningStyle: getString(value.preferredLearningStyle, "balanced"),
  };
  const riskScore = clampMetric(getNumber(value.riskScore, DEFAULT_RISK_SCORE));
  const riskLevel = deriveRiskLevel(riskScore);
  const learningPath = normalizeLearningPath(value.learningPath, profile);

  return {
    id: getString(value.id, createLearnerId(profile.name)),
    name: profile.name,
    goal: profile.goal,
    track: getString(value.track, learningPath.recommendedTrack || "Personalized Learning Track"),
    experienceLevel: profile.experienceLevel,
    weeklyHours: profile.weeklyHours,
    preferredLearningStyle: profile.preferredLearningStyle,
    progress: clampMetric(getNumber(value.progress, DEFAULT_PROGRESS)),
    quizAverage: clampMetric(getNumber(value.quizAverage, DEFAULT_QUIZ_AVERAGE)),
    attendance: clampMetric(getNumber(value.attendance, DEFAULT_ATTENDANCE)),
    engagement: clampMetric(getNumber(value.engagement, DEFAULT_ENGAGEMENT)),
    riskScore,
    riskLevel,
    learningPath,
    createdAt: getString(value.createdAt, new Date().toISOString()),
  };
}

function readLocalStorageItem(key: string): unknown {
  if (typeof window === "undefined") return null;

  const rawValue = window.localStorage.getItem(key);
  if (!rawValue) return null;

  try {
    return JSON.parse(rawValue) as unknown;
  } catch {
    return null;
  }
}

function normalizeGoalTargetRole(targetRole: string): string {
  const byRole: Record<string, string> = {
    "ai-productivity-specialist": "Become an AI productivity specialist",
    "cloud-engineer": "Become a cloud engineer",
    "data-analyst": "Become a data analyst",
    "ml-engineer": "Become an ML engineer",
    "product-manager": "Become a product manager",
  };

  return byRole[targetRole] ?? "Build a personalized learning path";
}

function normalizeSeedExperienceLevel(value: SeedLearnerProfile["experienceLevel"]): string {
  if (value === "mid-career") return "advanced";
  if (value === "entry") return "intermediate";
  return "beginner";
}

function normalizeSeedLearningStyle(value: SeedLearnerProfile["learningStyle"]): string {
  if (value === "mixed") return "balanced";
  return value;
}

function deriveSeedAttendance(seedLearner: SeedLearnerProfile): number {
  return clampMetric(58 + seedLearner.engagement.weeklyActiveDays * 8 + seedLearner.engagement.streakDays * 1.2);
}

function deriveSeedEngagement(seedLearner: SeedLearnerProfile): number {
  const score =
    seedLearner.engagement.weeklyActiveDays * 10 +
    seedLearner.engagement.averageSessionMinutes * 0.55 +
    seedLearner.engagement.assignmentsSubmitted * 2 +
    seedLearner.engagement.forumPosts * 2 +
    seedLearner.engagement.mentorMessages * 2 -
    seedLearner.engagement.assignmentsOverdue * 5;

  return clampMetric(score);
}

export function calculateRiskScore(input: {
  progress?: number;
  quizAverage?: number;
  attendance?: number;
  engagement?: number;
  sentimentScore?: number;
}): number {
  const progress = getNumber(input.progress, DEFAULT_PROGRESS);
  const quizAverage = getNumber(input.quizAverage, DEFAULT_QUIZ_AVERAGE);
  const attendance = getNumber(input.attendance, DEFAULT_ATTENDANCE);
  const engagement = getNumber(input.engagement, DEFAULT_ENGAGEMENT);
  const sentimentScore = getNumber(input.sentimentScore, 0);

  const positiveReadiness =
    progress * 0.28 +
    quizAverage * 0.27 +
    attendance * 0.2 +
    engagement * 0.18 +
    ((sentimentScore + 1) / 2) * 100 * 0.07;

  return clampMetric(Math.round(100 - positiveReadiness));
}

export function mapSeedLearnerToStoredLearner(seedLearner: SeedLearnerProfile): StoredCohortLearner {
  const primaryProgress = seedLearner.courseProgress[0];
  const track = getCourseById(primaryProgress?.courseId ?? "")?.title ?? "Personalized Learning Track";
  const goal = seedLearner.goals[0] ? normalizeGoalTargetRole(seedLearner.goals[0].targetRole) : "Build a personalized learning path";
  const progress = clampMetric(getNumber(primaryProgress?.progressPercent, DEFAULT_PROGRESS));
  const quizAverage = clampMetric(getNumber(primaryProgress?.averageQuizScore, DEFAULT_QUIZ_AVERAGE));
  const attendance = deriveSeedAttendance(seedLearner);
  const engagement = deriveSeedEngagement(seedLearner);
  const riskScore = calculateRiskScore({
    progress,
    quizAverage,
    attendance,
    engagement,
    sentimentScore: 0,
  });

  return {
    id: seedLearner.id,
    name: seedLearner.name,
    goal,
    track,
    experienceLevel: normalizeSeedExperienceLevel(seedLearner.experienceLevel),
    weeklyHours: Math.max(2, seedLearner.weeklyAvailabilityHours || 6),
    preferredLearningStyle: normalizeSeedLearningStyle(seedLearner.learningStyle),
    progress,
    quizAverage,
    attendance,
    engagement,
    riskScore,
    riskLevel: deriveRiskLevel(riskScore),
    learningPath: {
      learnerName: seedLearner.name,
      recommendedTrack: track,
      title: `${track} Adaptive Path`,
      durationWeeks: Math.max(1, primaryProgress ? 6 : 6),
      weeklyHours: Math.max(2, seedLearner.weeklyAvailabilityHours || 6),
      roadmap: [],
      recommendations: [],
      successMetric: "Maintain steady weekly progress and complete the next checkpoint on schedule.",
    },
    createdAt: seedLearner.joinedAt,
  };
}

export function getActiveLearner(): StoredActiveLearner | null {
  return normalizeActiveLearner(readLocalStorageItem(ACTIVE_LEARNER_STORAGE_KEY));
}

export function saveActiveLearner(value: StoredActiveLearner): void {
  if (typeof window === "undefined") return;

  window.localStorage.setItem(ACTIVE_LEARNER_STORAGE_KEY, JSON.stringify(value));
}

export function getStoredLearners(): StoredCohortLearner[] {
  const parsed = readLocalStorageItem(STORED_LEARNERS_STORAGE_KEY);
  if (!Array.isArray(parsed)) return [];

  return parsed
    .map((item) => normalizeStoredLearner(item))
    .filter((learner): learner is StoredCohortLearner => learner !== null);
}

export function saveStoredLearners(learners: StoredCohortLearner[]): void {
  if (typeof window === "undefined") return;

  const sanitizedLearners = learners
    .map((learner) => normalizeStoredLearner(learner))
    .filter((learner): learner is StoredCohortLearner => learner !== null);

  window.localStorage.setItem(STORED_LEARNERS_STORAGE_KEY, JSON.stringify(sanitizedLearners));
}

function normalizeComparableValue(value: string): string {
  return value.trim().toLowerCase();
}

export function upsertStoredLearner(learner: StoredCohortLearner): StoredCohortLearner[] {
  const normalizedLearner = normalizeStoredLearner(learner);
  if (!normalizedLearner) return getStoredLearners();

  const currentLearners = getStoredLearners();
  const learnerName = normalizeComparableValue(normalizedLearner.name);
  const existingIndex = currentLearners.findIndex(
    (currentLearner) =>
      currentLearner.id === normalizedLearner.id ||
      normalizeComparableValue(currentLearner.name) === learnerName,
  );

  if (existingIndex >= 0) {
    currentLearners[existingIndex] = {
      ...currentLearners[existingIndex],
      ...normalizedLearner,
      createdAt: currentLearners[existingIndex].createdAt || normalizedLearner.createdAt,
    };
  } else {
    currentLearners.push(normalizedLearner);
  }

  saveStoredLearners(currentLearners);
  return currentLearners;
}

export function getMergedLearners(seedLearners: StoredCohortLearner[]): StoredCohortLearner[] {
  const storedLearners = getStoredLearners();
  const mergedLearners = [...seedLearners];

  storedLearners.forEach((storedLearner) => {
    const storedName = normalizeComparableValue(storedLearner.name);
    const existingIndex = mergedLearners.findIndex(
      (seedLearner) =>
        seedLearner.id === storedLearner.id || normalizeComparableValue(seedLearner.name) === storedName,
    );

    if (existingIndex >= 0) {
      mergedLearners[existingIndex] = {
        ...mergedLearners[existingIndex],
        ...storedLearner,
      };
    } else {
      mergedLearners.push(storedLearner);
    }
  });

  return mergedLearners;
}

export const seedLearners = seedLearnerProfiles.map((learner) => mapSeedLearnerToStoredLearner(learner));
