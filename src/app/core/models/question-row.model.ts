import {
  Category,
  Difficulty,
  Question,
  QuestionStatus,
  Topic,
} from '../models/question.model';

export interface QuestionRow {
  id: string;
  title: string;
  description: string;
  topic: string;
  difficulty: string;
  category: string;
  status: string;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export function mapQuestionRow(row: QuestionRow): Question {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    topic: row.topic as Topic,
    difficulty: row.difficulty as Difficulty,
    category: row.category as Category,
    status: row.status as QuestionStatus,
    notes: row.notes ?? '',
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}
