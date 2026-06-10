import { Injectable, signal } from '@angular/core';
import { CrudItem } from './crud-container.types';
import { MOCK_DATA } from './crud-container-data';

@Injectable({
  providedIn: 'root',
})
export class CrudContainerService {
  private itemList = signal<CrudItem[]>(MOCK_DATA as CrudItem[]);
  constructor() {}

  public getItemList(): CrudItem[] {
    return this.itemList();
  }

  deleteItem(id: number): void {
    this.itemList.update((items) =>
      items.filter((item) => item.id !== id)
    );
  }

  public addItem(item: CrudItem): void {
    this.itemList.update((items) => [...items, item]);
  }

  public updateItem(id: number, item: CrudItem): void {
    this.itemList.update((items) => {
      const index = items.findIndex((x) => x.id === id);
      if (index !== -1) {
        const updatedItems = [...items];
        updatedItems[index] = item;
        return updatedItems;
      }
      return items;
    });
  }
}
