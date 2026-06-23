import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocSectionComponent } from '../../shared/doc-section.component';
import { CodeBlockComponent } from '../../shared/code-block.component';
import { CodeTabsComponent, CodeTab } from '../../shared/code-tabs.component';

@Component({
  selector: 'app-crud-form-doc',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DocSectionComponent, CodeBlockComponent, CodeTabsComponent],
  templateUrl: './crud-form-doc.component.html',
  styleUrl: './crud-form-doc.component.scss',
})
export class CrudFormDocComponent {
  readonly schematicCode = `ng generate @rodrigo3v/schematics-s1d3s:generate-crud-form --name=configuracoes`;

  readonly typesTabs: CodeTab[] = [
    {
      filename: 'configuracao.types.ts',
      language: 'typescript',
      code: `// Gerado pelo schematic. Renomeie os campos para seu domínio.

export class Configuracao {
  constructor(
    public id: number = 0,
    public nomeAplicacao: string = '',    // attribute1String
    public descricao: string = '',        // attribute2String
    public limiteUsuarios: number = 0,    // attribute3Number
    public emailSuporte: string = '',     // attribute17String
    public notificacoesAtivas: boolean = false,  // attribute5Boolean
    public completed: boolean = false,
    public isSelected: boolean = false,
  ) {}
}`,
    },
  ];

  readonly serviceTabs: CodeTab[] = [
    {
      filename: 'configuracao.service.ts',
      language: 'typescript',
      code: `import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Configuracao } from './configuracao.types';

// Form-only: apenas criar e atualizar (sem listagem nesta tela)
@Injectable({ providedIn: 'root' })
export class ConfiguracaoService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = '/api/configuracoes';

  get() {
    // Configuração única — sem ID, apenas GET no endpoint
    return this.http.get<Configuracao>(this.baseUrl);
  }

  salvar(dados: Partial<Configuracao>) {
    return this.http.put<Configuracao>(this.baseUrl, dados);
  }
}`,
    },
  ];

  readonly routesTabs: CodeTab[] = [
    {
      filename: 'configuracoes.routes.ts',
      language: 'typescript',
      code: `import { Routes } from '@angular/router';

// Gerado pelo schematic: apenas 1 rota (form)
export const ConfiguracoesRoutes: Routes = [
  {
    path: '',
    children: [
      {
        path: 'configuracoes/form',
        loadComponent: () =>
          import('./form/configuracao-form.component').then(m => m.ConfiguracaoFormComponent),
        data: {
          title: 'Configurações',
          urls: [{ title: 'Home', url: '/home' }, { title: 'Configurações' }],
        },
      },
    ],
  },
];`,
    },
    {
      filename: 'app.routes.ts',
      language: 'typescript',
      code: `import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'apps',
    loadChildren: () =>
      import('./pages/configuracoes/configuracoes.routes').then(m => m.ConfiguracoesRoutes),
  },
];`,
    },
  ];

  readonly formTabs: CodeTab[] = [
    {
      filename: 'configuracao-form.component.ts',
      language: 'typescript',
      code: `import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MaterialModule } from '@app/material.module';
import { AddedDialogComponent } from '@shared/components/dialogs/added-dialog/added-dialog.component';
import { ToastService } from '@app/shared/components/toast/toast.service';
import { ConfiguracaoService } from '../configuracao.service';

@Component({
  selector: 'app-configuracao-form',
  templateUrl: './configuracao-form.component.html',
  imports: [MaterialModule, ReactiveFormsModule],
})
export class ConfiguracaoFormComponent implements OnInit {
  form!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private service: ConfiguracaoService,
    private dialog: MatDialog,
    private toast: ToastService,
  ) {}

  ngOnInit() {
    this.form = this.fb.group({
      nomeAplicacao:       ['', Validators.required],
      descricao:           [''],
      limiteUsuarios:      [10, [Validators.required, Validators.min(1)]],
      emailSuporte:        ['', [Validators.required, Validators.email]],
      notificacoesAtivas:  [true],
    });

    // Carrega os valores atuais ao abrir a tela
    this.service.get().subscribe(config => this.form.patchValue(config));
  }

  salvar() {
    if (this.form.invalid) {
      this.toast.error('Preencha todos os campos obrigatórios.');
      return;
    }

    this.service.salvar(this.form.value).subscribe({
      next: () => {
        this.dialog.open(AddedDialogComponent, {
          data: { message: 'Configurações salvas com sucesso!' },
        });
      },
      error: () => this.toast.error('Erro ao salvar. Tente novamente.'),
    });
  }

  restaurarPadrao() {
    this.form.reset({
      nomeAplicacao: '',
      descricao: '',
      limiteUsuarios: 10,
      emailSuporte: '',
      notificacoesAtivas: true,
    });
  }
}`,
    },
    {
      filename: 'configuracao-form.component.html',
      language: 'html',
      code: `<mat-card>
  <mat-card-header>
    <mat-card-title>Configurações do Sistema</mat-card-title>
    <mat-card-subtitle>Ajuste os parâmetros globais da aplicação</mat-card-subtitle>
  </mat-card-header>
  <mat-card-content>
    <form [formGroup]="form" (ngSubmit)="salvar()" class="flex flex-col gap-4 mt-4">

      <mat-form-field appearance="outline">
        <mat-label>Nome da Aplicação *</mat-label>
        <input matInput formControlName="nomeAplicacao">
        @if (form.get('nomeAplicacao')?.hasError('required') && form.get('nomeAplicacao')?.touched) {
          <mat-error>Campo obrigatório</mat-error>
        }
      </mat-form-field>

      <mat-form-field appearance="outline">
        <mat-label>Descrição</mat-label>
        <textarea matInput formControlName="descricao" rows="3"></textarea>
      </mat-form-field>

      <mat-form-field appearance="outline">
        <mat-label>Limite de Usuários *</mat-label>
        <input matInput type="number" formControlName="limiteUsuarios" min="1">
        @if (form.get('limiteUsuarios')?.hasError('min')) {
          <mat-error>Deve ser ao menos 1</mat-error>
        }
      </mat-form-field>

      <mat-form-field appearance="outline">
        <mat-label>E-mail de Suporte *</mat-label>
        <input matInput type="email" formControlName="emailSuporte">
        @if (form.get('emailSuporte')?.hasError('email')) {
          <mat-error>E-mail inválido</mat-error>
        }
      </mat-form-field>

      <mat-slide-toggle formControlName="notificacoesAtivas">
        Notificações ativas
      </mat-slide-toggle>

      <div class="flex gap-3 justify-end mt-4">
        <button mat-button type="button" (click)="restaurarPadrao()">
          Restaurar padrão
        </button>
        <button mat-raised-button color="primary" type="submit" [disabled]="form.invalid">
          Salvar configurações
        </button>
      </div>
    </form>
  </mat-card-content>
</mat-card>`,
    },
  ];

  readonly validationCode = `// Padrão para exibir erros de validação de forma consistente

// No componente, adicione um helper:
hasError(campo: string, erro: string): boolean {
  const control = this.form.get(campo);
  return !!(control?.hasError(erro) && control.touched);
}

// No template, use:
// @if (hasError('emailSuporte', 'email')) {
//   <mat-error>E-mail inválido</mat-error>
// }`;
}
