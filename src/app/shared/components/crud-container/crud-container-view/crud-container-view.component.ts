import { Component, signal, OnInit } from '@angular/core';
import { CrudContainerService } from '../crud-container.service';
import { CrudItem } from '../crud-container.types';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { MaterialModule } from '@app/material.module';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TablerIconsModule } from 'angular-tabler-icons';
import {ButtonGroupComponent} from "@shared/components/button-group/button-group.component";

@Component({
  selector: 'app-crud-container-view',
  templateUrl: './crud-container-view.component.html',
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
export class AppCrudContainerViewComponent implements OnInit {
  id = signal<number>(0);
  itemDetail = signal<CrudItem | null>(null);

  constructor(
    private activatedRouter: ActivatedRoute,
    private crudContainerService: CrudContainerService
  ) {}

  ngOnInit(): void {
    const routeId = this.activatedRouter.snapshot.paramMap.get('id');
    if (routeId) {
      this.id.set(+routeId);
      this.loadItemDetail();
    }
  }

  private loadItemDetail(): void {
    const itemId = this.id();
    const item = this.crudContainerService.getItemList().find((x) => x.id === itemId);
    this.itemDetail.set(item || null);
  }
}
