import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocSectionComponent } from '../../shared/doc-section.component';

@Component({
  selector: 'app-crud-list-doc',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DocSectionComponent],
  templateUrl: './crud-list-doc.component.html',
  styleUrl: './crud-list-doc.component.scss',
})
export class CrudListDocComponent {
  readonly codeSchematic = `ng generate @rodrigo3v/schematics-s1d3s:generate-crud-list --name=relatorios`;
}
