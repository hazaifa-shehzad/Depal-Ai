import { loadEnvConfig } from "@next/env";
import { cert, deleteApp, getApp, getApps, initializeApp } from "firebase-admin/app";
import { getFirestore, Timestamp, type Firestore } from "firebase-admin/firestore";
import { v4 as uuidv4 } from "uuid";

loadEnvConfig(process.cwd());

type RiskLevel = "low" | "medium" | "high";
type Priority = "low" | "medium" | "high";
type ExperienceLevel = "Beginner" | "Intermediate" | "Advanced";
type Sentiment = "positive" | "neutral" | "negative";

type RoadmapItem = {
  week: number;
  title: string;
  objective: string;
  estimatedHours: number;
  evidence: string;
  tasks: string[];
  resources: string[];
  successCriteria: string;
  aiTip: string;
};

type Course = {
  id: string;
  title: string;
  category: string;
  track: string;
  level: ExperienceLevel;
  durationWeeks: number;
  learners: number;
  completionRate: number;
  description: string;
  skills: string[];
  modules: string[];
  recommendedFor: string[];
  isActive: boolean;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};

type LearningPath = {
  id: string;
  learnerId: string;
  learnerName: string;
  recommendedTrack: string;
  title: string;
  durationWeeks: number;
  weeklyHours: number;
  reasoning: string;
  skillGaps: string[];
  roadmap: RoadmapItem[];
  recommendations: string[];
  successMetric: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};

type Learner = {
  id: string;
  name: string;
  email: string;
  goal: string;
  track: string;
  courseTitle: string;
  experienceLevel: ExperienceLevel;
  weeklyHours: number;
  preferredLearningStyle: string;
  progress: number;
  quizAverage: number;
  attendance: number;
  engagement: number;
  riskScore: number;
  riskLevel: RiskLevel;
  sentiment: Sentiment;
  weakTopics: string[];
  recommendedActions: string[];
  learningPathId: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};

type Feedback = {
  id: string;
  learnerId: string;
  learnerName: string;
  text: string;
  sentiment: Sentiment;
  confidence: number;
  instructorSignal: string;
  createdAt: Timestamp;
};

type RiskPrediction = {
  id: string;
  learnerId: string;
  learnerName: string;
  modelType: string;
  riskScore: number;
  riskLevel: RiskLevel;
  probability: number;
  featuresUsed: string[];
  reasons: string[];
  suggestedAction: string;
  createdAt: Timestamp;
};

type InstructorSuggestion = {
  id: string;
  learnerId: string;
  learnerName: string;
  instructorName: string;
  suggestion: string;
  priority: Priority;
  actionType:
    | "Revision Resource"
    | "Mentor Check-in"
    | "Extra Assignment"
    | "Live Session"
    | "Progress Review";
  status: "pending" | "completed";
  createdAt: Timestamp;
  updatedAt: Timestamp;
};

const projectId = process.env.FIREBASE_PROJECT_ID ?? process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");

if (!projectId || !clientEmail || !privateKey) {
  throw new Error(
    "Missing Firebase Admin env variables. Check FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, and FIREBASE_PRIVATE_KEY.",
  );
}

const firebaseApp =
  getApps().length > 0
    ? getApp()
    : initializeApp({
        credential: cert({
          projectId,
          clientEmail,
          privateKey,
        }),
      });

const db = getFirestore(firebaseApp);
const now = Timestamp.now();

const ids = {
  courses: {
    productManagement: uuidv4(),
    appliedML: uuidv4(),
    fullStack: uuidv4(),
    dataAnalytics: uuidv4(),
    aiAutomation: uuidv4(),
  },
  learners: {
    sara: uuidv4(),
    bilal: uuidv4(),
    bushra: uuidv4(),
    ayesha: uuidv4(),
    hammad: uuidv4(),
  },
  paths: {
    sara: uuidv4(),
    bilal: uuidv4(),
    bushra: uuidv4(),
    ayesha: uuidv4(),
    hammad: uuidv4(),
  },
};

const courses: Course[] = [
  {
    id: ids.courses.productManagement,
    title: "Product Management for Tech Teams",
    category: "Product",
    track: "Career Acceleration Track",
    level: "Beginner",
    durationWeeks: 6,
    learners: 84,
    completionRate: 63,
    description:
      "A practical product management path for learners who want to understand product strategy, user needs, prioritization, and product delivery in tech teams.",
    skills: [
      "Product Thinking",
      "User Research",
      "Roadmapping",
      "Prioritization",
      "Stakeholder Communication",
    ],
    modules: [
      "Product Foundations",
      "User Problem Discovery",
      "Goal Mapping",
      "Product Roadmaps",
      "Feature Prioritization",
      "Final Product Case Study",
    ],
    recommendedFor: [
      "Career switchers",
      "Junior product learners",
      "Tech team members",
    ],
    isActive: true,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: ids.courses.appliedML,
    title: "Applied Machine Learning",
    category: "AI",
    track: "Applied Machine Learning",
    level: "Intermediate",
    durationWeeks: 8,
    learners: 112,
    completionRate: 68,
    description:
      "A hands-on machine learning path focused on model building, evaluation, feature engineering, and practical deployment workflows.",
    skills: [
      "Python",
      "Data Preprocessing",
      "ML Models",
      "Model Evaluation",
      "Deployment Basics",
    ],
    modules: [
      "ML Foundations",
      "Data Cleaning",
      "Feature Engineering",
      "Classification Models",
      "Model Evaluation",
      "Mini ML Project",
    ],
    recommendedFor: ["CS students", "Data learners", "AI beginners"],
    isActive: true,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: ids.courses.fullStack,
    title: "Full Stack Web Development",
    category: "Engineering",
    track: "Full Stack Web Development",
    level: "Intermediate",
    durationWeeks: 12,
    learners: 96,
    completionRate: 76,
    description:
      "A project-based software engineering path covering React, Next.js, APIs, backend workflows, authentication, and deployment.",
    skills: ["React", "Next.js", "APIs", "Node.js", "Deployment"],
    modules: [
      "Frontend Foundations",
      "React Components",
      "API Integration",
      "Backend Services",
      "Authentication",
      "Final SaaS Project",
    ],
    recommendedFor: ["CS students", "Junior developers", "MERN learners"],
    isActive: true,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: ids.courses.dataAnalytics,
    title: "Data Analytics Bootcamp",
    category: "Data",
    track: "Data Analytics",
    level: "Beginner",
    durationWeeks: 10,
    learners: 128,
    completionRate: 71,
    description:
      "A practical analytics track covering Excel, SQL, Power BI, Python basics, dashboards, and business reporting.",
    skills: ["Excel", "SQL", "Power BI", "Python", "Data Storytelling"],
    modules: [
      "Analytics Foundations",
      "Excel Analysis",
      "SQL Joins",
      "Power BI Dashboards",
      "Python Basics",
      "Capstone Dashboard",
    ],
    recommendedFor: [
      "Non-technical beginners",
      "Business graduates",
      "Career switchers",
    ],
    isActive: true,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: ids.courses.aiAutomation,
    title: "AI Productivity and Automation",
    category: "AI",
    track: "AI Productivity and Automation",
    level: "Beginner",
    durationWeeks: 6,
    learners: 74,
    completionRate: 69,
    description:
      "A practical AI productivity path focused on prompt systems, AI tools, workflow automation, and mini automation projects.",
    skills: [
      "Prompt Engineering",
      "AI Tools",
      "Workflow Automation",
      "AI Agents",
    ],
    modules: [
      "AI Productivity Foundations",
      "Prompt Systems",
      "Workflow Mapping",
      "Automation Tools",
      "Mini Project",
      "Deployment and QA",
    ],
    recommendedFor: ["Beginners", "Freelancers", "Working professionals"],
    isActive: true,
    createdAt: now,
    updatedAt: now,
  },
];

const createRoadmap = (
  track: string,
  weeklyHours: number,
  focus: string,
): RoadmapItem[] => [
  {
    week: 1,
    title: "Foundation refresh",
    objective:
      "Build the basic understanding required before moving into deeper modules.",
    estimatedHours: Math.max(3, Math.round(weeklyHours * 0.6)),
    evidence: "Quiz + practice task",
    tasks: [
      `Review the foundation concepts of ${track}.`,
      "Complete one short practice activity.",
      "Write down three weak points you want to improve.",
      "Attempt the weekly checkpoint quiz.",
    ],
    resources: [
      "Foundation lesson notes",
      "Short concept video",
      "Beginner practice worksheet",
      "Checkpoint quiz",
    ],
    successCriteria:
      "Complete the checkpoint quiz with at least 70% and submit the practice task.",
    aiTip:
      "Spend more time on hands-on practice than passive reading during the first week.",
  },
  {
    week: 2,
    title: "Guided concept practice",
    objective:
      "Practice the most important concepts with feedback and small checkpoints.",
    estimatedHours: Math.max(3, Math.round(weeklyHours * 0.7)),
    evidence: "Mini project + feedback",
    tasks: [
      `Practice two core concepts related to ${focus}.`,
      "Complete a guided worksheet.",
      "Ask the AI assistant to explain one confusing concept.",
      "Submit a mini task for instructor feedback.",
    ],
    resources: [
      "Guided worksheet",
      "Example solution",
      "AI assistant prompt guide",
      "Instructor feedback checklist",
    ],
    successCriteria:
      "Submit the mini task and improve your weak concept score by at least 10%.",
    aiTip:
      "Use examples and small exercises before attempting the full assignment.",
  },
  {
    week: 3,
    title: "Goal mapping",
    objective:
      "Connect your learning goal with the practical outcomes of the course track.",
    estimatedHours: Math.max(3, Math.round(weeklyHours * 0.6)),
    evidence: "Goal map + quiz",
    tasks: [
      "Map your career goal to three course skills.",
      "Identify which skills are already strong and which need practice.",
      "Create a short personal learning plan.",
      "Attempt the goal-alignment checkpoint.",
    ],
    resources: [
      "Goal mapping template",
      "Skill gap checklist",
      "Career outcome examples",
      "Checkpoint quiz",
    ],
    successCriteria:
      "Create a clear goal-to-skill map and complete the checkpoint quiz.",
    aiTip:
      "Keep your learning plan realistic. Choose fewer goals and execute them well.",
  },
  {
    week: 4,
    title: "Core technical skills",
    objective:
      "Strengthen the main technical or practical skills required for this track.",
    estimatedHours: Math.max(4, Math.round(weeklyHours * 0.8)),
    evidence: "Mini project + feedback",
    tasks: [
      `Practice the core skill area: ${focus}.`,
      "Complete a real-world scenario task.",
      "Review mistakes from the last checkpoint.",
      "Submit the weekly technical task.",
    ],
    resources: [
      "Core skill lesson",
      "Practice dataset or scenario",
      "Common mistakes guide",
      "Mini project brief",
    ],
    successCriteria:
      "Complete the mini project and receive instructor feedback.",
    aiTip:
      "Focus on accuracy first. Speed comes after your process becomes clear.",
  },
  {
    week: 5,
    title: "Applied project sprint",
    objective:
      "Apply your learning in a practical mini project that can be shown in a portfolio.",
    estimatedHours: Math.max(4, Math.round(weeklyHours * 0.9)),
    evidence: "Project checkpoint",
    tasks: [
      "Choose a mini project idea.",
      "Break the project into three small milestones.",
      "Complete the first project checkpoint.",
      "Request feedback from the instructor.",
    ],
    resources: [
      "Mini project brief",
      "Project checklist",
      "Submission rubric",
      "Instructor feedback form",
    ],
    successCriteria:
      "Submit one working mini project checkpoint with clear evidence of learning.",
    aiTip:
      "Do not overbuild the project. Build one small thing properly and explain it well.",
  },
  {
    week: 6,
    title: "Deployment and QA",
    objective:
      "Finalize, test, and present the learning outcome in a clean submission format.",
    estimatedHours: Math.max(3, Math.round(weeklyHours * 0.7)),
    evidence: "Final artifact + reflection",
    tasks: [
      "Polish the final project or learning artifact.",
      "Check the submission against the rubric.",
      "Write a short reflection on what improved.",
      "Submit final evidence for review.",
    ],
    resources: [
      "Final checklist",
      "QA checklist",
      "Reflection template",
      "Submission guide",
    ],
    successCriteria:
      "Submit a portfolio-ready artifact with a short learning reflection.",
    aiTip:
      "Use the final week for polish and clarity. A clean submission scores better than an unfinished complex one.",
  },
];

const learningPaths: LearningPath[] = [
  {
    id: ids.paths.sara,
    learnerId: ids.learners.sara,
    learnerName: "Sara Nadeem",
    recommendedTrack: "Career Acceleration Track",
    title: "Career Acceleration Track Adaptive Path",
    durationWeeks: 6,
    weeklyHours: 6,
    reasoning:
      "Sara needs a practical product-focused roadmap because her progress and attendance are low while her goal requires structured weekly recovery.",
    skillGaps: [
      "Goal mapping",
      "Product discovery",
      "Feature prioritization",
      "Stakeholder communication",
    ],
    roadmap: createRoadmap(
      "Product Management for Tech Teams",
      6,
      "product discovery and prioritization",
    ),
    recommendations: [
      "Start with foundation refresh before moving into product strategy.",
      "Use weekly mentor check-ins to recover attendance and confidence.",
      "Complete one small product case study instead of multiple theory tasks.",
    ],
    successMetric:
      "Reach 70% checkpoint score and submit one product case study by week 6.",
    createdAt: now,
    updatedAt: now,
  },
  {
    id: ids.paths.bilal,
    learnerId: ids.learners.bilal,
    learnerName: "Bilal Ahmed",
    recommendedTrack: "Applied Machine Learning",
    title: "Applied Machine Learning Recovery Path",
    durationWeeks: 6,
    weeklyHours: 5,
    reasoning:
      "Bilal has medium risk and needs targeted recovery around ML foundations, quiz improvement, and attendance consistency.",
    skillGaps: [
      "Feature engineering",
      "Model evaluation",
      "Classification basics",
    ],
    roadmap: createRoadmap(
      "Applied Machine Learning",
      5,
      "feature engineering and model evaluation",
    ),
    recommendations: [
      "Revise model evaluation before attempting the next ML checkpoint.",
      "Complete small practical notebooks instead of long theory sessions.",
      "Monitor the next two activities for improvement.",
    ],
    successMetric:
      "Improve quiz average by 10% and complete the ML mini project checkpoint.",
    createdAt: now,
    updatedAt: now,
  },
  {
    id: ids.paths.bushra,
    learnerId: ids.learners.bushra,
    learnerName: "Bushra",
    recommendedTrack: "Full Stack Web Development",
    title: "Full Stack Web Development Adaptive Path",
    durationWeeks: 6,
    weeklyHours: 6,
    reasoning:
      "Bushra is currently low risk but still needs a structured web development path with consistent project checkpoints.",
    skillGaps: ["React components", "API integration", "Deployment QA"],
    roadmap: createRoadmap(
      "Full Stack Web Development",
      6,
      "React, APIs, and deployment",
    ),
    recommendations: [
      "Continue current progress pattern.",
      "Use project-based checkpoints to maintain engagement.",
      "Add one stretch task after API integration.",
    ],
    successMetric:
      "Build and deploy one small full-stack project with working API integration.",
    createdAt: now,
    updatedAt: now,
  },
  {
    id: ids.paths.ayesha,
    learnerId: ids.learners.ayesha,
    learnerName: "Ayesha Khan",
    recommendedTrack: "Data Analytics",
    title: "Data Analytics Bootcamp Adaptive Path",
    durationWeeks: 6,
    weeklyHours: 6,
    reasoning:
      "Ayesha wants to become a data analyst and needs a practical path from analytics foundations to dashboard storytelling.",
    skillGaps: ["SQL joins", "Dashboard storytelling", "Python basics"],
    roadmap: createRoadmap("Data Analytics", 6, "SQL joins and dashboards"),
    recommendations: [
      "Prioritize SQL practice before advanced dashboards.",
      "Use small weekly checkpoints to keep momentum.",
      "Review dashboard storytelling examples before the capstone.",
    ],
    successMetric:
      "Reach 80% checkpoint score and complete one portfolio-ready analytics project.",
    createdAt: now,
    updatedAt: now,
  },
  {
    id: ids.paths.hammad,
    learnerId: ids.learners.hammad,
    learnerName: "Hammad Ali",
    recommendedTrack: "AI Productivity and Automation",
    title: "AI Productivity and Automation Adaptive Path",
    durationWeeks: 6,
    weeklyHours: 8,
    reasoning:
      "Hammad has strong engagement and can benefit from a faster project-heavy AI automation path.",
    skillGaps: ["Prompt systems", "Workflow automation", "Deployment QA"],
    roadmap: createRoadmap(
      "AI Productivity and Automation",
      8,
      "prompt systems and workflow automation",
    ),
    recommendations: [
      "Prioritize labs and projects before long theory sessions.",
      "Use challenge tasks to keep the learner engaged.",
      "Review progress weekly and adapt the next sprint.",
    ],
    successMetric:
      "Reach 85% checkpoint score and complete one AI automation mini project.",
    createdAt: now,
    updatedAt: now,
  },
];

const learners: Learner[] = [
  {
    id: ids.learners.sara,
    name: "Sara Nadeem",
    email: "sara.nadeem@example.com",
    goal: "Move into product management for tech teams",
    track: "Career Acceleration Track",
    courseTitle: "Product Management for Tech Teams",
    experienceLevel: "Beginner",
    weeklyHours: 6,
    preferredLearningStyle: "Hands-on",
    progress: 18,
    quizAverage: 64,
    attendance: 58,
    engagement: 52,
    riskScore: 61,
    riskLevel: "medium",
    sentiment: "neutral",
    weakTopics: ["Goal mapping", "Product discovery", "Prioritization"],
    recommendedActions: [
      "Schedule a mentor check-in.",
      "Assign a product discovery worksheet.",
      "Review progress after the next two checkpoints.",
    ],
    learningPathId: ids.paths.sara,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: ids.learners.bilal,
    name: "Bilal Ahmed",
    email: "bilal.ahmed@example.com",
    goal: "Build practical machine learning projects",
    track: "Applied Machine Learning",
    courseTitle: "Applied Machine Learning",
    experienceLevel: "Intermediate",
    weeklyHours: 5,
    preferredLearningStyle: "Practice-first",
    progress: 22,
    quizAverage: 58,
    attendance: 66,
    engagement: 57,
    riskScore: 68,
    riskLevel: "medium",
    sentiment: "neutral",
    weakTopics: ["Feature engineering", "Model evaluation"],
    recommendedActions: [
      "Send model evaluation revision resources.",
      "Assign a small classification notebook.",
      "Monitor quiz improvement next week.",
    ],
    learningPathId: ids.paths.bilal,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: ids.learners.bushra,
    name: "Bushra",
    email: "bushra@example.com",
    goal: "Become a full stack web developer",
    track: "Full Stack Web Development",
    courseTitle: "Full Stack Web Development",
    experienceLevel: "Beginner",
    weeklyHours: 6,
    preferredLearningStyle: "Project-based",
    progress: 24,
    quizAverage: 72,
    attendance: 92,
    engagement: 80,
    riskScore: 37,
    riskLevel: "low",
    sentiment: "positive",
    weakTopics: ["API integration", "Deployment QA"],
    recommendedActions: [
      "Keep learner on current path.",
      "Offer optional stretch challenge after API module.",
    ],
    learningPathId: ids.paths.bushra,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: ids.learners.ayesha,
    name: "Ayesha Khan",
    email: "ayesha.khan@example.com",
    goal: "Become a data analyst",
    track: "Data Analytics",
    courseTitle: "Data Analytics Bootcamp",
    experienceLevel: "Beginner",
    weeklyHours: 6,
    preferredLearningStyle: "Hands-on",
    progress: 68,
    quizAverage: 74,
    attendance: 86,
    engagement: 72,
    riskScore: 46,
    riskLevel: "medium",
    sentiment: "neutral",
    weakTopics: ["SQL joins", "Dashboard storytelling"],
    recommendedActions: [
      "Send SQL joins revision worksheet.",
      "Schedule dashboard storytelling review.",
    ],
    learningPathId: ids.paths.ayesha,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: ids.learners.hammad,
    name: "Hammad Ali",
    email: "hammad.ali@example.com",
    goal: "Automate work using AI tools",
    track: "AI Productivity and Automation",
    courseTitle: "AI Productivity and Automation",
    experienceLevel: "Intermediate",
    weeklyHours: 8,
    preferredLearningStyle: "Project-based",
    progress: 84,
    quizAverage: 88,
    attendance: 94,
    engagement: 91,
    riskScore: 18,
    riskLevel: "low",
    sentiment: "positive",
    weakTopics: ["Workflow automation"],
    recommendedActions: [
      "Offer advanced automation challenge.",
      "Assign final deployment QA checklist.",
    ],
    learningPathId: ids.paths.hammad,
    createdAt: now,
    updatedAt: now,
  },
];

const feedback: Feedback[] = [
  {
    id: uuidv4(),
    learnerId: ids.learners.sara,
    learnerName: "Sara Nadeem",
    text: "I understand the basics, but mapping goals into product decisions is still confusing.",
    sentiment: "neutral",
    confidence: 0.77,
    instructorSignal: "Needs examples for goal mapping and product discovery.",
    createdAt: now,
  },
  {
    id: uuidv4(),
    learnerId: ids.learners.bilal,
    learnerName: "Bilal Ahmed",
    text: "I am struggling with model evaluation and choosing the right metric.",
    sentiment: "negative",
    confidence: 0.84,
    instructorSignal: "Needs revision resources for model evaluation.",
    createdAt: now,
  },
  {
    id: uuidv4(),
    learnerId: ids.learners.bushra,
    learnerName: "Bushra",
    text: "The project-based flow is helping me understand full stack development.",
    sentiment: "positive",
    confidence: 0.9,
    instructorSignal: "Ready for optional stretch task.",
    createdAt: now,
  },
];

const riskPredictions: RiskPrediction[] = learners.map((learner) => ({
  id: uuidv4(),
  learnerId: learner.id,
  learnerName: learner.name,
  modelType: "Custom Logistic Regression Risk Classifier",
  riskScore: learner.riskScore,
  riskLevel: learner.riskLevel,
  probability: Number((learner.riskScore / 100).toFixed(2)),
  featuresUsed: [
    "progress",
    "quizAverage",
    "attendance",
    "engagement",
    "sentimentScore",
  ],
  reasons:
    learner.riskLevel === "medium"
      ? [
          "Low or moderate course progress",
          "Weak concept areas detected",
          "Attendance or engagement needs monitoring",
        ]
      : learner.riskLevel === "high"
        ? [
            "Low progress",
            "Low quiz performance",
            "Attendance drop detected",
            "Negative feedback signal detected",
          ]
        : ["No major risk drivers detected"],
  suggestedAction:
    learner.riskLevel === "medium"
      ? "Send targeted revision resources, add a short mentor check-in, and monitor the next two activities."
      : learner.riskLevel === "high"
        ? "Schedule immediate mentor check-in and assign recovery resources."
        : "Keep learner on current path and offer optional stretch challenges.",
  createdAt: now,
}));

const instructorSuggestions: InstructorSuggestion[] = [
  {
    id: uuidv4(),
    learnerId: ids.learners.sara,
    learnerName: "Sara Nadeem",
    instructorName: "Demo Instructor",
    suggestion:
      "Revise goal mapping concepts and complete a product discovery worksheet before the next checkpoint.",
    priority: "medium",
    actionType: "Mentor Check-in",
    status: "pending",
    createdAt: now,
    updatedAt: now,
  },
  {
    id: uuidv4(),
    learnerId: ids.learners.bilal,
    learnerName: "Bilal Ahmed",
    instructorName: "Demo Instructor",
    suggestion:
      "Complete the model evaluation revision task and submit one small classification notebook for review.",
    priority: "medium",
    actionType: "Revision Resource",
    status: "pending",
    createdAt: now,
    updatedAt: now,
  },
];

const instructorInsight = {
  id: "latest",
  label: "Demo cohort + Firestore learners",
  month: "May 2026 Adaptive Learning Cohort",
  activeLearners: learners.length,
  totalLearners: learners.length,
  completion: Math.round(
    learners.reduce((sum, learner) => sum + learner.progress, 0) /
      learners.length,
  ),
  avgQuiz: Math.round(
    learners.reduce((sum, learner) => sum + learner.quizAverage, 0) /
      learners.length,
  ),
  avgAttendance: Math.round(
    learners.reduce((sum, learner) => sum + learner.attendance, 0) /
      learners.length,
  ),
  avgEngagement: Math.round(
    learners.reduce((sum, learner) => sum + learner.engagement, 0) /
      learners.length,
  ),
  highRisk: learners.filter((learner) => learner.riskLevel === "high").length,
  mediumRisk: learners.filter((learner) => learner.riskLevel === "medium")
    .length,
  lowRisk: learners.filter((learner) => learner.riskLevel === "low").length,
  strugglingConcepts: [
    "Goal mapping",
    "Feature engineering",
    "Model evaluation",
    "API integration",
    "Dashboard storytelling",
  ],
  interventions: [
    {
      id: uuidv4(),
      title: "Goal mapping is slowing career-track learners",
      severity: "medium",
      description:
        "Beginner learners in career acceleration tracks need clearer examples connecting goals to weekly outcomes.",
      action:
        "Add a goal-mapping worksheet and a short instructor review before the next checkpoint.",
    },
    {
      id: uuidv4(),
      title: "Model evaluation is creating ML friction",
      severity: "medium",
      description:
        "Applied ML learners are struggling with evaluation metrics and model comparison.",
      action:
        "Add a guided notebook and a 20-minute repair session on metrics.",
    },
  ],
  updatedAt: now,
};

const adminAnalytics = {
  id: "latest",
  label: "Demo cohort + Firestore analytics",
  totalLearners: learners.length,
  avgProgress: Math.round(
    learners.reduce((sum, learner) => sum + learner.progress, 0) /
      learners.length,
  ),
  avgEngagement: Math.round(
    learners.reduce((sum, learner) => sum + learner.engagement, 0) /
      learners.length,
  ),
  highRisk: learners.filter((learner) => learner.riskLevel === "high").length,
  mediumRisk: learners.filter((learner) => learner.riskLevel === "medium")
    .length,
  lowRisk: learners.filter((learner) => learner.riskLevel === "low").length,
  programPerformance: courses.map((course) => ({
    courseId: course.id,
    title: course.title,
    category: course.category,
    learners: course.learners,
    completionRate: course.completionRate,
  })),
  learnerVoice: {
    positive: 54,
    neutral: 31,
    negative: 15,
    summary:
      "Feedback is mostly positive, but weak concept checkpoints need targeted instructor support.",
  },
  adminDecisions: [
    "Prioritize mentor support for medium-risk learners.",
    "Add foundation refresh modules for beginner learners.",
    "Use risk prediction weekly to trigger early interventions.",
    "Track instructor suggestions to measure intervention impact.",
  ],
  updatedAt: now,
};

async function clearCollection(database: Firestore, collectionName: string) {
  const snapshot = await database.collection(collectionName).get();

  if (snapshot.empty) return;

  let batch = database.batch();
  let operationCount = 0;

  for (const documentSnapshot of snapshot.docs) {
    batch.delete(documentSnapshot.ref);
    operationCount += 1;

    if (operationCount === 450) {
      await batch.commit();
      batch = database.batch();
      operationCount = 0;
    }
  }

  if (operationCount > 0) {
    await batch.commit();
  }
}

async function seedCollection<T extends { id: string }>(
  database: Firestore,
  collectionName: string,
  records: T[],
) {
  let batch = database.batch();
  let operationCount = 0;

  for (const record of records) {
    const reference = database.collection(collectionName).doc(record.id);
    batch.set(reference, record);
    operationCount += 1;

    if (operationCount === 450) {
      await batch.commit();
      batch = database.batch();
      operationCount = 0;
    }
  }

  if (operationCount > 0) {
    await batch.commit();
  }
}

async function main() {
  console.log("Starting Firestore seed...");

  const collectionsToReset = [
    "courses",
    "learners",
    "learningPaths",
    "feedback",
    "riskPredictions",
    "instructorSuggestions",
    "instructorInsights",
    "adminAnalytics",
    "seedMeta",
  ];

  for (const collectionName of collectionsToReset) {
    console.log(`Clearing ${collectionName}...`);
    await clearCollection(db, collectionName);
  }

  console.log("Seeding courses...");
  await seedCollection(db, "courses", courses);

  console.log("Seeding learning paths...");
  await seedCollection(db, "learningPaths", learningPaths);

  console.log("Seeding learners...");
  await seedCollection(db, "learners", learners);

  console.log("Seeding feedback...");
  await seedCollection(db, "feedback", feedback);

  console.log("Seeding risk predictions...");
  await seedCollection(db, "riskPredictions", riskPredictions);

  console.log("Seeding instructor suggestions...");
  await seedCollection(db, "instructorSuggestions", instructorSuggestions);

  console.log("Seeding instructor insights...");
  await db
    .collection("instructorInsights")
    .doc(instructorInsight.id)
    .set(instructorInsight);

  console.log("Seeding admin analytics...");
  await db.collection("adminAnalytics").doc(adminAnalytics.id).set(adminAnalytics);

  console.log("Seeding metadata...");
  await db.collection("seedMeta").doc("latest").set({
    id: "latest",
    project: "AtomPath AI",
    seedVersion: "2.0.0",
    description:
      "Firestore demo dataset for AtomPath AI with expandable roadmap details and instructor suggestions.",
    generatedWith: "uuid",
    seededAt: now,
  });

  console.log("Firestore seed completed successfully.");
  console.log(`Courses: ${courses.length}`);
  console.log(`Learners: ${learners.length}`);
  console.log(`Learning paths: ${learningPaths.length}`);
  console.log(`Feedback records: ${feedback.length}`);
  console.log(`Risk predictions: ${riskPredictions.length}`);
  console.log(`Instructor suggestions: ${instructorSuggestions.length}`);
}

main()
  .catch((error: unknown) => {
    console.error("Firestore seed failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await deleteApp(firebaseApp);
  });
