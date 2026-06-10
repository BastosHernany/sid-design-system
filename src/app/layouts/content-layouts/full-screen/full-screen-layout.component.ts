import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * Layout Full Screen
 *
 * Uso:
 * ```typescript
 * import { FullScreenLayoutComponent } from '@layouts/content-layouts/full-screen/full-screen-layout.component';
 *
 * @Component({
 *   template: `
 *     <app-full-screen-layout>
 *       <app-meu-componente></app-meu-componente>
 *     </app-full-screen-layout>
 *   `
 * })
 * ```
 */
@Component({
  selector: 'app-full-screen-layout',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="full-screen-layout">
      <div class="full-screen-content">
        <ng-content></ng-content>
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: flex;
      flex: 1 1 auto;
      height: 90%;
      width: 100%;
      min-width: 0;
    }

    .full-screen-layout {
      display: flex;
      flex-direction: column;
      flex: 1 1 auto;
      width: 100%;
      min-width: 0;
    }

    .full-screen-content {
      flex: 1 1 auto;
      width: 100%;
      min-width: 0;
      min-height: 70dvh;
      overflow: auto;
      background: white;
      border-radius: 0.5rem;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
      padding: 1.5rem;
    }

    :host-context(.dark-theme) .full-screen-content {
      background: var(--mat-sys-surface);
    }
  `]
})
export class FullScreenLayoutComponent {}
