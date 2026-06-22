import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterModule } from '@angular/router';
import { TablerIconsModule } from 'angular-tabler-icons';

export interface BreadcrumbItem {
  label: string;
  link?: string;
}

@Component({
  selector: 'app-breadcrumb',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterModule, TablerIconsModule],
  templateUrl: './breadcrumb.component.html',
})
export class AppBreadcrumbComponent {
  items = input<BreadcrumbItem[]>([]);
}
