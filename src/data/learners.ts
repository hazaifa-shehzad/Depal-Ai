export type LearnerStatus = 'active' | 'inactive' | 'completed' | 'at-risk';
export type LearningPace = 'slow' | 'balanced' | 'fast';
export type LearningStyle = 'visual' | 'hands-on' | 'reading' | 'mixed';

export interface LearnerGoal {
  id: string;
  targetRole: 'data-analyst' | 'ai-productivity-specialist' | 'ml-engineer' | 'product-manager' | 'cloud-engineer';
  targetSkills: string[];
  deadlineWeeks: number;
  priority: 'low' | 'medium' | 'high';
}

export interface LearnerCourseProgress {
  courseId: string;
  progressPercent: number;
  completedModules: string[];
  averageQuizScore: number;
  lastActivityAt: string;
  status: 'not-started' | 'in-progress' | 'completed' | 'paused';
}

export interface LearnerEngagement {
  weeklyActiveDays: number;
  averageSessionMinutes: number;
  assignmentsSubmitted: number;
  assignmentsOverdue: number;
  forumPosts: number;
  mentorMessages: number;
  streakDays: number;
}

export interface LearnerProfile {
  id: string;
  name: string;
  email: string;
  city: string;
  status: LearnerStatus;
  joinedAt: string;
  currentRole: string;
  experienceLevel: 'student' | 'entry' | 'mid-career' | 'career-switcher';
  learningPace: LearningPace;
  learningStyle: LearningStyle;
  weeklyAvailabilityHours: number;
  goals: LearnerGoal[];
  skillScores: Record<string, number>;
  courseProgress: LearnerCourseProgress[];
  engagement: LearnerEngagement;
  riskSignals: string[];
}

export const learners: LearnerProfile[] = [
  {
    id: 'learner-001',
    name: 'Ayesha Khan',
    email: 'ayesha.khan@example.com',
    city: 'Lahore',
    status: 'active',
    joinedAt: '2026-03-02T09:30:00.000Z',
    currentRole: 'Business Graduate',
    experienceLevel: 'student',
    learningPace: 'balanced',
    learningStyle: 'hands-on',
    weeklyAvailabilityHours: 8,
    goals: [
      {
        id: 'goal-001',
        targetRole: 'data-analyst',
        targetSkills: ['python', 'sql', 'dashboards', 'data-storytelling'],
        deadlineWeeks: 12,
        priority: 'high',
      },
    ],
    skillScores: {
      python: 42,
      'data-cleaning': 38,
      pandas: 35,
      eda: 40,
      sql: 28,
      dashboards: 32,
      statistics: 36,
      'data-storytelling': 45,
    },
    courseProgress: [
      {
        courseId: 'course-python-data-foundations',
        progressPercent: 54,
        completedModules: ['module-python-basics'],
        averageQuizScore: 72,
        lastActivityAt: '2026-05-10T16:20:00.000Z',
        status: 'in-progress',
      },
    ],
    engagement: {
      weeklyActiveDays: 4,
      averageSessionMinutes: 46,
      assignmentsSubmitted: 5,
      assignmentsOverdue: 1,
      forumPosts: 3,
      mentorMessages: 2,
      streakDays: 6,
    },
    riskSignals: ['Needs SQL practice', 'One overdue assignment'],
  },
  {
    id: 'learner-002',
    name: 'Bilal Ahmed',
    email: 'bilal.ahmed@example.com',
    city: 'Islamabad',
    status: 'at-risk',
    joinedAt: '2026-02-18T11:00:00.000Z',
    currentRole: 'Junior Developer',
    experienceLevel: 'entry',
    learningPace: 'fast',
    learningStyle: 'mixed',
    weeklyAvailabilityHours: 6,
    goals: [
      {
        id: 'goal-002',
        targetRole: 'ml-engineer',
        targetSkills: ['machine-learning', 'model-evaluation', 'feature-engineering', 'ml-ethics'],
        deadlineWeeks: 16,
        priority: 'high',
      },
    ],
    skillScores: {
      python: 70,
      pandas: 62,
      statistics: 48,
      'machine-learning': 34,
      'model-evaluation': 30,
      'feature-engineering': 28,
      'ml-ethics': 22,
    },
    courseProgress: [
      {
        courseId: 'course-machine-learning-applied',
        progressPercent: 22,
        completedModules: [],
        averageQuizScore: 58,
        lastActivityAt: '2026-05-04T18:10:00.000Z',
        status: 'in-progress',
      },
    ],
    engagement: {
      weeklyActiveDays: 1,
      averageSessionMinutes: 24,
      assignmentsSubmitted: 1,
      assignmentsOverdue: 3,
      forumPosts: 0,
      mentorMessages: 0,
      streakDays: 0,
    },
    riskSignals: ['Low activity', 'Repeated quiz attempts', 'Multiple overdue assignments'],
  },
  {
    id: 'learner-003',
    name: 'Mehak Raza',
    email: 'mehak.raza@example.com',
    city: 'Karachi',
    status: 'active',
    joinedAt: '2026-04-12T14:15:00.000Z',
    currentRole: 'Marketing Executive',
    experienceLevel: 'mid-career',
    learningPace: 'balanced',
    learningStyle: 'visual',
    weeklyAvailabilityHours: 5,
    goals: [
      {
        id: 'goal-003',
        targetRole: 'ai-productivity-specialist',
        targetSkills: ['prompt-engineering', 'ai-literacy', 'workflow-automation'],
        deadlineWeeks: 6,
        priority: 'medium',
      },
    ],
    skillScores: {
      'ai-literacy': 68,
      'prompt-engineering': 61,
      'workflow-automation': 40,
      'critical-thinking': 74,
    },
    courseProgress: [
      {
        courseId: 'course-ai-productivity',
        progressPercent: 76,
        completedModules: ['module-ai-literacy', 'module-prompt-design'],
        averageQuizScore: 84,
        lastActivityAt: '2026-05-12T08:05:00.000Z',
        status: 'in-progress',
      },
    ],
    engagement: {
      weeklyActiveDays: 5,
      averageSessionMinutes: 34,
      assignmentsSubmitted: 6,
      assignmentsOverdue: 0,
      forumPosts: 6,
      mentorMessages: 3,
      streakDays: 12,
    },
    riskSignals: [],
  },
  {
    id: 'learner-004',
    name: 'Hamza Tariq',
    email: 'hamza.tariq@example.com',
    city: 'Rawalpindi',
    status: 'active',
    joinedAt: '2026-01-21T10:45:00.000Z',
    currentRole: 'Software Engineer',
    experienceLevel: 'entry',
    learningPace: 'fast',
    learningStyle: 'hands-on',
    weeklyAvailabilityHours: 10,
    goals: [
      {
        id: 'goal-004',
        targetRole: 'cloud-engineer',
        targetSkills: ['cloud', 'devops', 'ci-cd', 'docker', 'monitoring'],
        deadlineWeeks: 10,
        priority: 'high',
      },
    ],
    skillScores: {
      cloud: 44,
      devops: 39,
      'ci-cd': 32,
      docker: 47,
      monitoring: 26,
      'problem-solving': 78,
    },
    courseProgress: [
      {
        courseId: 'course-cloud-devops-foundations',
        progressPercent: 48,
        completedModules: ['module-cloud-basics'],
        averageQuizScore: 79,
        lastActivityAt: '2026-05-11T21:15:00.000Z',
        status: 'in-progress',
      },
    ],
    engagement: {
      weeklyActiveDays: 4,
      averageSessionMinutes: 58,
      assignmentsSubmitted: 4,
      assignmentsOverdue: 0,
      forumPosts: 2,
      mentorMessages: 1,
      streakDays: 8,
    },
    riskSignals: ['Needs monitoring practice'],
  },
  {
    id: 'learner-005',
    name: 'Sara Nadeem',
    email: 'sara.nadeem@example.com',
    city: 'Peshawar',
    status: 'inactive',
    joinedAt: '2026-02-01T13:20:00.000Z',
    currentRole: 'Operations Associate',
    experienceLevel: 'career-switcher',
    learningPace: 'slow',
    learningStyle: 'reading',
    weeklyAvailabilityHours: 3,
    goals: [
      {
        id: 'goal-005',
        targetRole: 'product-manager',
        targetSkills: ['product-thinking', 'user-research', 'prioritization', 'roadmapping'],
        deadlineWeeks: 14,
        priority: 'medium',
      },
    ],
    skillScores: {
      'product-thinking': 46,
      'user-research': 30,
      prioritization: 36,
      roadmapping: 25,
      'stakeholder-management': 58,
    },
    courseProgress: [
      {
        courseId: 'course-product-management-tech',
        progressPercent: 18,
        completedModules: [],
        averageQuizScore: 64,
        lastActivityAt: '2026-04-26T17:00:00.000Z',
        status: 'paused',
      },
    ],
    engagement: {
      weeklyActiveDays: 0,
      averageSessionMinutes: 0,
      assignmentsSubmitted: 1,
      assignmentsOverdue: 2,
      forumPosts: 0,
      mentorMessages: 0,
      streakDays: 0,
    },
    riskSignals: ['Inactive for more than two weeks', 'Low weekly availability'],
  },
];

export const learnerMap = new Map(learners.map((learner) => [learner.id, learner]));

export function getLearnerById(learnerId: string): LearnerProfile | undefined {
  return learnerMap.get(learnerId);
}
