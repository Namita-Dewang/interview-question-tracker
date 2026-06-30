import { Component, input, output } from '@angular/core';

import { TOPIC_COLORS, TOPIC_ICONS } from '../../../core/constants/topics.constant';
import { TopicStats } from '../../../core/models/question.model';

@Component({
  selector: 'app-topic-card',
  imports: [],
  template: `
    <article
      class="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 transition hover:border-blue-200 hover:shadow-sm"
    >
      <div
        class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-slate-300 text-xs"
      >
        @if (stats().progressPercent === 100) {
          <svg class="h-3.5 w-3.5 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3">
            <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        }
      </div>
      <div class="min-w-0">
        <h3 class="truncate text-sm font-semibold text-slate-900">{{ stats().topic }}</h3>
        <p class="text-xs text-slate-500">{{ stats().completed }} / {{ stats().total }} ({{ stats().progressPercent }}%)</p>
      </div>
    </article>
  `,
})
export class TopicCardComponent {
  readonly stats = input.required<TopicStats>();

  topicIcon(): string {
    return TOPIC_ICONS[this.stats().topic];
  }

  topicColorClass(): string {
    return TOPIC_COLORS[this.stats().topic];
  }
}
