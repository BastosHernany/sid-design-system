import { ChangeDetectionStrategy, Component, computed, inject, output, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDivider } from '@angular/material/divider';
import { MaterialModule } from '@app/material.module';

import { AfastamentoService } from '@app/services/afastamento.service';
import { PM, Policial } from '@app/core/pm/pm.types';
import { ToastService } from '@app/shared/components/toast/toast.service';
import { ButtonPrimaryComponent } from "@app/shared/components/button-primary/button-primary.component";

@Component({
  selector: 'app-step-identificacao',
  imports: [MatDivider, MaterialModule, ReactiveFormsModule, ButtonPrimaryComponent],
  templateUrl: './step-identificacao.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StepIdentificacaoComponent {
  readonly continuar = output<Policial | null>();

  private readonly afastamentoService = inject(AfastamentoService);
  private readonly toastService = inject(ToastService);

  reValidacao = new FormControl('', [
    Validators.required,
    Validators.minLength(6),
    Validators.maxLength(6),
    Validators.pattern(/^\d+$/),
  ]);
  policial = signal<Policial | null>(null);
  buscaRealizada = signal(false);


  //readonly labelPostoGraduacao = computed(() =>
    //this.policial()?.tipo === 'oficial' ? 'Posto' : 'Graduação'
  //);

  buscar(): void {
    this.reValidacao.markAsTouched();
    if (this.reValidacao.hasError('required')) {
      this.toastService.error('Preenchimento do RE é obrigatório');
      return;
    }
    if (this.reValidacao.hasError('pattern')) {
      this.toastService.warn('O RE deve conter apenas números');
      return;
    }
    if (this.reValidacao.hasError('minlength')) {
      this.toastService.warn('O RE deve ter exatamente 6 dígitos');
      return;
    }
    const re = this.reValidacao.value!.trim();
    this.afastamentoService.buscarPolicialPorRe(re).subscribe((policial: Policial | null) => {
      this.buscaRealizada.set(true);
      this.policial.set(policial);
    });

  }

  Continuar(): void {
    this.continuar.emit(this.policial());
  }
}
