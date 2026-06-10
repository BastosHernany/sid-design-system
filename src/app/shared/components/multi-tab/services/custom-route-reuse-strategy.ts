import { ActivatedRouteSnapshot, DetachedRouteHandle, RouteReuseStrategy } from '@angular/router';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CustomRouteReuseStrategy implements RouteReuseStrategy {
  private handlers: { [key: string]: DetachedRouteHandle } = {};

  /**
   * Determina se a rota deve ser reutilizada em vez de instanciada novamente
   * Retorna true se a rota futura tem o mesmo caminho e configuração da rota atual
   */
  shouldReuseRoute(future: ActivatedRouteSnapshot, curr: ActivatedRouteSnapshot): boolean {
    return future.routeConfig === curr.routeConfig;
  }

  /**
   * Determina se a rota deve ser armazenada e destacada ao ser deixada
   * Retorna true se a rota tiver `component` configurado
   */
  shouldDetach(route: ActivatedRouteSnapshot): boolean {
    return !!route.routeConfig && !!route.routeConfig.component;
  }

  /**
   * Armazena a rota destacada e a arvore de componentes (quando shouldDetach retornar true)
   */
  store(route: ActivatedRouteSnapshot, handle: DetachedRouteHandle | null): void {
    if (!route.routeConfig || !route.routeConfig.path) return;
    
    const key = this.getRouteKey(route);
    if (handle) {
      this.handlers[key] = handle;
    } else {
      delete this.handlers[key];
    }
  }

  /**
   * Determina se deve anexar uma árvore de componentes anteriormente armazenada para a rota
   */
  shouldAttach(route: ActivatedRouteSnapshot): boolean {
    if (!route.routeConfig || !route.routeConfig.path) return false;
    const key = this.getRouteKey(route);
    return !!this.handlers[key];
  }

  /**
   * Restaura uma rota destacada anteriormente (quando shouldAttach retornar true)
   */
  retrieve(route: ActivatedRouteSnapshot): DetachedRouteHandle | null {
    if (!route.routeConfig || !route.routeConfig.path) return null;
    const key = this.getRouteKey(route);
    return this.handlers[key] || null;
  }

  /**
   * Remove ativamente um handle salvo, útil quando uma tab é fechada
   */
  deleteHandle(path: string): void {
    if (this.handlers[path]) {
      
      const handle: any = this.handlers[path];
      if (handle && handle.componentRef && handle.componentRef.destroy) {
          try {
             handle.componentRef.destroy();
          } catch(e) {}
      }
      delete this.handlers[path];
    }
  }
  
  /**
   * Limpa todos os handles armazenados
   */
  clearAll(): void {
      for(let key in this.handlers) {
          this.deleteHandle(key);
      }
      this.handlers = {};
  }

  private getRouteKey(route: ActivatedRouteSnapshot): string {
    // Utilizar a URL completa como chave pode ser melhor se houver parâmetros,
    // mas para esse caso vamos usar o "path" principal config
    return route.routeConfig?.path || '';
  }
}
