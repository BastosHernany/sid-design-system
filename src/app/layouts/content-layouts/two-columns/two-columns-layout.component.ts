import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * Layout de duas colunas (50/50)
 *
 * Uso:
 * ```typescript
 * import { TwoColumnsLayoutComponent } from '@layouts/content-layouts/two-columns/two-columns-layout.component';
 *
 * @Component({
 *   template: `
 *     <app-two-columns-layout>
 *       <div left-column>Conteúdo da esquerda</div>
 *       <div right-column>Conteúdo da direita</div>
 *     </app-two-columns-layout>
 *   `
 * })
 * ```
 */
@Component({
  selector: 'app-two-columns-layout',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="two-columns-layout grid grid-cols-1 lg:grid-cols-2 gap-6 p-6">
      <!-- Coluna Esquerda -->
      <div class="left-column bg-white rounded-lg shadow-sm p-6 dark:bg-surface">
        <ng-content select="[left-column]"></ng-content>
      </div>

      <!-- Coluna Direita -->
      <div class="right-column bg-white rounded-lg shadow-sm p-6 dark:bg-surface">
        <ng-content select="[right-column]"></ng-content>
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      width: 100%;
    }

    .two-columns-layout {
      min-height: 600px;
    }

    @media (max-width: 1023px) {
      .two-columns-layout {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class TwoColumnsLayoutComponent {}
