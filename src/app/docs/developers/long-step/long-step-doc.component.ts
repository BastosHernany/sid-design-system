import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { DocSectionComponent } from '../../shared/doc-section.component';
import { CodeBlockComponent } from '../../shared/code-block.component';
import { CodeTabsComponent, CodeTab } from '../../shared/code-tabs.component';
import { StepsComponent, Step } from '@app/shared/components/long-step/long-step.component';
import { ButtonPrimaryComponent } from '@app/shared/components/button-primary/button-primary.component';

@Component({
  selector: 'app-long-step-doc',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DocSectionComponent, CodeBlockComponent, CodeTabsComponent, StepsComponent, ButtonPrimaryComponent],
  templateUrl: './long-step-doc.component.html',
  styleUrl: './long-step-doc.component.scss',
})
export class LongStepDocComponent {
  // Preview interativo
  readonly previewSteps: Step[] = [
    { label: 'Dados pessoais' },
    { label: 'Endereço'       },
    { label: 'Revisão'        },
    { label: 'Conclusão'      },
  ];
  readonly etapaAtual = signal(0);

  anterior(): void {
    this.etapaAtual.update(v => Math.max(0, v - 1));
  }

  proximo(): void {
    this.etapaAtual.update(v => Math.min(this.previewSteps.length - 1, v + 1));
  }

  // Código de exemplo
  readonly importCode = `import { StepsComponent, Step } from '@app/shared/components/long-step/long-step.component';`;

  readonly stepDefineTabs: CodeTab[] = [
    {
      filename: 'meu-form.component.ts',
      language: 'typescript',
      code: `import { Component, signal } from '@angular/core';
import { StepsComponent, Step } from '@app/shared/components/long-step/long-step.component';

@Component({
  selector: 'app-meu-form',
  imports: [StepsComponent],
  templateUrl: './meu-form.component.html',
})
export class MeuFormComponent {
  readonly etapas: Step[] = [
    { label: 'Dados pessoais' },
    { label: 'Endereço'       },
    { label: 'Revisão'        },
    { label: 'Conclusão'      },
  ];

  // Signal controla qual etapa está ativa (índice 0-based)
  readonly etapaAtual = signal(0);
}`,
    },
    {
      filename: 'meu-form.component.html',
      language: 'html',
      code: `<!-- Passe as etapas e o índice ativo -->
<app-steps [steps]="etapas" [activeStep]="etapaAtual()" />

<!-- Conteúdo da etapa atual -->
@switch (etapaAtual()) {
  @case (0) { <app-dados-pessoais-form /> }
  @case (1) { <app-endereco-form />        }
  @case (2) { <app-revisao />              }
  @case (3) { <app-conclusao />            }
}`,
    },
  ];

  readonly stepNavTabs: CodeTab[] = [
    {
      filename: 'meu-form.component.ts',
      language: 'typescript',
      code: `export class MeuFormComponent {
  readonly etapas: Step[] = [ /* ... */ ];
  readonly etapaAtual = signal(0);

  proximo(): void {
    // Valide o formulário da etapa atual antes de avançar
    if (this.formularioAtualValido()) {
      this.etapaAtual.update(v => Math.min(this.etapas.length - 1, v + 1));
    }
  }

  anterior(): void {
    this.etapaAtual.update(v => Math.max(0, v - 1));
  }

  private formularioAtualValido(): boolean {
    // Implemente sua lógica de validação por etapa aqui
    return true;
  }
}`,
    },
    {
      filename: 'meu-form.component.html',
      language: 'html',
      code: `<app-steps [steps]="etapas" [activeStep]="etapaAtual()" />

<!-- Conteúdo da etapa -->
<div class="p-6">
  <!-- ... -->
</div>

<!-- Botões de navegação -->
<div class="flex justify-between px-6 pb-6">
  <button
    type="button"
    (click)="anterior()"
    [disabled]="etapaAtual() === 0"
  >
    Anterior
  </button>

  @if (etapaAtual() < etapas.length - 1) {
    <button type="button" (click)="proximo()">Próximo</button>
  } @else {
    <button type="submit">Finalizar</button>
  }
</div>`,
    },
  ];

  readonly exampleFullTabs: CodeTab[] = [
    {
      filename: 'cadastro-form.component.ts',
      language: 'typescript',
      code: `import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ToastService } from '@app/shared/components/toast/toast.service';
import { StepsComponent, Step } from '@app/shared/components/long-step/long-step.component';

@Component({
  selector: 'app-cadastro-form',
  imports: [StepsComponent, ReactiveFormsModule],
  templateUrl: './cadastro-form.component.html',
})
export class CadastroFormComponent {
  private readonly fb           = inject(FormBuilder);
  private readonly toastService = inject(ToastService);

  readonly etapas: Step[] = [
    { label: 'Dados pessoais' },
    { label: 'Endereço'       },
    { label: 'Revisão'        },
  ];
  readonly etapaAtual = signal(0);

  readonly formDadosPessoais = this.fb.group({
    nome: ['', Validators.required],
    cpf:  ['', Validators.required],
  });

  readonly formEndereco = this.fb.group({
    cep:    ['', Validators.required],
    cidade: ['', Validators.required],
  });

  proximo(): void {
    const form = this.etapaAtual() === 0
      ? this.formDadosPessoais
      : this.formEndereco;

    if (form.invalid) {
      this.toastService.warn('Preencha todos os campos antes de avançar.');
      form.markAllAsTouched();
      return;
    }
    this.etapaAtual.update(v => Math.min(this.etapas.length - 1, v + 1));
  }

  anterior(): void {
    this.etapaAtual.update(v => Math.max(0, v - 1));
  }

  salvar(): void {
    this.toastService.success('Cadastro realizado com sucesso!');
  }
}`,
    },
    {
      filename: 'cadastro-form.component.html',
      language: 'html',
      code: `<app-steps [steps]="etapas" [activeStep]="etapaAtual()" />

@switch (etapaAtual()) {
  @case (0) {
    <form [formGroup]="formDadosPessoais" class="p-6 space-y-4">
      <input formControlName="nome" placeholder="Nome completo" />
      <input formControlName="cpf"  placeholder="CPF" />
    </form>
  }
  @case (1) {
    <form [formGroup]="formEndereco" class="p-6 space-y-4">
      <input formControlName="cep"    placeholder="CEP" />
      <input formControlName="cidade" placeholder="Cidade" />
    </form>
  }
  @case (2) {
    <div class="p-6">
      <h2 class="text-lg font-semibold mb-4">Revisão dos dados</h2>
      <p>Nome: {{ formDadosPessoais.value.nome }}</p>
      <p>CPF:  {{ formDadosPessoais.value.cpf }}</p>
      <p>CEP:  {{ formEndereco.value.cep }}</p>
    </div>
  }
}

<div class="flex justify-between px-6 pb-6">
  <button type="button" (click)="anterior()" [disabled]="etapaAtual() === 0">
    Anterior
  </button>
  @if (etapaAtual() < etapas.length - 1) {
    <button type="button" (click)="proximo()">Próximo</button>
  } @else {
    <button type="button" (click)="salvar()">Finalizar</button>
  }
</div>`,
    },
  ];
}
