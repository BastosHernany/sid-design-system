import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * Layout de três colunas
 *
 * Uso:
 * ```typescript
 * import { ThreeColumnsLayoutComponent } from '@layouts/content-layouts/three-columns/three-columns-layout.component';
 *
 * @Component({
 *   template: `
 *     <app-three-columns-layout>
 *       <div left-column>Esquerda</div>
 *       <div center-column>Centro</div>
 *       <div right-column>Direita</div>
 *     </app-three-columns-layout>
 *   `
 * })
 * ```
 */
@Component({
  selector: 'app-three-columns-layout',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="three-columns-layout grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      <!-- Coluna Esquerda -->
      <div class="left-column bg-white rounded-lg shadow-sm p-6 dark:bg-surface">
        <ng-content select="[left-column]"></ng-content>
      </div>

      <!-- Coluna Centro -->
      <div class="center-column bg-white rounded-lg shadow-sm p-6 dark:bg-surface">
        <ng-content select="[center-column]"></ng-content>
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

    .three-columns-layout {
      min-height: 400px;
    }
  `]
})
export class ThreeColumnsLayoutComponent {}
