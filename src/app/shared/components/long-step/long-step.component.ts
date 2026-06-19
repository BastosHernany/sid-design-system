import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export interface Step {
  label: string;
}

@Component({
  selector: 'app-steps',
  templateUrl: './long-step.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StepsComponent {
  steps = input<Step[]>([]);
  activeStep = input<number>(0);
}
