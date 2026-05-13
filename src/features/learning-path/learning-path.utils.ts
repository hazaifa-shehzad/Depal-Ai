import type { AtomcampCourse } from '../../data/atomcamp-courses';
import type { LearnerGoal, LearnerProfile } from '../../data/learners';
import type {
  KnowledgeGap,
  LearningPathCourse,
  LearningPathMilestone,
  LearningPathStep,
} from './learning-path.types';

const ROLE_SKILL_TARGETS: Record<LearnerGoal['targetRole'], Record<string, number>> = {
  'data-analyst': {
    python: 70,
    pandas: 70,
    sql: 75,
    dashboards: 70,
    statistics: 65,
    'data-storytelling': 75,
  },
  'ai-productivity-specialist': {
    'ai-literacy': 75,
    'prompt-engineering': 80,
    'workflow-automation': 70,
    'critical-thinking': 75,
  },
  'ml-engineer': {
    python: 80,
    pandas: 75,
    statistics: 75,
    'machine-learning': 80,
    'model-evaluation': 80,
    'feature-engineering': 75,
    'ml-ethics': 65,
  },
  'product-manager': {
    'product-thinking': 75,
    'user-research': 70,
    prioritization: 75,
    roadmapping: 70,
    'stakeholder-management': 75,
  },
  'cloud-engineer': {
    cloud: 75,
    devops: 75,
    'ci-cd': 75,
    docker: 70,
    monitoring: 70,
  },
};

function clamp(value: number, min = 0, max = 100): number {
  return Math.min(Math.max(value, min), max);
}

function getPriority(gap: number): KnowledgeGap['priority'] {
  if (gap >= 35) return 'high';
  if (gap >= 18) return 'medium';
  return 'low';
}

export function getTargetSkillProfile(targetRole: LearnerGoal['targetRole']): Record<string, number> {
  return ROLE_SKILL_TARGETS[targetRole];
}

export function resolveTargetRole(learner: LearnerProfile, targetRole?: LearnerGoal['targetRole']): LearnerGoal['targetRole'] {
  return targetRole ?? learner.goals[0]?.targetRole ?? 'data-analyst';
}

export function calculateKnowledgeGaps(
  learner: LearnerProfile,
  targetRole: LearnerGoal['targetRole'],
): KnowledgeGap[] {
  const targetProfile = getTargetSkillProfile(targetRole);

  return Object.entries(targetProfile)
    .map(([skill, targetScore]) => {
      const currentScore = clamp(learner.skillScores[skill] ?? 0);
      const gap = clamp(targetScore - currentScore);

      return {
        skill,
        currentScore,
        targetScore,
        gap,
        priority: getPriority(gap),
      } satisfies KnowledgeGap;
    })
    .filter((gap) => gap.gap > 0)
    .sort((a, b) => b.gap - a.gap);
}

export function rankCoursesForGaps(
  courses: AtomcampCourse[],
  learner: LearnerProfile,
  gaps: KnowledgeGap[],
  maxCourses = 3,
  includeCompletedCourses = false,
): LearningPathCourse[] {
  const completedCourseIds = new Set(
    learner.courseProgress
      .filter((progress) => progress.status === 'completed' || progress.progressPercent >= 95)
      .map((progress) => progress.courseId),
  );

  const highPrioritySkills = new Set(gaps.filter((gap) => gap.priority === 'high').map((gap) => gap.skill));
  const gapScoreBySkill = new Map(gaps.map((gap) => [gap.skill, gap.gap]));

  return courses
    .filter((course) => includeCompletedCourses || !completedCourseIds.has(course.id))
    .map((course) => {
      const matchedSkills = course.skills.filter((skill) => gapScoreBySkill.has(skill));
      const skillCoverageScore = matchedSkills.reduce((total, skill) => total + (gapScoreBySkill.get(skill) ?? 0), 0);
      const highPriorityBonus = matchedSkills.filter((skill) => highPrioritySkills.has(skill)).length * 12;
      const levelFitBonus = course.difficulty === 'foundation' && learner.experienceLevel === 'student' ? 8 : 0;
      const progressPenalty = learner.courseProgress.some((progress) => progress.courseId === course.id) ? -6 : 0;
      const relevanceScore = clamp(skillCoverageScore + highPriorityBonus + levelFitBonus + progressPenalty, 0, 100);

      return {
        course,
        relevanceScore,
        matchedSkills,
        reason:
          matchedSkills.length > 0
            ? `Covers ${matchedSkills.slice(0, 3).join(', ')} gaps for the learner's target role.`
            : 'Useful as supporting content for the learner pathway.',
      } satisfies LearningPathCourse;
    })
    .filter((recommendation) => recommendation.relevanceScore > 0)
    .sort((a, b) => b.relevanceScore - a.relevanceScore)
    .slice(0, maxCourses);
}

export function buildLearningPathSteps(recommendedCourses: LearningPathCourse[], gaps: KnowledgeGap[]): LearningPathStep[] {
  const gapSkills = new Set(gaps.map((gap) => gap.skill));
  let order = 1;

  return recommendedCourses.flatMap(({ course }) =>
    course.modules.map((module) => {
      const focusSkills = course.skills.filter((skill) => gapSkills.has(skill));
      const firstOutcome = module.outcomes[0] ?? `Complete ${module.title}`;

      return {
        id: `step-${course.id}-${module.id}`,
        order: order++,
        courseId: course.id,
        courseTitle: course.title,
        moduleId: module.id,
        moduleTitle: module.title,
        estimatedHours: module.estimatedHours,
        focusSkills,
        objective: firstOutcome,
        checkpoint: `Submit the ${module.assessmentType.replace('-', ' ')} for ${module.title}.`,
      } satisfies LearningPathStep;
    }),
  );
}

export function buildMilestones(steps: LearningPathStep[], weeklyHours: number): LearningPathMilestone[] {
  if (steps.length === 0) return [];

  const safeWeeklyHours = Math.max(weeklyHours, 1);
  const milestones: LearningPathMilestone[] = [];
  let accumulatedHours = 0;
  let bucket: LearningPathStep[] = [];
  let milestoneIndex = 1;

  for (const step of steps) {
    bucket.push(step);
    accumulatedHours += step.estimatedHours;

    if (accumulatedHours >= safeWeeklyHours * 2 || step.order === steps.length) {
      milestones.push({
        id: `milestone-${milestoneIndex}`,
        title: `Milestone ${milestoneIndex}: ${bucket[bucket.length - 1]?.moduleTitle ?? 'Learning checkpoint'}`,
        dueWeek: Math.ceil(accumulatedHours / safeWeeklyHours),
        requiredStepIds: bucket.map((item) => item.id),
        successCriteria: [
          'Complete all assigned learning steps',
          'Score at least 70% on the checkpoint assessment',
          'Write one reflection on what was learned and where support is still needed',
        ],
      });

      bucket = [];
      milestoneIndex += 1;
    }
  }

  return milestones;
}

export function calculateReadinessScore(gaps: KnowledgeGap[]): number {
  if (gaps.length === 0) return 100;
  const averageGap = gaps.reduce((total, gap) => total + gap.gap, 0) / gaps.length;
  return clamp(Math.round(100 - averageGap));
}

export function getNextBestAction(steps: LearningPathStep[], gaps: KnowledgeGap[]): string {
  const highestGap = gaps[0];
  const nextStep = steps[0];

  if (!highestGap || !nextStep) {
    return 'Start with a diagnostic quiz to confirm current skill level.';
  }

  return `Start ${nextStep.moduleTitle} and focus on improving ${highestGap.skill} first.`;
}
