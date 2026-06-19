import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MatCard } from "@angular/material/card";
//import { Step, StepsComponent } from "@app/shared/components/long-step/long-step.component";
import { StepIdentificacaoComponent } from './steps/step-identificacao/step-identificacao.component';
import { StepTipoDadosComponent } from './steps/step-tipo-dados/step-tipo-dados.component';
import { StepRevisaoComponent } from './steps/step-revisao/step-revisao.component';
import { Policial } from '@app/core/pm/pm.types';
import { Step, StepsComponent } from '@app/shared/components/long-step/long-step.component';

@Component({
  selector: 'app-nova-solicitacao',
  imports: [MatCard, StepsComponent, StepIdentificacaoComponent, StepTipoDadosComponent, StepRevisaoComponent],
  templateUrl: './nova-solicitacao.component.html',
  styleUrl: './nova-solicitacao.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NovaSolicitacaoComponent {
  activeStep = signal<number>(0);
  policialAtual = signal<Policial | null>(null);

  readonly steps: Step[] = [
    { label: 'Identificacao' },
    { label: 'Tipo e Dados' },
    { label: 'Revisao' },
  ];

  avancarComPolicial(policial: Policial | null): void {
    this.policialAtual.set(policial);
    this.activeStep.update(s => s + 1);
  }

  avancar(): void {
    this.activeStep.update(s => s + 1);
  }

  voltar(): void {
    this.activeStep.update(s => s - 1);
  }
}
