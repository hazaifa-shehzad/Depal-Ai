import type { AtomcampCourse } from '../../data/atomcamp-courses';
import type { DashboardMetric, SkillDemandPoint, TimeSeriesPoint } from '../../data/dashboard-metrics';

export type AnalyticsSegment = 'all' | 'course' | 'city' | 'target-role' | 'risk-level';

export interface MetricCardViewModel extends DashboardMetric {
  percentChange: number;
  formattedValue: string;
}

export interface FunnelStep {
  id: string;
  label: string;
  count: number;
  conversionRate: number;
}

export interface CourseAnalytics {
  course: AtomcampCourse;
  enrolledLearners: number;
  activeLearners: number;
  averageProgress: number;
  averageQuizScore: number;
  completionRate: number;
  riskLearners: number;
}

export interface AdminAnalyticsSummary {
  metrics: MetricCardViewModel[];
  activitySeries: TimeSeriesPoint[];
  skillDemand: SkillDemandPoint[];
  learnerFunnel: FunnelStep[];
  courseAnalytics: CourseAnalytics[];
  generatedAt: string;
}

export interface LearnerAnalyticsSummary {
  learnerId: string;
  completedCourses: number;
  activeCourses: number;
  averageProgress: number;
  averageQuizScore: number;
  strongestSkills: string[];
  weakestSkills: string[];
}
