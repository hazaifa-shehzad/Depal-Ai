import type { LearnerProfile } from '../../data/learners';
import type { InterventionRecommendation, RiskFactor, RiskLevel } from './risk-prediction.types';

function clamp(value: number, min = 0, max = 100): number {
  return Math.min(Math.max(value, min), max);
}

function daysBetween(dateA: Date, dateB: Date): number {
  const millisecondsPerDay = 24 * 60 * 60 * 1000;
  return Math.floor(Math.abs(dateA.getTime() - dateB.getTime()) / millisecondsPerDay);
}

export function getRiskLevel(score: number): RiskLevel {
  if (score >= 82) return 'critical';
  if (score >= 62) return 'high';
  if (score >= 36) return 'medium';
  return 'low';
}

export function getLatestActivityDate(learner: LearnerProfile): Date | null {
  const dates = learner.courseProgress
    .map((progress) => new Date(progress.lastActivityAt))
    .filter((date) => !Number.isNaN(date.getTime()))
    .sort((a, b) => b.getTime() - a.getTime());

  return dates[0] ?? null;
}

export function identifyRiskFactors(learner: LearnerProfile, referenceDate = new Date()): RiskFactor[] {
  const factors: RiskFactor[] = [];
  const latestActivityDate = getLatestActivityDate(learner);
  const inactiveDays = latestActivityDate ? daysBetween(referenceDate, latestActivityDate) : 30;
  const averageProgress = learner.courseProgress.length
    ? learner.courseProgress.reduce((total, progress) => total + progress.progressPercent, 0) / learner.courseProgress.length
    : 0;
  const averageQuizScore = learner.courseProgress.length
    ? learner.courseProgress.reduce((total, progress) => total + progress.averageQuizScore, 0) / learner.courseProgress.length
    : 0;

  if (inactiveDays >= 14) {
    factors.push({
      category: 'engagement',
      label: 'Long inactivity window',
      impact: 28,
      evidence: `No meaningful activity for ${inactiveDays} days.`,
    });
  } else if (inactiveDays >= 7) {
    factors.push({
      category: 'engagement',
      label: 'Recent inactivity',
      impact: 16,
      evidence: `Last meaningful activity was ${inactiveDays} days ago.`,
    });
  }

  if (learner.engagement.weeklyActiveDays <= 1) {
    factors.push({
      category: 'engagement',
      label: 'Low weekly activity',
      impact: 20,
      evidence: `${learner.engagement.weeklyActiveDays} active day(s) recorded this week.`,
    });
  }

  if (learner.engagement.assignmentsOverdue > 0) {
    factors.push({
      category: 'behavior',
      label: 'Overdue assignments',
      impact: Math.min(learner.engagement.assignmentsOverdue * 8, 24),
      evidence: `${learner.engagement.assignmentsOverdue} assignment(s) are overdue.`,
    });
  }

  if (averageQuizScore < 60) {
    factors.push({
      category: 'performance',
      label: 'Low quiz performance',
      impact: 22,
      evidence: `Average quiz score is ${Math.round(averageQuizScore)}%.`,
    });
  } else if (averageQuizScore < 70) {
    factors.push({
      category: 'performance',
      label: 'Borderline quiz performance',
      impact: 12,
      evidence: `Average quiz score is ${Math.round(averageQuizScore)}%.`,
    });
  }

  if (averageProgress < 25) {
    factors.push({
      category: 'progress',
      label: 'Slow course progress',
      impact: 18,
      evidence: `Average progress is only ${Math.round(averageProgress)}%.`,
    });
  }

  if (learner.weeklyAvailabilityHours < 4) {
    factors.push({
      category: 'availability',
      label: 'Low weekly availability',
      impact: 10,
      evidence: `Learner reported ${learner.weeklyAvailabilityHours} hour(s) available per week.`,
    });
  }

  return factors.sort((a, b) => b.impact - a.impact);
}

export function calculateRiskScore(factors: RiskFactor[]): number {
  const rawScore = factors.reduce((total, factor) => total + factor.impact, 0);
  const compoundingPenalty = factors.length >= 3 ? 8 : 0;
  return clamp(rawScore + compoundingPenalty);
}

export function calculateConfidence(learner: LearnerProfile, factors: RiskFactor[]): number {
  const hasProgressData = learner.courseProgress.length > 0;
  const hasEngagementData = learner.engagement.weeklyActiveDays + learner.engagement.assignmentsSubmitted > 0;
  const base = hasProgressData && hasEngagementData ? 0.74 : 0.58;
  const signalBoost = Math.min(factors.length * 0.04, 0.18);
  return Number(Math.min(base + signalBoost, 0.94).toFixed(2));
}

export function buildInterventions(factors: RiskFactor[], level: RiskLevel): InterventionRecommendation[] {
  const recommendations: InterventionRecommendation[] = [];
  const factorLabels = new Set(factors.map((factor) => factor.label));

  if (factorLabels.has('Long inactivity window') || factorLabels.has('Recent inactivity')) {
    recommendations.push({
      id: 'intervention-check-in',
      title: 'Personalized re-engagement check-in',
      owner: 'mentor',
      priority: level,
      action: 'Send a short message asking what is blocking progress and offer a smaller weekly plan.',
    });
  }

  if (factorLabels.has('Low quiz performance') || factorLabels.has('Borderline quiz performance')) {
    recommendations.push({
      id: 'intervention-concept-revision',
      title: 'Targeted concept revision',
      owner: 'instructor',
      priority: level,
      action: 'Assign a guided revision resource and a short diagnostic quiz for weak concepts.',
    });
  }

  if (factorLabels.has('Overdue assignments')) {
    recommendations.push({
      id: 'intervention-assignment-recovery',
      title: 'Assignment recovery plan',
      owner: 'learner',
      priority: level,
      action: 'Break overdue work into two smaller tasks with a realistic completion date.',
    });
  }

  if (factorLabels.has('Low weekly availability')) {
    recommendations.push({
      id: 'intervention-lightweight-plan',
      title: 'Lightweight weekly plan',
      owner: 'mentor',
      priority: level,
      action: 'Move learner to a lower workload plan with one core module and one checkpoint per week.',
    });
  }

  return recommendations.length > 0
    ? recommendations
    : [
        {
          id: 'intervention-maintain-momentum',
          title: 'Maintain momentum',
          owner: 'learner',
          priority: 'low',
          action: 'Continue current path and complete the next recommended checkpoint.',
        },
      ];
}
