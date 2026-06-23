import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MatCheckbox } from '@angular/material/checkbox';
import { DocSectionComponent } from '../../shared/doc-section.component';
import { CodeBlockComponent } from '../../shared/code-block.component';
import { CodeTabsComponent, CodeTab } from '../../shared/code-tabs.component';

@Component({
  selector: 'app-checkbox-doc',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, MatCheckbox, DocSectionComponent, CodeBlockComponent, CodeTabsComponent],
  templateUrl: './checkbox-doc.component.html',
  styleUrl: './checkbox-doc.component.scss',
})
export class CheckboxDocComponent {
  private readonly fb = inject(FormBuilder);

  readonly previewForm = this.fb.group({
    termos: [false],
    novidades: [true],
    desabilitado: [{ value: false, disabled: true }],
  });

  readonly importCode = `import { MatCheckbox } from '@angular/material/checkbox';
import { ReactiveFormsModule } from '@angular/forms';`;

  readonly stepUseTabs: CodeTab[] = [
    {
      filename: 'meu-componente.component.html',
      language: 'html',
      code: `<form [formGroup]="form">
  <mat-checkbox formControlName="aceitaTermos">
    Li e aceito os termos de uso
  </mat-checkbox>

  <mat-checkbox formControlName="receberNovidades">
    Quero receber novidades por e-mail
  </mat-checkbox>
</form>`,
    },
    {
      filename: 'meu-componente.component.ts',
      language: 'typescript',
      code: `import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MatCheckbox } from '@angular/material/checkbox';

@Component({
  selector: 'app-meu-componente',
  imports: [ReactiveFormsModule, MatCheckbox],
  templateUrl: './meu-componente.component.html',
})
export class MeuComponenteComponent {
  private readonly fb = inject(FormBuilder);

  readonly form = this.fb.group({
    aceitaTermos: [false],
    receberNovidades: [false],
  });

  salvar() {
    console.log(this.form.value);
    // { aceitaTermos: true, receberNovidades: false }
  }
}`,
    },
  ];

  readonly exampleFormTabs: CodeTab[] = [
    {
      filename: 'preferencias.component.html',
      language: 'html',
      code: `<form [formGroup]="form" (ngSubmit)="salvar()" class="flex flex-col gap-3">
  <h3 class="text-base font-semibold text-slate-700">Preferências de notificação</h3>

  <mat-checkbox formControlName="emailMarketing">
    Receber e-mails promocionais
  </mat-checkbox>

  <mat-checkbox formControlName="notificacoesPush">
    Receber notificações push
  </mat-checkbox>

  <mat-checkbox formControlName="resumoSemanal">
    Resumo semanal de atividades
  </mat-checkbox>

  <button mat-flat-button color="primary" type="submit">
    Salvar preferências
  </button>
</form>`,
    },
    {
      filename: 'preferencias.component.ts',
      language: 'typescript',
      code: `import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MatCheckbox } from '@angular/material/checkbox';
import { MatButton } from '@angular/material/button';

@Component({
  selector: 'app-preferencias',
  imports: [ReactiveFormsModule, MatCheckbox, MatButton],
  templateUrl: './preferencias.component.html',
})
export class PreferenciasComponent {
  private readonly fb = inject(FormBuilder);

  readonly form = this.fb.group({
    emailMarketing: [false],
    notificacoesPush: [true],
    resumoSemanal: [false],
  });

  salvar() {
    if (this.form.valid) {
      console.log('Preferências salvas:', this.form.value);
    }
  }
}`,
    },
  ];
}
