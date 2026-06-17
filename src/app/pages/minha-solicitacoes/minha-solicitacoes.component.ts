import { ChangeDetectionStrategy, Component, OnInit, inject, signal } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { TabelaSolicitacoesComponent } from '@app/components/tabela-solicitacoes/tabela-solicitacoes.component';

import { Solicitacao } from '@app/components/tabela-solicitacoes/interfaces/solicitacoes.interface';
import { AfastamentoService } from '@app/services/afastamento.service';
import { SolicitacaoDetalheModalComponent } from '@app/components/solicitacao-detalhe-modal/solicitacao-detalhe-modal.component';
import { RouterLink } from "@angular/router";
import { ButtonPrimaryComponent } from "@app/shared/components/button-primary/button-primary.component";
import { ButtonSecondaryComponent } from "@app/shared/components/button-secondary/button-secondary.component";
import { ButtonGroupComponent } from "@app/shared/components/button-group/button-group.component";
import { MatCheckbox } from "@angular/material/checkbox";
import { MatButtonToggle } from "@angular/material/button-toggle";
import { MaterialModule } from "@app/material.module";

@Component({
  selector: 'app-minha-solicitacoes',
  imports: [TabelaSolicitacoesComponent, RouterLink, ButtonPrimaryComponent, ButtonSecondaryComponent, ButtonGroupComponent, MatCheckbox, MatButtonToggle, MaterialModule],
  templateUrl: './minha-solicitacoes.component.html',
  styleUrl: './minha-solicitacoes.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MinhaSolicitacoesComponent implements OnInit {
  title = "Minhas Solicitações"
  private readonly afastamentoService = inject(AfastamentoService);
  private readonly dialog = inject(MatDialog);

  readonly solicitacoes = signal<Solicitacao[]>([]);

  ngOnInit(): void {
    this.afastamentoService.listarSolicitacoes().subscribe(data => {
      this.solicitacoes.set(data);
    });
  }

  onAbrir(solicitacao: Solicitacao): void {
    const ref = this.dialog.open(SolicitacaoDetalheModalComponent, {
      data: solicitacao,
      width: '560px',
      maxWidth: '95vw',
    });

    ref.afterClosed().subscribe((result?: { excluir: boolean }) => {
      if (result?.excluir) {
        this.afastamentoService.deletarSolicitacao(solicitacao.id).subscribe(() => {
          this.solicitacoes.update(lista => lista.filter(s => s.id !== solicitacao.id));
        });
      }
    });
  }
}
