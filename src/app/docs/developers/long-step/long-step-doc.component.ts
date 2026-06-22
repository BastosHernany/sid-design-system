import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocSectionComponent } from '../../shared/doc-section.component';

@Component({
  selector: 'app-long-step-doc',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DocSectionComponent],
  templateUrl: './long-step-doc.component.html',
  styleUrl: './long-step-doc.component.scss',
})
export class LongStepDocComponent {
  readonly codeBasic = `<app-long-step [steps]="etapas" [currentStep]="etapaAtual" />`;

  readonly codeImport = `import { LongStepComponent } from '@app/shared/components/long-step/long-step.component';`;
}
