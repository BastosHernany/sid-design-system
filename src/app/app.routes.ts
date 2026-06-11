import { Routes } from '@angular/router';
import { FullComponent } from './layouts/menus/full.component';
import { MainComponent } from './pages/main/main.component';
import { NovaSolicitacaoComponent } from './components/nova-solicitacao/nova-solicitacao.component';


export const routes: Routes = [
  {
    path: '',
    component: FullComponent,
    children: [
      {
        path: '',
        redirectTo: '/main',
        pathMatch: 'full',
      },
      {
        path: 'solicitacoes/nova-solicitacao',
        component: NovaSolicitacaoComponent,
        data: {
          title: 'Nova Solicitação',
        },
      },
      {
        path: 'main',
        component: MainComponent,
        data: {
          title: 'Página Principal',
          urls: [
            { title: 'Princ', url: '/' },
            { title: 'Página Principal' },
          ],
        },
      },
      {
        path: 'apps/register/pendentes',
        component: MainComponent,
        data: {
          title: 'Pendentes P-1',
          status: 'pendentes',
        },
      },
      {
        path: 'apps/register/homologacao',
        component: MainComponent,
        data: {
          title: 'Em Homologação',
          status: 'homologacao',
        },
      },
      {
        path: 'apps/register/publicados',
        component: MainComponent,
        data: {
          title: 'Publicados',
          status: 'publicados',
        },
      },
      {
        path: 'apps/register/relatorios',
        component: MainComponent,
        data: {
          title: 'Relatórios',
          status: 'relatorios',
        },
      },
      {
        path: 'apps',
        loadChildren: () =>
          import('@shared/components/crud-container/crud-container.routes').then((m) => m.AppsRoutes),
      },
    ],
  },
  {
    path: '**',
    redirectTo: 'main',
  },
];
