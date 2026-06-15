import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { Solicitacao } from '@app/components/tabela-solicitacoes/interfaces/solicitacoes.interface';
import { StatusAfastamento } from '@app/components/tabela-solicitacoes/tabela-solicitacoes.component';

const FASES: { status: StatusAfastamento; label: string }[] = [
  { status: 'RASCUNHO',       label: 'Rascunho'      },
  { status: 'PENDENTE P-1',   label: 'Pendente P-1'  },
  { status: 'EM HOMOLOGACAO', label: 'Em Homologação' },
  { status: 'PUBLICADO',      label: 'Publicado'      },
];

@Component({
  selector: 'app-solicitacao-detalhe-modal',
  imports: [MatDialogModule, MatButtonModule, MatDividerModule, DatePipe],
  templateUrl: './solicitacao-detalhe-modal.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SolicitacaoDetalheModalComponent {
  private readonly dialogRef = inject(MatDialogRef<SolicitacaoDetalheModalComponent>);
  readonly solicitacao = inject<Solicitacao>(MAT_DIALOG_DATA);

  readonly fases = FASES;

  get faseAtualIndex(): number {
    return FASES.findIndex(f => f.status === this.solicitacao.status);
  }

  get podeDeletar(): boolean {
    return this.solicitacao.status === 'RASCUNHO';
  }

  isFaseAtingida(index: number): boolean {
    return index <= this.faseAtualIndex;
  }

  onFechar(): void {
    this.dialogRef.close();
  }

  onExcluir(): void {
    this.dialogRef.close({ excluir: true });
  }
}
