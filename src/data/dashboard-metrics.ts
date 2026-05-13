export type MetricTrend = 'up' | 'down' | 'flat';

export interface DashboardMetric {
  id: string;
  label: string;
  value: number;
  unit?: string;
  previousValue: number;
  trend: MetricTrend;
  description: string;
}

export interface TimeSeriesPoint {
  date: string;
  enrollments: number;
  completions: number;
  activeLearners: number;
  averageQuizScore: number;
}

export interface SkillDemandPoint {
  skill: string;
  demandScore: number;
  learnerInterest: number;
  courseCoverage: number;
}

export const dashboardMetrics: DashboardMetric[] = [
  {
    id: 'total-learners',
    label: 'Total learners',
    value: 4670,
    previousValue: 4310,
    trend: 'up',
    description: 'All learners enrolled across atomcamp learning programs.',
  },
  {
    id: 'active-learners',
    label: 'Active learners',
    value: 2195,
    previousValue: 2040,
    trend: 'up',
    description: 'Learners with at least one meaningful activity in the last seven days.',
  },
  {
    id: 'completion-rate',
    label: 'Completion rate',
    value: 62,
    unit: '%',
    previousValue: 57,
    trend: 'up',
    description: 'Weighted average completion rate across active cohorts.',
  },
  {
    id: 'at-risk-learners',
    label: 'At-risk learners',
    value: 164,
    previousValue: 188,
    trend: 'down',
    description: 'Learners predicted to need instructor or mentor support.',
  },
  {
    id: 'avg-quiz-score',
    label: 'Average quiz score',
    value: 76,
    unit: '%',
    previousValue: 73,
    trend: 'up',
    description: 'Average score across quizzes submitted in the selected period.',
  },
  {
    id: 'mentor-response-time',
    label: 'Mentor response time',
    value: 6.4,
    unit: 'hrs',
    previousValue: 8.1,
    trend: 'down',
    description: 'Average time mentors take to respond to learner messages.',
  },
];

export const learnerActivitySeries: TimeSeriesPoint[] = [
  { date: '2026-05-06', enrollments: 62, completions: 31, activeLearners: 1840, averageQuizScore: 73 },
  { date: '2026-05-07', enrollments: 74, completions: 36, activeLearners: 1902, averageQuizScore: 75 },
  { date: '2026-05-08', enrollments: 81, completions: 34, activeLearners: 1986, averageQuizScore: 74 },
  { date: '2026-05-09', enrollments: 56, completions: 29, activeLearners: 2010, averageQuizScore: 76 },
  { date: '2026-05-10', enrollments: 70, completions: 41, activeLearners: 2075, averageQuizScore: 77 },
  { date: '2026-05-11', enrollments: 88, completions: 46, activeLearners: 2142, averageQuizScore: 78 },
  { date: '2026-05-12', enrollments: 92, completions: 52, activeLearners: 2195, averageQuizScore: 76 },
];

export const skillDemand: SkillDemandPoint[] = [
  { skill: 'python', demandScore: 91, learnerInterest: 88, courseCoverage: 84 },
  { skill: 'sql', demandScore: 86, learnerInterest: 74, courseCoverage: 63 },
  { skill: 'prompt-engineering', demandScore: 79, learnerInterest: 82, courseCoverage: 70 },
  { skill: 'machine-learning', demandScore: 82, learnerInterest: 68, courseCoverage: 61 },
  { skill: 'cloud', demandScore: 76, learnerInterest: 57, courseCoverage: 52 },
  { skill: 'data-storytelling', demandScore: 72, learnerInterest: 65, courseCoverage: 68 },
];
