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
        redirectTo: 'main',
        pathMatch: 'full',
      },
      {
        path: 'main',
        component: MainComponent,
      },
    ],
  },
  {
    path: '**',
    redirectTo: 'main',
  },
];
