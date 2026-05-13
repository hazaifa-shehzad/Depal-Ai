import { NextResponse } from "next/server";

type RiskInput = {
  progress?: number;
  quizAverage?: number;
  attendance?: number;
  engagement?: number;
  sentimentScore?: number;
};

function clamp(value: number, min = 0, max = 100) {
  return Math.min(max, Math.max(min, value));
}

function predictRisk(input: RiskInput) {
  const progress = Number(input.progress ?? 50);
  const quizAverage = Number(input.quizAverage ?? 50);
  const attendance = Number(input.attendance ?? 75);
  const engagement = Number(input.engagement ?? 50);
  const sentimentScore = Number(input.sentimentScore ?? 0);

  const positiveReadiness =
    progress * 0.28 + quizAverage * 0.27 + attendance * 0.2 + engagement * 0.18 + ((sentimentScore + 1) / 2) * 100 * 0.07;

  const riskScore = clamp(Math.round(100 - positiveReadiness));
  const riskLevel = riskScore >= 65 ? "high" : riskScore >= 38 ? "medium" : "low";

  const drivers = [
    progress < 45 ? "low course progress" : null,
    quizAverage < 60 ? "weak quiz performance" : null,
    attendance < 70 ? "attendance drop" : null,
    engagement < 55 ? "low platform engagement" : null,
    sentimentScore < -0.2 ? "negative feedback sentiment" : null
  ].filter(Boolean);

  const recommendedAction =
    riskLevel === "high"
      ? "Schedule a 1:1 mentor intervention and assign a recovery micro-plan within 24 hours."
      : riskLevel === "medium"
        ? "Send targeted nudges, add revision resources, and monitor the next two activities."
        : "Keep learner on the current path and offer optional stretch challenges.";

  return {
    riskScore,
    riskLevel,
    drivers,
    recommendedAction
  };
}

const samplePredictions = [
  {
    learnerId: "lrn-001",
    learnerName: "Ayesha Khan",
    ...predictRisk({ progress: 68, quizAverage: 74, attendance: 86, engagement: 72, sentimentScore: 0.28 })
  },
  {
    learnerId: "lrn-002",
    learnerName: "Hamza Malik",
    ...predictRisk({ progress: 84, quizAverage: 88, attendance: 93, engagement: 91, sentimentScore: 0.64 })
  },
  {
    learnerId: "lrn-003",
    learnerName: "Maham Raza",
    ...predictRisk({ progress: 36, quizAverage: 51, attendance: 58, engagement: 43, sentimentScore: -0.42 })
  },
  {
    learnerId: "lrn-004",
    learnerName: "Bilal Ahmed",
    ...predictRisk({ progress: 59, quizAverage: 66, attendance: 72, engagement: 62, sentimentScore: 0.08 })
  }
];

export async function GET() {
  return NextResponse.json({
    success: true,
    predictions: samplePredictions,
    model: "heuristic-risk-v1"
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const prediction = predictRisk(body ?? {});

    return NextResponse.json({
      success: true,
      model: "heuristic-risk-v1",
      prediction
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid JSON body." },
      { status: 400 }
    );
  }
}
