export type CourseDifficulty = 'foundation' | 'intermediate' | 'advanced';
export type CourseFormat = 'bootcamp' | 'short-course' | 'self-paced' | 'workshop';
export type AssessmentType = 'quiz' | 'project' | 'case-study' | 'capstone' | 'peer-review';

export interface CourseModule {
  id: string;
  title: string;
  order: number;
  estimatedHours: number;
  topics: string[];
  outcomes: string[];
  assessmentType: AssessmentType;
}

export interface AtomcampCourse {
  id: string;
  title: string;
  slug: string;
  category: 'ai' | 'data' | 'business' | 'product' | 'career' | 'cloud';
  difficulty: CourseDifficulty;
  format: CourseFormat;
  durationWeeks: number;
  estimatedHours: number;
  rating: number;
  enrolledLearners: number;
  prerequisites: string[];
  learningOutcomes: string[];
  skills: string[];
  recommendedFor: string[];
  tags: string[];
  modules: CourseModule[];
}

export const atomcampCourses: AtomcampCourse[] = [
  {
    id: 'course-python-data-foundations',
    title: 'Python & Data Foundations',
    slug: 'python-data-foundations',
    category: 'data',
    difficulty: 'foundation',
    format: 'bootcamp',
    durationWeeks: 6,
    estimatedHours: 42,
    rating: 4.8,
    enrolledLearners: 1240,
    prerequisites: ['Basic computer literacy', 'Comfort with spreadsheets'],
    learningOutcomes: [
      'Write clean Python scripts for data tasks',
      'Load, clean, and transform tabular datasets',
      'Build simple exploratory data analysis notebooks',
    ],
    skills: ['python', 'data-cleaning', 'pandas', 'eda', 'problem-solving'],
    recommendedFor: ['Beginners', 'Business analysts', 'Students switching into data careers'],
    tags: ['python', 'data', 'beginner', 'eda'],
    modules: [
      {
        id: 'module-python-basics',
        title: 'Python Basics for Analysts',
        order: 1,
        estimatedHours: 10,
        topics: ['Variables', 'Control flow', 'Functions', 'Lists and dictionaries'],
        outcomes: ['Use Python syntax confidently', 'Break problems into reusable functions'],
        assessmentType: 'quiz',
      },
      {
        id: 'module-pandas-cleaning',
        title: 'Data Cleaning with Pandas',
        order: 2,
        estimatedHours: 16,
        topics: ['DataFrames', 'Missing values', 'Joins', 'Aggregation'],
        outcomes: ['Clean messy datasets', 'Prepare datasets for analysis and dashboards'],
        assessmentType: 'project',
      },
      {
        id: 'module-eda-storytelling',
        title: 'EDA and Data Storytelling',
        order: 3,
        estimatedHours: 16,
        topics: ['Distributions', 'Outliers', 'Correlation', 'Insight writing'],
        outcomes: ['Generate EDA reports', 'Communicate insights to non-technical users'],
        assessmentType: 'case-study',
      },
    ],
  },
  {
    id: 'course-ai-productivity',
    title: 'AI Productivity for Professionals',
    slug: 'ai-productivity-professionals',
    category: 'ai',
    difficulty: 'foundation',
    format: 'short-course',
    durationWeeks: 3,
    estimatedHours: 18,
    rating: 4.7,
    enrolledLearners: 980,
    prerequisites: ['Basic digital tools knowledge'],
    learningOutcomes: [
      'Use generative AI tools responsibly',
      'Design prompts for research, writing, and analysis tasks',
      'Create AI-assisted workflows for daily productivity',
    ],
    skills: ['prompt-engineering', 'ai-literacy', 'workflow-automation', 'critical-thinking'],
    recommendedFor: ['Professionals', 'Managers', 'Non-technical learners'],
    tags: ['ai', 'productivity', 'prompting', 'workflow'],
    modules: [
      {
        id: 'module-ai-literacy',
        title: 'AI Literacy and Responsible Use',
        order: 1,
        estimatedHours: 5,
        topics: ['Generative AI basics', 'Limitations', 'Bias', 'Safety'],
        outcomes: ['Identify suitable AI use cases', 'Apply basic responsible AI checks'],
        assessmentType: 'quiz',
      },
      {
        id: 'module-prompt-design',
        title: 'Prompt Design Patterns',
        order: 2,
        estimatedHours: 7,
        topics: ['Role prompting', 'Few-shot prompting', 'Structured outputs', 'Evaluation'],
        outcomes: ['Write reusable prompts', 'Improve answer quality using constraints'],
        assessmentType: 'project',
      },
      {
        id: 'module-ai-workflows',
        title: 'AI Workflows for Work',
        order: 3,
        estimatedHours: 6,
        topics: ['Meeting summaries', 'Research workflows', 'Documentation', 'Automation'],
        outcomes: ['Build repeatable AI workflows', 'Measure time saved with AI support'],
        assessmentType: 'case-study',
      },
    ],
  },
  {
    id: 'course-data-analytics-business',
    title: 'Data Analytics for Business Decisions',
    slug: 'data-analytics-business-decisions',
    category: 'business',
    difficulty: 'intermediate',
    format: 'bootcamp',
    durationWeeks: 8,
    estimatedHours: 56,
    rating: 4.9,
    enrolledLearners: 860,
    prerequisites: ['Spreadsheet fundamentals', 'Basic statistics', 'Python basics recommended'],
    learningOutcomes: [
      'Convert business questions into measurable metrics',
      'Analyze customer, sales, and operations datasets',
      'Build executive-ready dashboards and reports',
    ],
    skills: ['business-analytics', 'sql', 'dashboards', 'statistics', 'data-storytelling'],
    recommendedFor: ['Analysts', 'Founders', 'Operations teams', 'Business students'],
    tags: ['analytics', 'business', 'sql', 'dashboard'],
    modules: [
      {
        id: 'module-metrics-thinking',
        title: 'Metrics Thinking',
        order: 1,
        estimatedHours: 12,
        topics: ['North-star metrics', 'KPIs', 'Funnels', 'Cohorts'],
        outcomes: ['Define meaningful KPIs', 'Avoid vanity metrics'],
        assessmentType: 'case-study',
      },
      {
        id: 'module-sql-business',
        title: 'SQL for Business Analysis',
        order: 2,
        estimatedHours: 20,
        topics: ['Selects', 'Joins', 'CTEs', 'Window functions'],
        outcomes: ['Query relational data', 'Create analysis-ready datasets'],
        assessmentType: 'project',
      },
      {
        id: 'module-dashboard-decisions',
        title: 'Dashboards for Decisions',
        order: 3,
        estimatedHours: 24,
        topics: ['Dashboard design', 'Executive summaries', 'Data quality', 'Action plans'],
        outcomes: ['Build decision-oriented dashboards', 'Present insights with recommendations'],
        assessmentType: 'capstone',
      },
    ],
  },
  {
    id: 'course-machine-learning-applied',
    title: 'Applied Machine Learning',
    slug: 'applied-machine-learning',
    category: 'ai',
    difficulty: 'advanced',
    format: 'bootcamp',
    durationWeeks: 10,
    estimatedHours: 80,
    rating: 4.8,
    enrolledLearners: 540,
    prerequisites: ['Python', 'Pandas', 'Basic statistics', 'Linear algebra fundamentals'],
    learningOutcomes: [
      'Train and evaluate supervised ML models',
      'Select features and tune models responsibly',
      'Package a small ML project for stakeholder review',
    ],
    skills: ['machine-learning', 'python', 'model-evaluation', 'feature-engineering', 'ml-ethics'],
    recommendedFor: ['Data analysts moving into ML', 'Computer science students', 'AI builders'],
    tags: ['ml', 'ai', 'classification', 'regression'],
    modules: [
      {
        id: 'module-ml-foundations',
        title: 'ML Foundations',
        order: 1,
        estimatedHours: 18,
        topics: ['Train-test split', 'Bias variance', 'Regression', 'Classification'],
        outcomes: ['Explain core ML concepts', 'Choose baseline models'],
        assessmentType: 'quiz',
      },
      {
        id: 'module-feature-engineering',
        title: 'Feature Engineering and Evaluation',
        order: 2,
        estimatedHours: 28,
        topics: ['Feature selection', 'Pipelines', 'Metrics', 'Cross validation'],
        outcomes: ['Build robust ML pipelines', 'Evaluate models beyond accuracy'],
        assessmentType: 'project',
      },
      {
        id: 'module-ml-capstone',
        title: 'Applied ML Capstone',
        order: 3,
        estimatedHours: 34,
        topics: ['Problem framing', 'Experiment tracking', 'Model cards', 'Presentation'],
        outcomes: ['Deliver an end-to-end ML solution', 'Document model risks and assumptions'],
        assessmentType: 'capstone',
      },
    ],
  },
  {
    id: 'course-product-management-tech',
    title: 'Product Management for Tech Teams',
    slug: 'product-management-tech-teams',
    category: 'product',
    difficulty: 'intermediate',
    format: 'short-course',
    durationWeeks: 5,
    estimatedHours: 30,
    rating: 4.6,
    enrolledLearners: 620,
    prerequisites: ['Basic business understanding', 'Interest in technology products'],
    learningOutcomes: [
      'Define product problems and user segments',
      'Prioritize roadmaps using evidence',
      'Collaborate with design, engineering, and business teams',
    ],
    skills: ['product-thinking', 'user-research', 'prioritization', 'roadmapping', 'stakeholder-management'],
    recommendedFor: ['Aspiring product managers', 'Founders', 'Developers moving into product'],
    tags: ['product', 'roadmap', 'strategy', 'user-research'],
    modules: [
      {
        id: 'module-product-discovery',
        title: 'Product Discovery',
        order: 1,
        estimatedHours: 10,
        topics: ['Problem statements', 'Personas', 'Jobs to be done', 'Interview scripts'],
        outcomes: ['Frame product problems clearly', 'Plan useful discovery interviews'],
        assessmentType: 'peer-review',
      },
      {
        id: 'module-prioritization',
        title: 'Prioritization and Roadmaps',
        order: 2,
        estimatedHours: 10,
        topics: ['RICE', 'MoSCoW', 'Opportunity scoring', 'Roadmap communication'],
        outcomes: ['Prioritize features rationally', 'Communicate roadmap trade-offs'],
        assessmentType: 'case-study',
      },
      {
        id: 'module-product-delivery',
        title: 'Product Delivery with Teams',
        order: 3,
        estimatedHours: 10,
        topics: ['PRDs', 'Sprint planning', 'Release notes', 'Feedback loops'],
        outcomes: ['Write clear product specs', 'Run feedback-driven delivery cycles'],
        assessmentType: 'project',
      },
    ],
  },
  {
    id: 'course-cloud-devops-foundations',
    title: 'Cloud & DevOps Foundations',
    slug: 'cloud-devops-foundations',
    category: 'cloud',
    difficulty: 'intermediate',
    format: 'bootcamp',
    durationWeeks: 7,
    estimatedHours: 50,
    rating: 4.7,
    enrolledLearners: 430,
    prerequisites: ['Basic programming', 'Command line familiarity', 'Git basics'],
    learningOutcomes: [
      'Understand cloud deployment fundamentals',
      'Create CI/CD pipelines for web apps',
      'Monitor reliability and deployment health',
    ],
    skills: ['cloud', 'devops', 'ci-cd', 'docker', 'monitoring'],
    recommendedFor: ['Junior developers', 'Backend developers', 'Technical founders'],
    tags: ['cloud', 'devops', 'deployment', 'docker'],
    modules: [
      {
        id: 'module-cloud-basics',
        title: 'Cloud Fundamentals',
        order: 1,
        estimatedHours: 14,
        topics: ['Compute', 'Storage', 'Networking', 'Managed services'],
        outcomes: ['Explain cloud building blocks', 'Choose suitable deployment options'],
        assessmentType: 'quiz',
      },
      {
        id: 'module-ci-cd',
        title: 'CI/CD and Deployment Automation',
        order: 2,
        estimatedHours: 18,
        topics: ['GitHub Actions', 'Environment variables', 'Build pipelines', 'Rollback plans'],
        outcomes: ['Automate build and deploy flows', 'Handle safe configuration'],
        assessmentType: 'project',
      },
      {
        id: 'module-observability',
        title: 'Monitoring and Reliability',
        order: 3,
        estimatedHours: 18,
        topics: ['Logs', 'Metrics', 'Alerts', 'Incident review'],
        outcomes: ['Monitor production apps', 'Create actionable reliability alerts'],
        assessmentType: 'case-study',
      },
    ],
  },
];

export const atomcampCourseMap = new Map(atomcampCourses.map((course) => [course.id, course]));

export function getCourseById(courseId: string): AtomcampCourse | undefined {
  return atomcampCourseMap.get(courseId);
}

export function getCoursesBySkill(skill: string): AtomcampCourse[] {
  const normalizedSkill = skill.trim().toLowerCase();
  return atomcampCourses.filter((course) => course.skills.includes(normalizedSkill));
}
