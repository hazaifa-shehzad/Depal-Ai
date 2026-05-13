import type { Course } from "./course";
import type { LearnerPerformance, LearnerProfile, LearningPath } from "./learner";
import type { RiskPrediction } from "./risk";

export type AIProvider = "gemini" | "openai" | "mock";
export type ExperienceLevel = "beginner" | "intermediate" | "advanced";
export type PreferredLearningStyle = "balanced" | "hands-on" | "video-first";

export type AIRequestStatus = "idle" | "streaming" | "completed" | "failed";

export type ChatRole = "system" | "user" | "assistant";

export type AIInsightType = "learning-path" | "risk" | "instructor" | "course" | "general";

export interface AIMessage {
  id: string;
  role: ChatRole;
  content: string;
  createdAt: string;
  metadata?: Record<string, string | number | boolean>;
}

export interface AIConversation {
  id: string;
  learnerId?: string;
  courseId?: string;
  title: string;
  messages: AIMessage[];
  status: AIRequestStatus;
  createdAt: string;
  updatedAt: string;
}

export interface AIInsight {
  id: string;
  type: AIInsightType;
  title: string;
  summary: string;
  confidence: number;
  recommendations: string[];
  createdAt: string;
}

export interface LearningPathGenerationInput {
  learner: LearnerProfile;
  performance?: LearnerPerformance;
  availableCourses: Course[];
  goalId?: string;
}

export interface LearningPathGenerationResponse {
  path: LearningPath;
  explanation: string;
  confidence: number;
}

export interface AdaptivePathMilestone {
  week: number;
  title: string;
  objective: string;
  estimatedHours: number;
  evidence: string;
  tasks?: string[];
  resources?: string[];
  successCriteria?: string;
  aiTip?: string;
}

export type RoadmapItem = AdaptivePathMilestone;

export interface AdaptivePathPlan {
  title: string;
  durationWeeks: number;
  track: string;
  milestones: AdaptivePathMilestone[];
  recommendations: string[];
  successMetric: string;
}

export interface AdaptivePathLearnerSummary {
  name: string;
  goal: string;
  experience: string;
  weeklyHours: number;
  preferredStyle: string;
}

export interface AdaptivePathApiResponse {
  success: boolean;
  generatedAt: string;
  learner: AdaptivePathLearnerSummary;
  path: AdaptivePathPlan;
}

export interface ActiveLearnerProfile {
  name: string;
  goal: string;
  experienceLevel: ExperienceLevel | string;
  weeklyHours: number;
  preferredLearningStyle: PreferredLearningStyle | string;
}

export interface StoredLearningPathSummary {
  learnerName?: string;
  recommendedTrack?: string;
  title?: string;
  durationWeeks?: number;
  weeklyHours?: number;
  reasoning?: string;
  skillGaps?: string[];
  roadmap?: AdaptivePathMilestone[];
  recommendations?: string[];
  successMetric?: string;
}

export interface StoredActiveLearner {
  profile: ActiveLearnerProfile;
  learningPath: StoredLearningPathSummary;
}

export interface StoredCohortLearner {
  id: string;
  name: string;
  goal: string;
  track: string;
  experienceLevel: string;
  weeklyHours: number;
  preferredLearningStyle: string;
  progress: number;
  quizAverage: number;
  attendance: number;
  engagement: number;
  riskScore: number;
  riskLevel: "low" | "medium" | "high";
  learningPath: StoredLearningPathSummary;
  createdAt: string;
}

export interface AssistantLearnerContext {
  name: string;
  goal: string;
  experienceLevel: string;
  weeklyHours: number;
  preferredLearningStyle: string;
  learningPathTitle: string;
  recommendedTrack: string;
  roadmap: AdaptivePathMilestone[];
  recommendations: string[];
  successMetric: string;
  progress: number;
  quizAverage: number;
  attendance: number;
  engagement: number;
  riskScore: number;
  riskLevel: "low" | "medium" | "high";
}

export interface AssistantStructuredResponse {
  answer: string;
  suggestedActions: string[];
  focusArea: string;
  confidence: number;
  source: "gemini" | "fallback";
}

export interface AssistantApiResponse extends AssistantStructuredResponse {
  success: boolean;
  assistant?: {
    role: string;
    answer: string;
    suggestions: string[];
    focusArea: string;
    confidence: number;
    source: "gemini" | "fallback";
  };
}

export interface RiskPredictionInput {
  learner: LearnerProfile;
  performance: LearnerPerformance;
  course?: Course;
}

export interface RiskPredictionResponse {
  prediction: RiskPrediction;
  explanation: string;
}

export interface InstructorInsightInput {
  instructorId: string;
  courseIds: string[];
  cohortId?: string;
  question?: string;
}

export interface AIUsage {
  provider: AIProvider;
  inputTokens: number;
  outputTokens: number;
  totalTokens: number;
  estimatedCost?: number;
  requestId?: string;
}

export interface PromptTemplate {
  id: string;
  name: string;
  description: string;
  version: string;
  template: string;
  variables: string[];
}
