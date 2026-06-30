import { Component, inject, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { TOPIC_COLORS } from '../../../core/constants/topics.constant';
import { Question } from '../../../core/models/question.model';
import { QuestionService } from '../../../core/services/question.service';
import { DifficultyColorPipe } from '../../pipes/difficulty-color.pipe';

@Component({
  selector: 'app-question-card',
  imports: [FormsModule, DifficultyColorPipe],
  template: `
    <article
      class="rounded-2xl border bg-white p-5 shadow-sm transition"
      [class]="isCompleted() ? 'border-emerald-200 bg-emerald-50/30' : 'border-slate-200'"
    >
      <!-- Header: badges + checkbox -->
      <div class="flex items-start justify-between gap-3">
        <div class="flex flex-wrap items-center gap-2">
          <span
            class="rounded-full border px-2.5 py-0.5 text-xs font-medium"
            [class]="topicClass()"
          >
            {{ question().topic }}
          </span>
          <span
            class="rounded-full border px-2.5 py-0.5 text-xs font-medium"
            [class]="question().difficulty | difficultyColor"
          >
            {{ question().difficulty }}
          </span>
          <span class="rounded-full border border-violet-200 bg-violet-100 px-2.5 py-0.5 text-xs font-medium text-violet-700">
            {{ question().category }}
          </span>
        </div>

        <!-- Completion checkbox -->
        <label class="flex shrink-0 cursor-pointer items-center gap-2 select-none">
          <span class="text-xs font-medium" [class]="isCompleted() ? 'text-emerald-600' : 'text-slate-400'">
            {{ isCompleted() ? 'Done' : 'Mark done' }}
          </span>
          <div class="relative">
            <input
              type="checkbox"
              class="peer sr-only"
              [checked]="isCompleted()"
              (change)="toggleCompleted()"
              [disabled]="saving()"
            />
            <div
              class="flex h-5 w-5 items-center justify-center rounded-md border-2 transition-all peer-checked:border-emerald-500 peer-checked:bg-emerald-500 peer-disabled:opacity-50"
              [class]="isCompleted() ? 'border-emerald-500 bg-emerald-500' : 'border-slate-300 bg-white hover:border-slate-400'"
            >
              @if (isCompleted()) {
                <svg class="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              }
            </div>
          </div>
        </label>
      </div>

      <!-- Title -->
      <h3 class="mt-3 text-lg font-semibold" [class]="isCompleted() ? 'text-slate-500' : 'text-slate-900'">
        {{ question().title }}
      </h3>

      <!-- Description -->
      <p class="mt-2 text-sm leading-relaxed text-slate-600">
        {{ question().description }}
      </p>

      <!-- Notes textarea -->
      <div class="mt-4">
        <label class="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-400">Notes</label>
        <textarea
          class="w-full resize-y rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-100"
          rows="3"
          placeholder="Add your notes, solutions, or tips..."
          [ngModel]="localNotes()"
          (ngModelChange)="localNotes.set($event)"
          (blur)="saveNotes()"
        ></textarea>
        @if (notesSaved()) {
          <p class="mt-1 text-xs text-emerald-500">✓ Saved</p>
        }
      </div>
    </article>
  `,
})
export class QuestionCardComponent {
  private readonly questionService = inject(QuestionService);

  readonly question = input.required<Question>();
  readonly saving = signal(false);
  readonly notesSaved = signal(false);
  readonly localNotes = signal('');

  private notesInitialized = false;

  isCompleted(): boolean {
    return this.question().status === 'Completed';
  }

  topicClass(): string {
    return TOPIC_COLORS[this.question().topic];
  }

  async toggleCompleted(): Promise<void> {
    if (this.saving()) return;
    this.saving.set(true);

    const newStatus = this.isCompleted() ? 'Not Started' : 'Completed';
    await this.questionService.updateStatus(this.question().id, newStatus);

    this.saving.set(false);
  }

  async saveNotes(): Promise<void> {
    const current = this.localNotes();
    if (current === this.question().notes) return;

    this.notesSaved.set(false);
    await this.questionService.updateNotes(this.question().id, current);
    this.notesSaved.set(true);

    setTimeout(() => this.notesSaved.set(false), 2000);
  }

  ngOnChanges(): void {
    if (!this.notesInitialized) {
      this.localNotes.set(this.question().notes ?? '');
      this.notesInitialized = true;
    }
  }
}
