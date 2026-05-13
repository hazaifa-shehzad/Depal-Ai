import { atomcampCourses } from '../../data/atomcamp-courses';
import { dashboardMetrics, learnerActivitySeries, skillDemand } from '../../data/dashboard-metrics';
import { getLearnerById, learners } from '../../data/learners';
import {
  buildLearnerFunnel,
  buildMetricCards,
  calculateCourseAnalytics,
  getSkillRankings,
} from './analytics.utils';
import type { AdminAnalyticsSummary, LearnerAnalyticsSummary } from './analytics.types';

export function getAdminAnalytics(): AdminAnalyticsSummary {
  const totalLearners = learners.length;
  const activeLearners = learners.filter((learner) => learner.status === 'active' || learner.status === 'at-risk').length;
  const completedLearners = learners.filter((learner) =>
    learner.courseProgress.some((progress) => progress.status === 'completed' || progress.progressPercent >= 95),
  ).length;

  return {
    metrics: buildMetricCards(dashboardMetrics),
    activitySeries: learnerActivitySeries,
    skillDemand,
    learnerFunnel: buildLearnerFunnel(totalLearners, activeLearners, completedLearners),
    courseAnalytics: atomcampCourses.map((course) => calculateCourseAnalytics(course, learners)),
    generatedAt: new Date().toISOString(),
  };
}

export function getLearnerAnalytics(learnerId: string): LearnerAnalyticsSummary {
  const learner = getLearnerById(learnerId);

  if (!learner) {
    throw new Error(`Learner not found: ${learnerId}`);
  }

  const completedCourses = learner.courseProgress.filter(
    (progress) => progress.status === 'completed' || progress.progressPercent >= 95,
  ).length;
  const activeCourses = learner.courseProgress.filter((progress) => progress.status === 'in-progress').length;
  const averageProgress = learner.courseProgress.length
    ? Math.round(learner.courseProgress.reduce((total, progress) => total + progress.progressPercent, 0) / learner.courseProgress.length)
    : 0;
  const averageQuizScore = learner.courseProgress.length
    ? Math.round(learner.courseProgress.reduce((total, progress) => total + progress.averageQuizScore, 0) / learner.courseProgress.length)
    : 0;

  return {
    learnerId: learner.id,
    completedCourses,
    activeCourses,
    averageProgress,
    averageQuizScore,
    strongestSkills: getSkillRankings(learner.skillScores, 'desc'),
    weakestSkills: getSkillRankings(learner.skillScores, 'asc'),
  };
}
