export const APP_ROUTES = {
  home: "/",
  onboarding: "/onboarding",
  student: "/student",
  instructor: "/instructor",
  admin: "/admin",
  demo: "/demo",
  api: {
    learningPath: "/api/ai/learning-path",
    riskPrediction: "/api/ai/risk-prediction",
    instructorInsights: "/api/ai/instructor-insights",
    assistant: "/api/ai/assistant",
    courses: "/api/courses",
  },
} as const;

export type AppRouteKey = keyof typeof APP_ROUTES;
