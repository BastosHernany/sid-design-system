import {
  Component,
  OnInit,
  Input,
} from '@angular/core';
import { Router } from '@angular/router';
import { NavService } from '../../../../../services/nav.service';
import { TablerIconsModule } from 'angular-tabler-icons';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { TabService } from '../../../../../shared/components/multi-tab/services/tab.service';

@Component({
    selector: 'app-horizontal-nav-item',
    imports: [TablerIconsModule, CommonModule, MatIconModule],
    templateUrl: './nav-item.component.html'
})
export class AppHorizontalNavItemComponent implements OnInit {
  @Input() depth: any;
  @Input() item: any;

  constructor(public navService: NavService, public router: Router, private tabService: TabService) {
    if (this.depth === undefined) {
      this.depth = 0;
    }
  }

  ngOnInit() { }
  onItemSelected(item: any) {
    if (!item.children || !item.children.length) {
      if (item.external || item.disabled) {
        if (item.external) {
          window.open(item.route, '_blank');
        }
        return;
      }

      if (item.route) {
        this.tabService.openTab({
          title: item.displayName || 'Nova Tab',
          route: item.route,
          icon: this.extractIconName(item.iconName),
          closable: true
        });
      }
    }
  }

  // Extrai nome do ícone (remove prefixos como 'solar:', 'hugeicons:', etc)
  private extractIconName(iconName?: string): string {
    if (!iconName) return 'insert_drive_file';

    // Mapeia ícones personalizados para Material Icons
    const iconMap: {[key: string]: string} = {
      'solar:home-smile-bold-duotone': 'home',
      'hugeicons:node-add': 'business',
      'solar:lock-keyhole-unlocked-outline': 'lock_open',
      'solar:shield-user-line-duotone': 'person_add',
      'solar:align-horizontal-center-line-duotone': 'menu',
      'solar:bookmark-circle-line-duotone': 'bookmark',
      'solar:branching-paths-up-line-duotone': 'share',
      'solar:add-square-line-duotone': 'add_box',
      'solar:link-round-angle-bold-duotone': 'link',
    };

    return iconMap[iconName] || 'insert_drive_file';
  }
}
