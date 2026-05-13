import type {
  ChartDatum,
  CohortTopic,
  DiagnosticQuestion,
  LearnerGoal,
  LearnerRisk,
  LearningModule,
  MetricItem,
  NotificationItem,
  Recommendation,
  RoadmapItem,
  SkillGap,
} from "@/types/lms";

export const learnerGoals: LearnerGoal[] = [
  {
    id: "career-switch",
    title: "Switch into a tech career",
    description: "Build job-ready foundations and a portfolio aligned with hiring expectations.",
  },
  {
    id: "upskill",
    title: "Upskill for current role",
    description: "Close specific skill gaps and apply learning to workplace scenarios.",
  },
  {
    id: "founder",
    title: "Build a startup or product",
    description: "Learn practical product, AI, data, and business execution skills.",
  },
];

export const skillProfile: SkillGap[] = [
  { skill: "Python", current: 42, target: 80 },
  { skill: "Data Analysis", current: 55, target: 85 },
  { skill: "Machine Learning", current: 28, target: 75 },
  { skill: "Communication", current: 68, target: 82 },
];

export const diagnosticQuestions: DiagnosticQuestion[] = [
  {
    id: "q1",
    question: "Which metric is best for checking model performance on imbalanced classification?",
    options: ["Accuracy only", "F1-score", "File size", "Execution theme"],
    answerIndex: 1,
    topic: "Machine Learning",
  },
  {
    id: "q2",
    question: "What is the primary purpose of exploratory data analysis?",
    options: ["Deploy the app", "Understand patterns and issues", "Write CSS", "Buy hosting"],
    answerIndex: 1,
    topic: "Data Analysis",
  },
  {
    id: "q3",
    question: "Which skill helps most when presenting technical work to non-technical people?",
    options: ["Clear communication", "More dependencies", "Longer code", "Hidden charts"],
    answerIndex: 0,
    topic: "Communication",
  },
];

export const learningModules: LearningModule[] = [
  {
    id: "m1",
    title: "Data Analytics Foundations",
    course: "Data Science Bootcamp",
    progress: 72,
    difficulty: "Beginner",
    estimatedHours: 6,
    status: "in-progress",
    priority: "Core",
  },
  {
    id: "m2",
    title: "Python for Real Projects",
    course: "AI Engineering Track",
    progress: 46,
    difficulty: "Intermediate",
    estimatedHours: 8,
    status: "in-progress",
    priority: "Recommended",
  },
  {
    id: "m3",
    title: "ML Model Evaluation",
    course: "Machine Learning Specialization",
    progress: 0,
    difficulty: "Advanced",
    estimatedHours: 5,
    status: "not-started",
    priority: "Stretch",
  },
];

export const roadmap: RoadmapItem[] = [
  {
    week: "Week 1",
    title: "Diagnostic and skill baseline",
    description: "Complete onboarding, diagnostic quiz, and first learning checkpoint.",
    status: "completed",
  },
  {
    week: "Week 2",
    title: "Python and analytics sprint",
    description: "Practice notebooks, mini assignments, and concept refreshers.",
    status: "in-progress",
  },
  {
    week: "Week 3",
    title: "Applied ML project milestone",
    description: "Train a baseline model and submit a short reflection.",
    status: "not-started",
  },
];

export const recommendations: Recommendation[] = [
  {
    id: "r1",
    title: "Revise feature engineering before next module",
    reason: "Your diagnostic score shows a gap in transforming raw data into useful model inputs.",
    action: "Start 25-min refresher",
  },
  {
    id: "r2",
    title: "Join instructor office hour",
    reason: "Learners with similar gaps improved completion probability after guided review.",
    action: "Book slot",
  },
];

export const skillGapData: SkillGap[] = [
  { skill: "Python", current: 58, target: 80 },
  { skill: "SQL", current: 48, target: 75 },
  { skill: "ML", current: 35, target: 70 },
  { skill: "Projects", current: 64, target: 85 },
];

export const progressData: ChartDatum[] = [
  { name: "Mon", value: 20, secondary: 12 },
  { name: "Tue", value: 32, secondary: 18 },
  { name: "Wed", value: 42, secondary: 22 },
  { name: "Thu", value: 58, secondary: 31 },
  { name: "Fri", value: 68, secondary: 38 },
  { name: "Sat", value: 76, secondary: 44 },
];

export const atRiskLearners: LearnerRisk[] = [
  {
    id: "l1",
    name: "Ayesha Khan",
    program: "Data Science Bootcamp",
    progress: 38,
    risk: "high",
    weakTopic: "Model Evaluation",
    lastActive: "3 days ago",
    recommendedAction: "Send targeted revision and schedule mentor check-in.",
  },
  {
    id: "l2",
    name: "Bilal Ahmed",
    program: "AI for Business",
    progress: 51,
    risk: "medium",
    weakTopic: "Prompt Strategy",
    lastActive: "1 day ago",
    recommendedAction: "Assign short practice task with examples.",
  },
  {
    id: "l3",
    name: "Mariam Raza",
    program: "Data Analytics",
    progress: 64,
    risk: "low",
    weakTopic: "Dashboard Storytelling",
    lastActive: "Today",
    recommendedAction: "Recommend peer review before final project.",
  },
];

export const weakTopics: CohortTopic[] = [
  { topic: "Regression", mastery: 62, learnersImpacted: 34 },
  { topic: "EDA", mastery: 71, learnersImpacted: 18 },
  { topic: "Evaluation", mastery: 48, learnersImpacted: 42 },
  { topic: "Deployment", mastery: 55, learnersImpacted: 29 },
];

export const instructorMetrics: MetricItem[] = [
  { label: "Cohort Health", value: 76, suffix: "%", trend: 8, helper: "vs previous week" },
  { label: "At-risk Learners", value: 12, trend: -4, helper: "needs intervention" },
  { label: "Avg. Progress", value: 68, suffix: "%", trend: 6, helper: "active learners" },
];

export const adminMetrics: MetricItem[] = [
  { label: "Active Learners", value: 4280, trend: 14, helper: "across all programs" },
  { label: "Completion Rate", value: 72, suffix: "%", trend: 5, helper: "last 30 days" },
  { label: "Predicted Success", value: 81, suffix: "%", trend: 9, helper: "AI forecast" },
  { label: "Instructor Actions", value: 326, trend: 18, helper: "interventions logged" },
];

export const programDemand: ChartDatum[] = [
  { name: "AI", value: 42 },
  { name: "Data", value: 31 },
  { name: "Cloud", value: 18 },
  { name: "Product", value: 9 },
];

export const learnerGoalsData: ChartDatum[] = [
  { name: "Career Switch", value: 46 },
  { name: "Upskill", value: 37 },
  { name: "Startup", value: 17 },
];

export const outcomeData: ChartDatum[] = [
  { name: "Jan", value: 61, secondary: 44 },
  { name: "Feb", value: 65, secondary: 48 },
  { name: "Mar", value: 70, secondary: 53 },
  { name: "Apr", value: 74, secondary: 60 },
  { name: "May", value: 79, secondary: 67 },
];

export const notifications: NotificationItem[] = [
  {
    id: "n1",
    title: "High-risk learners detected",
    description: "3 learners need instructor intervention this week.",
    time: "10m ago",
    unread: true,
  },
  {
    id: "n2",
    title: "Learning path updated",
    description: "AI has refreshed recommendations for Data Science cohort.",
    time: "1h ago",
    unread: true,
  },
  {
    id: "n3",
    title: "Weekly report ready",
    description: "Admin outcome insights are available for review.",
    time: "Yesterday",
  },
];
