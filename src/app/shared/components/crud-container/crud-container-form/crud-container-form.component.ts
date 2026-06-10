import {Component, signal} from '@angular/core';
import {FormsModule, ReactiveFormsModule, UntypedFormBuilder, UntypedFormGroup, Validators,} from '@angular/forms';
import {CrudItem} from '../crud-container.types';
import {CrudContainerService} from '../crud-container.service';
import {Router, RouterModule} from '@angular/router';
import {MatDialog} from '@angular/material/dialog';
import {AddedDialogComponent} from '@shared/components/dialogs/added-dialog/added-dialog.component';
import {MaterialModule} from '@app/material.module';
import {CommonModule} from '@angular/common';
import {TablerIconsModule} from 'angular-tabler-icons';
import {MatSnackBar} from '@angular/material/snack-bar';
import {FullScreenLayoutComponent} from "@layouts/content-layouts/full-screen/full-screen-layout.component";
import {ButtonGroupComponent} from "@shared/components/button-group/button-group.component";

@Component({
  selector: 'app-crud-container-form',
  templateUrl: './crud-container-form.component.html',
  standalone: true,
  imports: [
    MaterialModule,
    CommonModule,
    RouterModule,
    FormsModule,
    ReactiveFormsModule,
    TablerIconsModule,
    FullScreenLayoutComponent,
    ButtonGroupComponent
  ]
})
export class AppAddCrudContainerComponent {
  addForm: UntypedFormGroup;
  items = signal<CrudItem[]>([]);

  showAlert: boolean = false;
  showInactiveButton: boolean = true;
  showActiveButton: boolean = true;
  isFormValid: boolean = false;
  isUOSelected: boolean = false;
  backRoute: any[] = ['/apps/register/list'];

  constructor(
    private fb: UntypedFormBuilder,
    private crudContainerService: CrudContainerService,
    private router: Router,
    public dialog: MatDialog,
    private snackBar: MatSnackBar,
  ) {
    this.items.set(this.crudContainerService.getItemList());

    this.addForm = this.fb.group({
      attribute1String: ['', Validators.required],
      attribute2String: [''],
      attribute3Number: [0],
      attribute4Number: [0],
      attribute10String: [''],
      attribute11String: [''],
      attribute16String: [''],
      attribute17String: ['', [Validators.email]],
      subAttribute1String: [''],
      subAttribute2String: [''],
      subAttribute3String: [''],
      subAttribute4String: [''],
      subAttribute5String: [''],
      subAttribute6String: [''],
      subAttribute7String: [''],
      observacoes: [''],
    });
  }

  saveDetail(event: Event): void {
    event.preventDefault();
    if (this.addForm.invalid) {
      this.showSnackbar('Por favor, preencha todos os campos obrigatórios.');
      return;
    }

    const formValue = this.addForm.value;
    const maxId = this.items().length > 0
      ? Math.max(...this.items().map(u => u.id))
      : 0;

    const newItem: CrudItem = {
      id: maxId + 1,
      attribute1String: formValue.attribute1String,
      attribute2String: formValue.attribute2String,
      attribute3Number: formValue.attribute3Number,
      attribute4Number: formValue.attribute4Number,
      attribute5Boolean: false,
      attribute6Boolean: false,
      attribute7ArrayString: [],
      attribute8ArrayString: [],
      attribute9Object: { subAttribute1String: '', subAttribute2String: '', subAttribute3Number: 0, subAttribute4Boolean: false },
      attribute10String: formValue.attribute10String,
      attribute11String: formValue.attribute11String,
      attribute12Number: 0,
      attribute13Object: {
        subAttribute1String: formValue.subAttribute1String,
        subAttribute2String: formValue.subAttribute2String,
        subAttribute3String: formValue.subAttribute3String,
        subAttribute4String: formValue.subAttribute4String,
        subAttribute5String: formValue.subAttribute5String,
        subAttribute6String: formValue.subAttribute6String,
        subAttribute7String: formValue.subAttribute7String,
      },
      attribute14String: '',
      attribute15String: '',
      attribute16String: formValue.attribute16String,
      attribute17String: formValue.attribute17String,
      attribute18Number: 0,
      attribute19Number: 0,
      completed: false,
      isSelected: false
    };

    this.dialog.open(AddedDialogComponent);
    this.crudContainerService.addItem(newItem);
    this.router.navigate(['/apps/register/list']);
    this.showSnackbar('Item cadastrado com sucesso!');
  }

  showSnackbar(message: string): void {
    this.snackBar.open(message, 'Close', {
      duration: 3000,
      horizontalPosition: 'center',
      verticalPosition: 'top',
    });
  }

  onInsert(event: any) {}
  onUpdate(event: any) { if (this.isNewMode()) { this.onInsert(event); } }
  isNewMode(): boolean { return true; }
  onInactive(event: any) {}
  onActive(event: any) {}
  onDelete(event: any) {}
}
