export type DemoPersona = 'student' | 'instructor' | 'admin';

export interface DemoScenarioStep {
  title: string;
  route: string;
  action: string;
  expectedOutcome: string;
}

export interface DemoScenario {
  id: string;
  persona: DemoPersona;
  title: string;
  problem: string;
  valueProposition: string;
  steps: DemoScenarioStep[];
  successMetric: string;
}

export const demoScenarios: DemoScenario[] = [
  {
    id: 'scenario-student-adaptive-path',
    persona: 'student',
    title: 'Student receives a personalized learning path',
    problem: 'A learner does not know which course or module to take next after onboarding.',
    valueProposition: 'AtomPath AI converts goals, available time, and skill gaps into a clear weekly plan.',
    steps: [
      {
        title: 'Complete onboarding',
        route: '/onboarding',
        action: 'Select target role, current skill level, preferred pace, and weekly availability.',
        expectedOutcome: 'The system creates a learner profile and identifies knowledge gaps.',
      },
      {
        title: 'View learning path',
        route: '/student',
        action: 'Open the personalized roadmap generated from learner data.',
        expectedOutcome: 'The student sees recommended courses, modules, milestones, and next action.',
      },
      {
        title: 'Take diagnostic quiz',
        route: '/student/quiz',
        action: 'Answer targeted questions linked to weak skills.',
        expectedOutcome: 'The path updates based on new quiz performance.',
      },
    ],
    successMetric: 'Learner reaches the first milestone within seven days.',
  },
  {
    id: 'scenario-instructor-risk-insights',
    persona: 'instructor',
    title: 'Instructor identifies struggling learners early',
    problem: 'Instructors have limited visibility into who is struggling and why.',
    valueProposition: 'The instructor dashboard highlights risk signals, weak topics, and recommended interventions.',
    steps: [
      {
        title: 'Open instructor intelligence',
        route: '/instructor',
        action: 'Review cohort health, at-risk learners, and topic heatmap.',
        expectedOutcome: 'Instructor sees a prioritized list of learners needing support.',
      },
      {
        title: 'Inspect learner drilldown',
        route: '/instructor/learners/learner-002',
        action: 'Check performance, activity, overdue work, and risk reasons.',
        expectedOutcome: 'Instructor understands whether the issue is engagement, quiz performance, or content difficulty.',
      },
      {
        title: 'Apply intervention',
        route: '/instructor/interventions',
        action: 'Send a revision plan or schedule a support session.',
        expectedOutcome: 'Learner receives an actionable recovery plan.',
      },
    ],
    successMetric: 'At-risk learner count decreases over the next cohort cycle.',
  },
  {
    id: 'scenario-admin-outcomes-dashboard',
    persona: 'admin',
    title: 'Admin monitors learning outcomes at scale',
    problem: 'Leadership cannot easily connect enrollments, engagement, course quality, and outcomes.',
    valueProposition: 'The admin dashboard centralizes program metrics, skill demand, and performance trends.',
    steps: [
      {
        title: 'Open admin analytics',
        route: '/admin',
        action: 'Review KPIs, enrollment trends, and completion metrics.',
        expectedOutcome: 'Admin identifies which programs are growing and which need support.',
      },
      {
        title: 'Analyze skill demand',
        route: '/admin/skills',
        action: 'Compare market demand, learner interest, and course coverage.',
        expectedOutcome: 'Admin spots content opportunities such as SQL, cloud, or ML evaluation.',
      },
      {
        title: 'Prioritize improvement',
        route: '/admin/actions',
        action: 'Choose recommended content, instructor, or mentoring improvements.',
        expectedOutcome: 'Admin has a data-backed plan for improving learner outcomes.',
      },
    ],
    successMetric: 'Program completion and learner satisfaction improve in the next reporting period.',
  },
];
