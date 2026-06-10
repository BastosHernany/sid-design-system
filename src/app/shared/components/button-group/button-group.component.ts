import {Component, EventEmitter, Input, Output} from '@angular/core';
import {MatIconAnchor, MatIconButton} from '@angular/material/button';
import {MatIcon} from '@angular/material/icon';
import {MatMenu, MatMenuItem, MatMenuTrigger} from '@angular/material/menu';
import {MatTooltip} from '@angular/material/tooltip';
import {Router, RouterLink} from '@angular/router';
import {ActionsButtonConfig} from "./ActionsButtonConfig";

@Component({
  selector: 'app-button-group',
  standalone: true,
  imports: [
    MatIcon,
    MatIconAnchor,
    MatIconButton,
    MatMenu,
    MatMenuItem,
    MatTooltip,
    MatMenuTrigger,
    RouterLink,
  ],
  templateUrl: './button-group.component.html',
  styleUrl: './button-group.component.scss'
})
export class ButtonGroupComponent {

  @Input() actions: Partial<ActionsButtonConfig> = {};


  @Output() onInsert = new EventEmitter<void>();
  @Output() onSave = new EventEmitter<void>();
  @Output() onEdit = new EventEmitter<void>();
  @Output() onGoBack = new EventEmitter<void>();
  @Output() onUpdate = new EventEmitter<void>();
  @Output() onActive = new EventEmitter<void>();
  @Output() onInactive = new EventEmitter<void>();
  @Output() onDelete = new EventEmitter<void>();
  @Output() onPdfExport = new EventEmitter<void>();
  @Output() onExcelExport = new EventEmitter<void>();
  @Output() onExpand = new EventEmitter<void>();

  @Input() isFormValid: boolean = true;

  @Input() insertRoute: any[] | string = ['/'];
  @Input() editRoute: any[] | string = ['/'];
  @Input() backRoute: any[] | string = ['/'];

  constructor(private _router: Router) {
  }

  isNewMode(): boolean {
    return this._router.url.endsWith('/new');
  }

  private readonly defaultActions: ActionsButtonConfig = {
    insert: {show: true},
    save: {show: true},
    edit: {show: true},
    goBack: {show: true},
    update: {show: true},
    active: {show: true},
    inactive: {show: true},
    delete: {show: true},
    pdfExport: {show: true},
    excelExport: {show: true},
    expand: {show: true}
  };

  get config(): ActionsButtonConfig {
    return {
      insert: { ...this.defaultActions.insert, ...this.actions.insert },
      save: { ...this.defaultActions.save, ...this.actions.save },
      edit: { ...this.defaultActions.edit, ...this.actions.edit },
      goBack: { ...this.defaultActions.goBack, ...this.actions.goBack },
      update: { ...this.defaultActions.update, ...this.actions.update },
      active: { ...this.defaultActions.active, ...this.actions.active },
      inactive: { ...this.defaultActions.inactive, ...this.actions.inactive },
      delete: { ...this.defaultActions.delete, ...this.actions.delete },
      pdfExport: { ...this.defaultActions.pdfExport, ...this.actions.pdfExport },
      excelExport: { ...this.defaultActions.excelExport, ...this.actions.excelExport },
      expand: { ...this.defaultActions.expand, ...this.actions.expand }
    };
  }

}
