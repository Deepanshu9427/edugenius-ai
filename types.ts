
export enum TaskMode {
  EXPLAIN = 'explain',
  MCQ = 'mcq',
  SUMMARIZE = 'summarize',
  IMPROVE = 'improve'
}

export interface MCQItem {
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface AIResponse {
  text?: string;
  mcqs?: MCQItem[];
  error?: string;
}

export interface TaskConfig {
  id: TaskMode;
  label: string;
  description: string;
  icon: string;
}
