import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocSectionComponent } from '../../shared/doc-section.component';
import { CodeBlockComponent } from '../../shared/code-block.component';
import { CodeTabsComponent, CodeTab } from '../../shared/code-tabs.component';

@Component({
  selector: 'app-crud-full-doc',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DocSectionComponent, CodeBlockComponent, CodeTabsComponent],
  templateUrl: './crud-full-doc.component.html',
  styleUrl: './crud-full-doc.component.scss',
})
export class CrudFullDocComponent {
  readonly schematicCode = `ng generate @rodrigo3v/schematics-s1d3s:generate-crud --name=produtos`;

  readonly typesTabs: CodeTab[] = [
    {
      filename: 'produto.types.ts',
      language: 'typescript',
      code: `// Gerado pelo schematic com nomes genéricos.
// Renomeie os campos para os nomes reais do seu domínio.

export class Produto {
  constructor(
    public id: number = 0,
    public nome: string = '',         // attribute1String
    public descricao: string = '',    // attribute2String
    public preco: number = 0,         // attribute3Number
    public estoque: number = 0,       // attribute4Number
    public ativo: boolean = false,    // attribute5Boolean
    public email: string = '',        // attribute17String
    public completed: boolean = false,
    public isSelected: boolean = false,
  ) {}
}`,
    },
  ];

  readonly servicesTabs: CodeTab[] = [
    {
      filename: 'produto.service.ts',
      language: 'typescript',
      code: `import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Produto } from './produto.types';

// O schematic gera o service com dados mock (signal).
// Para produção, substitua por chamadas HTTP reais como abaixo:
@Injectable({ providedIn: 'root' })
export class ProdutoService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = '/api/produtos';

  getAll() {
    return this.http.get<Produto[]>(this.baseUrl);
  }

  getById(id: number) {
    return this.http.get<Produto>(\`\${this.baseUrl}/\${id}\`);
  }

  criar(produto: Omit<Produto, 'id'>) {
    return this.http.post<Produto>(this.baseUrl, produto);
  }

  atualizar(id: number, produto: Partial<Produto>) {
    return this.http.put<Produto>(\`\${this.baseUrl}/\${id}\`, produto);
  }

  excluir(id: number) {
    return this.http.delete(\`\${this.baseUrl}/\${id}\`);
  }
}`,
    },
  ];

  readonly routesTabs: CodeTab[] = [
    {
      filename: 'produtos.routes.ts',
      language: 'typescript',
      code: `import { Routes } from '@angular/router';

// Gerado pelo schematic. 4 rotas: list, add, view/:id, edit/:id
export const ProdutosRoutes: Routes = [
  {
    path: '',
    children: [
      {
        path: 'produtos/list',
        loadComponent: () =>
          import('./list/produto-list.component').then(m => m.ProdutoListComponent),
        data: {
          title: 'Produtos',
          urls: [{ title: 'Home', url: '/home' }, { title: 'Produtos' }],
        },
      },
      {
        path: 'produtos/add',
        loadComponent: () =>
          import('./form/produto-form.component').then(m => m.ProdutoFormComponent),
        data: {
          title: 'Novo Produto',
          urls: [{ title: 'Produtos', url: '/produtos/list' }, { title: 'Novo' }],
        },
      },
      {
        path: 'produtos/view/:id',
        loadComponent: () =>
          import('./view/produto-view.component').then(m => m.ProdutoViewComponent),
        data: {
          title: 'Detalhe do Produto',
          urls: [{ title: 'Produtos', url: '/produtos/list' }, { title: 'Detalhe' }],
        },
      },
      {
        path: 'produtos/edit/:id',
        loadComponent: () =>
          import('./form/produto-form.component').then(m => m.ProdutoFormComponent),
        data: {
          title: 'Editar Produto',
          urls: [{ title: 'Produtos', url: '/produtos/list' }, { title: 'Editar' }],
        },
      },
    ],
  },
];`,
    },
    {
      filename: 'app.routes.ts',
      language: 'typescript',
      code: `import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'apps',
    loadChildren: () =>
      import('./pages/produtos/produtos.routes').then(m => m.ProdutosRoutes),
  },
];`,
    },
  ];

  readonly listTabs: CodeTab[] = [
    {
      filename: 'produto-list.component.ts',
      language: 'typescript',
      code: `import { AfterViewInit, Component, signal, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatSort } from '@angular/material/sort';
import { MatPaginator } from '@angular/material/paginator';
import { MatDialog } from '@angular/material/dialog';
import { RouterModule } from '@angular/router';
import { MaterialModule } from '@app/material.module';
import { AppConfirmDeleteDialogComponent } from '@shared/components/dialogs/confirm-delete-dialog/confirm-delete-dialog.component';
import { ToastService } from '@app/shared/components/toast/toast.service';
import { ProdutoService } from '../produto.service';
import { Produto } from '../produto.types';

@Component({
  selector: 'app-produto-list',
  templateUrl: './produto-list.component.html',
  imports: [MaterialModule, RouterModule],
})
export class ProdutoListComponent implements AfterViewInit {
  allItems = signal<Produto[]>([]);
  itemList = new MatTableDataSource<Produto>([]);
  displayedColumns = ['nome', 'descricao', 'preco', 'estoque', 'action'];

  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(
    private service: ProdutoService,
    private dialog: MatDialog,
    private toast: ToastService,
  ) {}

  ngOnInit() {
    this.service.getAll().subscribe(data => {
      this.allItems.set(data);
      this.itemList.data = data;
    });
  }

  ngAfterViewInit() {
    this.itemList.sort = this.sort;
    this.itemList.paginator = this.paginator;
  }

  filter(query: string) {
    this.itemList.data = this.allItems().filter(p =>
      p.nome.toLowerCase().includes(query.toLowerCase()),
    );
    this.itemList.paginator?.firstPage();
  }

  excluir(id: number) {
    const ref = this.dialog.open(AppConfirmDeleteDialogComponent, {
      data: { message: 'Deseja excluir este produto permanentemente?' },
    });
    ref.afterClosed().subscribe(confirmado => {
      if (confirmado !== true) return;
      this.service.excluir(id).subscribe(() => {
        this.allItems.update(items => items.filter(p => p.id !== id));
        this.itemList.data = this.allItems();
        this.toast.success('Produto excluído com sucesso.');
      });
    });
  }
}`,
    },
    {
      filename: 'produto-list.component.html',
      language: 'html',
      code: `<mat-card>
  <mat-card-content>
    <div class="flex justify-between items-center mb-4">
      <mat-form-field appearance="outline" class="w-80">
        <mat-label>Buscar produto</mat-label>
        <input matInput (input)="filter($any($event.target).value)" placeholder="Digite o nome...">
        <mat-icon matSuffix>search</mat-icon>
      </mat-form-field>
      <a mat-raised-button color="primary" routerLink="/apps/produtos/add">
        <mat-icon>add</mat-icon> Novo Produto
      </a>
    </div>

    <table mat-table [dataSource]="itemList" matSort class="w-full">
      <ng-container matColumnDef="nome">
        <th mat-header-cell *matHeaderCellDef mat-sort-header>Nome</th>
        <td mat-cell *matCellDef="let row">{{ row.nome }}</td>
      </ng-container>

      <ng-container matColumnDef="descricao">
        <th mat-header-cell *matHeaderCellDef>Descrição</th>
        <td mat-cell *matCellDef="let row">{{ row.descricao }}</td>
      </ng-container>

      <ng-container matColumnDef="preco">
        <th mat-header-cell *matHeaderCellDef mat-sort-header>Preço</th>
        <td mat-cell *matCellDef="let row">{{ row.preco | currency:'BRL' }}</td>
      </ng-container>

      <ng-container matColumnDef="estoque">
        <th mat-header-cell *matHeaderCellDef>Estoque</th>
        <td mat-cell *matCellDef="let row">{{ row.estoque }}</td>
      </ng-container>

      <ng-container matColumnDef="action">
        <th mat-header-cell *matHeaderCellDef>Ações</th>
        <td mat-cell *matCellDef="let row">
          <a [routerLink]="['/apps/produtos/view', row.id]" mat-icon-button matTooltip="Visualizar">
            <mat-icon>visibility</mat-icon>
          </a>
          <a [routerLink]="['/apps/produtos/edit', row.id]" mat-icon-button matTooltip="Editar">
            <mat-icon>edit</mat-icon>
          </a>
          <button mat-icon-button (click)="excluir(row.id)" matTooltip="Excluir" color="warn">
            <mat-icon>delete</mat-icon>
          </button>
        </td>
      </ng-container>

      <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
      <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
    </table>

    <mat-paginator [pageSizeOptions]="[10, 25, 50]" showFirstLastButtons />
  </mat-card-content>
</mat-card>`,
    },
  ];

  readonly formTabs: CodeTab[] = [
    {
      filename: 'produto-form.component.ts',
      language: 'typescript',
      code: `import { Component, signal, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { MaterialModule } from '@app/material.module';
import { AddedDialogComponent } from '@shared/components/dialogs/added-dialog/added-dialog.component';
import { ProdutoService } from '../produto.service';

// O mesmo componente serve para CRIAR (sem :id) e EDITAR (com :id na rota).
@Component({
  selector: 'app-produto-form',
  templateUrl: './produto-form.component.html',
  imports: [MaterialModule, ReactiveFormsModule, RouterModule],
})
export class ProdutoFormComponent implements OnInit {
  form!: FormGroup;
  isEditMode = signal(false);
  itemId = signal<number | null>(null);

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private service: ProdutoService,
    private dialog: MatDialog,
  ) {}

  ngOnInit() {
    this.form = this.fb.group({
      nome:      ['', Validators.required],
      descricao: [''],
      preco:     [0, [Validators.required, Validators.min(0)]],
      estoque:   [0],
      email:     ['', Validators.email],
    });

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode.set(true);
      this.itemId.set(+id);
      // Carrega dados existentes para edição
      this.service.getById(+id).subscribe(p => this.form.patchValue(p));
    }
  }

  salvar() {
    if (this.form.invalid) return;
    const dados = this.form.value;

    const obs = this.isEditMode()
      ? this.service.atualizar(this.itemId()!, dados)
      : this.service.criar(dados);

    obs.subscribe(() => {
      this.dialog.open(AddedDialogComponent, {
        data: {
          message: this.isEditMode()
            ? 'Produto atualizado com sucesso!'
            : 'Produto cadastrado com sucesso!',
        },
      });
      this.router.navigate(['/apps/produtos/list']);
    });
  }
}`,
    },
    {
      filename: 'produto-form.component.html',
      language: 'html',
      code: `<mat-card>
  <mat-card-header>
    <mat-card-title>{{ isEditMode() ? 'Editar Produto' : 'Novo Produto' }}</mat-card-title>
  </mat-card-header>
  <mat-card-content>
    <form [formGroup]="form" (ngSubmit)="salvar()" class="flex flex-col gap-4 mt-4">
      <mat-form-field appearance="outline">
        <mat-label>Nome *</mat-label>
        <input matInput formControlName="nome">
        @if (form.get('nome')?.hasError('required') && form.get('nome')?.touched) {
          <mat-error>Nome é obrigatório</mat-error>
        }
      </mat-form-field>

      <mat-form-field appearance="outline">
        <mat-label>Descrição</mat-label>
        <textarea matInput formControlName="descricao" rows="3"></textarea>
      </mat-form-field>

      <div class="flex gap-4">
        <mat-form-field appearance="outline" class="flex-1">
          <mat-label>Preço *</mat-label>
          <input matInput type="number" formControlName="preco" min="0">
          @if (form.get('preco')?.hasError('min')) {
            <mat-error>Preço não pode ser negativo</mat-error>
          }
        </mat-form-field>

        <mat-form-field appearance="outline" class="flex-1">
          <mat-label>Estoque</mat-label>
          <input matInput type="number" formControlName="estoque" min="0">
        </mat-form-field>
      </div>

      <mat-form-field appearance="outline">
        <mat-label>E-mail de contato</mat-label>
        <input matInput type="email" formControlName="email">
        @if (form.get('email')?.hasError('email')) {
          <mat-error>E-mail inválido</mat-error>
        }
      </mat-form-field>

      <div class="flex gap-3 justify-end">
        <a mat-button routerLink="/apps/produtos/list">Cancelar</a>
        <button mat-raised-button color="primary" type="submit" [disabled]="form.invalid">
          {{ isEditMode() ? 'Atualizar' : 'Salvar' }}
        </button>
      </div>
    </form>
  </mat-card-content>
</mat-card>`,
    },
  ];

  readonly viewTabs: CodeTab[] = [
    {
      filename: 'produto-view.component.ts',
      language: 'typescript',
      code: `import { Component, signal, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { MaterialModule } from '@app/material.module';
import { ProdutoService } from '../produto.service';
import { Produto } from '../produto.types';

@Component({
  selector: 'app-produto-view',
  templateUrl: './produto-view.component.html',
  imports: [MaterialModule, RouterModule],
})
export class ProdutoViewComponent implements OnInit {
  produto = signal<Produto | null>(null);

  constructor(private route: ActivatedRoute, private service: ProdutoService) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.service.getById(+id).subscribe(p => this.produto.set(p));
    }
  }
}`,
    },
    {
      filename: 'produto-view.component.html',
      language: 'html',
      code: `@if (produto(); as p) {
  <mat-card>
    <mat-card-header>
      <mat-card-title>{{ p.nome }}</mat-card-title>
      <mat-card-subtitle>ID: {{ p.id }}</mat-card-subtitle>
    </mat-card-header>
    <mat-card-content class="space-y-3 mt-4">
      <div class="grid grid-cols-2 gap-4 text-sm">
        <div>
          <span class="text-slate-500 block">Descrição</span>
          <span>{{ p.descricao || '—' }}</span>
        </div>
        <div>
          <span class="text-slate-500 block">Preço</span>
          <span>{{ p.preco | currency:'BRL' }}</span>
        </div>
        <div>
          <span class="text-slate-500 block">Estoque</span>
          <span>{{ p.estoque }}</span>
        </div>
        <div>
          <span class="text-slate-500 block">E-mail</span>
          <span>{{ p.email || '—' }}</span>
        </div>
      </div>
    </mat-card-content>
    <mat-card-actions align="end">
      <a mat-button routerLink="/apps/produtos/list">Voltar</a>
      <a mat-raised-button color="primary" [routerLink]="['/apps/produtos/edit', p.id]">
        Editar
      </a>
    </mat-card-actions>
  </mat-card>
}`,
    },
  ];
}
