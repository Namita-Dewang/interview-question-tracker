import { computed, inject, Injectable, signal } from '@angular/core';

import {
  DashboardStats,
  Question,
  QuestionFilter,
  QuestionStatus,
  Topic,
  TopicStats,
} from '../models/question.model';
import { mapQuestionRow, QuestionRow } from '../models/question-row.model';
import { SupabaseService } from './supabase.service';
import {
  applyFilters,
  computeDashboardStats,
  computeTopicStats,
  DEFAULT_FILTER,
  filterByTopic,
} from '../utils/question.utils';

@Injectable({ providedIn: 'root' })
export class QuestionService {
  private readonly supabase = inject(SupabaseService);

  private readonly questionsSignal = signal<Question[]>([]);
  private readonly filterSignal = signal<QuestionFilter>({ ...DEFAULT_FILTER });
  private readonly loadingSignal = signal(false);
  private readonly errorSignal = signal<string | null>(null);

  readonly questions = this.questionsSignal.asReadonly();
  readonly filter = this.filterSignal.asReadonly();
  readonly loading = this.loadingSignal.asReadonly();
  readonly error = this.errorSignal.asReadonly();

  readonly dashboardStats = computed<DashboardStats>(() =>
    computeDashboardStats(this.questionsSignal()),
  );

  readonly topicStats = computed<TopicStats[]>(() =>
    computeTopicStats(this.questionsSignal()),
  );

  readonly filteredQuestions = computed<Question[]>(() =>
    applyFilters(this.questionsSignal(), this.filterSignal()),
  );

  readonly recentQuestions = computed<Question[]>(() =>
    [...this.questionsSignal()]
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
      .slice(0, 5),
  );

  getQuestionById(id: string): Question | undefined {
    return this.questionsSignal().find((question) => question.id === id);
  }

  getQuestionsByTopic(topic: Topic): Question[] {
    return filterByTopic(this.questionsSignal(), topic);
  }

  setFilter(partial: Partial<QuestionFilter>): void {
    this.filterSignal.update((current) => ({ ...current, ...partial }));
  }

  resetFilter(): void {
    this.filterSignal.set({ ...DEFAULT_FILTER });
  }

  async loadQuestions(): Promise<void> {
    if (!this.supabase.isConfigured) {
      this.errorSignal.set(
        'Supabase is not configured. Add your URL and anon key in src/environments/environment.ts',
      );
      return;
    }

    this.loadingSignal.set(true);
    this.errorSignal.set(null);

    const { data, error } = await this.supabase.client
      .from('questions')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      this.errorSignal.set(error.message);
      this.loadingSignal.set(false);
      return;
    }

    this.questionsSignal.set((data as QuestionRow[]).map(mapQuestionRow));
    this.loadingSignal.set(false);
  }

  async updateStatus(id: string, status: QuestionStatus): Promise<boolean> {
    const existing = this.getQuestionById(id);
    if (!existing) {
      return false;
    }

    const previous = this.questionsSignal();
    const updatedAt = new Date().toISOString();

    this.questionsSignal.update((questions) =>
      questions.map((question) =>
        question.id === id ? { ...question, status, updatedAt } : question,
      ),
    );

    const { error } = await this.supabase.client
      .from('questions')
      .update({ status, updated_at: updatedAt })
      .eq('id', id);

    if (error) {
      this.questionsSignal.set(previous);
      this.errorSignal.set(error.message);
      return false;
    }

    return true;
  }

  async updateNotes(id: string, notes: string): Promise<boolean> {
    const existing = this.getQuestionById(id);
    if (!existing) {
      return false;
    }

    const previous = this.questionsSignal();
    const updatedAt = new Date().toISOString();

    this.questionsSignal.update((questions) =>
      questions.map((question) =>
        question.id === id ? { ...question, notes, updatedAt } : question,
      ),
    );

    const { error } = await this.supabase.client
      .from('questions')
      .update({ notes, updated_at: updatedAt })
      .eq('id', id);

    if (error) {
      this.questionsSignal.set(previous);
      this.errorSignal.set(error.message);
      return false;
    }

    return true;
  }
}
