import { StatusAfastamento } from "../tabela-solicitacoes.component";

export interface Solicitacao {
  id: number;
  nomePM: string;
  re: string;
  postoGraduacao: string;
  opm: string;
  tipoAfastamento: string;
  dataInicio: string;
  dataTermino: string;
  numeroDias: number;
  observacao: string;
  dataPedido: string;
  status: StatusAfastamento;
}

export type CriarSolicitacaoPayload = Omit<Solicitacao, 'id'>;
