export type Topic =
  | 'Angular'
  | 'JavaScript'
  | 'TypeScript'
  | 'Java'
  | 'SQL'
  | 'DSA'
  | 'HTML'
  | 'CSS'
  | 'React';

export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export type Category = 'Theory' | 'Coding' | 'MCQ';

export type QuestionStatus = 'Not Started' | 'In Progress' | 'Completed';

export interface Question {
  id: string;
  title: string;
  description: string;
  topic: Topic;
  difficulty: Difficulty;
  category: Category;
  status: QuestionStatus;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export interface QuestionFilter {
  search: string;
  topic: Topic | 'All';
  difficulty: Difficulty | 'All';
  category: Category | 'All';
  status: QuestionStatus | 'All';
}

export interface DashboardStats {
  total: number;
  completed: number;
  pending: number;
  inProgress: number;
  progressPercent: number;
}

export interface TopicStats {
  topic: Topic;
  total: number;
  completed: number;
  inProgress: number;
  progressPercent: number;
}
