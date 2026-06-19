import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { environment } from '../../env/environment';
import { Policial } from '../core/pm/pm.types';
import { CriarSolicitacaoPayload, Solicitacao } from '../components/tabela-solicitacoes/interfaces/solicitacoes.interface';

@Injectable({ providedIn: 'root' })
export class AfastamentoService {
  private readonly http = inject(HttpClient);

  buscarPolicialPorRe(re: string): Observable<Policial | null> {
    return this.http
      .get<Policial[]>(`${environment.apiUrl}/policiais?re=${re}`)
      .pipe(map(result => result[0] ?? null));
  }

  listarSolicitacoes(): Observable<Solicitacao[]> {
    return this.http.get<Solicitacao[]>(`${environment.apiUrl}/solicitacoes`);
  }

  criarSolicitacao(payload: CriarSolicitacaoPayload): Observable<Solicitacao> {
    return this.http.post<Solicitacao>(`${environment.apiUrl}/solicitacoes`, payload);
  }

  atualizarSolicitacao(id: number, payload: Partial<CriarSolicitacaoPayload>): Observable<Solicitacao> {
    return this.http.patch<Solicitacao>(`${environment.apiUrl}/solicitacoes/${id}`, payload);
  }

  deletarSolicitacao(id: number): Observable<void> {
    return this.http.delete<void>(`${environment.apiUrl}/solicitacoes/${id}`);
  }

}
