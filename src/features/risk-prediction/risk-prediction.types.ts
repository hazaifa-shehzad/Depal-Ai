import type { LearnerProfile } from '../../data/learners';

export type RiskLevel = 'low' | 'medium' | 'high' | 'critical';
export type RiskFactorCategory = 'engagement' | 'performance' | 'progress' | 'availability' | 'behavior';

export interface RiskFactor {
  category: RiskFactorCategory;
  label: string;
  impact: number;
  evidence: string;
}

export interface InterventionRecommendation {
  id: string;
  title: string;
  owner: 'learner' | 'instructor' | 'mentor' | 'admin';
  priority: RiskLevel;
  action: string;
}

export interface RiskPredictionInput {
  learner: LearnerProfile;
  referenceDate?: Date;
}

export interface RiskPredictionResult {
  learnerId: string;
  learnerName: string;
  riskScore: number;
  riskLevel: RiskLevel;
  confidence: number;
  factors: RiskFactor[];
  interventions: InterventionRecommendation[];
  predictedAt: string;
}

export interface CohortRiskSummary {
  totalLearners: number;
  low: number;
  medium: number;
  high: number;
  critical: number;
  averageRiskScore: number;
  topRiskFactors: Array<{ label: string; count: number }>;
}
