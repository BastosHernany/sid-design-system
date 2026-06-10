# Content Layouts

Sistema profissional de layouts reutilizáveis para páginas S1D3s.

## Índice

- [Visão Geral](#visão-geral)
- [Layouts Disponíveis](#layouts-disponíveis)
- [Como Usar](#como-usar)
- [Exemplos Práticos](#exemplos-práticos)
- [Customização](#customização)

---

## Visão Geral

Este sistema fornece **5 layouts prontos** que podem ser usados em qualquer página do projeto:

1. **Two Columns** - Duas colunas (50/50)
2. **Two Rows** - Duas linhas (Superior/Inferior)
3. **Sidebar Content** - Sidebar lateral + Conteúdo (30/70)
4. **Grid Layout** - Grid responsivo (2, 3 ou 4 colunas)
5. **Three Columns** - Três colunas iguais

**Todos os layouts são:**
- Standalone components
- Responsivos
- Compatíveis com dark mode
- Estilizados com Tailwind + Material Design

---

## Layouts Disponíveis

### Two Columns Layout

**Uso ideal:** Formulários lado a lado, comparações, conteúdo dividido

```typescript
import { TwoColumnsLayoutComponent } from '@layouts/content-layouts';

@Component({
  imports: [TwoColumnsLayoutComponent],
  template: `
    <app-two-columns-layout>
      <div left-column>
        <h3>Conteúdo Esquerda</h3>
      </div>
      <div right-column>
        <h3>Conteúdo Direita</h3>
      </div>
    </app-two-columns-layout>
  `
})
```

**Responsividade:** Em mobile vira 1 coluna

---

### Two Rows Layout

**Uso ideal:** Filtros/resumo no topo + conteúdo principal embaixo

```typescript
import { TwoRowsLayoutComponent } from '@layouts/content-layouts';

@Component({
  imports: [TwoRowsLayoutComponent],
  template: `
    <app-two-rows-layout>
      <div top-row>
        <h3>Filtros / Estatísticas</h3>
      </div>
      <div bottom-row>
        <h3>Tabela de Dados</h3>
      </div>
    </app-two-rows-layout>
  `
})
```

---

### Siderbar Content Layout

**Uso ideal:** Páginas com menu lateral, filtros laterais

```typescript
import { SidebarContentLayoutComponent } from '@layouts/content-layouts';

@Component({
  imports: [SidebarContentLayoutComponent],
  template: `
    <app-sidebar-content-layout [sidebarPosition]="'left'">
      <div sidebar>
        <nav>...</nav>
      </div>
      <div content>
        <h1>Conteúdo Principal</h1>
      </div>
    </app-sidebar-content-layout>
  `
})
```

**Input:**
- `sidebarPosition`: `'left'` | `'right'` (padrão: `'left'`)

---

### Grid Layout

**Uso ideal:** Cards, galeria de imagens, dashboards

```typescript
import { GridLayoutComponent } from '@layouts/content-layouts';

@Component({
  imports: [GridLayoutComponent],
  template: `
    <app-grid-layout [columns]="3">
      <div>Card 1</div>
      <div>Card 2</div>
      <div>Card 3</div>
      <div>Card 4</div>
    </app-grid-layout>
  `
})
```

**Input:**
- `columns`: `2` | `3` | `4` (padrão: `3`)

**Responsividade automática:**
- Mobile: 1 coluna
- Tablet: 2 colunas
- Desktop: 2/3/4 colunas (conforme definido)

---

### 5️⃣ Three Columns Layout

**Uso ideal:** Dashboards com 3 seções, comparações triplas

```typescript
import { ThreeColumnsLayoutComponent } from '@layouts/content-layouts';

@Component({
  imports: [ThreeColumnsLayoutComponent],
  template: `
    <app-three-columns-layout>
      <div left-column>Esquerda</div>
      <div center-column>Centro</div>
      <div right-column>Direita</div>
    </app-three-columns-layout>
  `
})
```

---

## 🚀 Como Usar

### Método 1: Import Individual

```typescript
import { Component } from '@angular/core';
import { TwoColumnsLayoutComponent } from '@layouts/content-layouts';

@Component({
  selector: 'app-minha-pagina',
  standalone: true,
  imports: [TwoColumnsLayoutComponent],
  template: `
    <app-two-columns-layout>
      <div left-column>...</div>
      <div right-column>...</div>
    </app-two-columns-layout>
  `
})
export class MinhaPaginaComponent {}
```

### Método 2: Import de Múltiplos

```typescript
import {
  TwoColumnsLayoutComponent,
  GridLayoutComponent,
  SidebarContentLayoutComponent
} from '@layouts/content-layouts';

@Component({
  imports: [
    TwoColumnsLayoutComponent,
    GridLayoutComponent,
    SidebarContentLayoutComponent
  ],
  // ...
})
```

### Método 3: Import via Barrel (todos de uma vez)

```typescript
import { CONTENT_LAYOUTS } from '@layouts/content-layouts';

@Component({
  imports: [...CONTENT_LAYOUTS],
  // ...
})
```

---

## 💡 Exemplos Práticos

### Exemplo 1: Página de Cadastro (Two Columns)

```typescript
@Component({
  template: `
    <app-two-columns-layout>
      <div left-column>
        <h2>Dados Pessoais</h2>
        <form>
          <mat-form-field>
            <input matInput placeholder="Nome">
          </mat-form-field>
        </form>
      </div>
      <div right-column>
        <h2>Endereço</h2>
        <form>
          <mat-form-field>
            <input matInput placeholder="Rua">
          </mat-form-field>
        </form>
      </div>
    </app-two-columns-layout>
  `
})
```

### Exemplo 2: Dashboard (Grid + Two Rows)

```typescript
@Component({
  template: `
    <app-two-rows-layout>
      <div top-row>
        <app-grid-layout [columns]="4">
          <mat-card>Métrica 1</mat-card>
          <mat-card>Métrica 2</mat-card>
          <mat-card>Métrica 3</mat-card>
          <mat-card>Métrica 4</mat-card>
        </app-grid-layout>
      </div>
      <div bottom-row>
        <h2>Relatório Detalhado</h2>
        <table mat-table>...</table>
      </div>
    </app-two-rows-layout>
  `
})
```

---

## 🎨 Customização

### Alterar Cores

Todos os layouts usam classes Tailwind e variáveis CSS do Material:

```scss
// No seu componente
:host ::ng-deep .left-column {
  background-color: var(--mat-sys-primary-fixed-dim);
}
```

### Alterar Espaçamento

```typescript
@Component({
  template: `
    <app-two-columns-layout>
      <div left-column class="p-12"><!-- 12 = 3rem --></div>
      <div right-column class="p-12"></div>
    </app-two-columns-layout>
  `
})
```

### Remover Shadow/Border

```typescript
@Component({
  styles: [`
    :host ::ng-deep .left-column,
    :host ::ng-deep .right-column {
      box-shadow: none;
      border: 1px solid var(--mat-sys-outline-variant);
    }
  `]
})
```

---

## 📝 Path Alias (Opcional)

Para facilitar imports, configure no `tsconfig.json`:

```json
{
  "compilerOptions": {
    "paths": {
      "@layouts/*": ["app/layouts/*"]
    }
  }
}
```

Aí você pode fazer:
```typescript
import { TwoColumnsLayoutComponent } from '@layouts/content-layouts';
```

---

## Ver Todos os Layouts em Ação

Acesse a página de demonstração: `/layouts-demo`

---

