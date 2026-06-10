  import { NavItem } from '../../vertical/sidebar/nav-item/nav-item';

export const navItems: NavItem[] = [
  {
    navCap: 'Home',
  },
  {
    displayName: 'Página Principal',
    iconName: 'solar:home-smile-bold-duotone',
    route: '/main',
  },
  {
    displayName: 'Teste',
    iconName: 'hugeicons:node-add',
    route: '/list',
  },
  {
    navCap: 'Other',
  },
  {
    displayName: 'Inativar OPM',
    iconName: 'hugeicons:node-remove',
    route: '/apps/register/list',
    // disabled: true,
  },
  {
    displayName: 'Relatórios',
    iconName: 'solar:layers-linear',
    route: '/menu-level',
    children: [
      {
        displayName: 'Pendência de Inatividade',
        iconName: 'tabler:point',
        route: '/menu-1'
      },

      {
        displayName: 'Inativas',
        iconName: 'tabler:point',
        route: '/menu-2',
      },
    ],
  },
];
