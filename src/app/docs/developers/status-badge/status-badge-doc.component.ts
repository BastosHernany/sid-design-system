import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocSectionComponent } from '../../shared/doc-section.component';

@Component({
  selector: 'app-status-badge-doc',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DocSectionComponent],
  templateUrl: './status-badge-doc.component.html',
  styleUrl: './status-badge-doc.component.scss',
})
export class StatusBadgeDocComponent {
  readonly codeBasic = `<app-status-badge status="ativo" />
<app-status-badge status="inativo" />
<app-status-badge status="pendente" />`;

  readonly codeImport = `import { StatusBadgeComponent } from '@app/shared/components/status-badge/status-badge.component';`;

  readonly badgeColors = [
    { name: 'Verde', label: '#15BE78', bg: '#D0F2E4' },
    { name: 'Vermelho', label: '#E61E32', bg: '#FAD2D6' },
    { name: 'Laranja', label: '#FF850A', bg: '#FFE7CE' },
    { name: 'Azul', label: '#2A89EF', bg: '#D4E7FC' },
    { name: 'Cinza', label: '#6B7079', bg: '#E5E7EB' },
    { name: 'Amarelo', label: '#F9AB10', bg: '#FEEECF' },
  ];
}
