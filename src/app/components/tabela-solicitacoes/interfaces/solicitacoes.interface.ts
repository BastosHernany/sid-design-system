import { StatusAfastamento } from "../tabela-solicitacoes.component";

export interface Solicitacao {
    id: number;
    nomePM: string;
    re: string;
    tipoAfastamento: string;
    dataPedido: string;
    periodo: string;
    status: StatusAfastamento;
}
