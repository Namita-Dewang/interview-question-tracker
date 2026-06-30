import { Component, effect, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { CATEGORIES, DIFFICULTIES, STATUSES, TOPICS } from '../../../core/constants/topics.constant';
import {
  Category,
  Difficulty,
  QuestionStatus,
  Topic,
} from '../../../core/models/question.model';
import { QuestionService } from '../../../core/services/question.service';

@Component({
  selector: 'app-sidebar',
  imports: [FormsModule],
  template: `
    <aside
      class="fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-slate-200 bg-white transition-transform duration-300 lg:translate-x-0"
      [class.-translate-x-full]="!isOpen()"
      [class.translate-x-0]="isOpen()"
    >
      <div class="border-b border-slate-200 px-5 py-6">
        <div class="flex items-center gap-3">
          <div
            class="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 text-sm font-bold text-white shadow-md"
          >
            IQ
          </div>
          <div>
            <h2 class="text-base font-bold text-slate-900">Interview Tracker</h2>
            <p class="text-xs text-slate-500">{{ questionService.dashboardStats().total }} questions</p>
          </div>
        </div>
      </div>

      <div class="flex-1 space-y-5 overflow-y-auto px-4 py-5">
        <!-- Topic -->
        <div>
          <label class="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-400">Topic</label>
          <select
            class="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700 outline-none transition focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-100"
            [ngModel]="selectedTopic()"
            (ngModelChange)="selectedTopic.set($event)"
          >
            <option value="All">All Topics</option>
            @for (topic of topics; track topic) {
              <option [value]="topic">{{ topic }}</option>
            }
          </select>
        </div>

        <!-- Difficulty -->
        <div>
          <label class="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-400">Difficulty</label>
          <select
            class="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700 outline-none transition focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-100"
            [ngModel]="selectedDifficulty()"
            (ngModelChange)="selectedDifficulty.set($event)"
          >
            <option value="All">All Difficulties</option>
            @for (difficulty of difficulties; track difficulty) {
              <option [value]="difficulty">{{ difficulty }}</option>
            }
          </select>
        </div>

        <!-- Category -->
        <div>
          <label class="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-400">Category</label>
          <select
            class="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700 outline-none transition focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-100"
            [ngModel]="selectedCategory()"
            (ngModelChange)="selectedCategory.set($event)"
          >
            <option value="All">All Categories</option>
            @for (category of categories; track category) {
              <option [value]="category">{{ category }}</option>
            }
          </select>
        </div>

        <!-- Status -->
        <div>
          <label class="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-400">Status</label>
          <div class="flex flex-wrap gap-1.5">
            @for (status of statuses; track status) {
              <button
                type="button"
                class="rounded-full border px-2.5 py-1 text-xs font-medium transition"
                [class]="statusButtonClass(status)"
                (click)="selectedStatus.set(status)"
              >
                {{ status }}
              </button>
            }
          </div>
        </div>

        <!-- Clear Filters -->
        @if (hasActiveFilters()) {
          <button
            type="button"
            class="flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-slate-900"
            (click)="clearFilters()"
          >
            ✕ Clear all filters
          </button>
        }
      </div>
    </aside>

    @if (isOpen()) {
      <button
        type="button"
        class="fixed inset-0 z-30 bg-slate-900/40 lg:hidden"
        aria-label="Close sidebar"
        (click)="close()"
      ></button>
    }
  `,
})
export class SidebarComponent {
  protected readonly questionService = inject(QuestionService);

  readonly isOpen = signal(false);

  readonly topics = TOPICS;
  readonly difficulties = DIFFICULTIES;
  readonly categories = CATEGORIES;
  readonly statuses: (QuestionStatus | 'All')[] = ['All', ...STATUSES];

  readonly searchTerm = signal('');
  readonly selectedTopic = signal<Topic | 'All'>('All');
  readonly selectedDifficulty = signal<Difficulty | 'All'>('All');
  readonly selectedCategory = signal<Category | 'All'>('All');
  readonly selectedStatus = signal<QuestionStatus | 'All'>('All');

  constructor() {
    effect(() => {
      this.questionService.setFilter({
        search: this.searchTerm(),
        topic: this.selectedTopic(),
        difficulty: this.selectedDifficulty(),
        category: this.selectedCategory(),
        status: this.selectedStatus(),
      });
    });
  }

  hasActiveFilters(): boolean {
    return (
      this.searchTerm() !== '' ||
      this.selectedTopic() !== 'All' ||
      this.selectedDifficulty() !== 'All' ||
      this.selectedCategory() !== 'All' ||
      this.selectedStatus() !== 'All'
    );
  }

  statusButtonClass(status: QuestionStatus | 'All'): string {
    const active = this.selectedStatus() === status;
    return active
      ? 'border-blue-200 bg-blue-50 text-blue-700'
      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50';
  }

  clearFilters(): void {
    this.searchTerm.set('');
    this.selectedTopic.set('All');
    this.selectedDifficulty.set('All');
    this.selectedCategory.set('All');
    this.selectedStatus.set('All');
    this.questionService.resetFilter();
  }

  toggle(): void {
    this.isOpen.update((open) => !open);
  }

  close(): void {
    this.isOpen.set(false);
  }

  closeOnMobile(): void {
    if (window.innerWidth < 1024) {
      this.close();
    }
  }
}
