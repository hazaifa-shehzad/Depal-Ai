import type { CourseLevel } from "./course";
import type { UserRole } from "./role";

export type LearnerStatus = "active" | "at-risk" | "inactive" | "completed";

export type LearningPace = "slow" | "balanced" | "fast";

export type LearningStyle = "visual" | "reading" | "hands-on" | "mixed";

export type GoalStatus = "not-started" | "in-progress" | "achieved" | "paused";

export type LearningPathStepStatus = "locked" | "available" | "in-progress" | "completed" | "skipped";

export interface LearnerPreference {
  pace: LearningPace;
  style: LearningStyle;
  weeklyHours: number;
  preferredLanguage: "en" | "ur" | "mixed";
  reminderEnabled: boolean;
}

export interface LearningGoal {
  id: string;
  title: string;
  description?: string;
  targetRole?: string;
  targetSkillIds: string[];
  status: GoalStatus;
  dueDate?: string;
  createdAt: string;
}

export interface LearnerSkillScore {
  skillId: string;
  name: string;
  score: number;
  level: CourseLevel;
  lastAssessedAt?: string;
}

export interface LearnerActivity {
  id: string;
  learnerId: string;
  courseId?: string;
  type: "lesson-completed" | "quiz-submitted" | "assignment-submitted" | "login" | "ai-chat" | "feedback";
  title: string;
  description?: string;
  createdAt: string;
  metadata?: Record<string, string | number | boolean>;
}

export interface LearnerPerformance {
  learnerId: string;
  attendanceRate: number;
  assignmentCompletionRate: number;
  averageQuizScore: number;
  averageProjectScore: number;
  progressPercentage: number;
  engagementScore: number;
  streakDays: number;
  lastActiveAt?: string;
}

export interface LearnerMilestone {
  id: string;
  learnerId: string;
  title: string;
  description?: string;
  achievedAt: string;
  badgeUrl?: string;
}

export interface LearnerProfile {
  id: string;
  role: Extract<UserRole, "student">;
  fullName: string;
  email: string;
  avatarUrl?: string;
  location?: string;
  phone?: string;
  status: LearnerStatus;
  enrolledCourseIds: string[];
  completedCourseIds: string[];
  goals: LearningGoal[];
  skills: LearnerSkillScore[];
  preferences: LearnerPreference;
  createdAt: string;
  updatedAt: string;
}

export interface LearningPathStep {
  id: string;
  courseId?: string;
  lessonId?: string;
  title: string;
  description: string;
  reason: string;
  estimatedMinutes: number;
  status: LearningPathStepStatus;
  order: number;
  skillIds: string[];
}

export interface LearningPath {
  id: string;
  learnerId: string;
  goalId?: string;
  title: string;
  description: string;
  generatedBy: "system" | "ai" | "instructor";
  steps: LearningPathStep[];
  progressPercentage: number;
  createdAt: string;
  updatedAt: string;
}

export interface LearnerNote {
  id: string;
  learnerId: string;
  authorId: string;
  authorName: string;
  content: string;
  visibility: "private" | "instructor" | "admin";
  createdAt: string;
}
