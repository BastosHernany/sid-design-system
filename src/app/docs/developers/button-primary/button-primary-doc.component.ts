import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ButtonPrimaryComponent } from '@app/shared/components/button-primary/button-primary.component';
import { DocSectionComponent } from '../../shared/doc-section.component';

@Component({
  selector: 'app-button-primary-doc',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ButtonPrimaryComponent, DocSectionComponent],
  templateUrl: './button-primary-doc.component.html',
  styleUrl: './button-primary-doc.component.scss',
})
export class ButtonPrimaryDocComponent {
  readonly codeBasic = `<app-button-primary label="Salvar" (onClick)="salvar()" />`;

  readonly codeIcon = `<app-button-primary label="Salvar" [showIcon]="true" nameIcon="save" (onClick)="salvar()" />`;

  readonly codeRouter = `<app-button-primary label="Ir para lista" [routerLink]="['/usuarios']" />`;

  readonly codeImport = `import { ButtonPrimaryComponent } from '@app/shared/components/button-primary/button-primary.component';`;
}
