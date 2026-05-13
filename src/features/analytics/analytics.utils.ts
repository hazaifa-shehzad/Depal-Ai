import type { AtomcampCourse } from '../../data/atomcamp-courses';
import type { DashboardMetric } from '../../data/dashboard-metrics';
import type { LearnerProfile } from '../../data/learners';
import type { FunnelStep, MetricCardViewModel } from './analytics.types';

export function calculatePercentChange(current: number, previous: number): number {
  if (previous === 0) return current === 0 ? 0 : 100;
  return Number((((current - previous) / previous) * 100).toFixed(1));
}

export function formatMetricValue(value: number, unit?: string): string {
  const formattedNumber = Number.isInteger(value) ? value.toLocaleString() : value.toFixed(1);
  return unit ? `${formattedNumber}${unit}` : formattedNumber;
}

export function buildMetricCards(metrics: DashboardMetric[]): MetricCardViewModel[] {
  return metrics.map((metric) => ({
    ...metric,
    percentChange: calculatePercentChange(metric.value, metric.previousValue),
    formattedValue: formatMetricValue(metric.value, metric.unit),
  }));
}

export function buildLearnerFunnel(totalLearners: number, activeLearners: number, completedLearners: number): FunnelStep[] {
  const safeTotal = Math.max(totalLearners, 1);
  const safeActive = Math.max(activeLearners, 1);

  return [
    {
      id: 'funnel-enrolled',
      label: 'Enrolled',
      count: totalLearners,
      conversionRate: 100,
    },
    {
      id: 'funnel-active',
      label: 'Active',
      count: activeLearners,
      conversionRate: Math.round((activeLearners / safeTotal) * 100),
    },
    {
      id: 'funnel-completed',
      label: 'Completed',
      count: completedLearners,
      conversionRate: Math.round((completedLearners / safeActive) * 100),
    },
  ];
}

export function getSkillRankings(skillScores: Record<string, number>, direction: 'asc' | 'desc', limit = 4): string[] {
  return Object.entries(skillScores)
    .sort((a, b) => (direction === 'asc' ? a[1] - b[1] : b[1] - a[1]))
    .slice(0, limit)
    .map(([skill]) => skill);
}

export function calculateCourseAnalytics(course: AtomcampCourse, learners: LearnerProfile[]) {
  const enrolledLearners = learners.filter((learner) =>
    learner.courseProgress.some((progress) => progress.courseId === course.id),
  );
  const progressItems = enrolledLearners.flatMap((learner) =>
    learner.courseProgress.filter((progress) => progress.courseId === course.id),
  );
  const activeLearners = progressItems.filter((progress) => progress.status === 'in-progress').length;
  const completedLearners = progressItems.filter(
    (progress) => progress.status === 'completed' || progress.progressPercent >= 95,
  ).length;
  const averageProgress = progressItems.length
    ? Math.round(progressItems.reduce((total, progress) => total + progress.progressPercent, 0) / progressItems.length)
    : 0;
  const averageQuizScore = progressItems.length
    ? Math.round(progressItems.reduce((total, progress) => total + progress.averageQuizScore, 0) / progressItems.length)
    : 0;
  const riskLearners = enrolledLearners.filter(
    (learner) => learner.status === 'at-risk' || learner.engagement.assignmentsOverdue >= 2,
  ).length;

  return {
    course,
    enrolledLearners: enrolledLearners.length,
    activeLearners,
    averageProgress,
    averageQuizScore,
    completionRate: progressItems.length ? Math.round((completedLearners / progressItems.length) * 100) : 0,
    riskLearners,
  };
}
