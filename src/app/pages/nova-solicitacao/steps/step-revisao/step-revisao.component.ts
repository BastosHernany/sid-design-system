import { ChangeDetectionStrategy, Component, output } from '@angular/core';

@Component({
  selector: 'app-step-revisao',
  template: ``,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StepRevisaoComponent {
  readonly voltar = output<void>();
}
