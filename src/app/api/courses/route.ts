import { NextResponse } from "next/server";

const courses = [
  {
    id: "crs-data-analytics",
    title: "Data Analytics Bootcamp",
    category: "Data",
    difficulty: "Beginner to Intermediate",
    durationWeeks: 10,
    enrolled: 128,
    completionRate: 71,
    modules: ["Excel foundations", "SQL for analysis", "Python basics", "Dashboard storytelling"],
    skills: ["Excel", "SQL", "Python", "Power BI"],
    recommendedFor: ["career switchers", "junior analysts", "business graduates"]
  },
  {
    id: "crs-fullstack",
    title: "Full Stack Web Development",
    category: "Engineering",
    difficulty: "Intermediate",
    durationWeeks: 12,
    enrolled: 96,
    completionRate: 76,
    modules: ["React fundamentals", "API development", "Databases", "Deployment"],
    skills: ["React", "Node.js", "MongoDB", "REST APIs"],
    recommendedFor: ["web developers", "CS students", "MERN learners"]
  },
  {
    id: "crs-ai-business",
    title: "AI for Business Leaders",
    category: "AI",
    difficulty: "Beginner",
    durationWeeks: 6,
    enrolled: 72,
    completionRate: 64,
    modules: ["AI strategy", "Prompt workflows", "Automation use cases", "Responsible AI"],
    skills: ["AI strategy", "Prompting", "Automation", "Decision intelligence"],
    recommendedFor: ["founders", "managers", "non-technical teams"]
  }
];

export async function GET() {
  return NextResponse.json({
    success: true,
    count: courses.length,
    courses
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (!body?.title || !body?.category) {
      return NextResponse.json(
        { success: false, message: "Course title and category are required." },
        { status: 400 }
      );
    }

    const newCourse = {
      id: `crs-${String(body.title).toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
      title: String(body.title),
      category: String(body.category),
      difficulty: String(body.difficulty ?? "Beginner"),
      durationWeeks: Number(body.durationWeeks ?? 6),
      enrolled: 0,
      completionRate: 0,
      modules: Array.isArray(body.modules) ? body.modules : [],
      skills: Array.isArray(body.skills) ? body.skills : [],
      recommendedFor: Array.isArray(body.recommendedFor) ? body.recommendedFor : []
    };

    return NextResponse.json({ success: true, course: newCourse }, { status: 201 });
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid JSON body." },
      { status: 400 }
    );
  }
}
