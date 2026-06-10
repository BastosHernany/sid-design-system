import { Routes } from '@angular/router';
import { AppCrudContainerListComponent } from './crud-container-list.component';

export const CrudListRoutes: Routes = [
  {
    path: '',
    children: [
      {
        path: 'list',
        component: AppCrudContainerListComponent,
        data: {
          title: 'Listagem',
        },
      }
    ],
  },
];
