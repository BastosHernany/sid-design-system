import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * Layout de duas linhas (Superior/Inferior)
 *
 * Uso:
 * ```typescript
 * import { TwoRowsLayoutComponent } from '@layouts/content-layouts/two-rows/two-rows-layout.component';
 *
 * @Component({
 *   template: `
 *     <app-two-rows-layout>
 *       <div top-row>Conteúdo superior</div>
 *       <div bottom-row>Conteúdo inferior</div>
 *     </app-two-rows-layout>
 *   `
 * })
 * ```
 */
@Component({
  selector: 'app-two-rows-layout',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="two-rows-layout flex flex-col gap-6 p-6">
      <!-- Linha Superior -->
      <div class="top-row bg-white rounded-lg shadow-sm p-6 dark:bg-surface">
        <ng-content select="[top-row]"></ng-content>
      </div>

      <!-- Linha Inferior -->
      <div class="bottom-row bg-white rounded-lg shadow-sm p-6 dark:bg-surface flex-1">
        <ng-content select="[bottom-row]"></ng-content>
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      width: 100%;
      height: 100%;
    }

    .two-rows-layout {
      min-height: 400px;
    }

    .top-row {
      flex: 0 0 auto;
    }
  `]
})
export class TwoRowsLayoutComponent {}
