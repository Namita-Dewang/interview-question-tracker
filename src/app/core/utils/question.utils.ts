import { Question, QuestionFilter } from '../models/question.model';
import { TOPICS } from '../constants/topics.constant';

export const DEFAULT_FILTER: QuestionFilter = {
  search: '',
  topic: 'All',
  difficulty: 'All',
  category: 'All',
  status: 'All',
};

export function computeDashboardStats(questions: Question[]) {
  const total = questions.length;
  const completed = questions.filter((q) => q.status === 'Completed').length;
  const inProgress = questions.filter((q) => q.status === 'In Progress').length;
  const pending = questions.filter((q) => q.status === 'Not Started').length;
  const progressPercent = total === 0 ? 0 : Math.round((completed / total) * 100);

  return { total, completed, pending, inProgress, progressPercent };
}

export function computeTopicStats(questions: Question[]) {
  return TOPICS.map((topic) => {
    const topicQuestions = questions.filter((q) => q.topic === topic);
    const total = topicQuestions.length;
    const completed = topicQuestions.filter((q) => q.status === 'Completed').length;
    const inProgress = topicQuestions.filter((q) => q.status === 'In Progress').length;
    const progressPercent = total === 0 ? 0 : Math.round((completed / total) * 100);

    return { topic, total, completed, inProgress, progressPercent };
  });
}

export function applyFilters(questions: Question[], filter: QuestionFilter): Question[] {
  const search = filter.search.trim().toLowerCase();

  return questions.filter((question) => {
    const matchesSearch =
      !search ||
      question.title.toLowerCase().includes(search) ||
      question.description.toLowerCase().includes(search) ||
      question.notes.toLowerCase().includes(search);

    const matchesTopic = filter.topic === 'All' || question.topic === filter.topic;
    const matchesDifficulty =
      filter.difficulty === 'All' || question.difficulty === filter.difficulty;
    const matchesCategory = filter.category === 'All' || question.category === filter.category;
    const matchesStatus = filter.status === 'All' || question.status === filter.status;

    return (
      matchesSearch && matchesTopic && matchesDifficulty && matchesCategory && matchesStatus
    );
  });
}

export function filterByTopic(questions: Question[], topic: string): Question[] {
  return questions.filter((q) => q.topic === topic);
}
