import { buildJsonPrompt, SYSTEM_PROMPTS } from "./prompt-templates";

export function buildLearningPathPrompt(payload: unknown): string {
  return buildJsonPrompt(
    SYSTEM_PROMPTS.learningPath,
    payload,
    `{
  "id": "string",
  "learnerId": "string",
  "title": "string",
  "summary": "string",
  "track": "string",
  "totalEstimatedHours": 0,
  "completionPercentage": 0,
  "modules": [
    {
      "id": "string",
      "title": "string",
      "description": "string",
      "difficulty": "beginner | intermediate | advanced",
      "estimatedHours": 0,
      "status": "available",
      "skills": ["string"],
      "resources": [{ "title": "string", "type": "video | article | quiz | project | practice", "url": "string", "estimatedMinutes": 0 }],
      "milestones": ["string"]
    }
  ],
  "recommendations": ["string"],
  "createdAt": "ISO string",
  "updatedAt": "ISO string"
}`,
  );
}

export function buildRiskPredictionPrompt(payload: unknown): string {
  return buildJsonPrompt(
    SYSTEM_PROMPTS.riskPrediction,
    payload,
    `{
  "learnerId": "string",
  "courseId": "string",
  "score": 0,
  "level": "low | medium | high",
  "confidence": 0,
  "reasons": ["string"],
  "recommendedActions": ["string"],
  "generatedAt": "ISO string"
}`,
  );
}

export function buildInstructorInsightsPrompt(payload: unknown): string {
  return buildJsonPrompt(
    SYSTEM_PROMPTS.instructorInsights,
    payload,
    `{
  "insights": [{ "id": "string", "title": "string", "summary": "string", "severity": "info | warning | critical", "courseId": "string", "metric": "string", "action": "string", "createdAt": "ISO string" }],
  "strugglingLearners": [{ "id": "string", "name": "string", "courseId": "string", "courseTitle": "string", "riskScore": 0, "riskLevel": "low | medium | high", "weakTopics": ["string"], "lastActiveAt": "ISO string" }],
  "classPerformance": { "averageProgress": 0, "averageQuizScore": 0, "completionRate": 0, "engagementRate": 0 }
}`,
  );
}

export function buildAssistantPrompt(params: {
  message: string;
  role: "student" | "instructor" | "admin";
  context?: string;
  history?: Array<{ role: string; content: string }>;
}): string {
  const historyText =
    params.history?.map((item) => `${item.role}: ${item.content}`).join("\n") || "No previous chat history.";

  return [
    SYSTEM_PROMPTS.assistant,
    `User role: ${params.role}`,
    `Context: ${params.context || "No additional context provided."}`,
    "Conversation history:",
    historyText,
    "Current user message:",
    params.message,
  ].join("\n\n");
}
