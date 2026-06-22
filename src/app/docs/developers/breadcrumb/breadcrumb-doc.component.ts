import { ChangeDetectionStrategy, Component } from '@angular/core';
import { AppBreadcrumbComponent } from '@app/shared/components/breadcrumb/breadcrumb.component';
import { DocSectionComponent } from '../../shared/doc-section.component';

@Component({
  selector: 'app-breadcrumb-doc',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AppBreadcrumbComponent, DocSectionComponent],
  templateUrl: './breadcrumb-doc.component.html',
  styleUrl: './breadcrumb-doc.component.scss',
})
export class BreadcrumbDocComponent {
  readonly previewItems = [
    { label: 'Início', link: '/' },
    { label: 'Documentação', link: '/developers' },
    { label: 'Componentes', link: '/developers/components' },
    { label: 'Breadcrumb' },
  ];

  readonly codeBasic = `<app-breadcrumb [items]="breadcrumbItems" />`;

  readonly codeItems = `breadcrumbItems = [
  { label: 'Home', link: '/' },
  { label: 'Usuários', link: '/usuarios' },
  { label: 'Detalhes' }
];`;

  readonly codeImport = `import { AppBreadcrumbComponent } from '@app/shared/components/breadcrumb/breadcrumb.component';`;
}
