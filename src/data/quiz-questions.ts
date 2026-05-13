export type QuizDifficulty = 'easy' | 'medium' | 'hard';
export type QuizQuestionType = 'single-choice' | 'multiple-choice' | 'short-answer';

export interface QuizQuestion {
  id: string;
  courseId: string;
  moduleId: string;
  skill: string;
  difficulty: QuizDifficulty;
  type: QuizQuestionType;
  question: string;
  options?: string[];
  correctAnswers: string[];
  explanation: string;
  estimatedMinutes: number;
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'quiz-python-001',
    courseId: 'course-python-data-foundations',
    moduleId: 'module-python-basics',
    skill: 'python',
    difficulty: 'easy',
    type: 'single-choice',
    question: 'Which Python data structure is best suited for storing key-value pairs?',
    options: ['List', 'Tuple', 'Dictionary', 'Set'],
    correctAnswers: ['Dictionary'],
    explanation: 'A dictionary stores values against unique keys, making it ideal for key-value data.',
    estimatedMinutes: 2,
  },
  {
    id: 'quiz-pandas-001',
    courseId: 'course-python-data-foundations',
    moduleId: 'module-pandas-cleaning',
    skill: 'pandas',
    difficulty: 'medium',
    type: 'single-choice',
    question: 'Which pandas method is commonly used to combine rows from two DataFrames using a shared column?',
    options: ['merge', 'describe', 'fillna', 'pivot'],
    correctAnswers: ['merge'],
    explanation: 'The merge method combines DataFrames using one or more matching columns.',
    estimatedMinutes: 3,
  },
  {
    id: 'quiz-sql-001',
    courseId: 'course-data-analytics-business',
    moduleId: 'module-sql-business',
    skill: 'sql',
    difficulty: 'medium',
    type: 'single-choice',
    question: 'Which SQL clause is used to filter groups after aggregation?',
    options: ['WHERE', 'HAVING', 'ORDER BY', 'LIMIT'],
    correctAnswers: ['HAVING'],
    explanation: 'HAVING filters aggregated groups, while WHERE filters rows before aggregation.',
    estimatedMinutes: 3,
  },
  {
    id: 'quiz-ml-001',
    courseId: 'course-machine-learning-applied',
    moduleId: 'module-ml-foundations',
    skill: 'model-evaluation',
    difficulty: 'medium',
    type: 'single-choice',
    question: 'Which metric is often more informative than accuracy when classes are imbalanced?',
    options: ['F1 score', 'Training time', 'Dataset size', 'Learning rate'],
    correctAnswers: ['F1 score'],
    explanation: 'F1 score balances precision and recall, making it more useful for imbalanced classification.',
    estimatedMinutes: 4,
  },
  {
    id: 'quiz-ai-001',
    courseId: 'course-ai-productivity',
    moduleId: 'module-prompt-design',
    skill: 'prompt-engineering',
    difficulty: 'easy',
    type: 'multiple-choice',
    question: 'Which prompt elements usually improve response quality?',
    options: ['Role', 'Task', 'Context', 'Vague instructions only'],
    correctAnswers: ['Role', 'Task', 'Context'],
    explanation: 'Role, task, and context make the expected output clearer and reduce ambiguity.',
    estimatedMinutes: 3,
  },
  {
    id: 'quiz-cloud-001',
    courseId: 'course-cloud-devops-foundations',
    moduleId: 'module-ci-cd',
    skill: 'ci-cd',
    difficulty: 'medium',
    type: 'single-choice',
    question: 'What is the main purpose of a CI/CD pipeline?',
    options: ['Manual deployment only', 'Automating build, test, and deployment steps', 'Replacing version control', 'Writing application code'],
    correctAnswers: ['Automating build, test, and deployment steps'],
    explanation: 'CI/CD pipelines reduce manual work and make software delivery more consistent and reliable.',
    estimatedMinutes: 3,
  },
];

export function getQuestionsByCourse(courseId: string): QuizQuestion[] {
  return quizQuestions.filter((question) => question.courseId === courseId);
}

export function getQuestionsBySkill(skill: string): QuizQuestion[] {
  return quizQuestions.filter((question) => question.skill === skill);
}
