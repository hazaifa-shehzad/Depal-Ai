import type { ReactNode } from "react";

export type ClassValue =
  | string
  | number
  | boolean
  | null
  | undefined
  | ClassValue[]
  | Record<string, boolean | null | undefined>;

export type UserRole = "student" | "instructor" | "admin";

export type RiskLevel = "low" | "medium" | "high";
export type CompletionStatus = "not-started" | "in-progress" | "completed";

export interface NavItem {
  label: string;
  href: string;
  icon?: ReactNode;
  badge?: string | number;
}

export interface MetricItem {
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
  trend?: number;
  helper?: string;
}

export interface ChartDatum {
  name: string;
  value: number;
  secondary?: number;
  fill?: string;
}

export interface LearnerGoal {
  id: string;
  title: string;
  description: string;
  selected?: boolean;
}

export interface SkillProfile {
  skill: string;
  current: number;
  target: number;
}

export interface DiagnosticQuestion {
  id: string;
  question: string;
  options: string[];
  answerIndex: number;
  topic: string;
}

export interface LearningModule {
  id: string;
  title: string;
  course: string;
  progress: number;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  estimatedHours: number;
  status: CompletionStatus;
  priority: "Core" | "Recommended" | "Stretch";
}

export interface RoadmapItem {
  week: string;
  title: string;
  description: string;
  status: CompletionStatus;
}

export interface SkillGap {
  skill: string;
  current: number;
  target: number;
}

export interface Recommendation {
  id: string;
  title: string;
  reason: string;
  action: string;
}

export interface LearnerRisk {
  id: string;
  name: string;
  program: string;
  progress: number;
  risk: RiskLevel;
  weakTopic: string;
  lastActive: string;
  recommendedAction: string;
}

export interface CohortTopic {
  topic: string;
  mastery: number;
  learnersImpacted: number;
}

export interface NotificationItem {
  id: string;
  title: string;
  description: string;
  time: string;
  unread?: boolean;
}

export interface ChatMessageItem {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}
