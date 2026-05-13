import { cohortSummaries, instructorInsights } from '../../data/instructor-insights';
import { getLearnerById, learners } from '../../data/learners';
import { predictAllLearnerRisks, predictLearnerRisk } from '../risk-prediction/risk-prediction.service';
import {
  buildLearnerSignals,
  buildTopicHeatmap,
  createInstructorRecommendations,
  createRecommendedInstructorMessage,
  getLearnerStrengths,
  getLearnerWeaknesses,
} from './instructor.utils';
import type { InstructorDashboard, LearnerDrilldown } from './instructor.types';

export function getInstructorDashboard(courseId?: string): InstructorDashboard {
  const scopedInsights = courseId
    ? instructorInsights.filter((insight) => insight.courseId === courseId)
    : instructorInsights;
  const scopedCohorts = courseId
    ? cohortSummaries.filter((cohort) => cohort.courseId === courseId)
    : cohortSummaries;
  const scopedLearners = courseId
    ? learners.filter((learner) => learner.courseProgress.some((progress) => progress.courseId === courseId))
    : learners;
  const riskPredictions = predictAllLearnerRisks();

  return {
    courseId,
    cohortSummaries: scopedCohorts,
    insights: scopedInsights,
    learnerSignals: buildLearnerSignals(scopedLearners, courseId),
    recommendations: createInstructorRecommendations(scopedInsights, riskPredictions),
    topicHeatmap: buildTopicHeatmap(scopedLearners),
    generatedAt: new Date().toISOString(),
  };
}

export function getLearnerDrilldown(learnerId: string): LearnerDrilldown {
  const learner = getLearnerById(learnerId);

  if (!learner) {
    throw new Error(`Learner not found: ${learnerId}`);
  }

  const risk = predictLearnerRisk(learnerId);

  return {
    learner,
    risk,
    strengths: getLearnerStrengths(learner),
    weaknesses: getLearnerWeaknesses(learner),
    recommendedMessage: createRecommendedInstructorMessage(learner, risk),
  };
}
