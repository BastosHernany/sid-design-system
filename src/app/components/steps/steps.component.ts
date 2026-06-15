import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export interface Step {
  label: string;
}

@Component({
  selector: 'app-steps',
  templateUrl: './steps.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StepsComponent {
  steps = input<Step[]>([]);
  activeStep = input<number>(0);
}
