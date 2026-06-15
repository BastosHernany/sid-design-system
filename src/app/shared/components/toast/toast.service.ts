import { Injectable, signal } from '@angular/core';

export type ToastType = 'error' | 'warn' | 'success';

export interface Toast {
  id: number;
  type: ToastType;
  message: string;
  leaving?: boolean;
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  private counter = 0;
  readonly toasts = signal<Toast[]>([]);

  error(message: string): void { this.add('error', message); }
  warn(message: string): void { this.add('warn', message); }
  success(message: string): void { this.add('success', message); }

  dismiss(id: number): void {
    this.toasts.update(list =>
      list.map(t => t.id === id ? { ...t, leaving: true } : t)
    );
    setTimeout(() => this.remove(id), 200);
  }

  private remove(id: number): void {
    this.toasts.update(list => list.filter(t => t.id !== id));
  }

  private add(type: ToastType, message: string): void {
    const id = ++this.counter;
    this.toasts.update(list => [...list, { id, type, message }]);
    setTimeout(() => this.dismiss(id), 5000);
  }
}
