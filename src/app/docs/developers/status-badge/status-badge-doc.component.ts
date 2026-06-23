import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocSectionComponent } from '../../shared/doc-section.component';
import { CodeBlockComponent } from '../../shared/code-block.component';
import { CodeTabsComponent, CodeTab } from '../../shared/code-tabs.component';
import { StatusBadgeComponent } from '@app/shared/components/status-badge/status-badge.component';

@Component({
  selector: 'app-status-badge-doc',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DocSectionComponent, CodeBlockComponent, CodeTabsComponent, StatusBadgeComponent],
  templateUrl: './status-badge-doc.component.html',
  styleUrl: './status-badge-doc.component.scss',
})
export class StatusBadgeDocComponent {
  readonly importCode = `import { StatusBadgeComponent } from '@app/shared/components/status-badge/status-badge.component';`;

  readonly stepUseTabs: CodeTab[] = [
    {
      filename: 'meu-componente.component.html',
      language: 'html',
      code: `<!-- O texto vai entre as tags (ng-content) -->
<app-status-badge color="verde">Ativo</app-status-badge>
<app-status-badge color="vermelho">Inativo</app-status-badge>
<app-status-badge color="amarelo">Pendente</app-status-badge>
<app-status-badge color="laranja">Alerta</app-status-badge>
<app-status-badge color="azul">Em análise</app-status-badge>
<app-status-badge color="cinza">Rascunho</app-status-badge>`,
    },
    {
      filename: 'meu-componente.component.ts',
      language: 'typescript',
      code: `import { Component } from '@angular/core';
import { StatusBadgeComponent } from '@app/shared/components/status-badge/status-badge.component';

@Component({
  selector: 'app-meu-componente',
  imports: [StatusBadgeComponent],
  templateUrl: './meu-componente.component.html',
})
export class MeuComponenteComponent {}`,
    },
  ];

  readonly exampleTableTabs: CodeTab[] = [
    {
      filename: 'usuarios-lista.component.html',
      language: 'html',
      code: `<table>
  <thead>
    <tr>
      <th>Nome</th>
      <th>Email</th>
      <th>Status</th>
    </tr>
  </thead>
  <tbody>
    @for (usuario of usuarios(); track usuario.id) {
      <tr>
        <td>{{ usuario.nome }}</td>
        <td>{{ usuario.email }}</td>
        <td>
          <!-- Use a cor semântica para o status do negócio -->
          <app-status-badge [color]="badgePorStatus(usuario.status)">
            {{ usuario.status }}
          </app-status-badge>
        </td>
      </tr>
    }
  </tbody>
</table>`,
    },
    {
      filename: 'usuarios-lista.component.ts',
      language: 'typescript',
      code: `import { Component, signal } from '@angular/core';
import { StatusBadgeComponent, BadgeColor } from '@app/shared/components/status-badge/status-badge.component';

@Component({
  selector: 'app-usuarios-lista',
  imports: [StatusBadgeComponent],
  templateUrl: './usuarios-lista.component.html',
})
export class UsuariosListaComponent {
  readonly usuarios = signal([
    { id: 1, nome: 'Ana Silva',  email: 'ana@email.com',  status: 'Ativo'    },
    { id: 2, nome: 'João Costa', email: 'joao@email.com', status: 'Inativo'  },
    { id: 3, nome: 'Maria Lima', email: 'maria@email.com',status: 'Pendente' },
  ]);

  // Mapeia o status do domínio para a cor semântica do badge
  badgePorStatus(status: string): BadgeColor {
    const map: Record<string, BadgeColor> = {
      Ativo:    'verde',
      Inativo:  'vermelho',
      Pendente: 'amarelo',
      Alerta:   'laranja',
    };
    return map[status] ?? 'cinza';
  }
}`,
    },
  ];
}
