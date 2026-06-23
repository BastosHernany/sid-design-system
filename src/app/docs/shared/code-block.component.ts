import { ChangeDetectionStrategy, Component, inject, input, signal } from '@angular/core';
import { Clipboard } from '@angular/cdk/clipboard';
import { Highlight } from 'ngx-highlightjs';

@Component({
  selector: 'app-code-block',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Highlight],
  template: `
    <div class="w-full font-mono text-sm">
      <div class="flex items-center justify-between bg-[#1e2433] border-b border-slate-700/60 pr-2">
        <div class="flex items-end">
          @if (filename()) {
            <span class="px-4 py-2.5 text-xs text-white border-b-2 border-blue-400 bg-[#0d1117] whitespace-nowrap">
              {{ filename() }}
            </span>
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
        <pre class="m-0 p-5 text-sm leading-relaxed"><code [highlight]="code()" [language]="language()"></code></pre>
      </div>
    </div>
  `,
})
export class CodeBlockComponent {
  private readonly clipboard = inject(Clipboard);

  filename = input('');
  code = input('');
  language = input('typescript');

  protected copied = signal(false);

  protected copy(): void {
    this.clipboard.copy(this.code());
    this.copied.set(true);
    setTimeout(() => this.copied.set(false), 2000);
  }
}
