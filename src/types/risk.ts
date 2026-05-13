export type RiskLevel = "low" | "medium" | "high" | "critical";

export type RiskFactorCategory =
  | "attendance"
  | "assessment"
  | "engagement"
  | "progress"
  | "feedback"
  | "behavior";

export type InterventionStatus = "planned" | "in-progress" | "completed" | "cancelled";

export interface RiskFactor {
  id: string;
  category: RiskFactorCategory;
  label: string;
  description: string;
  impactScore: number;
  evidence: string[];
}

export interface RiskPrediction {
  id: string;
  learnerId: string;
  courseId?: string;
  riskLevel: RiskLevel;
  riskScore: number;
  confidence: number;
  factors: RiskFactor[];
  recommendedActions: string[];
  predictedAt: string;
  modelVersion?: string;
}

export interface RiskHistoryPoint {
  learnerId: string;
  date: string;
  riskScore: number;
  riskLevel: RiskLevel;
}

export interface Intervention {
  id: string;
  learnerId: string;
  courseId?: string;
  ownerId: string;
  title: string;
  description: string;
  status: InterventionStatus;
  dueDate?: string;
  completedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface RiskOverview {
  totalLearners: number;
  lowRisk: number;
  mediumRisk: number;
  highRisk: number;
  criticalRisk: number;
  averageRiskScore: number;
  updatedAt: string;
}

export interface RiskRule {
  id: string;
  name: string;
  description: string;
  category: RiskFactorCategory;
  threshold: number;
  weight: number;
  isActive: boolean;
}

export const getRiskPriority = (risk: RiskLevel): number => {
  const priority: Record<RiskLevel, number> = {
    low: 1,
    medium: 2,
    high: 3,
    critical: 4,
  };

  return priority[risk];
};
