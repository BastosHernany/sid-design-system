import {Component, inject, Injectable } from '@angular/core';
import {RouterOutlet} from '@angular/router';
import { ToastComponent } from './shared/components/toast/toast.component';
import {TreeNode} from './shared/components/tree-view';
import { MatIconRegistry } from '@angular/material/icon';
import { DomSanitizer } from '@angular/platform-browser';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ToastComponent],
  standalone: true,
  templateUrl: './app.component.html'
})
export class AppComponent {
  title = 'Template S1D3s';

  treeData: TreeNode[] = [
    {
      id: 204000000,
      label: 'Diretoria de Pessoal',
      children: [
        {
          id: 2024041000,
          label: 'Departamento Tecnico',
          children: [
            {
              id: 2024041001,
              label: 'Divisao Tecnica',
            },
            {
              id: 2024041002,
              label: 'Outra Divisao (Irmao)',
            }
          ]
        },
        {
          id: 2024042000,
          label: 'Outro Departamento (Irmao)',
          children: []
        }
      ]
    }
  ];

  onTreeSelectionChange(selectedIds: (string | number)[]) {
    console.log('AppComponent - Unidades Selecionadas:', selectedIds);
  }

  constructor(private _iconsService: IconsService) {}
}

@Injectable({ providedIn: 'root' })
export class IconsService {
  /**
   * Constructor
   */
  constructor() {
    const domSanitizer = inject(DomSanitizer);
    const matIconRegistry = inject(MatIconRegistry);

    // Register icon sets
    matIconRegistry.addSvgIconSet(
      domSanitizer.bypassSecurityTrustResourceUrl(
        'icons/material-twotone.svg'
      )
    );
    matIconRegistry.addSvgIconSetInNamespace(
      'mat_outline',
      domSanitizer.bypassSecurityTrustResourceUrl(
        'icons/material-outline.svg'
      )
    );
    matIconRegistry.addSvgIconSetInNamespace(
      'mat_solid',
      domSanitizer.bypassSecurityTrustResourceUrl(
        'icons/material-solid.svg'
      )
    );
    matIconRegistry.addSvgIconSetInNamespace(
      'feather',
      domSanitizer.bypassSecurityTrustResourceUrl('icons/feather.svg')
    );
    matIconRegistry.addSvgIconSetInNamespace(
      'heroicons_outline',
      domSanitizer.bypassSecurityTrustResourceUrl(
        'icons/heroicons-outline.svg'
      )
    );
    matIconRegistry.addSvgIconSetInNamespace(
      'heroicons_solid',
      domSanitizer.bypassSecurityTrustResourceUrl(
        'icons/heroicons-solid.svg'
      )
    );
    matIconRegistry.addSvgIconSetInNamespace(
      'heroicons_mini',
      domSanitizer.bypassSecurityTrustResourceUrl(
        'icons/heroicons-mini.svg'
      )
    );
  }
}
