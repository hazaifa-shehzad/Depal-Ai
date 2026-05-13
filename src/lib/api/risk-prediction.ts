import { APP_ROUTES } from "@/lib/constants/routes";
import { http, type ApiResponse } from "./client";
import type { RiskLevel, RiskSignals } from "@/lib/utils/risk-score";

export interface LearnerActivitySignal extends RiskSignals {
  learnerId: string;
  courseId: string;
  completedLessons?: number;
  totalLessons?: number;
  averageSessionMinutes?: number;
  lastAssessmentScore?: number;
}

export interface RiskPrediction {
  learnerId: string;
  courseId: string;
  score: number;
  level: RiskLevel;
  confidence: number;
  reasons: string[];
  recommendedActions: string[];
  generatedAt: string;
}

export interface RiskPredictionPayload {
  learner: {
    id: string;
    name: string;
    email?: string;
  };
  courseId: string;
  signals: LearnerActivitySignal;
}

export interface RiskSummary {
  totalLearners: number;
  lowRisk: number;
  mediumRisk: number;
  highRisk: number;
  averageRiskScore: number;
  topReasons: string[];
}

export async function getRiskPrediction(params: {
  learnerId: string;
  courseId?: string;
}): Promise<RiskPrediction> {
  const response = await http.get<ApiResponse<RiskPrediction>>(APP_ROUTES.api.riskPrediction, {
    params,
  });
  return response.data;
}

export async function predictRisk(payload: RiskPredictionPayload): Promise<RiskPrediction> {
  const response = await http.post<ApiResponse<RiskPrediction>, RiskPredictionPayload>(
    APP_ROUTES.api.riskPrediction,
    payload,
  );
  return response.data;
}

export async function getRiskSummary(courseId?: string): Promise<RiskSummary> {
  const response = await http.get<ApiResponse<RiskSummary>>(APP_ROUTES.api.riskPrediction, {
    params: { courseId, summary: true },
  });
  return response.data;
}
