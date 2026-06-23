import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ButtonPrimaryComponent } from '@app/shared/components/button-primary/button-primary.component';
import { DocSectionComponent } from '../../shared/doc-section.component';
import { CodeBlockComponent } from '../../shared/code-block.component';
import { CodeTabsComponent, CodeTab } from '../../shared/code-tabs.component';

@Component({
  selector: 'app-button-primary-doc',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ButtonPrimaryComponent, DocSectionComponent, CodeBlockComponent, CodeTabsComponent],
  templateUrl: './button-primary-doc.component.html',
  styleUrl: './button-primary-doc.component.scss',
})
export class ButtonPrimaryDocComponent {
  readonly importCode = `import { ButtonPrimaryComponent } from '@app/shared/components/button-primary/button-primary.component';`;

  readonly stepUseTabs: CodeTab[] = [
    {
      filename: 'minha-pagina.component.ts',
      language: 'typescript',
      code: `import { Component } from '@angular/core';
import { ButtonPrimaryComponent } from '@app/shared/components/button-primary/button-primary.component';

@Component({
  selector: 'app-minha-pagina',
  imports: [ButtonPrimaryComponent],
  templateUrl: './minha-pagina.component.html',
})
export class MinhaPaginaComponent {
  salvar(): void {
    // lógica de salvar
  }
}`,
    },
    {
      filename: 'minha-pagina.component.html',
      language: 'html',
      code: `<!-- Ação simples com callback -->
<app-button-primary label="Salvar" (onClick)="salvar()" />

<!-- Com ícone Material à esquerda -->
<app-button-primary label="Salvar" [showIcon]="true" nameIcon="save" (onClick)="salvar()" />

<!-- Navegação via routerLink (sem callback) -->
<app-button-primary label="Ir para lista" [routerLink]="['/usuarios']" />`,
    },
  ];

  readonly exampleTabs: CodeTab[] = [
    {
      filename: 'usuario-form.component.ts',
      language: 'typescript',
      code: `import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { ButtonPrimaryComponent } from '@app/shared/components/button-primary/button-primary.component';
import { ButtonSecondaryComponent } from '@app/shared/components/button-secondary/button-secondary.component';

@Component({
  selector: 'app-usuario-form',
  imports: [ButtonPrimaryComponent, ButtonSecondaryComponent],
  templateUrl: './usuario-form.component.html',
})
export class UsuarioFormComponent {
  private readonly router = inject(Router);

  salvar(): void {
    // envia os dados para a API e navega para a lista
    this.router.navigate(['/usuarios']);
  }
}`,
    },
    {
      filename: 'usuario-form.component.html',
      language: 'html',
      code: `<form class="space-y-4">
  <!-- campos do formulário -->

  <!-- Rodapé com as ações: Primary à direita, Secondary à esquerda -->
  <div class="flex justify-end gap-3 pt-4 border-t">
    <app-button-secondary label="Cancelar" [routerLink]="['/usuarios']" />
    <app-button-primary label="Salvar" [showIcon]="true" nameIcon="save" (onClick)="salvar()" />
  </div>
</form>`,
    },
  ];
}
