import { NextResponse } from "next/server";

type LearningPathRequest = {
  name?: string;
  goal?: string;
  experience?: "beginner" | "intermediate" | "advanced" | string;
  weeklyHours?: number;
  preferredStyle?: string;
  currentSkills?: string[];
};

function normalizeHours(value: unknown) {
  const parsed = Number(value);
  if (Number.isNaN(parsed)) return 6;
  return Math.min(20, Math.max(2, parsed));
}

function inferTrack(goal: string) {
  const lowerGoal = goal.toLowerCase();

  if (lowerGoal.includes("data") || lowerGoal.includes("analysis") || lowerGoal.includes("sql")) {
    return "Data Analytics";
  }

  if (lowerGoal.includes("web") || lowerGoal.includes("react") || lowerGoal.includes("mern")) {
    return "Full Stack Web Development";
  }

  if (lowerGoal.includes("ai") || lowerGoal.includes("automation") || lowerGoal.includes("machine")) {
    return "AI Productivity and Automation";
  }

  return "Career Acceleration Track";
}

function buildModules(track: string, experience: string) {
  const foundations =
    experience === "advanced"
      ? ["Diagnostic skill assessment", "Advanced project planning"]
      : ["Foundation refresh", "Guided concept practice"];

  const trackModules: Record<string, string[]> = {
    "Data Analytics": ["Excel to SQL bridge", "Python for analysis", "Dashboard storytelling", "Portfolio case study"],
    "Full Stack Web Development": ["React patterns", "API architecture", "Database modeling", "Deployment and QA"],
    "AI Productivity and Automation": ["Prompt systems", "Workflow automation", "AI evaluation", "Responsible AI demo"],
    "Career Acceleration Track": ["Goal mapping", "Core technical skills", "Applied project sprint", "Interview readiness"]
  };

  return [...foundations, ...(trackModules[track] ?? trackModules["Career Acceleration Track"])];
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as LearningPathRequest;

    if (!body.goal) {
      return NextResponse.json(
        { success: false, message: "Learner goal is required to generate a learning path." },
        { status: 400 }
      );
    }

    const name = body.name?.trim() || "Learner";
    const goal = body.goal.trim();
    const experience = String(body.experience ?? "beginner").toLowerCase();
    const weeklyHours = normalizeHours(body.weeklyHours);
    const preferredStyle = body.preferredStyle || "balanced";
    const track = inferTrack(goal);
    const modules = buildModules(track, experience);
    const sprintLength = weeklyHours >= 10 ? 4 : weeklyHours >= 6 ? 6 : 8;

    const milestones = modules.map((module, index) => ({
      week: index + 1,
      title: module,
      objective:
        index === modules.length - 1
          ? "Submit a portfolio-ready artifact and reflect on learning outcomes."
          : "Complete focused lessons, practice tasks, and a short checkpoint quiz.",
      estimatedHours: Math.ceil(weeklyHours / 2),
      evidence: index % 2 === 0 ? "quiz + practice task" : "mini project + feedback"
    }));

    const recommendations = [
      preferredStyle === "video-first"
        ? "Start each module with a short video brief, then move to guided exercises."
        : preferredStyle === "hands-on"
          ? "Prioritize labs and projects before long theory sessions."
          : "Use a balanced mix of lessons, practice, feedback, and reflection.",
      experience === "beginner"
        ? "Add foundation checkpoints before every project milestone."
        : "Use challenge tasks to keep the learner engaged and moving quickly.",
      "Review progress weekly and adapt the next sprint based on quiz score, attendance, and confidence."
    ];

    return NextResponse.json({
      success: true,
      generatedAt: new Date().toISOString(),
      learner: { name, goal, experience, weeklyHours, preferredStyle },
      path: {
        title: `${track} Adaptive Path`,
        durationWeeks: sprintLength,
        track,
        milestones,
        recommendations,
        successMetric: "Reach 80%+ checkpoint score and complete one portfolio-ready project."
      }
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid JSON body." },
      { status: 400 }
    );
  }
}
