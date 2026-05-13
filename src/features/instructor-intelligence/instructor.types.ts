import type { CohortSummary, InstructorInsight } from '../../data/instructor-insights';
import type { LearnerProfile } from '../../data/learners';
import type { RiskPredictionResult } from '../risk-prediction/risk-prediction.types';

export type RecommendationPriority = 'low' | 'medium' | 'high' | 'critical';

export interface LearnerSignal {
  learnerId: string;
  learnerName: string;
  courseId: string;
  progressPercent: number;
  averageQuizScore: number;
  activityStatus: 'healthy' | 'watch' | 'urgent';
  signalSummary: string;
}

export interface InstructorRecommendation {
  id: string;
  priority: RecommendationPriority;
  title: string;
  description: string;
  learnerIds: string[];
  suggestedAction: string;
}

export interface TopicHeatmapItem {
  skill: string;
  learnerCount: number;
  averageScore: number;
  difficulty: 'low' | 'medium' | 'high';
}

export interface LearnerDrilldown {
  learner: LearnerProfile;
  risk: RiskPredictionResult;
  strengths: string[];
  weaknesses: string[];
  recommendedMessage: string;
}

export interface InstructorDashboard {
  courseId?: string;
  cohortSummaries: CohortSummary[];
  insights: InstructorInsight[];
  learnerSignals: LearnerSignal[];
  recommendations: InstructorRecommendation[];
  topicHeatmap: TopicHeatmapItem[];
  generatedAt: string;
}
