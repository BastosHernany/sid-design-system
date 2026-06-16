import { ChangeDetectionStrategy, Component, DestroyRef, computed, inject, input, output, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MaterialModule } from '@app/material.module';
import { ToastService } from '@app/shared/components/toast/toast.service';
import { AfastamentoService } from '@app/services/afastamento.service';
import { Policial } from '@app/core/pm/pm.types';
import { CriarSolicitacaoPayload } from '@app/components/tabela-solicitacoes/interfaces/solicitacoes.interface';
import { StatusAfastamento } from '@app/components/tabela-solicitacoes/tabela-solicitacoes.component';

const LIMITE_DIAS: Record<string, number> = {
  'dispensa-servico': 6,
  'nupcias': 5,
};

const MENSAGENS_LIMITE: Record<string, string> = {
  'dispensa-servico': 'Dispensa de serviço não pode ser maior de 6 dias',
};

@Component({
  selector: 'app-step-tipo-dados',
  imports: [MaterialModule, ReactiveFormsModule],
  templateUrl: 'step-tipos-dados.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StepTipoDadosComponent {
  private readonly destroyRef = inject(DestroyRef);
  private readonly toastService = inject(ToastService);
  private readonly afastamentoService = inject(AfastamentoService);

  readonly policial = input<Policial | null>(null);
  readonly continuar = output<void>();
  readonly voltar = output<void>();

  tipoAfastamentoControl = new FormControl<string | null>(null);
  dataInicioControl = new FormControl<Date | null>(null);
  dataTerminoControl = new FormControl<Date | null>(null);
  numeroDiasControl = new FormControl<number | null>(null);
  observacaoControl = new FormControl<string>('');

  private readonly tipoAfastamento = signal<string | null>(null);
  private readonly dataInicio = signal<Date | null>(null);
  private readonly rascunhoId = signal<number | null>(null);

  public readonly isDispensaServico = computed(() => this.tipoAfastamento() === 'dispensa-servico');
  public readonly isLuto = computed(() => this.tipoAfastamento() === 'luto');
  private readonly limiteAtual = computed(() => LIMITE_DIAS[this.tipoAfastamento() ?? ''] ?? null);

  readonly maxDataTermino = computed<Date | null>(() => {
    const inicio = this.dataInicio()
    const limite = this.limiteAtual();
    if (!inicio || limite == null) return null;
    const maximoData = new Date(inicio);
    maximoData.setDate(maximoData.getDate() + limite);
    return maximoData;
  });

  constructor() {
    this.tipoAfastamentoControl.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(novoTipoAfastamento => {
        this.tipoAfastamento.set(novoTipoAfastamento);
        this.observacaoControl.setErrors(null);
        if (this.numeroDiasControl.value != null) {
          this.calcularTermino();
        }
      });

    this.dataInicioControl.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(novaDataInicio => {
        this.dataInicio.set(novaDataInicio);
        if (this.numeroDiasControl.value != null) {
          this.calcularTermino();
        } else if (this.dataTerminoControl.value != null) {
          this.calcularDias();
        }
      });

    this.dataTerminoControl.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.calcularDias());

    this.numeroDiasControl.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(diasDigitados => {
        const limite = this.limiteAtual();
        if (limite != null && diasDigitados != null && diasDigitados > limite) {
          this.toastService.error(MENSAGENS_LIMITE[this.tipoAfastamento()!] ?? `Este afastamento não pode ser maior de ${limite} dias`);
          this.numeroDiasControl.setValue(limite, { emitEvent: false });
          this.calcularTermino();
          return;
        }
        this.calcularTermino();
      });

    this.observacaoControl.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(textoObservacao => {
        if (textoObservacao?.trim()) {
          this.observacaoControl.setErrors(null);
        }
      });
  }

  //Chamado quando o usuário alterar a data de início e término, preenche automático o Número de dias
  private calcularDias(): void {
    const inicio = this.dataInicioControl.value;
    const termino = this.dataTerminoControl.value;
    if (!inicio || !termino) {
      this.numeroDiasControl.setValue(null, { emitEvent: false });
      return;
    }
    const dias = Math.round((termino.getTime() - inicio.getTime()) / 86_400_000);
    this.numeroDiasControl.setValue(dias > 0 ? dias : null, { emitEvent: false });
  }

  //
  private calcularTermino(): void {
    const inicio = this.dataInicioControl.value;
    const limite = this.limiteAtual();
    let dias = this.numeroDiasControl.value;

    if (dias != null && limite != null && dias > limite) {
      dias = limite;
      this.numeroDiasControl.setValue(dias, { emitEvent: false });
    }

    if (inicio && dias != null && dias > 0) {
      const termino = new Date(inicio);
      termino.setDate(termino.getDate() + dias);
      this.dataTerminoControl.setValue(termino, { emitEvent: false });
    }
  }

  private toIsoDate(date: Date): string {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  private construirPayload(status: StatusAfastamento): CriarSolicitacaoPayload {
    const policial = this.policial();
    const tipo = this.tipoAfastamento();
    const label = this.tiposAfastamento.find(t => t.value === tipo)?.label ?? tipo ?? '';
    const inicio = this.dataInicioControl.value;
    const termino = this.dataTerminoControl.value;
    const hoje = new Date();

    return {
      nomePM: policial ? `${policial.postoGraduacao} ${policial.nomeCompleto}` : '',
      re: policial?.re ?? '',
      postoGraduacao: policial?.postoGraduacao ?? '',
      opm: policial?.opm ?? '',
      tipoAfastamento: label,
      dataInicio: inicio ? this.toIsoDate(inicio) : '',
      dataTermino: termino ? this.toIsoDate(termino) : '',
      numeroDias: this.numeroDiasControl.value ?? 0,
      observacao: this.observacaoControl.value ?? '',
      dataPedido: this.toIsoDate(hoje),
      status,
    };
  }

  salvarRascunho(): void {
    const payload = this.construirPayload('RASCUNHO');
    const id = this.rascunhoId();
    const request$ = id != null
      ? this.afastamentoService.atualizarSolicitacao(id, payload)
      : this.afastamentoService.criarSolicitacao(payload);

    request$.subscribe(sol => {
      this.rascunhoId.set(sol.id);
      this.toastService.success('Rascunho salvo com sucesso');
    });
  }

  irParaRevisao(): void {
    if (this.isDispensaServico() && !this.observacaoControl.value?.trim()) {
      this.toastService.error('É obrigatório escrever o motivo do afastamento no campo de observações');
      this.observacaoControl.markAsTouched();
      this.observacaoControl.setErrors({ required: true });
      return;
    }
    this.continuar.emit();
  }

  readonly tiposAfastamento = [
    { value: 'dispensa-servico', label: 'Dispensa do Serviço' },
    //{ value: 'dispensa-recompensa', label: 'Dispensa Recompensa' },
    //{ value: 'licenca-premio', label: 'Licença Prêmio' },
    //{ value: 'licenca-gestante', label: 'Licença Gestante' },
    //{ value: 'licenca-paternidade', label: 'Licença Paternidade' },
    //{ value: 'luto', label: 'Luto' },
    //{ value: 'nupcias', label: 'Núpcias' },
    //{ value: 'ferias-sobrestadas', label: 'Férias Sobrestadas' },
    //{ value: 'licenca-premio-sobrestadas', label: 'Licença Prêmio Sobrestada' },
  ];
}
