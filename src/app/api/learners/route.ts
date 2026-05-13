import { NextResponse } from "next/server";

const learners = [
  {
    id: "lrn-001",
    name: "Ayesha Khan",
    email: "ayesha.khan@example.com",
    goal: "Become a data analyst",
    track: "Data Analytics Bootcamp",
    level: "Beginner",
    progress: 68,
    quizAverage: 74,
    attendance: 86,
    engagement: 72,
    sentimentScore: 0.28,
    lastActive: "2026-05-12",
    risk: "medium"
  },
  {
    id: "lrn-002",
    name: "Hamza Malik",
    email: "hamza.malik@example.com",
    goal: "Build production-grade web apps",
    track: "Full Stack Web Development",
    level: "Intermediate",
    progress: 84,
    quizAverage: 88,
    attendance: 93,
    engagement: 91,
    sentimentScore: 0.64,
    lastActive: "2026-05-13",
    risk: "low"
  },
  {
    id: "lrn-003",
    name: "Maham Raza",
    email: "maham.raza@example.com",
    goal: "Switch career into AI product management",
    track: "AI for Business Leaders",
    level: "Beginner",
    progress: 36,
    quizAverage: 51,
    attendance: 58,
    engagement: 43,
    sentimentScore: -0.42,
    lastActive: "2026-05-08",
    risk: "high"
  },
  {
    id: "lrn-004",
    name: "Bilal Ahmed",
    email: "bilal.ahmed@example.com",
    goal: "Improve SQL and dashboards",
    track: "Data Analytics Bootcamp",
    level: "Intermediate",
    progress: 59,
    quizAverage: 66,
    attendance: 72,
    engagement: 62,
    sentimentScore: 0.08,
    lastActive: "2026-05-11",
    risk: "medium"
  }
];

export async function GET() {
  return NextResponse.json({
    success: true,
    count: learners.length,
    learners
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (!body?.name || !body?.goal) {
      return NextResponse.json(
        { success: false, message: "Learner name and goal are required." },
        { status: 400 }
      );
    }

    const newLearner = {
      id: `lrn-${Date.now()}`,
      name: String(body.name),
      email: String(body.email ?? "not-provided@example.com"),
      goal: String(body.goal),
      track: String(body.track ?? "Personalized Learning Track"),
      level: String(body.level ?? "Beginner"),
      progress: 0,
      quizAverage: 0,
      attendance: 100,
      engagement: 50,
      sentimentScore: 0,
      lastActive: new Date().toISOString().slice(0, 10),
      risk: "new"
    };

    return NextResponse.json({ success: true, learner: newLearner }, { status: 201 });
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid JSON body." },
      { status: 400 }
    );
  }
}
