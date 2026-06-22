import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocSectionComponent } from '../../shared/doc-section.component';

@Component({
  selector: 'app-crud-form-doc',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DocSectionComponent],
  templateUrl: './crud-form-doc.component.html',
  styleUrl: './crud-form-doc.component.scss',
})
export class CrudFormDocComponent {
  readonly codeSchematic = `ng generate @rodrigo3v/schematics-s1d3s:generate-crud-form --name=configuracoes`;
}
