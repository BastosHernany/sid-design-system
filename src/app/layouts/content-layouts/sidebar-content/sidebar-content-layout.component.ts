import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * Layout com Sidebar lateral + Conteúdo principal
 *
 * Uso:
 * ```typescript
 * import { SidebarContentLayoutComponent } from '@layouts/content-layouts/sidebar-content/sidebar-content-layout.component';
 *
 * @Component({
 *   template: `
 *     <app-sidebar-content-layout [sidebarPosition]="'left'">
 *       <div sidebar>Menu lateral</div>
 *       <div content>Conteúdo principal</div>
 *     </app-sidebar-content-layout>
 *   `
 * })
 * ```
 */
@Component({
  selector: 'app-sidebar-content-layout',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="sidebar-content-layout grid gap-6 p-6"
         [ngClass]="{
           'grid-cols-1 lg:grid-cols-[300px_1fr]': sidebarPosition === 'left',
           'grid-cols-1 lg:grid-cols-[1fr_300px]': sidebarPosition === 'right'
         }">

      <!-- Sidebar -->
      <aside class="sidebar bg-[var(--mat-sys-surface)] rounded-lg shadow-sm p-6 dark:bg-surface"
             [ngClass]="{'lg:order-last': sidebarPosition === 'right'}">
        <ng-content select="[sidebar]"></ng-content>
      </aside>

      <!-- Conteúdo Principal -->
      <main class="content bg-[var(--mat-sys-surface)] rounded-lg shadow-sm p-6 dark:bg-surface">
        <ng-content select="[content]"></ng-content>
      </main>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      width: 100%;
    }

    .sidebar-content-layout {
      min-height: 600px;
    }

    @media (max-width: 1023px) {
      .sidebar-content-layout {
        grid-template-columns: 1fr !important;
      }
    }
  `]
})
export class SidebarContentLayoutComponent {
  @Input() sidebarPosition: 'left' | 'right' = 'left';
}
