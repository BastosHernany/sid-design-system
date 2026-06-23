import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocSectionComponent } from '../../shared/doc-section.component';
import { CodeBlockComponent } from '../../shared/code-block.component';
import { CodeTabsComponent, CodeTab } from '../../shared/code-tabs.component';

@Component({
  selector: 'app-multi-tab-doc',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DocSectionComponent, CodeBlockComponent, CodeTabsComponent],
  templateUrl: './multi-tab-doc.component.html',
  styleUrl: './multi-tab-doc.component.scss',
})
export class MultiTabDocComponent {
  readonly stepConfigCode = `import { RouteReuseStrategy } from '@angular/router';
import { CustomRouteReuseStrategy } from '@app/shared/components/multi-tab/services/custom-route-reuse-strategy';

// Em app.config.ts, dentro de providers:
{ provide: RouteReuseStrategy, useClass: CustomRouteReuseStrategy }`;

  readonly stepLayoutTabs: CodeTab[] = [
    {
      filename: 'full.component.html',
      language: 'html',
      code: `<!-- Substitua o <router-outlet> padrão pelo MultiTabContainerComponent -->
<!-- Ele renderiza as abas Material e um router-outlet interno -->

<app-sidebar />
<app-header />

<app-multi-tab-container />`,
    },
    {
      filename: 'full.component.ts',
      language: 'typescript',
      code: `import { Component } from '@angular/core';
import { MultiTabContainerComponent } from '@app/shared/components/multi-tab/multi-tab-container.component';

@Component({
  selector: 'app-full',
  imports: [MultiTabContainerComponent],
  templateUrl: './full.component.html',
})
export class FullComponent {}`,
    },
  ];

  readonly stepOpenTabTabs: CodeTab[] = [
    {
      filename: 'sidebar.component.ts',
      language: 'typescript',
      code: `import { Component, inject } from '@angular/core';
import { TabService } from '@app/shared/components/multi-tab/services/tab.service';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
})
export class SidebarComponent {
  private readonly tabService = inject(TabService);

  // Abre uma aba (ou ativa se já existir com essa rota)
  abrirAba(titulo: string, rota: string, icone: string): void {
    this.tabService.openTab({
      title: titulo,
      route: rota,
      icon:  icone,
      closable: true,
    });
  }
}`,
    },
    {
      filename: 'sidebar.component.html',
      language: 'html',
      code: `<nav>
  <button (click)="abrirAba('Usuários',  '/usuarios',  'people')">
    Usuários
  </button>
  <button (click)="abrirAba('Produtos',  '/produtos',  'inventory')">
    Produtos
  </button>
  <button (click)="abrirAba('Relatórios','/relatorios', 'bar_chart')">
    Relatórios
  </button>
</nav>`,
    },
  ];

  readonly exampleFullTabs: CodeTab[] = [
    {
      filename: 'app.config.ts',
      language: 'typescript',
      code: `import { ApplicationConfig } from '@angular/core';
import { RouteReuseStrategy, provideRouter } from '@angular/router';
import { CustomRouteReuseStrategy } from '@app/shared/components/multi-tab/services/custom-route-reuse-strategy';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    // 1. Registre o CustomRouteReuseStrategy ANTES de provideRouter
    { provide: RouteReuseStrategy, useClass: CustomRouteReuseStrategy },
    provideRouter(routes),
    // ... outros providers
  ],
};`,
    },
    {
      filename: 'app.routes.ts',
      language: 'typescript',
      code: `import { Routes } from '@angular/router';
import { FullComponent } from './layouts/full/full.component';
import { UsuariosComponent } from './pages/usuarios/usuarios.component';

export const routes: Routes = [
  {
    path: '',
    component: FullComponent,   // layout com MultiTabContainerComponent
    children: [
      // Cada rota filha será aberta em uma nova aba
      { path: 'usuarios',   component: UsuariosComponent   },
      { path: 'produtos',   loadComponent: () => import('./pages/produtos/produtos.component').then(m => m.ProdutosComponent) },
    ],
  },
];`,
    },
  ];

  readonly advancedTabServiceCode = `import { inject } from '@angular/core';
import { TabService } from '@app/shared/components/multi-tab/services/tab.service';

const tabService = inject(TabService);

// Fechar uma aba específica pelo id
tabService.closeTab('tab_id_aqui');

// Fechar todas as abas exceto a ativa
tabService.closeOtherTabs(tabService.getActiveTab()?.id ?? '');

// Fechar todas as abas
tabService.closeAllTabs();

// Ler o estado reativo das abas (Observable)
tabService.tabState$.subscribe(({ tabs, activeTabId }) => {
  console.log('Abas abertas:', tabs.length);
  console.log('Aba ativa:', activeTabId);
});`;
}
