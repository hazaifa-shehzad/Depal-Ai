import { getLearnerById, learners } from '../../data/learners';
import {
  buildInterventions,
  calculateConfidence,
  calculateRiskScore,
  getRiskLevel,
  identifyRiskFactors,
} from './risk-prediction.utils';
import type { CohortRiskSummary, RiskPredictionResult } from './risk-prediction.types';

export function predictLearnerRisk(learnerId: string, referenceDate = new Date()): RiskPredictionResult {
  const learner = getLearnerById(learnerId);

  if (!learner) {
    throw new Error(`Learner not found: ${learnerId}`);
  }

  const factors = identifyRiskFactors(learner, referenceDate);
  const riskScore = calculateRiskScore(factors);
  const riskLevel = getRiskLevel(riskScore);

  return {
    learnerId: learner.id,
    learnerName: learner.name,
    riskScore,
    riskLevel,
    confidence: calculateConfidence(learner, factors),
    factors,
    interventions: buildInterventions(factors, riskLevel),
    predictedAt: new Date().toISOString(),
  };
}

export function predictAllLearnerRisks(referenceDate = new Date()): RiskPredictionResult[] {
  return learners
    .map((learner) => predictLearnerRisk(learner.id, referenceDate))
    .sort((a, b) => b.riskScore - a.riskScore);
}

export function getAtRiskLearners(referenceDate = new Date()): RiskPredictionResult[] {
  return predictAllLearnerRisks(referenceDate).filter(
    (prediction) => prediction.riskLevel === 'high' || prediction.riskLevel === 'critical',
  );
}

export function summarizeCohortRisk(referenceDate = new Date()): CohortRiskSummary {
  const predictions = predictAllLearnerRisks(referenceDate);
  const factorCounts = new Map<string, number>();

  for (const prediction of predictions) {
    for (const factor of prediction.factors) {
      factorCounts.set(factor.label, (factorCounts.get(factor.label) ?? 0) + 1);
    }
  }

  const summary: CohortRiskSummary = {
    totalLearners: predictions.length,
    low: predictions.filter((prediction) => prediction.riskLevel === 'low').length,
    medium: predictions.filter((prediction) => prediction.riskLevel === 'medium').length,
    high: predictions.filter((prediction) => prediction.riskLevel === 'high').length,
    critical: predictions.filter((prediction) => prediction.riskLevel === 'critical').length,
    averageRiskScore: predictions.length
      ? Math.round(predictions.reduce((total, prediction) => total + prediction.riskScore, 0) / predictions.length)
      : 0,
    topRiskFactors: Array.from(factorCounts.entries())
      .map(([label, count]) => ({ label, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5),
  };

  return summary;
}
