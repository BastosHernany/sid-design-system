import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, map } from 'rxjs/operators';

interface NavGroup {
  label: string;
  items: NavItem[];
}

interface NavItem {
  label: string;
  path: string;
}

const DEV_NAV: NavGroup[] = [
    {
    label: 'Começando',
    items: [
      { label: 'Instalação', path: 'instalacao' },
      //{ label: 'Cores', path: 'cores' },
      { label: 'Tipografia', path: 'tipografia' },
    ],
  },
  {
    label: 'Botões',
    items: [
      { label: 'Button Primary', path: 'button-primary' },
      { label: 'Button Secondary', path: 'button-secondary' },
    ],
  },
  {
    label: 'Componentes',
    items: [
      { label: 'Breadcrumb', path: 'breadcrumb' },
      { label: 'Toast', path: 'toast' },
      { label: 'Status Badge', path: 'status-badge' },
      { label: 'Tree View', path: 'tree-view' },
      { label: 'Long Step', path: 'long-step' },
      { label: 'Multi Tab', path: 'multi-tab' },
      { label: 'Checkbox', path: 'checkbox' },
      { label: 'Toggle', path: 'toggle' },
      { label: 'Radio Button', path: 'radio-button' },
    ],
  },
  {
    label: 'CRUD',
    items: [
      { label: 'CRUD Completo', path: 'crud-full' },
      { label: 'Form Only', path: 'crud-form' },
      { label: 'List Only', path: 'crud-list' },
    ],
  },
  {
    label: 'Estrutura',
    items: [
      { label: 'Layouts', path: 'layouts' },
      { label: 'Schematics', path: 'schematics' },
    ],
  },
];

const DESIGN_NAV: NavGroup[] = [
  {
    label: 'Fundamentos',
    items: [
      { label: 'Cores', path: 'colors' },
      { label: 'Tipografia', path: 'typography' },
    ],
  },
  {
    label: 'Componentes',
    items: [
      { label: 'Visão Geral', path: 'components' },
    ],
  },
];

@Component({
  selector: 'app-docs-sidebar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './docs-sidebar.component.html',
  styleUrl: './docs-sidebar.component.scss',
})
export class DocsSidebarComponent {
  private readonly router = inject(Router);

  private readonly url = toSignal(
    this.router.events.pipe(
      filter(e => e instanceof NavigationEnd),
      map(e => (e as NavigationEnd).urlAfterRedirects),
    ),
    { initialValue: this.router.url },
  );

  readonly section = computed<'developers' | 'designers'>(() =>
    this.url().startsWith('/designers') ? 'designers' : 'developers',
  );

  readonly navGroups = computed<NavGroup[]>(() =>
    this.section() === 'developers' ? DEV_NAV : DESIGN_NAV,
  );
}
