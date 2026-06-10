import {Routes} from '@angular/router';
import {MainComponent} from './main/main.component';

export const PagesRoutes: Routes = [
  {
    path: '',
    component: MainComponent,
    data: {
      title: 'Página Principal',
      urls: [
        { title: 'Home', url: '/' },
        { title: 'Página Principal' },
      ],
    },
  },
  // {
  //   path: 'cadastro-unidade',
  //   component: CadastroUnidadeComponent,
  //   data: {
  //     title: 'Cadastro de Unidade Organizacional',
  //     urls: [
  //       { title: 'Home', url: '/' },
  //       { title: 'Cadastro de Unidade Organizacional' },
  //     ],
  //   },
  // },
  // {
  //   path: 'layouts-demo',
  //   component: LayoutsDemoComponent,
  //   data: {
  //     title: 'Layout Demo',
  //     urls: [
  //       { title: 'Demo', url: '/' },
  //       { title: 'Demo Layout' },
  //     ],
  //   },
  // },
];
