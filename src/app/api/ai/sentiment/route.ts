import { NextResponse } from "next/server";

const positiveWords = ["good", "great", "clear", "helpful", "confident", "easy", "love", "excellent", "better"];
const negativeWords = ["confused", "hard", "difficult", "stuck", "lost", "bad", "slow", "unclear", "frustrated"];

function analyzeSentiment(text: string) {
  const tokens = text.toLowerCase().split(/[^a-z]+/).filter(Boolean);
  const positiveHits = tokens.filter((token) => positiveWords.includes(token)).length;
  const negativeHits = tokens.filter((token) => negativeWords.includes(token)).length;
  const rawScore = positiveHits - negativeHits;
  const score = Math.max(-1, Math.min(1, rawScore / Math.max(3, tokens.length / 4)));

  const label = score > 0.15 ? "positive" : score < -0.15 ? "negative" : "neutral";
  const recommendedAction =
    label === "negative"
      ? "Trigger mentor follow-up and offer simpler revision material."
      : label === "positive"
        ? "Encourage the learner with a stretch task or portfolio challenge."
        : "Ask one clarifying question to understand the learner's confidence level.";

  return {
    label,
    score: Number(score.toFixed(2)),
    positiveHits,
    negativeHits,
    recommendedAction
  };
}

export async function GET() {
  return NextResponse.json({
    success: true,
    summary: {
      positive: 54,
      neutral: 31,
      negative: 15,
      trend: "Feedback is mostly positive, but technical checkpoint confusion needs attention."
    }
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const text = String(body?.text ?? "").trim();

    if (!text) {
      return NextResponse.json(
        { success: false, message: "Feedback text is required." },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      sentiment: analyzeSentiment(text)
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid JSON body." },
      { status: 400 }
    );
  }
}
