import { Component } from '@angular/core';
import { TabelaSolicitacoesComponent } from '@app/components/tabela-solicitacoes/tabela-solicitacoes.component';
import { RouterLink } from "@angular/router";
import { Solicitacao } from '@app/components/tabela-solicitacoes/interfaces/solicitacoes.interface';
import { ButtonGroupComponent } from "@app/shared/components/button-group/button-group.component";


@Component({
  selector: 'app-minha-solicitacoes',
  imports: [TabelaSolicitacoesComponent, ButtonGroupComponent],
  templateUrl: './minha-solicitacoes.component.html',
  styleUrl: './minha-solicitacoes.component.scss',
})
export class MinhaSolicitacoesComponent {

  solicitacoes: Solicitacao[] = [
    {id: 1,
      nomePM: '1º Ten PM Rodrigo Cardoso',
      re:'99060-0', 
      tipoAfastamento: 'Licença Prêmio',
      dataPedido: '10/06/2026',
      periodo: '30 dias',
      status: 'PENDENTE P-1',
    },
        {id: 1,
      nomePM: 'Sd PM Hernany Bastos Valim',
      re:'192486-9', 
      tipoAfastamento: 'Dispensa do Serviço',
      dataPedido: '10/06/2026',
      periodo: '30 dias',
      status: 'EM HOMOLOGACAO',
    },
        {id: 1,
      nomePM: 'Cb PM Paulo das Neves Coelho',
      re:'145872-0', 
      tipoAfastamento: 'Licença Prêmio',
      dataPedido: '10/06/2026',
      periodo: '30 dias',
      status: 'PUBLICADO',
    },
        {id: 1,
      nomePM: '1º Sgt PM Lúcio de Assis',
      re:'156879-0', 
      tipoAfastamento: 'Nupcias',
      dataPedido: '10/06/2026',
      periodo: '30 dias',
      status: 'RASCUNHO',
    },
        {id: 1,
      nomePM: 'Cap PM José Beraldo de Souza',
      re:'133478-0', 
      tipoAfastamento: 'Férias sobrestadas',
      dataPedido: '10/06/2026',
      periodo: '30 dias',
      status: 'PENDENTE P-1',
    },
]

onAbrir(solicitacao: Solicitacao): void{
  console.log("Abrir", solicitacao)
}

onInsert():void {

}
}
