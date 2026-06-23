import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { DocSectionComponent } from '../../shared/doc-section.component';
import { CodeBlockComponent } from '../../shared/code-block.component';
import { CodeTabsComponent, CodeTab } from '../../shared/code-tabs.component';
import { ButtonPrimaryComponent } from '@app/shared/components/button-primary/button-primary.component';
import { AddedDialogComponent } from '@app/shared/components/dialogs/added-dialog/added-dialog.component';
import { AppConfirmDeleteDialogComponent } from '@app/shared/components/dialogs/confirm-delete-dialog/confirm-delete-dialog.component';

@Component({
  selector: 'app-dialogs-doc',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DocSectionComponent, CodeBlockComponent, CodeTabsComponent, ButtonPrimaryComponent],
  templateUrl: './dialogs-doc.component.html',
  styleUrl: './dialogs-doc.component.scss',
})
export class DialogsDocComponent {
  private readonly dialog = inject(MatDialog);

  // Preview — resultado da última interação
  readonly ultimoResultado = signal<string | null>(null);

  abrirConfirmDelete(): void {
    const ref = this.dialog.open(AppConfirmDeleteDialogComponent, {
      data: { message: 'Deseja excluir este item? Esta ação não pode ser desfeita.' },
    });
    ref.afterClosed().subscribe(confirmado => {
      this.ultimoResultado.set(
        confirmado === true
          ? '✓ Confirmado — exclusão executada'
          : '✗ Cancelado — nenhuma alteração realizada',
      );
    });
  }

  abrirAdded(): void {
    this.dialog.open(AddedDialogComponent, {
      data: { message: 'Registro salvo com sucesso!' },
    });
    this.ultimoResultado.set('✓ AddedDialog aberto');
  }

  // Código de exemplo — ConfirmDeleteDialog
  readonly confirmDeleteTabs: CodeTab[] = [
    {
      filename: 'usuarios.component.ts',
      language: 'typescript',
      code: `import { Component, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { AppConfirmDeleteDialogComponent } from '@app/shared/components/dialogs/confirm-delete-dialog/confirm-delete-dialog.component';
import { ToastService } from '@app/shared/components/toast/toast.service';

@Component({
  selector: 'app-usuarios',
  imports: [/* ... */],
  templateUrl: './usuarios.component.html',
})
export class UsuariosComponent {
  private readonly dialog       = inject(MatDialog);
  private readonly toastService = inject(ToastService);

  confirmarExclusao(id: number): void {
    const ref = this.dialog.open(AppConfirmDeleteDialogComponent, {
      data: { message: 'Deseja excluir este usuário? Esta ação não pode ser desfeita.' },
    });

    ref.afterClosed().subscribe(confirmado => {
      // confirmado é true (botão Delete), false (botão Cancel) ou undefined (ESC / fora do dialog)
      if (confirmado === true) {
        this.excluir(id);
      }
    });
  }

  private excluir(id: number): void {
    // lógica de exclusão via HTTP...
    this.toastService.success('Usuário excluído com sucesso.');
  }
}`,
    },
    {
      filename: 'usuarios.component.html',
      language: 'html',
      code: `@for (usuario of usuarios(); track usuario.id) {
  <tr>
    <td>{{ usuario.nome }}</td>
    <td>
      <button (click)="confirmarExclusao(usuario.id)">
        Excluir
      </button>
    </td>
  </tr>
}`,
    },
  ];

  // Código de exemplo — AddedDialog
  readonly addedDialogTabs: CodeTab[] = [
    {
      filename: 'produto-form.component.ts',
      language: 'typescript',
      code: `import { Component, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { AddedDialogComponent } from '@app/shared/components/dialogs/added-dialog/added-dialog.component';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-produto-form',
  imports: [/* ... */],
  templateUrl: './produto-form.component.html',
})
export class ProdutoFormComponent {
  private readonly dialog = inject(MatDialog);
  private readonly http   = inject(HttpClient);

  salvar(dados: unknown): void {
    this.http.post('/api/produtos', dados).subscribe({
      next: () => {
        // Abre o dialog de sucesso com mensagem customizada
        this.dialog.open(AddedDialogComponent, {
          data: { message: 'Produto cadastrado com sucesso!' },
        });
      },
    });
  }
}`,
    },
    {
      filename: 'produto-form.component.html',
      language: 'html',
      code: `<form (ngSubmit)="salvar(form.value)">
  <!-- campos do formulário -->
  <button type="submit">Salvar produto</button>
</form>`,
    },
  ];

  // Exemplo completo — fluxo combinado
  readonly exampleFullTabs: CodeTab[] = [
    {
      filename: 'cadastro.component.ts',
      language: 'typescript',
      code: `import { Component, inject, signal } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { HttpClient } from '@angular/common/http';
import { ToastService } from '@app/shared/components/toast/toast.service';
import { AddedDialogComponent } from '@app/shared/components/dialogs/added-dialog/added-dialog.component';
import { AppConfirmDeleteDialogComponent } from '@app/shared/components/dialogs/confirm-delete-dialog/confirm-delete-dialog.component';

@Component({
  selector: 'app-cadastro',
  imports: [/* ... */],
  templateUrl: './cadastro.component.html',
})
export class CadastroComponent {
  private readonly dialog       = inject(MatDialog);
  private readonly http         = inject(HttpClient);
  private readonly toastService = inject(ToastService);

  readonly itens = signal<{ id: number; nome: string }[]>([
    { id: 1, nome: 'Produto A' },
    { id: 2, nome: 'Produto B' },
  ]);

  salvar(dados: unknown): void {
    this.http.post('/api/itens', dados).subscribe({
      next: () =>
        this.dialog.open(AddedDialogComponent, {
          data: { message: 'Item salvo com sucesso!' },
        }),
      error: () =>
        this.toastService.error('Erro ao salvar. Tente novamente.'),
    });
  }

  excluir(id: number): void {
    const ref = this.dialog.open(AppConfirmDeleteDialogComponent, {
      data: { message: 'Deseja excluir este item permanentemente?' },
    });

    ref.afterClosed().subscribe(confirmado => {
      if (confirmado !== true) return; // undefined = ESC, false = Cancelar

      this.http.delete(\`/api/itens/\${id}\`).subscribe({
        next: () => {
          this.itens.update(list => list.filter(i => i.id !== id));
          this.toastService.success('Item excluído.');
        },
      });
    });
  }
}`,
    },
    {
      filename: 'cadastro.component.html',
      language: 'html',
      code: `<ul>
  @for (item of itens(); track item.id) {
    <li class="flex justify-between">
      {{ item.nome }}
      <button (click)="excluir(item.id)">Excluir</button>
    </li>
  }
</ul>

<button (click)="salvar({ nome: 'Novo item' })">Adicionar</button>`,
    },
  ];
}
