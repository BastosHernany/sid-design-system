import { Routes } from '@angular/router';
import { AppAddCrudContainerComponent } from './crud-container-form.component';

export const CrudFormRoutes: Routes = [
  {
    path: '',
    children: [
      {
        path: 'add',
        component: AppAddCrudContainerComponent,
        data: {
          title: 'Adicionar',
        },
      },
      {
        path: 'edit/:id',
        component: AppAddCrudContainerComponent,
        data: {
          title: 'Editar',
        },
      }
    ],
  },
];
