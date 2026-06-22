import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocSectionComponent } from '../../shared/doc-section.component';

@Component({
  selector: 'app-schematics-doc',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DocSectionComponent],
  templateUrl: './schematics-doc.component.html',
  styleUrl: './schematics-doc.component.scss',
})
export class SchematicsDocComponent {
  readonly codeNgAdd = `ng add @rodrigo3v/schematics-s1d3s`;

  readonly codeNgNew = `ng new meu-projeto
cd meu-projeto
ng generate @rodrigo3v/schematics-s1d3s:ng-add`;

  readonly codeCrud = `ng generate @rodrigo3v/schematics-s1d3s:generate-crud --name=usuarios`;
}
