import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ButtonSecondaryComponent } from '@app/shared/components/button-secondary/button-secondary.component';
import { DocSectionComponent } from '../../shared/doc-section.component';

@Component({
  selector: 'app-button-secondary-doc',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ButtonSecondaryComponent, DocSectionComponent],
  templateUrl: './button-secondary-doc.component.html',
  styleUrl: './button-secondary-doc.component.scss',
})
export class ButtonSecondaryDocComponent {
  readonly codeBasic = `<app-button-secondary label="Cancelar" (onClick)="cancelar()" />`;

  readonly codeImport = `import { ButtonSecondaryComponent } from '@app/shared/components/button-secondary/button-secondary.component';`;
}
