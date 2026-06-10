import { Component, Inject, Optional } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';

@Component({
    selector: 'app-added-dialog',
    templateUrl: './added-dialog.component.html',
    standalone: true,
    imports: [MatDialogModule, MatButtonModule]
})
export class AddedDialogComponent {
  constructor(@Optional() @Inject(MAT_DIALOG_DATA) public data: any) {}
}
