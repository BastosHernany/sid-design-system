import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatTabsModule } from '@angular/material/tabs';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatMenuModule } from '@angular/material/menu';
import { Subject, takeUntil } from 'rxjs';

import { TabService } from './services/tab.service';
import { Tab } from './models/tab.model';

@Component({
  selector: 'app-multi-tab-container',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatTabsModule,
    MatIconModule,
    MatButtonModule,
    MatTooltipModule,
    MatMenuModule
  ],
  templateUrl: './multi-tab-container.component.html',
  styleUrls: ['./multi-tab-container.component.scss']
})
export class MultiTabContainerComponent implements OnInit, OnDestroy {
  tabs: Tab[] = [];
  selectedIndex = 0;
  private destroy$ = new Subject<void>();

  constructor(public tabService: TabService) {}

  ngOnInit(): void {
    console.log('🟢 MultiTabContainer inicializado');

    // Abre automaticamente a aba padrão se não há tabs abertas
    if (this.tabService.getAllTabs().length === 0) {
      this.tabService.openTab({
        title: 'Minhas Solicitações',
        route: '/main',
        icon: 'folder',
        closable: true,
      });
    }

    // Inscreve-se nas mudanças de estado das tabs
    this.tabService.tabState$
      .pipe(takeUntil(this.destroy$))
      .subscribe(state => {
        console.log('🟢 MultiTabContainer recebeu novo estado:', state);
        this.tabs = state.tabs;
        console.log('🟢 Tabs atualizadas no componente:', this.tabs);
        // Atualiza o índice selecionado
        if (state.activeTabId) {
          const index = state.tabs.findIndex(t => t.id === state.activeTabId);
          if (index !== -1) {
            this.selectedIndex = index;
            console.log('🟢 Índice selecionado:', this.selectedIndex);
          }
        }
      });

  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  /**
   * Chamado quando o usuário seleciona uma tab
   */
  onTabChange(index: number): void {
    const tab = this.tabs[index];
    if (tab) {
      this.tabService.setActiveTab(tab.id);
    }
  }

  /**
   * Fecha uma tab
   */
  onCloseTab(event: Event, tabId: string, index: number): void {
    event.stopPropagation();
    this.tabService.closeTab(tabId);
  }

  /**
   * Fecha todas as tabs
   */
  closeAllTabs(): void {
    this.tabService.closeAllTabs();
  }

  /**
   * Fecha todas as tabs exceto a especificada
   */
  closeOtherTabs(tabId: string): void {
    this.tabService.closeOtherTabs(tabId);
  }

  /**
   * TrackBy function para otimizar renderização
   */
  trackByTabId(index: number, tab: Tab): string {
    return tab.id;
  }
}
