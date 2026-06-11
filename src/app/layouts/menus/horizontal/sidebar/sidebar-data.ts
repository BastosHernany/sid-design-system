import { NavItem } from '../../vertical/sidebar/nav-item/nav-item';

export const navItems: NavItem[] = [
  {
    navCap: 'Home',
  },
  {
    displayName: 'Minhas Solicitações',
    iconName: 'solar:add-folder-bold',
    route: '/main',
  },
  {
    displayName: 'Pendentes P-1',
    iconName: 'solar:clock-circle-bold',
    route: '/apps/register/pendentes',
  },
  {
    navCap: 'Other',
  },
  {
    displayName: 'Em Homologação',
    iconName: 'solar:checklist-minimalistic-bold',
    route: '/apps/register/homologacao',
  },
  {
    displayName: 'Publicados',
    iconName: 'solar:archive-bold',
    route: '/apps/register/publicados',
  },
  {
    displayName: 'Relatórios',
    iconName: 'solar:bill-list-bold',
    route: '/apps/register/relatorios',
  },


  /*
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
  */
];
