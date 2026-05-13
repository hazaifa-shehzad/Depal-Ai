import { clampNumber } from "./format-number";

export type RiskLevel = "low" | "medium" | "high";

export interface RiskSignals {
  attendanceRate?: number;
  assignmentCompletionRate?: number;
  quizAverage?: number;
  lastActiveDaysAgo?: number;
  missedDeadlines?: number;
  forumParticipation?: number;
}

export function getRiskLevel(score: number): RiskLevel {
  if (score >= 70) return "high";
  if (score >= 40) return "medium";
  return "low";
}

export function getRiskLabel(score: number): string {
  const level = getRiskLevel(score);
  return level.charAt(0).toUpperCase() + level.slice(1);
}

export function calculateRiskScore(signals: RiskSignals): number {
  const attendanceRisk = 100 - (signals.attendanceRate ?? 85);
  const assignmentRisk = 100 - (signals.assignmentCompletionRate ?? 80);
  const quizRisk = 100 - (signals.quizAverage ?? 75);
  const inactivityRisk = Math.min((signals.lastActiveDaysAgo ?? 0) * 8, 100);
  const deadlineRisk = Math.min((signals.missedDeadlines ?? 0) * 18, 100);
  const participationRisk = 100 - Math.min(signals.forumParticipation ?? 50, 100);

  const score =
    attendanceRisk * 0.2 +
    assignmentRisk * 0.25 +
    quizRisk * 0.2 +
    inactivityRisk * 0.15 +
    deadlineRisk * 0.15 +
    participationRisk * 0.05;

  return Math.round(clampNumber(score));
}

export function getRiskRecommendations(level: RiskLevel): string[] {
  const recommendations: Record<RiskLevel, string[]> = {
    low: [
      "Keep the current learning pace.",
      "Recommend one optional challenge task to maintain engagement.",
    ],
    medium: [
      "Schedule a quick check-in with the learner.",
      "Reduce the next module into smaller milestones.",
      "Recommend targeted revision for weak quiz topics.",
    ],
    high: [
      "Trigger instructor intervention within 24 hours.",
      "Create a recovery plan with weekly milestones.",
      "Offer remedial content and deadline support.",
    ],
  };

  return recommendations[level];
}
