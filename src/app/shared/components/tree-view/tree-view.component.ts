import {
  Component,
  Input,
  Output,
  EventEmitter,
  OnInit,
  OnChanges,
  SimpleChanges,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  ViewChild
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatTree, MatTreeModule } from '@angular/material/tree';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { TreeNode } from './models/tree-node.model';

@Component({
  selector: 'app-tree-view',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatTreeModule,
    MatIconModule,
    MatButtonModule,
    MatCheckboxModule
  ],
  templateUrl: './tree-view.component.html',
  styleUrls: ['./tree-view.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TreeViewComponent implements OnInit, OnChanges {
  @Input() data: TreeNode[] = [];
  @Input() showCheckboxes: boolean = true;
  @Input() cascadeSelection: boolean = false;
  @Input() preSelectedIds: (string | number)[] = [];
  
  @Output() selectionChange = new EventEmitter<(string | number)[]>();

  @ViewChild('tree') tree!: MatTree<TreeNode>;

  private parentMap = new Map<TreeNode, TreeNode | null>();

  constructor(private cdr: ChangeDetectorRef) {}

  childrenAccessor = (node: TreeNode) => node.children ?? [];
  hasChild = (_: number, node: TreeNode) => !!node.children && node.children.length > 0;

  ngOnInit(): void {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['data'] && changes['data'].currentValue) {
      this.buildParentMap();
      this.applyPreSelection();
      this.cdr.detectChanges();
    }
  }

  private buildParentMap(): void {
    this.parentMap.clear();
    const mapChildren = (node: TreeNode, parent: TreeNode | null) => {
      this.parentMap.set(node, parent);
      if (node.children) {
        node.children.forEach(child => mapChildren(child, node));
      }
    };
    this.data.forEach(node => mapChildren(node, null));
  }

  private applyPreSelection(): void {
    const preSelectedSet = new Set(this.preSelectedIds);

    const checkNode = (node: TreeNode) => {
      if (preSelectedSet.has(node.id)) {
        node.isSelected = true;
      } else {
        node.isSelected = false;
      }
      if (node.children) {
        node.children.forEach(checkNode);
      }
    };
    this.data.forEach(checkNode);

    if (this.cascadeSelection) {
      const updateParents = (node: TreeNode) => {
        if (node.children) {
          node.children.forEach(updateParents);
          this.updateParentIndeterminateState(node);
        }
      };
      this.data.forEach(updateParents);
    }
  }

  onToggleSelection(node: TreeNode): void {
    node.isSelected = !node.isSelected;

    if (this.cascadeSelection) {
      this.updateChildrenState(node, !!node.isSelected);
      this.updateParentsState(node);
    }

    this.emitSelection();
  }

  private updateChildrenState(node: TreeNode, isSelected: boolean): void {
    if (node.children) {
      node.children.forEach(child => {
        child.isSelected = isSelected;
        this.updateChildrenState(child, isSelected);
      });
    }
  }

  private updateParentsState(node: TreeNode): void {
    const parent = this.parentMap.get(node);
    if (!parent) return;

    this.updateParentIndeterminateState(parent);
    this.updateParentsState(parent);
  }

  private updateParentIndeterminateState(node: TreeNode): void {
    if (!node.children) return;
    const selectedChildren = node.children.filter(c => c.isSelected).length;
    const totalChildren = node.children.length;

    if (selectedChildren === totalChildren && totalChildren > 0) {
      node.isSelected = true;
    } else {
      node.isSelected = false; 
    }
  }

  isIndeterminate(node: TreeNode): boolean {
    if (!this.cascadeSelection || !node.children) return false;
    const hasSelectedChildren = node.children.some(c => c.isSelected || this.isIndeterminate(c));
    const allSelected = node.children.every(c => c.isSelected);
    return hasSelectedChildren && !allSelected;
  }

  private emitSelection(): void {
    const selectedIds: (string | number)[] = [];
    const traverse = (node: TreeNode) => {
      if (node.isSelected) {
        selectedIds.push(node.id);
      }
      if (node.children) {
        node.children.forEach(traverse);
      }
    };
    this.data.forEach(traverse);
    this.selectionChange.emit(selectedIds);
  }
}
