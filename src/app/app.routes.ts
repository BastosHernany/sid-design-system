import { Routes } from '@angular/router';
import { FullComponent } from './layouts/menus/full.component';
import { MainComponent } from './pages/main/main.component';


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
