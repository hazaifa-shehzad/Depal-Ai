import { NextResponse } from "next/server";

type AssistantRequest = {
  message?: string;
  role?: "student" | "instructor" | "admin" | string;
  context?: Record<string, unknown>;
};

function buildReply(message: string, role: string) {
  const normalized = message.toLowerCase();

  if (normalized.includes("risk") || normalized.includes("struggling")) {
    return role === "instructor"
      ? "Start with the learners who have low attendance, weak quiz scores, and negative feedback sentiment. Create a recovery micro-plan with one revision resource, one practical task, and one mentor check-in."
      : "Your risk can be reduced by completing the next checkpoint, revising weak concepts, and asking for mentor feedback before the next quiz.";
  }

  if (normalized.includes("path") || normalized.includes("learn")) {
    return "Your best next step is to follow a weekly adaptive path: review foundations, complete one focused practice task, take a short checkpoint quiz, and update your confidence score. The system should adapt the next module based on your result.";
  }

  if (normalized.includes("course") || normalized.includes("module")) {
    return "Choose the course module that matches the learner goal first, then personalize the sequence based on experience level, preferred learning style, weekly time, and previous assessment score.";
  }

  return "I can help with learning paths, course recommendations, risk analysis, feedback sentiment, and instructor interventions. Share a learner goal or problem area and I will suggest the next action.";
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as AssistantRequest;
    const message = body.message?.trim();

    if (!message) {
      return NextResponse.json(
        { success: false, message: "Message is required." },
        { status: 400 }
      );
    }

    const role = body.role || "student";
    const answer = buildReply(message, String(role));

    return NextResponse.json({
      success: true,
      assistant: {
        role,
        answer,
        suggestions: [
          "Generate a personalized learning path",
          "Analyze learner risk",
          "Summarize struggling concepts"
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
