import { APP_ROUTES } from "@/lib/constants/routes";
import { http, type ApiResponse } from "./client";

export type DifficultyLevel = "beginner" | "intermediate" | "advanced";
export type ModuleStatus = "locked" | "available" | "in_progress" | "completed";

export interface LearnerProfile {
  learnerId?: string;
  fullName: string;
  email?: string;
  targetRole: string;
  preferredTrack: string;
  learningGoal: string;
  experienceLevel: DifficultyLevel;
  weeklyHours: number;
  currentSkills: string[];
  weakAreas?: string[];
  learningStyle?: "visual" | "reading" | "hands_on" | "mixed";
}

export interface LearningModule {
  id: string;
  title: string;
  description: string;
  difficulty: DifficultyLevel;
  estimatedHours: number;
  status: ModuleStatus;
  skills: string[];
  resources: Array<{
    title: string;
    type: "video" | "article" | "quiz" | "project" | "practice";
    url?: string;
    estimatedMinutes?: number;
  }>;
  milestones: string[];
}

export interface LearningPath {
  id: string;
  learnerId: string;
  title: string;
  summary: string;
  track: string;
  totalEstimatedHours: number;
  completionPercentage: number;
  modules: LearningModule[];
  recommendations: string[];
  createdAt: string;
  updatedAt: string;
}

export interface GenerateLearningPathPayload {
  profile: LearnerProfile;
  courseIds?: string[];
  forceRegenerate?: boolean;
}

export async function getLearningPath(learnerId: string): Promise<LearningPath> {
  const response = await http.get<ApiResponse<LearningPath>>(APP_ROUTES.api.learningPath, {
    params: { learnerId },
  });
  return response.data;
}

export async function generateLearningPath(
  payload: GenerateLearningPathPayload,
): Promise<LearningPath> {
  const response = await http.post<ApiResponse<LearningPath>, GenerateLearningPathPayload>(
    APP_ROUTES.api.learningPath,
    payload,
  );
  return response.data;
}

export async function updateModuleStatus(payload: {
  learnerId: string;
  moduleId: string;
  status: ModuleStatus;
}): Promise<LearningPath> {
  const response = await http.patch<ApiResponse<LearningPath>, typeof payload>(
    APP_ROUTES.api.learningPath,
    payload,
  );
  return response.data;
}
