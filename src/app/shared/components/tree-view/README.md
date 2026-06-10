# TreeView Component

Um componente de árvore (Tree-View) altamente desacoplado, genérico e configurável, construído com Angular Material e Tailwind CSS preenchendo as necessidades de Schematics.

## 📦 Como Usar

1. Importe o componente no seu esquema/layout:

```typescript
import { TreeViewComponent, TreeNode } from 'path/to/shared/components/tree-view';

@Component({
  standalone: true,
  imports: [TreeViewComponent],
  template: `
    <app-tree-view 
        [data]="meusDados" 
        [showCheckboxes]="true"
        [cascadeSelection]="true"
        [preSelectedIds]="[123456789]"
        (selectionChange)="onSelectionChange($event)">
    </app-tree-view>
  `
})
```

## ⚙️ Inputs e Outputs

| Propriedade | Tipo | Padrão | Descrição |
| --- | --- | --- | --- |
| `[data]` | `TreeNode[]` | `[]` | O array de dados no formato de árvore. Cada nó deve ter `id` e `label`. `children` é opcional. |
| `[showCheckboxes]` | `boolean` | `true` | Define se as caixas de seleção (checkboxes) serão exibidas. |
| `[cascadeSelection]` | `boolean` | `false` | Se `true`, marcar um nó pai marcará todos os filhos. Desmarcar todos os filhos desmarcará o pai. |
| `[preSelectedIds]` | `(string \| number)[]` | `[]` | Array de IDs que já estarão marcados inicialmente. |
| `(selectionChange)` | `EventEmitter` | `-` | Emite um array de IDs (`id`) correspondente a todos os nós que estão marcados no momento, útil para capturar os códigos numéricos (ex: 9 algarismos). |

## 🛠 Modelos

```typescript
export interface TreeNode {
    id: string | number;
    label: string;
    children?: TreeNode[];
    isSelected?: boolean;
    isExpanded?: boolean;
    [key: string]: any; // Outras propriedades extras são permitidas (ex: abreviacao)
}
```

## 🚀 Schematics Readiness
Esse componente foi projetado com **Baixo Acoplamento**. Ele **NÃO** importa nenhum Service de negócio (como requisições HTTP). Portanto, para torná-lo um Schematic de Angular, basta copiar a pasta `tree-view` para o projeto alvo e instalá-lo normalmente, com dependência de `@angular/material` e `tailwindcss`.
