import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocSectionComponent } from '../../shared/doc-section.component';

interface ComponentMap {
  figma: string;
  selector: string;
  section: string;
}

@Component({
  selector: 'app-design-components-doc',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DocSectionComponent],
  templateUrl: './design-components-doc.component.html',
  styleUrl: './design-components-doc.component.scss',
})
export class DesignComponentsDocComponent {
  readonly components: ComponentMap[] = [
    { figma: 'Button / Primary', selector: 'app-button-primary', section: 'Botões → Button Primary' },
    { figma: 'Button / Secondary', selector: 'app-button-secondary', section: 'Botões → Button Secondary' },
    { figma: 'Button / Group', selector: 'app-button-group', section: 'Botões → Button Group' },
    { figma: 'Breadcrumb', selector: 'app-breadcrumb', section: 'Componentes → Breadcrumb' },
    { figma: 'Toast', selector: 'app-toast', section: 'Componentes → Toast' },
    { figma: 'Status Badge', selector: 'app-status-badge', section: 'Componentes → Status Badge' },
    { figma: 'Tree View', selector: 'app-tree-view', section: 'Componentes → Tree View' },
    { figma: 'Long Step', selector: 'app-long-step', section: 'Componentes → Long Step' },
    { figma: 'Multi Tab', selector: 'app-multi-tab-container', section: 'Componentes → Multi Tab' },
    { figma: 'Dialog / Added', selector: 'AddedDialogComponent', section: 'Componentes → Dialogs' },
    { figma: 'Dialog / Confirm Delete', selector: 'ConfirmDeleteDialogComponent', section: 'Componentes → Dialogs' },
  ];
}
