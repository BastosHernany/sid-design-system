import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Tab, TabState } from '../models/tab.model';
import { Router, RouteReuseStrategy } from '@angular/router';
import { CustomRouteReuseStrategy } from './custom-route-reuse-strategy';

@Injectable({
  providedIn: 'root'
})
export class TabService {
  private readonly MAX_TABS = 20;
  private tabStateSubject = new BehaviorSubject<TabState>({
    tabs: [],
    activeTabId: null
  });

  public tabState$: Observable<TabState> = this.tabStateSubject.asObservable();

  constructor(private router: Router, private routeReuseStrategy: RouteReuseStrategy) {
    // Restaurar estado do localStorage se existir
    // DESABILITADO TEMPORARIAMENTE PARA TESTES
    // this.loadStateFromStorage();
  }

  /**
   * Abre uma nova tab ou ativa uma existente
   */
  openTab(tab: Omit<Tab, 'id' | 'active'>): void {
    console.log('🔵 TabService.openTab chamado:', tab);
    const currentState = this.tabStateSubject.value;
    console.log('🔵 Estado atual:', currentState);

    // Verifica se a tab já existe (pela rota)
    const existingTab = currentState.tabs.find(t => t.route === tab.route);

    if (existingTab) {
      console.log('✅ Tab já existe, ativando:', existingTab);
      // Se já existe, apenas ativa
      this.setActiveTab(existingTab.id);
      this.router.navigate([existingTab.route]);
      return;
    }

    // Verifica limite de tabs
    if (currentState.tabs.length >= this.MAX_TABS) {
      console.warn(`Limite de ${this.MAX_TABS} tabs atingido`);
      return;
    }

    // Cria nova tab
    const newTab: Tab = {
      id: this.generateTabId(),
      title: tab.title,
      route: tab.route,
      active: true,
      closable: tab.closable !== false, // default true
      icon: tab.icon,
      data: tab.data
    };

    console.log('✨ Nova tab criada:', newTab);

    // Desativa todas as outras tabs
    const updatedTabs: Tab[] = currentState.tabs.map(t => ({ ...t, active: false }));
    updatedTabs.push(newTab);

    console.log('📋 Tabs atualizadas:', updatedTabs);

    this.updateState({
      tabs: updatedTabs,
      activeTabId: newTab.id
    });

    // Navega para a rota
    this.router.navigate([newTab.route]);
  }

  /**
   * Fecha uma tab
   */
  closeTab(tabId: string): void {
    const currentState = this.tabStateSubject.value;
    const tabIndex = currentState.tabs.findIndex(t => t.id === tabId);

    if (tabIndex === -1) return;

    const closingTab = currentState.tabs[tabIndex];
    if (closingTab && closingTab.route) {
      if (this.routeReuseStrategy instanceof CustomRouteReuseStrategy) {
        (this.routeReuseStrategy as CustomRouteReuseStrategy).deleteHandle(closingTab.route);
      }
    }
    const updatedTabs = currentState.tabs.filter(t => t.id !== tabId);

    let newActiveTabId = currentState.activeTabId;

    // Se a tab fechada era a ativa, ativa outra
    if (closingTab.active && updatedTabs.length > 0) {
      // Ativa a próxima tab, ou a anterior se for a última
      const newActiveIndex = tabIndex >= updatedTabs.length ? updatedTabs.length - 1 : tabIndex;
      updatedTabs[newActiveIndex].active = true;
      newActiveTabId = updatedTabs[newActiveIndex].id;
      this.router.navigate([updatedTabs[newActiveIndex].route]);
    } else if (updatedTabs.length === 0) {
      newActiveTabId = null;
    }

    this.updateState({
      tabs: updatedTabs,
      activeTabId: newActiveTabId
    });
  }

  /**
   * Define a tab ativa
   */
  setActiveTab(tabId: string): void {
    const currentState = this.tabStateSubject.value;
    const tab = currentState.tabs.find(t => t.id === tabId);

    if (!tab) return;

    const updatedTabs = currentState.tabs.map(t => ({
      ...t,
      active: t.id === tabId
    }));

    this.updateState({
      tabs: updatedTabs,
      activeTabId: tabId
    });

    // Navega para a rota da tab
    this.router.navigate([tab.route]);
  }

  /**
   * Reordena as tabs (drag and drop)
   */
  reorderTabs(fromIndex: number, toIndex: number): void {
    const currentState = this.tabStateSubject.value;
    const updatedTabs = [...currentState.tabs];
    const [movedTab] = updatedTabs.splice(fromIndex, 1);
    updatedTabs.splice(toIndex, 0, movedTab);

    this.updateState({
      ...currentState,
      tabs: updatedTabs
    });
  }

  /**
   * Fecha todas as tabs
   */
  closeAllTabs(): void {
    if (this.routeReuseStrategy instanceof CustomRouteReuseStrategy) {
      (this.routeReuseStrategy as CustomRouteReuseStrategy).clearAll();
    }
    this.updateState({
      tabs: [],
      activeTabId: null
    });
  }

  /**
   * Fecha todas as tabs exceto a especificada
   */
  closeOtherTabs(tabId: string): void {
    const currentState = this.tabStateSubject.value;
    const tab = currentState.tabs.find(t => t.id === tabId);

    if (!tab) return;
    
    if (this.routeReuseStrategy instanceof CustomRouteReuseStrategy) {
      const tabsToClose = currentState.tabs.filter(t => t.id !== tabId);
      tabsToClose.forEach(t => {
        if(t.route) (this.routeReuseStrategy as CustomRouteReuseStrategy).deleteHandle(t.route);
      });
    }

    this.updateState({
      tabs: [{ ...tab, active: true }],
      activeTabId: tabId
    });

    this.router.navigate([tab.route]);
  }

  /**
   * Obtém a tab ativa
   */
  getActiveTab(): Tab | null {
    const state = this.tabStateSubject.value;
    return state.tabs.find(t => t.id === state.activeTabId) || null;
  }

  /**
   * Obtém todas as tabs
   */
  getAllTabs(): Tab[] {
    return this.tabStateSubject.value.tabs;
  }

  // Métodos privados

  private generateTabId(): string {
    return `tab_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  private updateState(newState: TabState): void {
    this.tabStateSubject.next(newState);
    this.saveStateToStorage(newState);
  }

  private saveStateToStorage(state: TabState): void {
    try {
      localStorage.setItem('tabManagerState', JSON.stringify(state));
    } catch (error) {
      console.error('Erro ao salvar estado das tabs:', error);
    }
  }

  private loadStateFromStorage(): void {
    try {
      const savedState = localStorage.getItem('tabManagerState');
      if (savedState) {
        const state = JSON.parse(savedState);
        // Marca todas como inativas ao carregar
        state.tabs = state.tabs.map((t: Tab) => ({ ...t, active: false }));
        state.activeTabId = null;
        this.tabStateSubject.next(state);
      }
    } catch (error) {
      console.error('Erro ao carregar estado das tabs:', error);
    }
  }
}
