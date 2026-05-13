import { atomcampCourses } from '../../data/atomcamp-courses';
import { getLearnerById } from '../../data/learners';
import {
  buildLearningPathSteps,
  buildMilestones,
  calculateKnowledgeGaps,
  calculateReadinessScore,
  getNextBestAction,
  rankCoursesForGaps,
  resolveTargetRole,
} from './learning-path.utils';
import type { LearningPathRequest, LearningPathResult } from './learning-path.types';

export function generateLearningPath(request: LearningPathRequest): LearningPathResult {
  const learner = getLearnerById(request.learnerId);

  if (!learner) {
    throw new Error(`Learner not found: ${request.learnerId}`);
  }

  const targetRole = resolveTargetRole(learner, request.targetRole);
  const knowledgeGaps = calculateKnowledgeGaps(learner, targetRole);
  const recommendedCourses = rankCoursesForGaps(
    atomcampCourses,
    learner,
    knowledgeGaps,
    request.maxCourses ?? 3,
    request.includeCompletedCourses ?? false,
  );
  const steps = buildLearningPathSteps(recommendedCourses, knowledgeGaps);
  const milestones = buildMilestones(steps, learner.weeklyAvailabilityHours);
  const totalEstimatedHours = steps.reduce((total, step) => total + step.estimatedHours, 0);
  const estimatedWeeks = Math.max(1, Math.ceil(totalEstimatedHours / Math.max(learner.weeklyAvailabilityHours, 1)));
  const averageGapScore = knowledgeGaps.length
    ? Math.round(knowledgeGaps.reduce((total, gap) => total + gap.gap, 0) / knowledgeGaps.length)
    : 0;
  const readinessScore = calculateReadinessScore(knowledgeGaps);

  return {
    learner,
    status: recommendedCourses.length > 0 ? 'ready' : 'needs-diagnostic',
    targetRole,
    knowledgeGaps,
    recommendedCourses,
    steps,
    milestones,
    summary: {
      totalEstimatedHours,
      estimatedWeeks,
      weeklyHours: learner.weeklyAvailabilityHours,
      averageGapScore,
      readinessScore,
    },
    nextBestAction: getNextBestAction(steps, knowledgeGaps),
    generatedAt: new Date().toISOString(),
  };
}

export function generateLearningPathsForAllLearners(): LearningPathResult[] {
  return ['learner-001', 'learner-002', 'learner-003', 'learner-004', 'learner-005'].map((learnerId) =>
    generateLearningPath({ learnerId }),
  );
}
