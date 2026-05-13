import { NextResponse } from "next/server";

const insightPayload = {
  generatedAt: new Date().toISOString(),
  cohort: "May 2026 Adaptive Learning Cohort",
  summary: {
    totalLearners: 296,
    activeLearners: 241,
    completionRate: 72,
    averageQuizScore: 69,
    highRiskLearners: 18,
    mediumRiskLearners: 64
  },
  alerts: [
    {
      severity: "high",
      title: "SQL joins checkpoint is creating friction",
      detail: "Learners with beginner profiles are scoring 18% lower on multi-table join tasks.",
      action: "Add a 30-minute live repair session and a guided worksheet before the next assignment."
    },
    {
      severity: "medium",
      title: "Attendance drop after week 3",
      detail: "Attendance falls from 88% to 71% once project work begins.",
      action: "Trigger mentor nudges and split the project into smaller checkpoints."
    },
    {
      severity: "low",
      title: "Hands-on learners are progressing faster",
      detail: "Learners selecting hands-on preference complete practice tasks 14% faster.",
      action: "Recommend lab-first sequencing for similar learners."
    }
  ],
  recommendedInterventions: [
    "Create a recovery group for high-risk learners with low attendance and weak quiz averages.",
    "Offer alternate resources for visual learners before complex technical modules.",
    "Use weekly micro-surveys to capture confidence and sentiment after every milestone."
  ],
  strugglingConcepts: ["SQL joins", "API authentication", "dashboard storytelling"],
  topPerformingSegments: ["Intermediate web learners", "hands-on data learners"]
};

export async function GET() {
  return NextResponse.json({ success: true, insights: insightPayload });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const courseTitle = body?.courseTitle ? String(body.courseTitle) : "Selected course";

    return NextResponse.json({
      success: true,
      insights: {
        ...insightPayload,
        cohort: courseTitle,
        focusArea: body?.focusArea ?? "risk reduction",
        customActionPlan: [
          `Review ${courseTitle} module analytics and identify the lowest-performing checkpoint.`,
          "Segment learners by risk level, preferred learning style, and current progress.",
          "Assign personalized recovery resources and measure improvement after seven days."
        ]
      }
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid JSON body." },
      { status: 400 }
    );
  }
}
