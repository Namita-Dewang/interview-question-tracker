import { Component, inject } from '@angular/core';

import { QuestionService } from '../../core/services/question.service';
import { QuestionCardComponent } from '../../shared/components/question-card/question-card.component';
import { TopicCardComponent } from '../../shared/components/topic-card/topic-card.component';

@Component({
  selector: 'app-dashboard',
  imports: [TopicCardComponent, QuestionCardComponent],
  template: `
    <div class="space-y-8">
      @if (questionService.loading()) {
        <div class="rounded-2xl border border-slate-200 bg-white p-10 text-center text-slate-500">
          Loading dashboard data...
        </div>
      } @else {
      <section class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div class="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 class="text-lg font-semibold text-slate-900">Overall Progress</h2>
            <p class="text-sm text-slate-500">Completion rate across all topics</p>
          </div>
          <span class="text-2xl font-bold text-blue-600">{{ stats().progressPercent }}%</span>
        </div>
        <div class="mt-4 h-3 overflow-hidden rounded-full bg-slate-100">
          <div
            class="h-full rounded-full bg-gradient-to-r from-blue-500 to-blue-600 transition-all duration-700"
            [style.width.%]="stats().progressPercent"
          ></div>
        </div>
      </section>

      <section>
        <div class="mb-4">
          <h2 class="text-lg font-semibold text-slate-900">Topics</h2>
          <p class="text-sm text-slate-500">Progress across {{ topicStats().length }} subjects</p>
        </div>
        <div class="flex flex-wrap gap-2">
          @for (topic of topicStats(); track topic.topic) {
            <app-topic-card [stats]="topic" />
          }
        </div>
      </section>

      <section>
        <div class="mb-4">
          <h2 class="text-lg font-semibold text-slate-900">Questions</h2>
          <p class="text-sm text-slate-500">
            {{ filteredQuestions().length }} of {{ questionService.questions().length }} questions
            @if (filteredQuestions().length !== questionService.questions().length) {
              <span class="text-blue-600">(filtered)</span>
            }
          </p>
        </div>
        <div class="grid gap-4">
          @for (question of filteredQuestions(); track question.id) {
            <app-question-card [question]="question" />
          } @empty {
            <div class="col-span-full rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
              <p class="text-slate-600">No questions match your filters.</p>
              <p class="mt-2 text-sm text-slate-400">Try adjusting the filters in the sidebar.</p>
            </div>
          }
        </div>
      </section>
      }
    </div>
  `,
})
export class DashboardComponent {
  protected readonly questionService = inject(QuestionService);

  readonly pageTitle = 'Dashboard';
  readonly pageSubtitle = 'Overview of your interview preparation';

  readonly stats = this.questionService.dashboardStats;
  readonly topicStats = this.questionService.topicStats;
  readonly filteredQuestions = this.questionService.filteredQuestions;
}
