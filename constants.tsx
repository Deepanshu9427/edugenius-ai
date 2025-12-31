
import { TaskMode, TaskConfig } from './types';

export const TASK_MODES: TaskConfig[] = [
  {
    id: TaskMode.EXPLAIN,
    label: 'Explain a Concept',
    description: 'Get a clear, concise explanation of any topic.',
    icon: 'fa-chalkboard-user'
  },
  {
    id: TaskMode.MCQ,
    label: 'Generate MCQs',
    description: 'Create multiple-choice questions to test your knowledge.',
    icon: 'fa-list-check'
  },
  {
    id: TaskMode.SUMMARIZE,
    label: 'Summarize Text',
    description: 'Condense long articles or notes into key points.',
    icon: 'fa-compress'
  },
  {
    id: TaskMode.IMPROVE,
    label: 'Improve Writing',
    description: 'Refine your drafts for clarity, tone, and grammar.',
    icon: 'fa-pen-nib'
  }
];
