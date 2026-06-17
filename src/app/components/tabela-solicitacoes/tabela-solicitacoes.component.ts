import { AfterViewInit, ChangeDetectionStrategy, Component, DestroyRef, effect, inject, input, output, signal, ViewChild } from '@angular/core';
import { DatePipe } from '@angular/common';
import { MatTableDataSource } from '@angular/material/table';
import { MatSort } from '@angular/material/sort';
import { MatPaginator } from '@angular/material/paginator';
import { MaterialModule } from '@app/material.module';
import { ReactiveFormsModule, FormControl, FormGroup } from '@angular/forms';
import { TablerIconsModule } from 'angular-tabler-icons';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Solicitacao } from './interfaces/solicitacoes.interface';

export type StatusAfastamento =
  | 'RASCUNHO'
  | 'PENDENTE P-1'
  | 'EM HOMOLOGACAO'
  | 'PUBLICADO'
  | 'NEGADO';

@Component({
  selector: 'app-tabela-solicitacoes',
  imports: [MaterialModule, ReactiveFormsModule, TablerIconsModule, DatePipe],
  templateUrl: './tabela-solicitacoes.component.html',
  styleUrl: './tabela-solicitacoes.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TabelaSolicitacoesComponent implements AfterViewInit {
  private readonly destroyRef = inject(DestroyRef);

  titulo = input<string>('Solicitações de Afastamento');
  solicitacoes = input<Solicitacao[]>([]);

  abrirSolicitacao = output<Solicitacao>();

  dataSource = new MatTableDataSource<Solicitacao>([]);

  displayedColumns: string[] = [
    'policialMilitar',
    'tipoAfastamento',
    'dataPedido',
    'periodo',
    'status',
    'acoes',
  ];

  tiposAfastamento = signal<string[]>([]);

  statusList: StatusAfastamento[] = [
    'RASCUNHO',
    'PENDENTE P-1',
    'EM HOMOLOGACAO',
    'PUBLICADO',
    'NEGADO'
  ];

  filtros = new FormGroup({
    busca: new FormControl(''),
    tipo: new FormControl(''),
    status: new FormControl(''),
  });

  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor() {
    effect(() => {
      const dados = this.solicitacoes();
      this.dataSource.data = dados;
      this.tiposAfastamento.set([...new Set(dados.map(s => s.tipoAfastamento))]);
      this.dataSource.paginator?.firstPage();
    });

    this.filtros.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.aplicarFiltros());
  }

  ngAfterViewInit(): void {
    this.dataSource.sort = this.sort;
    this.dataSource.paginator = this.paginator;
  }

  aplicarFiltros(): void {
    const { busca, tipo, status } = this.filtros.value;
    const buscaLower = (busca ?? '').toLowerCase();

    this.dataSource.data = this.solicitacoes().filter(s => {
      const matchBusca =
        !buscaLower ||
        s.nomePM.toLowerCase().includes(buscaLower) ||
        s.re.toLowerCase().includes(buscaLower);
      const matchTipo = !tipo || s.tipoAfastamento === tipo;
      const matchStatus = !status || s.status === status;
      return matchBusca && matchTipo && matchStatus;
    });

    this.dataSource.paginator?.firstPage();
  }

  statusClasses(status: StatusAfastamento): string {
    const map: Record<StatusAfastamento, string> = {
      'RASCUNHO': 'status-badge--rascunho',
      'PENDENTE P-1': 'status-badge--pendente',
      'EM HOMOLOGACAO': 'status-badge--homologacao',
      'PUBLICADO': 'status-badge--publicado',
      'NEGADO': 'status-badge--negado'
    };
    return map[status] ?? '';
  }

  onAbrir(solicitacao: Solicitacao): void {
    this.abrirSolicitacao.emit(solicitacao);
  }
}
