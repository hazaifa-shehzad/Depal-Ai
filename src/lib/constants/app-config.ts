export const APP_CONFIG = {
  name: "AtomPath AI",
  shortName: "AtomPath",
  description:
    "Smart adaptive LMS for atomcamp learners, instructors, and administrators.",
  company: "atomcamp",
  defaultLocale: "en",
  supportEmail: "support@atompath.ai",
  apiBaseUrl: process.env.NEXT_PUBLIC_API_BASE_URL ?? "",
  appUrl: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  aiModel: process.env.GEMINI_MODEL_NAME ?? "gemini-1.5-flash",
  query: {
    staleTime: 1000 * 60 * 3,
    gcTime: 1000 * 60 * 30,
    retry: 1,
  },
} as const;

export const FEATURE_FLAGS = {
  enableDemoMode: process.env.NEXT_PUBLIC_ENABLE_DEMO_MODE !== "false",
  enableAIAssistant: process.env.NEXT_PUBLIC_ENABLE_AI_ASSISTANT !== "false",
  enableRiskPrediction: process.env.NEXT_PUBLIC_ENABLE_RISK_PREDICTION !== "false",
} as const;
