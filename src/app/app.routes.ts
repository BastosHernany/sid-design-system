import { Routes } from '@angular/router';
import { FullComponent } from './layouts/menus/full.component';
import { DocsHomeComponent } from './docs/home/docs-home.component';

export const routes: Routes = [
  {
    path: '',
    component: FullComponent,
    children: [
      {
        path: '',
        redirectTo: 'main',
        pathMatch: 'full',
      },
      {
        path: 'main',
        component: DocsHomeComponent,
      },
      {
        path: 'developers',
        loadChildren: () => import('./docs/docs.routes').then(m => m.DOCS_DEV_ROUTES),
      },
      {
        path: 'designers',
        loadChildren: () => import('./docs/docs.routes').then(m => m.DOCS_DESIGN_ROUTES),
      },
    ],
  },
  {
    path: '**',
    redirectTo: 'main',
  },
];
