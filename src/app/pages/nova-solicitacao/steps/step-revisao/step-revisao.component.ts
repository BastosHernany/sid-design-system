import { ChangeDetectionStrategy, Component, output } from '@angular/core';

@Component({
  selector: 'app-step-revisao',
  templateUrl: 'step-revisao.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StepRevisaoComponent {
  readonly voltar = output<void>();
}
