import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * Layout em Grid Responsivo
 *
 * Uso:
 * ```typescript
 * import { GridLayoutComponent } from '@layouts/content-layouts/grid-layout/grid-layout.component';
 *
 * @Component({
 *   template: `
 *     <app-grid-layout [columns]="3">
 *       <div>Card 1</div>
 *       <div>Card 2</div>
 *       <div>Card 3</div>
 *     </app-grid-layout>
 *   `
 * })
 * ```
 */
@Component({
  selector: 'app-grid-layout',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="grid-layout grid gap-6 p-6"
         [ngClass]="gridClasses">
      <ng-content></ng-content>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      width: 100%;
    }

    .grid-layout ::ng-deep > * {
      background: white;
      border-radius: 8px;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
      padding: 1.5rem;
    }

    :host-context(.dark-theme) .grid-layout ::ng-deep > * {
      background: var(--mat-sys-surface);
    }
  `]
})
export class GridLayoutComponent {
  @Input() columns: 2 | 3 | 4 = 3;

  get gridClasses(): string {
    const cols = {
      2: 'grid-cols-1 md:grid-cols-2',
      3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
      4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4'
    };
    return cols[this.columns];
  }
}
