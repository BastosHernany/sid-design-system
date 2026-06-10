import {Component, EventEmitter, HostBinding, Input, OnChanges, Output,} from '@angular/core';
import {NavItem} from './nav-item';
import {Router} from '@angular/router';
import {NavService} from '../../../../../services/nav.service';
import {animate, state, style, transition, trigger,} from '@angular/animations';
import {TranslateModule} from '@ngx-translate/core';
import {TablerIconsModule} from 'angular-tabler-icons';
import {MaterialModule} from '@app/material.module';
import {CommonModule} from '@angular/common';
import {TabService} from '@shared/components/multi-tab/services/tab.service';

@Component({
  selector: 'app-nav-item',
  imports: [TranslateModule, TablerIconsModule, MaterialModule, CommonModule],
  templateUrl: './nav-item.component.html',
  styleUrls: [],
  animations: [
    trigger('indicatorRotate', [
      state('collapsed', style({ transform: 'rotate(0deg)' })),
      state('expanded', style({ transform: 'rotate(180deg)' })),
      transition('expanded <=> collapsed', animate('225ms cubic-bezier(0.4,0.0,0.2,1)')),
    ]),
  ]
})
export class AppNavItemComponent implements OnChanges {
  @Output() toggleMobileLink: any = new EventEmitter<void>();
  @Output() notify: EventEmitter<boolean> = new EventEmitter<boolean>();

  expanded: any = false;
  disabled: any = false;
  twoLines: any = false;
  @HostBinding('attr.aria-expanded') ariaExpanded = this.expanded;
  @Input() item: NavItem | any;
  @Input() depth: any;

  constructor(
    public navService: NavService,
    public router: Router,
    private tabService: TabService
  ) {
    if (this.depth === undefined) {
      this.depth = 0;
    }
  }

  ngOnChanges() {
    console.log('🔶 NavItem carregado:', {
      displayName: this.item.displayName,
      route: this.item.route,
      navCap: this.item.navCap,
      external: this.item.external,
      twoLines: this.item.twoLines,
      disabled: this.item.disabled,
      children: this.item.children?.length || 0
    });
    const url = this.navService.currentUrl();
    if (this.item.route && url) {
      this.expanded = url.indexOf(`/${this.item.route}`) === 0;
      this.ariaExpanded = this.expanded;
    }
  }

  onItemSelected(item: NavItem) {
    console.log('🟡 Item do menu clicado:', item);
    if (!item.children || !item.children.length) {
      // Ignora links externos e desabilitados
      if (item.external || item.disabled) {
        console.log('🟡 Item externo ou desabilitado, ignorando');
        if (item.external) {
          window.open(item.route, '_blank');
        }
        return;
      }

      // Abre a rota em uma nova tab
      if (item.route) {
        console.log('🟡 Abrindo tab para rota:', item.route);
        this.tabService.openTab({
          title: item.displayName || 'Nova Tab',
          route: item.route,
          icon: this.extractIconName(item.iconName),
          closable: true
        });
      } else {
        console.warn('⚠️ Item sem rota:', item);
      }
    }
    if (item.children && item.children.length) {
      this.expanded = !this.expanded;
    }
    //scroll
    window.scroll({
      top: 0,
      left: 0,
      behavior: 'smooth',
    });
    if (!this.expanded) {
      if (window.innerWidth < 1024) {
        this.notify.emit();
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

  onSubItemSelected(item: NavItem) {
    if (!item.children || !item.children.length) {
      if (this.expanded && window.innerWidth < 1024) {
        this.notify.emit();
      }
    }
  }

  isDirectlyActive(item: NavItem): boolean {
    return !!item.route && this.router.isActive(item.route, true);
  }

  isChildActive(item: NavItem): boolean {
    if (!item.children) return false;
    return item.children.some(
      (child) => this.isDirectlyActive(child) || this.isChildActive(child)
    );
  }

}
