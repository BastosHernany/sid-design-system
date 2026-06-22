import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocSectionComponent } from '../../shared/doc-section.component';

interface LayoutItem {
  name: string;
  selector: string;
  description: string;
}

@Component({
  selector: 'app-layouts-doc',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DocSectionComponent],
  templateUrl: './layouts-doc.component.html',
  styleUrl: './layouts-doc.component.scss',
})
export class LayoutsDocComponent {
  readonly layouts: LayoutItem[] = [
    {
      name: 'Full Screen Layout',
      selector: 'app-full-screen-layout',
      description: 'Conteúdo ocupa toda a tela, sem margens laterais.',
    },
    {
      name: 'Grid Layout',
      selector: 'app-grid-layout',
      description: 'Organiza o conteúdo em um grid responsivo de colunas.',
    },
    {
      name: 'Sidebar Content Layout',
      selector: 'app-sidebar-content-layout',
      description: 'Sidebar fixa à esquerda com área de conteúdo principal.',
    },
    {
      name: 'Two Columns Layout',
      selector: 'app-two-columns-layout',
      description: 'Divide a tela em duas colunas de largura igual.',
    },
    {
      name: 'Three Columns Layout',
      selector: 'app-three-columns-layout',
      description: 'Divide a tela em três colunas.',
    },
    {
      name: 'Two Rows Layout',
      selector: 'app-two-rows-layout',
      description: 'Divide a tela em duas linhas empilhadas.',
    },
  ];
}
