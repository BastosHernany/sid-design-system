import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

export type BadgeColor = 'verde' | 'vermelho' | 'laranja' | 'azul' | 'cinza' | 'amarelo';

@Component({
  selector: 'app-status-badge',
  template: `<ng-content />`,
  styleUrl: './status-badge.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'hostClass()',
  },
})
export class StatusBadgeComponent {
  color = input<BadgeColor>('cinza');

  protected hostClass = computed(() => `status-badge status-badge--${this.color()}`);
}
