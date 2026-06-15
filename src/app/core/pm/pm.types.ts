export interface PM {
    re: number,
    cpf: number,
    posto: string,
    nome: string,
    nomeGuerra: string,
    opmAtual: number,
    opmEfetiva: number,
    opmDesricao: string,
    slgcod: number,
    tslcod: number,
    situacao: string
}

export interface Policial {
    id: string;
    re: string;
    nomeCompleto: string;
    postoGraduacao: string;
    tipo: 'oficial' | 'praca';
    cpf: string;
    opm: string;
}


