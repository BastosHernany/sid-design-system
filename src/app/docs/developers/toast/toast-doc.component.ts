import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { DocSectionComponent } from '../../shared/doc-section.component';
import { CodeBlockComponent } from '../../shared/code-block.component';
import { CodeTabsComponent, CodeTab } from '../../shared/code-tabs.component';
import { ToastService } from '@app/shared/components/toast/toast.service';
import { ButtonPrimaryComponent } from '@app/shared/components/button-primary/button-primary.component';

@Component({
  selector: 'app-toast-doc',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DocSectionComponent, CodeBlockComponent, CodeTabsComponent, ButtonPrimaryComponent],
  templateUrl: './toast-doc.component.html',
  styleUrl: './toast-doc.component.scss',
})
export class ToastDocComponent {
  private readonly toastService = inject(ToastService);

  // ── Passo 1: layout raiz ──────────────────────────────────────────────────

  readonly stepLayoutTabs: CodeTab[] = [
    {
      filename: 'app.component.html',
      language: 'html',
      code: `<!-- Adicione <app-toast /> UMA ÚNICA VEZ no layout raiz da aplicação.       -->
<!-- Ele ficará sempre montado e receberá as notificações de qualquer lugar. -->

<app-sidebar />
<app-header />

<router-outlet />

<!-- ✅ Coloque aqui, fora de qualquer conteúdo de página -->
<app-toast />`,
    },
    {
      filename: 'app.component.ts',
      language: 'typescript',
      code: `import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ToastComponent } from '@app/shared/components/toast/toast.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ToastComponent],
  templateUrl: './app.component.html',
})
export class AppComponent {}`,
    },
  ];

  // ── Passo 2: injetar o serviço e disparar toasts ──────────────────────────

  readonly stepServiceTabs: CodeTab[] = [
    {
      filename: 'meu-componente.component.ts',
      language: 'typescript',
      code: `import { Component, inject } from '@angular/core';
import { ToastService } from '@app/shared/components/toast/toast.service';

@Component({
  selector: 'app-meu-componente',
  // ...
})
export class MeuComponenteComponent {
  // 1. Injete o serviço — ele é singleton (providedIn: 'root'),
  //    então qualquer componente compartilha a mesma instância.
  private readonly toastService = inject(ToastService);

  salvar(): void {
    // 2. Chame o método correspondente ao tipo de notificação.
    this.toastService.success('Registro salvo com sucesso!');
  }

  excluir(): void {
    this.toastService.error('Não foi possível excluir o registro.');
  }

  alertar(): void {
    this.toastService.warn('Atenção: este campo é obrigatório.');
  }
}`,
    },
    {
      filename: 'meu-componente.component.html',
      language: 'html',
      code: `<app-button-primary label="Salvar"  (onClick)="salvar()"  />
<app-button-primary label="Excluir" (onClick)="excluir()" />
<app-button-primary label="Alertar" (onClick)="alertar()" />`,
    },
  ];

  // ── Exemplo real: formulário + HTTP ──────────────────────────────────────

  readonly exampleFormTabs: CodeTab[] = [
    {
      filename: 'produto-form.component.ts',
      language: 'typescript',
      code: `import { Component, inject } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { ToastService } from '@app/shared/components/toast/toast.service';

@Component({
  selector: 'app-produto-form',
  imports: [ReactiveFormsModule],
  templateUrl: './produto-form.component.html',
})
export class ProdutoFormComponent {
  private readonly fb            = inject(FormBuilder);
  private readonly http          = inject(HttpClient);
  private readonly toastService  = inject(ToastService);

  form = this.fb.group({
    nome:  ['', Validators.required],
    preco: [0,  Validators.min(0.01)],
  });

  salvar(): void {
    if (this.form.invalid) {
      this.toastService.warn('Preencha todos os campos obrigatórios.');
      return;
    }

    this.http.post('/api/produtos', this.form.value).subscribe({
      next: () => {
        this.toastService.success('Produto salvo com sucesso!');
        this.form.reset();
      },
      error: () => {
        this.toastService.error('Erro ao salvar. Tente novamente.');
      },
    });
  }
}`,
    },
    {
      filename: 'produto-form.component.html',
      language: 'html',
      code: `<form [formGroup]="form" (ngSubmit)="salvar()">
  <input formControlName="nome"  placeholder="Nome do produto" />
  <input formControlName="preco" type="number" placeholder="Preço" />

  <button type="submit">Salvar produto</button>
</form>`,
    },
  ];

  // ── Exemplo avançado: dispensar manualmente ────────────────────────────────

  readonly exampleDismissCode = `import { inject } from '@angular/core';
import { ToastService } from '@app/shared/components/toast/toast.service';

// O ToastService expõe os toasts ativos via signal para casos avançados.
// Exemplo: integração com um botão "Desfazer" dentro do próprio toast.

const toastService = inject(ToastService);

// Método dismiss() remove o toast pelo id antes dos 5 segundos automáticos.
// O id é retornado implicitamente pelo signal interno; para obtê-lo,
// leia toastService.toasts() logo após a criação do toast.

const toastsAntes = toastService.toasts();
toastService.success('Arquivo movido para a lixeira.');
const novoToast = toastService.toasts().at(-1); // último toast adicionado

if (novoToast) {
  // Caso o usuário clique em "Desfazer", dismiss() antes do timeout
  toastService.dismiss(novoToast.id);
}`;

  // ── Preview handlers ───────────────────────────────────────────────────────

  showSuccess(): void {
    this.toastService.success('Operação realizada com sucesso!');
  }

  showError(): void {
    this.toastService.error('Ocorreu um erro inesperado.');
  }

  showWarning(): void {
    this.toastService.warn('Atenção: verifique os dados informados.');
  }
}
