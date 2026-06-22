import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocSectionComponent } from '../../shared/doc-section.component';

@Component({
  selector: 'app-dialogs-doc',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DocSectionComponent],
  templateUrl: './dialogs-doc.component.html',
  styleUrl: './dialogs-doc.component.scss',
})
export class DialogsDocComponent {
  readonly codeConfirmDelete = `import { MatDialog } from '@angular/material/dialog';
import { ConfirmDeleteDialogComponent } from '@app/shared/components/confirm-delete-dialog/confirm-delete-dialog.component';

private readonly dialog = inject(MatDialog);

confirmarExclusao(): void {
  const ref = this.dialog.open(ConfirmDeleteDialogComponent);
  ref.afterClosed().subscribe(confirmado => {
    if (confirmado) this.excluir();
  });
}`;

  readonly codeAdded = `import { AddedDialogComponent } from '@app/shared/components/added-dialog/added-dialog.component';

this.dialog.open(AddedDialogComponent);`;
}
