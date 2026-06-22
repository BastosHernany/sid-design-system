import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocSectionComponent } from '../../shared/doc-section.component';

@Component({
  selector: 'app-button-group-doc',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DocSectionComponent],
  templateUrl: './button-group-doc.component.html',
  styleUrl: './button-group-doc.component.scss',
})
export class ButtonGroupDocComponent {
  readonly codeBasic = `<app-button-group [options]="opcoes" [(selected)]="selecionado" />`;

  readonly codeImport = `import { ButtonGroupComponent } from '@app/shared/components/button-group/button-group.component';`;
}
