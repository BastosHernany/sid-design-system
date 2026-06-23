import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ButtonSecondaryComponent } from '@app/shared/components/button-secondary/button-secondary.component';
import { DocSectionComponent } from '../../shared/doc-section.component';
import { CodeBlockComponent } from '../../shared/code-block.component';
import { CodeTabsComponent, CodeTab } from '../../shared/code-tabs.component';

@Component({
  selector: 'app-button-secondary-doc',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ButtonSecondaryComponent, DocSectionComponent, CodeBlockComponent, CodeTabsComponent],
  templateUrl: './button-secondary-doc.component.html',
  styleUrl: './button-secondary-doc.component.scss',
})
export class ButtonSecondaryDocComponent {
  readonly importCode = `import { ButtonSecondaryComponent } from '@app/shared/components/button-secondary/button-secondary.component';`;

  readonly stepUseTabs: CodeTab[] = [
    {
      filename: 'minha-pagina.component.ts',
      language: 'typescript',
      code: `import { Component } from '@angular/core';
import { ButtonSecondaryComponent } from '@app/shared/components/button-secondary/button-secondary.component';

@Component({
  selector: 'app-minha-pagina',
  imports: [ButtonSecondaryComponent],
  templateUrl: './minha-pagina.component.html',
})
export class MinhaPaginaComponent {
  cancelar(): void {
    // lógica de cancelamento ou navegação
  }
}`,
    },
    {
      filename: 'minha-pagina.component.html',
      language: 'html',
      code: `<!-- Ação simples com callback -->
<app-button-secondary label="Cancelar" (onClick)="cancelar()" />

<!-- Com ícone Material à esquerda -->
<app-button-secondary label="Voltar" [showIcon]="true" nameIcon="arrow_back" (onClick)="cancelar()" />

<!-- Navegação via routerLink (sem callback) -->
<app-button-secondary label="Voltar para lista" [routerLink]="['/usuarios']" />`,
    },
  ];

  readonly exampleTabs: CodeTab[] = [
    {
      filename: 'produto-form.component.ts',
      language: 'typescript',
      code: `import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { ButtonPrimaryComponent } from '@app/shared/components/button-primary/button-primary.component';
import { ButtonSecondaryComponent } from '@app/shared/components/button-secondary/button-secondary.component';

@Component({
  selector: 'app-produto-form',
  imports: [ButtonPrimaryComponent, ButtonSecondaryComponent],
  templateUrl: './produto-form.component.html',
})
export class ProdutoFormComponent {
  private readonly router = inject(Router);

  salvar(): void {
    // envia os dados para a API
    this.router.navigate(['/produtos']);
  }

  cancelar(): void {
    this.router.navigate(['/produtos']);
  }
}`,
    },
    {
      filename: 'produto-form.component.html',
      language: 'html',
      code: `<form class="space-y-4">
  <!-- campos do formulário -->

  <!-- Rodapé: Secondary (Cancelar) à esquerda, Primary (Salvar) à direita -->
  <div class="flex justify-end gap-3 pt-4 border-t">
    <app-button-secondary label="Cancelar" [showIcon]="true" nameIcon="close" (onClick)="cancelar()" />
    <app-button-primary label="Salvar" [showIcon]="true" nameIcon="save" (onClick)="salvar()" />
  </div>
</form>`,
    },
  ];
}
