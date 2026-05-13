export type InsightType = 'risk' | 'performance' | 'engagement' | 'content-gap' | 'opportunity';
export type InsightSeverity = 'low' | 'medium' | 'high' | 'critical';

export interface InstructorInsight {
  id: string;
  courseId: string;
  type: InsightType;
  severity: InsightSeverity;
  title: string;
  summary: string;
  impactedLearnerIds: string[];
  suggestedActions: string[];
  createdAt: string;
  confidence: number;
}

export interface CohortSummary {
  id: string;
  courseId: string;
  instructorName: string;
  cohortName: string;
  activeLearners: number;
  averageProgressPercent: number;
  averageQuizScore: number;
  completionRate: number;
  atRiskLearners: number;
  topPerformingSkill: string;
  weakestSkill: string;
}

export const instructorInsights: InstructorInsight[] = [
  {
    id: 'insight-001',
    courseId: 'course-machine-learning-applied',
    type: 'risk',
    severity: 'high',
    title: 'ML cohort needs intervention on evaluation concepts',
    summary: 'Several learners are scoring below the expected threshold in model evaluation and feature engineering modules.',
    impactedLearnerIds: ['learner-002'],
    suggestedActions: [
      'Schedule a 30-minute revision session on precision, recall, F1, and confusion matrices',
      'Share an extra notebook with guided metric interpretation examples',
      'Assign a smaller practice task before the next capstone milestone',
    ],
    createdAt: '2026-05-12T12:00:00.000Z',
    confidence: 0.86,
  },
  {
    id: 'insight-002',
    courseId: 'course-python-data-foundations',
    type: 'content-gap',
    severity: 'medium',
    title: 'SQL readiness gap before business analytics track',
    summary: 'Learners moving from Python foundations into business analytics need stronger SQL preparation.',
    impactedLearnerIds: ['learner-001'],
    suggestedActions: [
      'Recommend a SQL bridge lesson after pandas aggregation',
      'Create a mini challenge that compares pandas groupby with SQL GROUP BY',
      'Add quiz questions on joins and filtering before course transition',
    ],
    createdAt: '2026-05-11T10:30:00.000Z',
    confidence: 0.78,
  },
  {
    id: 'insight-003',
    courseId: 'course-ai-productivity',
    type: 'opportunity',
    severity: 'low',
    title: 'High engagement learners ready for workflow automation challenge',
    summary: 'Highly engaged learners have completed prompt design and can be pushed toward a stronger portfolio output.',
    impactedLearnerIds: ['learner-003'],
    suggestedActions: [
      'Offer an optional workflow automation badge',
      'Ask learners to document before-and-after productivity improvements',
      'Use peer review to improve prompt templates',
    ],
    createdAt: '2026-05-12T09:15:00.000Z',
    confidence: 0.82,
  },
  {
    id: 'insight-004',
    courseId: 'course-product-management-tech',
    type: 'engagement',
    severity: 'critical',
    title: 'Inactive learner requires re-engagement support',
    summary: 'One learner has paused progress and has not returned for more than two weeks.',
    impactedLearnerIds: ['learner-005'],
    suggestedActions: [
      'Send a personalized check-in message',
      'Offer a revised weekly plan with lower workload',
      'Recommend catching up through recorded sessions before attempting assignments',
    ],
    createdAt: '2026-05-10T15:45:00.000Z',
    confidence: 0.91,
  },
];

export const cohortSummaries: CohortSummary[] = [
  {
    id: 'cohort-python-may-2026',
    courseId: 'course-python-data-foundations',
    instructorName: 'Nimra Qureshi',
    cohortName: 'Python Data Foundations - May 2026',
    activeLearners: 38,
    averageProgressPercent: 51,
    averageQuizScore: 74,
    completionRate: 0.42,
    atRiskLearners: 6,
    topPerformingSkill: 'data-storytelling',
    weakestSkill: 'sql',
  },
  {
    id: 'cohort-ai-productivity-may-2026',
    courseId: 'course-ai-productivity',
    instructorName: 'Zain Ali',
    cohortName: 'AI Productivity - May 2026',
    activeLearners: 54,
    averageProgressPercent: 69,
    averageQuizScore: 82,
    completionRate: 0.58,
    atRiskLearners: 4,
    topPerformingSkill: 'ai-literacy',
    weakestSkill: 'workflow-automation',
  },
  {
    id: 'cohort-ml-applied-april-2026',
    courseId: 'course-machine-learning-applied',
    instructorName: 'Danish Farooq',
    cohortName: 'Applied ML - April 2026',
    activeLearners: 27,
    averageProgressPercent: 36,
    averageQuizScore: 66,
    completionRate: 0.25,
    atRiskLearners: 9,
    topPerformingSkill: 'python',
    weakestSkill: 'model-evaluation',
  },
  {
    id: 'cohort-cloud-april-2026',
    courseId: 'course-cloud-devops-foundations',
    instructorName: 'Laiba Saeed',
    cohortName: 'Cloud DevOps Foundations - April 2026',
    activeLearners: 31,
    averageProgressPercent: 44,
    averageQuizScore: 76,
    completionRate: 0.33,
    atRiskLearners: 5,
    topPerformingSkill: 'docker',
    weakestSkill: 'monitoring',
  },
];
