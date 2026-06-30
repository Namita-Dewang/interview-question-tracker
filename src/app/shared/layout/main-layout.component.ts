import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { QuestionService } from '../../core/services/question.service';
import { NavbarComponent } from '../components/navbar/navbar.component';
import { SidebarComponent } from '../components/sidebar/sidebar.component';

interface PageMeta {
  pageTitle?: string;
  pageSubtitle?: string;
}

@Component({
  selector: 'app-main-layout',
  imports: [RouterOutlet, SidebarComponent, NavbarComponent],
  template: `
    <div class="min-h-screen bg-slate-50">
      <app-sidebar #sidebar />

      <div class="lg:pl-64">
        <app-navbar
          [sidebar]="sidebar"
          [title]="pageTitle()"
          [subtitle]="pageSubtitle()"
        />

        <main class="px-4 py-6 lg:px-8">
          @if (questionService.error(); as errorMessage) {
            <div class="mb-6 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
              <div class="flex flex-wrap items-center justify-between gap-3">
                <span>{{ errorMessage }}</span>
                <button
                  type="button"
                  class="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-700"
                  (click)="retryLoad()"
                >
                  Retry
                </button>
              </div>
            </div>
          }

          <router-outlet (activate)="onActivate($event)" />
        </main>
      </div>
    </div>
  `,
})
export class MainLayoutComponent {
  protected readonly questionService = inject(QuestionService);

  readonly pageTitle = signal('Interview Question Tracker');
  readonly pageSubtitle = signal('Track your interview preparation progress');

  onActivate(component: unknown): void {
    const page = component as PageMeta;

    this.pageTitle.set(page.pageTitle ?? 'Interview Question Tracker');
    this.pageSubtitle.set(page.pageSubtitle ?? '');
  }

  retryLoad(): void {
    void this.questionService.loadQuestions();
  }
}
