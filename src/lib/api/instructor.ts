import { APP_ROUTES } from "@/lib/constants/routes";
import { http, type ApiResponse } from "./client";
import type { DashboardFilters } from "@/lib/validations/filters.schema";

export interface StrugglingLearner {
  id: string;
  name: string;
  email?: string;
  courseId: string;
  courseTitle: string;
  riskScore: number;
  riskLevel: "low" | "medium" | "high";
  weakTopics: string[];
  lastActiveAt: string;
}

export interface InstructorInsight {
  id: string;
  title: string;
  summary: string;
  severity: "info" | "warning" | "critical";
  courseId?: string;
  metric?: string;
  action: string;
  createdAt: string;
}

export interface InstructorDashboard {
  insights: InstructorInsight[];
  strugglingLearners: StrugglingLearner[];
  classPerformance: {
    averageProgress: number;
    averageQuizScore: number;
    completionRate: number;
    engagementRate: number;
  };
}

export interface InstructorInsightPayload {
  instructorId: string;
  courseId?: string;
  filters?: Partial<DashboardFilters>;
  includeLearners?: boolean;
}

export async function getInstructorInsights(
  filters: Partial<DashboardFilters> & { instructorId?: string } = {},
): Promise<InstructorDashboard> {
  const response = await http.get<ApiResponse<InstructorDashboard>>(APP_ROUTES.api.instructorInsights, {
    params: filters,
  });
  return response.data;
}

export async function generateInstructorInsights(
  payload: InstructorInsightPayload,
): Promise<InstructorDashboard> {
  const response = await http.post<ApiResponse<InstructorDashboard>, InstructorInsightPayload>(
    APP_ROUTES.api.instructorInsights,
    payload,
  );
  return response.data;
}
