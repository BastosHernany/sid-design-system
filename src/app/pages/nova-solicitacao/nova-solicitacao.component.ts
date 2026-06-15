import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatCard } from "@angular/material/card";
import { MatDivider } from "@angular/material/divider";
import { MaterialModule } from '@app/material.module';
import { ButtonGroupComponent } from "@app/shared/components/button-group/button-group.component";
import { Step, StepsComponent } from "@app/components/steps/steps.component";

interface Policial {
  re: string;
}

@Component({
  selector: 'app-nova-solicitacao',
  imports: [MatCard, MatDivider, MaterialModule, ButtonGroupComponent, ReactiveFormsModule, StepsComponent],
  templateUrl: './nova-solicitacao.component.html',
  styleUrl: './nova-solicitacao.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NovaSolicitacaoComponent {
  reControl = new FormControl('');
  policial = signal<Policial | null>(null);
  activeStep = signal<number>(0);

  readonly steps: Step[] = [
    { label: 'Identificacao' },
    { label: 'Tipo e Dados' },
    { label: 'Revisao' },
  ];

  buscar(): void {
    const re = this.reControl.value?.trim();
    if (!re) return;
    this.policial.set({ re });
  }

  continuar(): void {

  }
}
