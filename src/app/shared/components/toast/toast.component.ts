import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TablerIconsModule } from 'angular-tabler-icons';
import { ToastService } from './toast.service';

@Component({
  selector: 'app-toast',
  imports: [TablerIconsModule],
  templateUrl: 'toast.component.html',
  styleUrl: 'toast.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ToastComponent {
  readonly toastService = inject(ToastService);
}
