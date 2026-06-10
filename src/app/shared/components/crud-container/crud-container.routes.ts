import { Routes } from '@angular/router';

import { AppCrudContainerListComponent } from './crud-container-list/crud-container-list.component';
import { AppAddCrudContainerComponent } from './crud-container-form/crud-container-form.component';
import { AppCrudContainerViewComponent } from './crud-container-view/crud-container-view.component';


export const AppsRoutes: Routes = [
  {
    path: '',
    children: [
      {
        path: 'register/list',
        component: AppCrudContainerListComponent,
        data: {
          title: 'Register',
          urls: [
            { title: 'Home', url: '/dashboards/dashboard1' },
            { title: 'Register' },
          ],
        },
      },
      {
        path: 'register/add-register',
        component: AppAddCrudContainerComponent,
        data: {
          title: 'Add Register',
          urls: [
            { title: 'Home', url: '/dashboards/dashboard1' },
            { title: 'Add Register' },
          ],
        },
      },
      {
        path: 'register/view-register/:id',
        component: AppCrudContainerViewComponent,
        data: {
          title: 'View Register',
          urls: [
            { title: 'Home', url: '/dashboards/dashboard1' },
            { title: 'View Register' },
          ],
        },
      },
      {
        path: 'register/edit-register/:id',
        component: AppAddCrudContainerComponent,
        data: {
          title: 'Edit Register',
          urls: [
            { title: 'Home', url: '/dashboards/dashboard1' },
            { title: 'Edit Register' },
          ],
        },
      }
    ],
  },
];
