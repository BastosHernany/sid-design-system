import { Routes } from '@angular/router';
import { DocsLayoutComponent } from './layouts/docs-layout.component';

//Rotas de Desenvolvedores
import { ButtonPrimaryDocComponent } from './developers/button-primary/button-primary-doc.component';
import { ButtonSecondaryDocComponent } from './developers/button-secondary/button-secondary-doc.component';
import { BreadcrumbDocComponent } from './developers/breadcrumb/breadcrumb-doc.component';
import { ToastDocComponent } from './developers/toast/toast-doc.component';
import { StatusBadgeDocComponent } from './developers/status-badge/status-badge-doc.component';
import { TreeViewDocComponent } from './developers/tree-view/tree-view-doc.component';
import { LongStepDocComponent } from './developers/long-step/long-step-doc.component';
import { MultiTabDocComponent } from './developers/multi-tab/multi-tab-doc.component';
import { DialogsDocComponent } from './developers/dialogs/dialogs-doc.component';
import { CrudFullDocComponent } from './developers/crud-full/crud-full-doc.component';
import { CrudFormDocComponent } from './developers/crud-form/crud-form-doc.component';
import { CrudListDocComponent } from './developers/crud-list/crud-list-doc.component';
import { LayoutsDocComponent } from './developers/layouts/layouts-doc.component';
import { SchematicsDocComponent } from './developers/schematics/schematics-doc.component';
import { CoresDevComponent} from './developers/cores/cores.component';
import { TipografiaComponent } from './developers/tipografia/tipografia.component';
import { CheckboxDocComponent } from './developers/checkbox/checkbox-doc.component';
import { ToggleDocComponent } from './developers/toggle/toggle-doc.component';
import { RadioButtonDocComponent } from './developers/radio-button/radio-button-doc.component';

//Rotas de Designers
import { ColorsDocComponent } from './designers/colors/colors-doc.component';
import { TypographyDocComponent } from './designers/typography/typography-doc.component';
import { DesignComponentsDocComponent } from './designers/components/design-components-doc.component';

export const DOCS_DEV_ROUTES: Routes = [
  {
    path: '',
    component: DocsLayoutComponent,
    children: [
      { path: '', redirectTo: 'button-primary', pathMatch: 'full' },
      { path: 'button-primary', component: ButtonPrimaryDocComponent },
      { path: 'button-secondary', component: ButtonSecondaryDocComponent },
      { path: 'breadcrumb', component: BreadcrumbDocComponent },
      { path: 'toast', component: ToastDocComponent },
      { path: 'status-badge', component: StatusBadgeDocComponent },
      { path: 'tree-view', component: TreeViewDocComponent },
      { path: 'long-step', component: LongStepDocComponent },
      { path: 'multi-tab', component: MultiTabDocComponent },
      { path: 'dialogs', component: DialogsDocComponent },
      { path: 'crud-full', component: CrudFullDocComponent },
      { path: 'crud-form', component: CrudFormDocComponent },
      { path: 'crud-list', component: CrudListDocComponent },
      { path: 'layouts', component: LayoutsDocComponent },
      { path: 'instalacao', component: SchematicsDocComponent },
      { path: 'cores', component: CoresDevComponent },
      { path: 'tipografia', component: TipografiaComponent },
      { path: 'checkbox', component: CheckboxDocComponent },
      { path: 'toggle', component: ToggleDocComponent },
      { path: 'radio-button', component: RadioButtonDocComponent },
    ],
  },
];

export const DOCS_DESIGN_ROUTES: Routes = [
  {
    path: '',
    component: DocsLayoutComponent,
    children: [
      { path: '', redirectTo: 'colors', pathMatch: 'full' },
      { path: 'colors', component: ColorsDocComponent },
      { path: 'typography', component: TypographyDocComponent },
      { path: 'components', component: DesignComponentsDocComponent },
    ],
  },
];
