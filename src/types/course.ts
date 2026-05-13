export type CourseLevel = "beginner" | "intermediate" | "advanced";

export type CourseStatus = "draft" | "published" | "archived";

export type CourseFormat = "self-paced" | "live" | "hybrid" | "bootcamp";

export type CourseCategory =
  | "ai"
  | "data"
  | "software-engineering"
  | "cloud"
  | "product"
  | "business"
  | "career"
  | "other";

export type LessonContentType = "video" | "reading" | "quiz" | "assignment" | "project" | "live-session";

export interface CourseSkill {
  id: string;
  name: string;
  level: CourseLevel;
}

export interface CourseOutcome {
  id: string;
  title: string;
  description: string;
}

export interface CourseLesson {
  id: string;
  moduleId: string;
  title: string;
  summary?: string;
  type: LessonContentType;
  durationMinutes: number;
  order: number;
  isRequired: boolean;
  resourceUrl?: string;
}

export interface CourseModule {
  id: string;
  courseId: string;
  title: string;
  description?: string;
  order: number;
  durationMinutes: number;
  lessons: CourseLesson[];
}

export interface CourseAssessment {
  id: string;
  courseId: string;
  title: string;
  type: "quiz" | "assignment" | "project" | "capstone";
  totalMarks: number;
  passingMarks: number;
  dueDate?: string;
}

export interface CourseInstructor {
  id: string;
  name: string;
  avatarUrl?: string;
  title?: string;
  bio?: string;
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  description: string;
  category: CourseCategory;
  level: CourseLevel;
  format: CourseFormat;
  status: CourseStatus;
  thumbnailUrl?: string;
  durationWeeks: number;
  estimatedHours: number;
  language: "en" | "ur" | "mixed";
  prerequisites: string[];
  skills: CourseSkill[];
  outcomes: CourseOutcome[];
  modules: CourseModule[];
  assessments: CourseAssessment[];
  instructors: CourseInstructor[];
  enrollmentCount: number;
  rating?: number;
  createdAt: string;
  updatedAt: string;
}

export interface CourseEnrollment {
  id: string;
  courseId: string;
  learnerId: string;
  cohortId?: string;
  enrolledAt: string;
  startedAt?: string;
  completedAt?: string;
  status: "active" | "paused" | "completed" | "dropped";
}

export interface CourseProgress {
  courseId: string;
  learnerId: string;
  completedLessonIds: string[];
  currentLessonId?: string;
  progressPercentage: number;
  averageScore: number;
  timeSpentMinutes: number;
  lastActivityAt?: string;
}

export interface CourseFilters {
  search: string;
  category: CourseCategory | "all";
  level: CourseLevel | "all";
  format: CourseFormat | "all";
  status: CourseStatus | "all";
}
