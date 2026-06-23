import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocSectionComponent } from '../../shared/doc-section.component';
import { CodeBlockComponent } from '../../shared/code-block.component';
import { CodeTabsComponent, CodeTab } from '../../shared/code-tabs.component';

@Component({
  selector: 'app-crud-list-doc',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DocSectionComponent, CodeBlockComponent, CodeTabsComponent],
  templateUrl: './crud-list-doc.component.html',
  styleUrl: './crud-list-doc.component.scss',
})
export class CrudListDocComponent {
  readonly schematicCode = `ng generate @rodrigo3v/schematics-s1d3s:generate-crud-list --name=relatorios`;

  readonly typesTabs: CodeTab[] = [
    {
      filename: 'relatorio.types.ts',
      language: 'typescript',
      code: `// Gerado pelo schematic. Renomeie os campos genéricos para seu domínio.

export class Relatorio {
  constructor(
    public id: number = 0,
    public titulo: string = '',        // attribute1String
    public responsavel: string = '',   // attribute2String
    public totalItens: number = 0,     // attribute3Number
    public periodo: string = '',       // attribute10String
    public completed: boolean = false,
    public isSelected: boolean = false,
  ) {}
}`,
    },
  ];

  readonly serviceTabs: CodeTab[] = [
    {
      filename: 'relatorio.service.ts',
      language: 'typescript',
      code: `import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Relatorio } from './relatorio.types';

@Injectable({ providedIn: 'root' })
export class RelatorioService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = '/api/relatorios';

  // List-only: apenas leitura e exclusão (sem criar/editar nesta tela)
  getAll() {
    return this.http.get<Relatorio[]>(this.baseUrl);
  }

  excluir(id: number) {
    return this.http.delete(\`\${this.baseUrl}/\${id}\`);
  }
}`,
    },
  ];

  readonly routesTabs: CodeTab[] = [
    {
      filename: 'relatorios.routes.ts',
      language: 'typescript',
      code: `import { Routes } from '@angular/router';

// Gerado pelo schematic: apenas 1 rota (list)
export const RelatoriosRoutes: Routes = [
  {
    path: '',
    children: [
      {
        path: 'relatorios/list',
        loadComponent: () =>
          import('./list/relatorio-list.component').then(m => m.RelatorioListComponent),
        data: {
          title: 'Relatórios',
          urls: [{ title: 'Home', url: '/home' }, { title: 'Relatórios' }],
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
      import('./pages/relatorios/relatorios.routes').then(m => m.RelatoriosRoutes),
  },
];`,
    },
  ];

  readonly listTabs: CodeTab[] = [
    {
      filename: 'relatorio-list.component.ts',
      language: 'typescript',
      code: `import { AfterViewInit, Component, signal, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatSort } from '@angular/material/sort';
import { MatPaginator } from '@angular/material/paginator';
import { MatDialog } from '@angular/material/dialog';
import { MaterialModule } from '@app/material.module';
import { AppConfirmDeleteDialogComponent } from '@shared/components/dialogs/confirm-delete-dialog/confirm-delete-dialog.component';
import { ToastService } from '@app/shared/components/toast/toast.service';
import { RelatorioService } from '../relatorio.service';
import { Relatorio } from '../relatorio.types';

@Component({
  selector: 'app-relatorio-list',
  templateUrl: './relatorio-list.component.html',
  imports: [MaterialModule],
})
export class RelatorioListComponent implements AfterViewInit {
  allItems = signal<Relatorio[]>([]);
  itemList = new MatTableDataSource<Relatorio>([]);
  displayedColumns = ['titulo', 'responsavel', 'totalItens', 'periodo', 'action'];

  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(
    private service: RelatorioService,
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
    this.itemList.data = this.allItems().filter(r =>
      r.titulo.toLowerCase().includes(query.toLowerCase()) ||
      r.responsavel.toLowerCase().includes(query.toLowerCase()),
    );
    this.itemList.paginator?.firstPage();
  }

  excluir(id: number) {
    const ref = this.dialog.open(AppConfirmDeleteDialogComponent, {
      data: { message: 'Deseja excluir este relatório?' },
    });
    ref.afterClosed().subscribe(confirmado => {
      if (confirmado !== true) return;
      this.service.excluir(id).subscribe(() => {
        this.allItems.update(items => items.filter(r => r.id !== id));
        this.itemList.data = this.allItems();
        this.toast.success('Relatório excluído com sucesso.');
      });
    });
  }
}`,
    },
    {
      filename: 'relatorio-list.component.html',
      language: 'html',
      code: `<mat-card>
  <mat-card-content>
    <mat-form-field appearance="outline" class="w-80 mb-4">
      <mat-label>Buscar relatório</mat-label>
      <input matInput (input)="filter($any($event.target).value)" placeholder="Título ou responsável...">
      <mat-icon matSuffix>search</mat-icon>
    </mat-form-field>

    <table mat-table [dataSource]="itemList" matSort class="w-full">
      <ng-container matColumnDef="titulo">
        <th mat-header-cell *matHeaderCellDef mat-sort-header>Título</th>
        <td mat-cell *matCellDef="let row">{{ row.titulo }}</td>
      </ng-container>

      <ng-container matColumnDef="responsavel">
        <th mat-header-cell *matHeaderCellDef mat-sort-header>Responsável</th>
        <td mat-cell *matCellDef="let row">{{ row.responsavel }}</td>
      </ng-container>

      <ng-container matColumnDef="totalItens">
        <th mat-header-cell *matHeaderCellDef>Total de Itens</th>
        <td mat-cell *matCellDef="let row">{{ row.totalItens }}</td>
      </ng-container>

      <ng-container matColumnDef="periodo">
        <th mat-header-cell *matHeaderCellDef>Período</th>
        <td mat-cell *matCellDef="let row">{{ row.periodo }}</td>
      </ng-container>

      <ng-container matColumnDef="action">
        <th mat-header-cell *matHeaderCellDef>Ações</th>
        <td mat-cell *matCellDef="let row">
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
}
