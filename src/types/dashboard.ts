import type { CourseCategory } from "./course";
import type { RiskLevel, RiskOverview } from "./risk";
import type { UserRole } from "./role";

export type DashboardPeriod = "7d" | "30d" | "90d" | "12m";

export type MetricTrendDirection = "up" | "down" | "neutral";

export interface DashboardMetric {
  id: string;
  label: string;
  value: number;
  displayValue?: string;
  helperText?: string;
  trendValue?: number;
  trendDirection?: MetricTrendDirection;
}

export interface DashboardMetrics {
  totalLearners: DashboardMetric;
  activeLearners: DashboardMetric;
  completionRate: DashboardMetric;
  averageProgress: DashboardMetric;
  averageScore: DashboardMetric;
  atRiskLearners: DashboardMetric;
}

export interface TimeSeriesPoint {
  date: string;
  label?: string;
  value: number;
  previousValue?: number;
}

export interface CourseAnalytics {
  courseId: string;
  courseTitle: string;
  category: CourseCategory;
  enrolledLearners: number;
  activeLearners: number;
  completionRate: number;
  averageScore: number;
  averageProgress: number;
  riskDistribution: Record<RiskLevel, number>;
}

export interface InstructorInsight {
  id: string;
  instructorId: string;
  title: string;
  summary: string;
  severity: "info" | "warning" | "success" | "danger";
  actionLabel?: string;
  actionHref?: string;
  createdAt: string;
}

export interface DashboardFilters {
  period: DashboardPeriod;
  courseId: string | "all";
  cohortId: string | "all";
  roleView: UserRole | "all";
  search: string;
}

export interface DashboardSnapshot {
  metrics: DashboardMetrics;
  learnerTrend: TimeSeriesPoint[];
  scoreTrend: TimeSeriesPoint[];
  courseAnalytics: CourseAnalytics[];
  riskOverview: RiskOverview;
  insights: InstructorInsight[];
  generatedAt: string;
}
