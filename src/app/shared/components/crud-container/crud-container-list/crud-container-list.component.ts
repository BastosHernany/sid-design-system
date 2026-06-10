import {AfterViewInit, Component, signal, ViewChild,} from '@angular/core';
import {CrudContainerService} from '../crud-container.service';
import {CrudItem} from '../crud-container.types';
import {MatTableDataSource} from '@angular/material/table';
import {MatSort} from '@angular/material/sort';
import {MatPaginator} from '@angular/material/paginator';
import {MaterialModule} from '@app/material.module';
import {CommonModule} from '@angular/common';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {TablerIconsModule} from 'angular-tabler-icons';
import {RouterModule} from '@angular/router';
import { AppConfirmDeleteDialogComponent } from '@shared/components/dialogs/confirm-delete-dialog/confirm-delete-dialog.component';
import {MatDialog} from '@angular/material/dialog';
import {MatSnackBar} from '@angular/material/snack-bar';
import {ButtonGroupComponent} from "@shared/components/button-group/button-group.component";

@Component({
  selector: 'app-crud-container-list',
  templateUrl: './crud-container-list.component.html',
  standalone: true,
  imports: [
    MaterialModule,
    CommonModule,
    RouterModule,
    FormsModule,
    ReactiveFormsModule,
    TablerIconsModule,
    ButtonGroupComponent,
  ]
})
export class AppCrudContainerListComponent implements AfterViewInit {
  allComplete = signal<boolean>(false);
  itemList = new MatTableDataSource<CrudItem>([]);
  activeTab = signal<string>('All');
  allItems = signal<CrudItem[]>([]);
  searchQuery = signal<string>('');
  displayedColumns: string[] = [
    'chk',
    'attribute1String',
    'attribute2String',
    'attribute3Number',
    'action',
  ];

  isFullScreen = signal<boolean>(false);

  @ViewChild(MatSort) sort: MatSort = Object.create(null);
  @ViewChild(MatPaginator) paginator: MatPaginator = Object.create(null);

  isFormValid: boolean = false;
  isUOSelected: boolean = false;

  constructor(private crudContainerService: CrudContainerService, private dialog: MatDialog, private snackBar: MatSnackBar) {
  }

  ngOnInit(): void {
    this.allItems.set(this.crudContainerService.getItemList());
    this.itemList = new MatTableDataSource(this.allItems());
  }

  ngAfterViewInit(): void {
    this.itemList.paginator = this.paginator;
    this.itemList.sort = this.sort;
  }

  handleTabClick(tab: string): void {
    this.activeTab.set(tab);
    this.filterItems();
  }

  filter(filterValue: string): void {
    this.searchQuery.set(filterValue);
    this.filterItems();
  }

  filterItems(): void {
    const currentTab = this.activeTab();
    const filteredItems = this.allItems().filter((item) => {
      const matchesTab = currentTab === 'All';
      const matchesSearch =
        item.attribute1String.toLowerCase().includes(this.searchQuery().toLowerCase()) ||
        item.attribute2String.toLowerCase().includes(this.searchQuery().toLowerCase());
      return matchesTab && matchesSearch;
    });

    this.itemList.data = filteredItems;
    this.itemList.paginator?.firstPage();
    this.updateAllComplete();
  }

  updateAllComplete(): void {
    const allItems = this.itemList.data;
    this.allComplete.set(allItems.length > 0 && allItems.every((t) => t.completed));
  }

  someComplete(): boolean {
    return this.itemList.data.filter((t) => t.completed).length > 0 && !this.allComplete();
  }

  setAll(completed: boolean): void {
    this.allComplete.set(completed);
    this.itemList.data.forEach((t) => (t.completed = completed));
    this.itemList._updateChangeSubscription();
  }

  countItemsByAttribute(value: string): number {
    return this.allItems().filter((item) => item.attribute1String === value).length;
  }

  deleteCrudContainer(id: number): void {
    const dialogRef = this.dialog.open(AppConfirmDeleteDialogComponent);
    dialogRef.afterClosed().subscribe((result: any) => {
      if (result) {
        this.crudContainerService.deleteItem(id);
        this.allItems.set(this.crudContainerService.getItemList());
        this.filterItems();
        this.showSnackbar('Item excluído com sucesso!');
      }
    });
  }

  showSnackbar(message: string): void {
    this.snackBar.open(message, 'Close', {
      duration: 3000,
      horizontalPosition: 'center',
      verticalPosition: 'top',
    });
  }

  exportToExcel(): void { this.showSnackbar('Exportando para Excel...'); }
  exportToPDF(): void { this.showSnackbar('Exportando para PDF...'); }

  toggleFullscreen(): void {
    this.isFullScreen.update(v => !v);
    const elem = document.documentElement;
    if (this.isFullScreen()) {
      if (elem.requestFullscreen) elem.requestFullscreen();
    } else {
      if (document.exitFullscreen) document.exitFullscreen();
    }
  }

  onInsert(event: any) {}
  onUpdate(event: any) { if (this.isNewMode()) { this.onInsert(event); } }
  isNewMode(): boolean { return true; }
  onInactive(event: any) {}
  onActive(event: any) {}
  onDelete(event: any) {}
}
