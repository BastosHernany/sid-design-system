import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { DocSectionComponent } from '../../shared/doc-section.component';
import { ToastService } from '@app/shared/components/toast/toast.service';
import { ButtonPrimaryComponent } from '@app/shared/components/button-primary/button-primary.component';

@Component({
  selector: 'app-toast-doc',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DocSectionComponent, ButtonPrimaryComponent],
  templateUrl: './toast-doc.component.html',
  styleUrl: './toast-doc.component.scss',
})
export class ToastDocComponent {
  private readonly toastService = inject(ToastService);

  readonly codeTemplate = `<!-- app.component.html -->
<app-toast />`;

  readonly codeService = `import { ToastService } from '@app/shared/components/toast/toast.service';

private readonly toastService = inject(ToastService);

this.toastService.success('Salvo com sucesso!');
this.toastService.error('Erro ao salvar.');
this.toastService.warn('Atenção: campo obrigatório.');`;

  showSuccess(): void {
    this.toastService.success('Operação realizada com sucesso!');
  }

  showError(): void {
    this.toastService.error('Ocorreu um erro inesperado.');
  }

  showWarning(): void {
    this.toastService.warn('Atenção: verifique os dados informados.');
  }
}
