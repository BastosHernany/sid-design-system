import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocSectionComponent } from '../../shared/doc-section.component';

@Component({
  selector: 'app-multi-tab-doc',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DocSectionComponent],
  templateUrl: './multi-tab-doc.component.html',
  styleUrl: './multi-tab-doc.component.scss',
})
export class MultiTabDocComponent {
  readonly codeBasic = `<app-multi-tab-container />`;

  readonly codeImport = `import { MultiTabContainerComponent } from '@app/shared/components/multi-tab-container/multi-tab-container.component';`;
}
