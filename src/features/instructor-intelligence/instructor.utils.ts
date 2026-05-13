import type { InstructorInsight } from '../../data/instructor-insights';
import type { LearnerProfile } from '../../data/learners';
import type { RiskPredictionResult } from '../risk-prediction/risk-prediction.types';
import type { InstructorRecommendation, LearnerSignal, TopicHeatmapItem } from './instructor.types';

function average(values: number[]): number {
  if (values.length === 0) return 0;
  return Math.round(values.reduce((total, value) => total + value, 0) / values.length);
}

function getActivityStatus(weeklyActiveDays: number, assignmentsOverdue: number): LearnerSignal['activityStatus'] {
  if (weeklyActiveDays <= 1 || assignmentsOverdue >= 3) return 'urgent';
  if (weeklyActiveDays <= 2 || assignmentsOverdue > 0) return 'watch';
  return 'healthy';
}

export function buildLearnerSignals(learners: LearnerProfile[], courseId?: string): LearnerSignal[] {
  return learners.flatMap((learner) => {
    const progressItems = courseId
      ? learner.courseProgress.filter((progress) => progress.courseId === courseId)
      : learner.courseProgress;

    return progressItems.map((progress) => {
      const activityStatus = getActivityStatus(learner.engagement.weeklyActiveDays, learner.engagement.assignmentsOverdue);
      const signalSummary =
        activityStatus === 'urgent'
          ? 'Needs immediate follow-up due to weak activity or overdue work.'
          : activityStatus === 'watch'
            ? 'Monitor this learner and provide support before risk increases.'
            : 'Learner is progressing with healthy engagement.';

      return {
        learnerId: learner.id,
        learnerName: learner.name,
        courseId: progress.courseId,
        progressPercent: progress.progressPercent,
        averageQuizScore: progress.averageQuizScore,
        activityStatus,
        signalSummary,
      } satisfies LearnerSignal;
    });
  });
}

export function buildTopicHeatmap(learners: LearnerProfile[]): TopicHeatmapItem[] {
  const scoreBuckets = new Map<string, number[]>();

  for (const learner of learners) {
    for (const [skill, score] of Object.entries(learner.skillScores)) {
      const bucket = scoreBuckets.get(skill) ?? [];
      bucket.push(score);
      scoreBuckets.set(skill, bucket);
    }
  }

  return Array.from(scoreBuckets.entries())
    .map(([skill, scores]) => {
      const averageScore = average(scores);
      const difficulty: TopicHeatmapItem['difficulty'] = averageScore < 45 ? 'high' : averageScore < 65 ? 'medium' : 'low';

      return {
        skill,
        learnerCount: scores.length,
        averageScore,
        difficulty,
      } satisfies TopicHeatmapItem;
    })
    .sort((a, b) => a.averageScore - b.averageScore);
}

export function createInstructorRecommendations(
  insights: InstructorInsight[],
  riskPredictions: RiskPredictionResult[],
): InstructorRecommendation[] {
  const criticalRisks = riskPredictions.filter(
    (prediction) => prediction.riskLevel === 'critical' || prediction.riskLevel === 'high',
  );

  const recommendations: InstructorRecommendation[] = insights.map((insight) => ({
    id: `recommendation-${insight.id}`,
    priority: insight.severity,
    title: insight.title,
    description: insight.summary,
    learnerIds: insight.impactedLearnerIds,
    suggestedAction: insight.suggestedActions[0] ?? 'Review learner performance and assign support.',
  }));

  if (criticalRisks.length > 0) {
    recommendations.unshift({
      id: 'recommendation-risk-triage',
      priority: 'critical',
      title: 'Run at-risk learner triage',
      description: `${criticalRisks.length} learner(s) need urgent instructor or mentor intervention.`,
      learnerIds: criticalRisks.map((risk) => risk.learnerId),
      suggestedAction: 'Review learner drilldowns and send personalized recovery plans today.',
    });
  }

  return recommendations.sort((a, b) => {
    const weight = { critical: 4, high: 3, medium: 2, low: 1 } as const;
    return weight[b.priority] - weight[a.priority];
  });
}

export function getLearnerStrengths(learner: LearnerProfile): string[] {
  return Object.entries(learner.skillScores)
    .filter(([, score]) => score >= 65)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([skill]) => skill);
}

export function getLearnerWeaknesses(learner: LearnerProfile): string[] {
  return Object.entries(learner.skillScores)
    .filter(([, score]) => score < 55)
    .sort((a, b) => a[1] - b[1])
    .slice(0, 4)
    .map(([skill]) => skill);
}

export function createRecommendedInstructorMessage(learner: LearnerProfile, risk: RiskPredictionResult): string {
  if (risk.riskLevel === 'critical' || risk.riskLevel === 'high') {
    return `Hi ${learner.name}, I noticed a few blockers in your recent progress. Let's simplify your plan and focus on one checkpoint this week.`;
  }

  if (risk.riskLevel === 'medium') {
    return `Hi ${learner.name}, you are making progress. Please review the recommended practice task so we can strengthen your weak areas early.`;
  }

  return `Hi ${learner.name}, great momentum. Keep going with the next milestone and share any questions in the forum.`;
}
