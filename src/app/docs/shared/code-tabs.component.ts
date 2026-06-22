import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { Clipboard } from '@angular/cdk/clipboard';
import { Highlight } from 'ngx-highlightjs';

export interface CodeTab {
  filename: string;
  code: string;
  language?: string;
}

@Component({
  selector: 'app-code-tabs',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Highlight],
  template: `
    <div class="w-full font-mono text-sm">
      <div class="flex items-center justify-between bg-[#1e2433] border-b border-slate-700/60 pr-2">
        <div class="flex items-end overflow-x-auto">
          @for (tab of tabs(); track tab.filename; let i = $index) {
            <button
              type="button"
              (click)="activeTab.set(i)"
              [class]="tabClass(i)"
            >
              {{ tab.filename }}
            </button>
          }
        </div>
        <button
          type="button"
          (click)="copy()"
          class="shrink-0 text-xs text-slate-400 hover:text-white transition-colors px-2.5 py-1 rounded bg-slate-700/50 hover:bg-slate-600/80 ml-2"
        >
          {{ copied() ? '✓ Copiado' : 'Copiar' }}
        </button>
      </div>
      <div class="overflow-x-auto">
        <pre class="m-0 p-5 text-sm leading-relaxed"><code [highlight]="currentCode()" [language]="currentLanguage()"></code></pre>
      </div>
    </div>
  `,
})
export class CodeTabsComponent {
  private readonly clipboard = inject(Clipboard);

  tabs = input<CodeTab[]>([]);
  activeTab = signal(0);
  protected copied = signal(false);

  protected currentCode = computed(() => this.tabs()[this.activeTab()]?.code ?? '');
  protected currentLanguage = computed(() => this.tabs()[this.activeTab()]?.language ?? 'typescript');

  protected tabClass(index: number): string {
    const base = 'px-4 py-2.5 text-xs transition-colors whitespace-nowrap border-b-2';
    return index === this.activeTab()
      ? `${base} text-white border-blue-400 bg-[#0d1117]`
      : `${base} text-slate-400 hover:text-slate-200 border-transparent hover:bg-slate-700/30`;
  }

  protected copy(): void {
    this.clipboard.copy(this.currentCode());
    this.copied.set(true);
    setTimeout(() => this.copied.set(false), 2000);
  }
}
