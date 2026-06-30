import { Category, Difficulty, QuestionStatus, Topic } from '../models/question.model';

export const TOPICS: readonly Topic[] = [
  'Angular',
  'JavaScript',
  'TypeScript',
  'Java',
  'SQL',
  'DSA',
  'HTML',
  'CSS',
  'React',
] as const;

export const DIFFICULTIES: readonly Difficulty[] = ['Easy', 'Medium', 'Hard'] as const;

export const CATEGORIES: readonly Category[] = ['Theory', 'Coding', 'MCQ'] as const;

export const STATUSES: readonly QuestionStatus[] = [
  'Not Started',
  'In Progress',
  'Completed',
] as const;

export const TOPIC_ICONS: Record<Topic, string> = {
  Angular: '⚡',
  JavaScript: '🟨',
  TypeScript: '🔷',
  Java: '☕',
  SQL: '🗄️',
  DSA: '🧩',
  HTML: '📄',
  CSS: '🎨',
  React: '⚛️',
};

export const TOPIC_COLORS: Record<Topic, string> = {
  Angular: 'bg-red-100 text-red-700 border-red-200',
  JavaScript: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  TypeScript: 'bg-blue-100 text-blue-700 border-blue-200',
  Java: 'bg-orange-100 text-orange-700 border-orange-200',
  SQL: 'bg-purple-100 text-purple-700 border-purple-200',
  DSA: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  HTML: 'bg-rose-100 text-rose-700 border-rose-200',
  CSS: 'bg-sky-100 text-sky-700 border-sky-200',
  React: 'bg-cyan-100 text-cyan-700 border-cyan-200',
};
