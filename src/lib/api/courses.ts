import { APP_ROUTES } from "@/lib/constants/routes";
import { http, type ApiResponse } from "./client";

export type CourseLevel = "beginner" | "intermediate" | "advanced";
export type CourseFormat = "bootcamp" | "course" | "workshop" | "program";

export interface AtomcampCourse {
  id: string;
  title: string;
  slug: string;
  description: string;
  category: string;
  level: CourseLevel;
  format: CourseFormat;
  durationWeeks: number;
  estimatedHours: number;
  skills: string[];
  instructor?: string;
  thumbnailUrl?: string;
  enrollmentCount?: number;
  rating?: number;
}

export interface CourseFilters {
  query?: string;
  category?: string;
  level?: CourseLevel | "all";
  format?: CourseFormat | "all";
}

export async function getCourses(filters: CourseFilters = {}): Promise<AtomcampCourse[]> {
  const response = await http.get<ApiResponse<AtomcampCourse[]>>(APP_ROUTES.api.courses, {
    params: {
      query: filters.query,
      category: filters.category,
      level: filters.level,
      format: filters.format,
    },
  });
  return response.data;
}

export async function getCourseById(courseId: string): Promise<AtomcampCourse> {
  const response = await http.get<ApiResponse<AtomcampCourse>>(`${APP_ROUTES.api.courses}/${courseId}`);
  return response.data;
}

export async function getRecommendedCourses(params: {
  goal?: string;
  skills?: string[];
  level?: CourseLevel;
}): Promise<AtomcampCourse[]> {
  const response = await http.get<ApiResponse<AtomcampCourse[]>>(APP_ROUTES.api.courses, {
    params: {
      recommended: true,
      goal: params.goal,
      skills: params.skills?.join(","),
      level: params.level,
    },
  });
  return response.data;
}
