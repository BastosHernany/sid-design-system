import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MatSlideToggle } from '@angular/material/slide-toggle';
import { DocSectionComponent } from '../../shared/doc-section.component';
import { CodeBlockComponent } from '../../shared/code-block.component';
import { CodeTabsComponent, CodeTab } from '../../shared/code-tabs.component';

@Component({
  selector: 'app-toggle-doc',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, MatSlideToggle, DocSectionComponent, CodeBlockComponent, CodeTabsComponent],
  templateUrl: './toggle-doc.component.html',
  styleUrl: './toggle-doc.component.scss',
})
export class ToggleDocComponent {
  private readonly fb = inject(FormBuilder);

  readonly previewForm = this.fb.group({
    notificacoes: [true],
    modoEscuro: [false],
    desabilitado: [{ value: true, disabled: true }],
  });

  readonly importCode = `import { MatSlideToggle } from '@angular/material/slide-toggle';
import { ReactiveFormsModule } from '@angular/forms';`;

  readonly stepUseTabs: CodeTab[] = [
    {
      filename: 'meu-componente.component.html',
      language: 'html',
      code: `<form [formGroup]="form">
  <mat-slide-toggle formControlName="notificacoes">
    Notificações ativas
  </mat-slide-toggle>
</form>`,
    },
    {
      filename: 'meu-componente.component.ts',
      language: 'typescript',
      code: `import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MatSlideToggle } from '@angular/material/slide-toggle';

@Component({
  selector: 'app-meu-componente',
  imports: [ReactiveFormsModule, MatSlideToggle],
  templateUrl: './meu-componente.component.html',
})
export class MeuComponenteComponent {
  private readonly fb = inject(FormBuilder);

  readonly form = this.fb.group({
    notificacoes: [true],
  });
}`,
    },
  ];

  readonly exampleActionTabs: CodeTab[] = [
    {
      filename: 'configuracoes.component.html',
      language: 'html',
      code: `<div class="flex flex-col gap-4">
  <h3 class="text-base font-semibold text-slate-700">Configurações do sistema</h3>

  <mat-slide-toggle
    [checked]="notificacoesAtivas()"
    (change)="alterarNotificacoes($event.checked)">
    Notificações push
  </mat-slide-toggle>

  <mat-slide-toggle
    [checked]="modoEscuroAtivo()"
    (change)="alterarModoEscuro($event.checked)">
    Modo escuro
  </mat-slide-toggle>

  <mat-slide-toggle
    [checked]="sincronizacaoAtiva()"
    (change)="alterarSincronizacao($event.checked)">
    Sincronização automática
  </mat-slide-toggle>
</div>`,
    },
    {
      filename: 'configuracoes.component.ts',
      language: 'typescript',
      code: `import { Component, inject, signal } from '@angular/core';
import { MatSlideToggle } from '@angular/material/slide-toggle';
import { ConfiguracoesService } from './configuracoes.service';

@Component({
  selector: 'app-configuracoes',
  imports: [MatSlideToggle],
  templateUrl: './configuracoes.component.html',
})
export class ConfiguracoesComponent {
  private readonly service = inject(ConfiguracoesService);

  readonly notificacoesAtivas = signal(true);
  readonly modoEscuroAtivo = signal(false);
  readonly sincronizacaoAtiva = signal(true);

  alterarNotificacoes(ativo: boolean) {
    this.notificacoesAtivas.set(ativo);
    this.service.salvarNotificacoes(ativo); // ação imediata, sem "Salvar"
  }

  alterarModoEscuro(ativo: boolean) {
    this.modoEscuroAtivo.set(ativo);
    this.service.salvarModoEscuro(ativo);
  }

  alterarSincronizacao(ativo: boolean) {
    this.sincronizacaoAtiva.set(ativo);
    this.service.salvarSincronizacao(ativo);
  }
}`,
    },
  ];
}
