import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocSectionComponent } from '../../shared/doc-section.component';

@Component({
  selector: 'app-tree-view-doc',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DocSectionComponent],
  templateUrl: './tree-view-doc.component.html',
  styleUrl: './tree-view-doc.component.scss',
})
export class TreeViewDocComponent {
  readonly codeBasic = `<app-tree-view [nodes]="arvore" [(selected)]="selecionados" />`;

  readonly codeImport = `import { TreeViewComponent } from '@app/shared/components/tree-view/tree-view.component';`;
}
