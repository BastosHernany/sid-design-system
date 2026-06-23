import { ChangeDetectionStrategy, Component } from '@angular/core';
import { AppBreadcrumbComponent, BreadcrumbItem } from '@app/shared/components/breadcrumb/breadcrumb.component';
import { DocSectionComponent } from '../../shared/doc-section.component';
import { CodeBlockComponent } from '../../shared/code-block.component';
import { CodeTabsComponent, CodeTab } from '../../shared/code-tabs.component';

@Component({
  selector: 'app-breadcrumb-doc',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AppBreadcrumbComponent, DocSectionComponent, CodeBlockComponent, CodeTabsComponent],
  templateUrl: './breadcrumb-doc.component.html',
  styleUrl: './breadcrumb-doc.component.scss',
})
export class BreadcrumbDocComponent {
  readonly previewItems: BreadcrumbItem[] = [
    { label: 'Início',   link: '/'               },
    { label: 'Usuários', link: '/usuarios'        },
    { label: 'Lista',    link: '/usuarios/lista'  },
    { label: 'Detalhes'                           },
  ];

  readonly importCode = `import { AppBreadcrumbComponent, BreadcrumbItem } from '@app/shared/components/breadcrumb/breadcrumb.component';`;

  readonly stepUseTabs: CodeTab[] = [
    {
      filename: 'usuario-detalhe.component.ts',
      language: 'typescript',
      code: `import { Component } from '@angular/core';
import { AppBreadcrumbComponent, BreadcrumbItem } from '@app/shared/components/breadcrumb/breadcrumb.component';

@Component({
  selector: 'app-usuario-detalhe',
  imports: [AppBreadcrumbComponent],
  templateUrl: './usuario-detalhe.component.html',
})
export class UsuarioDetalheComponent {
  // O último item NÃO tem "link" — representa a página atual
  readonly breadcrumb: BreadcrumbItem[] = [
    { label: 'Início',   link: '/'        },
    { label: 'Usuários', link: '/usuarios'},
    { label: 'Detalhes'                   },
  ];
}`,
    },
    {
      filename: 'usuario-detalhe.component.html',
      language: 'html',
      code: `<!-- Coloque o breadcrumb no topo da página, antes do conteúdo principal -->
<app-breadcrumb [items]="breadcrumb" />

<main class="p-6">
  <h1 class="text-2xl font-bold">Detalhes do Usuário</h1>
  <!-- conteúdo da página -->
</main>`,
    },
  ];

  readonly exampleFullTabs: CodeTab[] = [
    {
      filename: 'produto-form.component.ts',
      language: 'typescript',
      code: `import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AppBreadcrumbComponent, BreadcrumbItem } from '@app/shared/components/breadcrumb/breadcrumb.component';

@Component({
  selector: 'app-produto-form',
  imports: [AppBreadcrumbComponent],
  templateUrl: './produto-form.component.html',
})
export class ProdutoFormComponent {
  private readonly route = inject(ActivatedRoute);

  // Breadcrumb dinâmico: último nível muda entre "Novo" e "Editar"
  get breadcrumb(): BreadcrumbItem[] {
    const isEdit = !!this.route.snapshot.params['id'];
    return [
      { label: 'Início',   link: '/'         },
      { label: 'Produtos', link: '/produtos'  },
      { label: isEdit ? 'Editar Produto' : 'Novo Produto' },
    ];
  }
}`,
    },
    {
      filename: 'produto-form.component.html',
      language: 'html',
      code: `<app-breadcrumb [items]="breadcrumb" />

<form class="p-6 space-y-4">
  <!-- campos do formulário -->
</form>`,
    },
  ];
}
