import type { AtomcampCourse } from '../../data/atomcamp-courses';
import type { LearnerGoal, LearnerProfile } from '../../data/learners';

export type LearningPathPriority = 'low' | 'medium' | 'high';
export type LearningPathStatus = 'ready' | 'needs-diagnostic' | 'blocked';

export interface LearningPathRequest {
  learnerId: string;
  targetRole?: LearnerGoal['targetRole'];
  maxCourses?: number;
  includeCompletedCourses?: boolean;
}

export interface KnowledgeGap {
  skill: string;
  currentScore: number;
  targetScore: number;
  gap: number;
  priority: LearningPathPriority;
}

export interface LearningPathCourse {
  course: AtomcampCourse;
  relevanceScore: number;
  matchedSkills: string[];
  reason: string;
}

export interface LearningPathStep {
  id: string;
  order: number;
  courseId: string;
  courseTitle: string;
  moduleId: string;
  moduleTitle: string;
  estimatedHours: number;
  focusSkills: string[];
  objective: string;
  checkpoint: string;
}

export interface LearningPathMilestone {
  id: string;
  title: string;
  dueWeek: number;
  requiredStepIds: string[];
  successCriteria: string[];
}

export interface LearningPathSummary {
  totalEstimatedHours: number;
  estimatedWeeks: number;
  weeklyHours: number;
  averageGapScore: number;
  readinessScore: number;
}

export interface LearningPathResult {
  learner: LearnerProfile;
  status: LearningPathStatus;
  targetRole: LearnerGoal['targetRole'];
  knowledgeGaps: KnowledgeGap[];
  recommendedCourses: LearningPathCourse[];
  steps: LearningPathStep[];
  milestones: LearningPathMilestone[];
  summary: LearningPathSummary;
  nextBestAction: string;
  generatedAt: string;
}
