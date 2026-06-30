import { Component, inject, input } from '@angular/core';

import { SidebarComponent } from '../sidebar/sidebar.component';

@Component({
  selector: 'app-navbar',
  imports: [],
  template: `
    <header
      class="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-slate-200 bg-white/90 px-4 py-4 backdrop-blur lg:px-8"
    >
      <div class="flex items-center gap-3">
        <button
          type="button"
          class="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-50 lg:hidden"
          aria-label="Toggle navigation"
          (click)="sidebar()?.toggle()"
        >
          ☰
        </button>
        <div>
          <h1 class="text-xl font-bold text-slate-900">{{ title() }}</h1>
          @if (subtitle()) {
            <p class="text-sm text-slate-500">{{ subtitle() }}</p>
          }
        </div>
      </div>

      <div
        class="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-blue-700 text-sm font-semibold text-white"
      >
        NT
      </div>
    </header>
  `,
})
export class NavbarComponent {
  readonly title = input('Interview Question Tracker');
  readonly subtitle = input('');
  readonly sidebar = input<SidebarComponent | undefined>(undefined);
}
