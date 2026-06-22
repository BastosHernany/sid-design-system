import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocSectionComponent } from '../../shared/doc-section.component';

@Component({
  selector: 'app-crud-full-doc',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DocSectionComponent],
  templateUrl: './crud-full-doc.component.html',
  styleUrl: './crud-full-doc.component.scss',
})
export class CrudFullDocComponent {
  readonly codeSchematic = `ng generate @rodrigo3v/schematics-s1d3s:generate-crud --name=usuarios`;
}
