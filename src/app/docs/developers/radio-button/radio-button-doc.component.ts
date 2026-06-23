import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MatRadioGroup, MatRadioButton } from '@angular/material/radio';
import { DocSectionComponent } from '../../shared/doc-section.component';
import { CodeBlockComponent } from '../../shared/code-block.component';
import { CodeTabsComponent, CodeTab } from '../../shared/code-tabs.component';

@Component({
  selector: 'app-radio-button-doc',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, MatRadioGroup, MatRadioButton, DocSectionComponent, CodeBlockComponent, CodeTabsComponent],
  templateUrl: './radio-button-doc.component.html',
  styleUrl: './radio-button-doc.component.scss',
})
export class RadioButtonDocComponent {
  private readonly fb = inject(FormBuilder);

  readonly previewForm = this.fb.group({
    opcao: ['Opção 01'],
    desabilitado: ['sim'],
  });

  readonly opcoesTamanho = ['Opção 01', 'Opção 02', 'Opção 03', 'Opção 04', 'Opção 05'];

  readonly importCode = `import { MatRadioGroup, MatRadioButton } from '@angular/material/radio';
import { ReactiveFormsModule } from '@angular/forms';`;

  readonly stepUseTabs: CodeTab[] = [
    {
      filename: 'meu-componente.component.html',
      language: 'html',
      code: `<form [formGroup]="form">
  <!-- formControlName fica no mat-radio-group, não nos botões -->
  <mat-radio-group formControlName="pagamento" class="flex flex-col gap-2">
    <mat-radio-button value="pix">Pix</mat-radio-button>
    <mat-radio-button value="credito">Cartão de crédito</mat-radio-button>
    <mat-radio-button value="boleto">Boleto bancário</mat-radio-button>
  </mat-radio-group>
</form>`,
    },
    {
      filename: 'meu-componente.component.ts',
      language: 'typescript',
      code: `import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MatRadioGroup, MatRadioButton } from '@angular/material/radio';

@Component({
  selector: 'app-meu-componente',
  imports: [ReactiveFormsModule, MatRadioGroup, MatRadioButton],
  templateUrl: './meu-componente.component.html',
})
export class MeuComponenteComponent {
  private readonly fb = inject(FormBuilder);

  readonly form = this.fb.group({
    pagamento: ['pix'], // valor inicial selecionado
  });
}`,
    },
  ];

  readonly exampleFormTabs: CodeTab[] = [
    {
      filename: 'checkout.component.html',
      language: 'html',
      code: `<form [formGroup]="form" (ngSubmit)="confirmar()" class="flex flex-col gap-4">
  <h3 class="text-base font-semibold text-slate-700">Forma de pagamento</h3>

  <mat-radio-group formControlName="metodoPagamento" class="flex flex-col gap-3">
    @for (metodo of metodosPagamento; track metodo.value) {
      <mat-radio-button [value]="metodo.value">
        {{ metodo.label }}
      </mat-radio-button>
    }
  </mat-radio-group>

  <button mat-flat-button color="primary" type="submit">
    Confirmar pedido
  </button>
</form>`,
    },
    {
      filename: 'checkout.component.ts',
      language: 'typescript',
      code: `import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MatRadioGroup, MatRadioButton } from '@angular/material/radio';
import { MatButton } from '@angular/material/button';

@Component({
  selector: 'app-checkout',
  imports: [ReactiveFormsModule, MatRadioGroup, MatRadioButton, MatButton],
  templateUrl: './checkout.component.html',
})
export class CheckoutComponent {
  private readonly fb = inject(FormBuilder);

  readonly metodosPagamento = [
    { value: 'pix',      label: 'Pix — transferência instantânea' },
    { value: 'credito',  label: 'Cartão de crédito' },
    { value: 'debito',   label: 'Cartão de débito' },
    { value: 'boleto',   label: 'Boleto bancário (vence em 3 dias úteis)' },
  ];

  readonly form = this.fb.group({
    metodoPagamento: ['pix'],
  });

  confirmar() {
    console.log('Método selecionado:', this.form.value.metodoPagamento);
  }
}`,
    },
  ];
}
