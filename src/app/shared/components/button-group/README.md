# ButtonGroupComponent

Componente reutilizável de barra de ações para telas CRUD. Exibe botões de ação (Adicionar, Salvar, Editar, Voltar) e um menu com ações secundárias (Ativar, Inativar, Excluir, Exportar, Expandir), totalmente configurável via `@Input`.

## Seletor

```html
<app-button-group />
```

## Inputs

| Input | Tipo | Padrão | Descrição |
|---|---|---|---|
| `actions` | `Partial<ActionsButtonConfig>` | `{}` | Configura visibilidade, rota e estado de cada botão |
| `isFormValid` | `boolean` | `true` | Desabilita o botão de inserção quando `false` |
| `insertRoute` | `any[] \| string` | `['/']` | Rota do botão de adicionar (alternativa ao `actions.insert.route`) |
| `editRoute` | `any[] \| string` | `['/']` | Rota do botão de editar |
| `backRoute` | `any[] \| string` | `['/']` | Rota do botão de voltar |

### Interface `ActionConfig`

Cada ação dentro de `actions` aceita:

```ts
interface ActionConfig {
  show?: boolean;      // Exibe o botão (padrão: true)
  route?: any[] | string; // Rota de navegação (routerLink)
  disabled?: boolean;  // Desabilita o botão
}
```

### Ações disponíveis em `ActionsButtonConfig`

`insert` | `save` | `edit` | `goBack` | `update` | `active` | `inactive` | `delete` | `pdfExport` | `excelExport` | `expand`

## Outputs

| Output | Emite | Descrição |
|---|---|---|
| `onInsert` | `void` | Clique no botão Adicionar |
| `onSave` | `void` | Clique no botão Salvar |
| `onEdit` | `void` | Clique no botão Editar |
| `onGoBack` | `void` | Clique no botão Voltar |
| `onUpdate` | `void` | Ação de atualizar |
| `onActive` | `void` | Menu → Ativar |
| `onInactive` | `void` | Menu → Inativar |
| `onDelete` | `void` | Menu → Excluir |
| `onPdfExport` | `void` | Menu → Exportar PDF |
| `onExcelExport` | `void` | Menu → Exportar Excel |
| `onExpand` | `void` | Menu → Expandir tela |

---

## Exemplos de uso

### Tela de Lista (apenas Adicionar e Excluir)

```html
<app-button-group
  (onInsert)="onInsert($event)"
  (onDelete)="onDelete($event)"
  [actions]="{
    insert: { show: true, route: ['/apps/register/add'] },
    goBack: { route: ['/apps/register/list'] },
    save:   { show: false },
    edit:   { show: false }
  }"
/>
```

### Tela de Formulário (Adicionar/Editar com validação)

```html
<app-button-group
  (onInsert)="onInsert($event)"
  (onUpdate)="onUpdate($event)"
  (onDelete)="onDelete($event)"
  (onInactive)="onInactive($event)"
  (onActive)="onActive($event)"
  [isFormValid]="myForm.valid && itemSelected"
  [actions]="{
    insert: { show: true, route: ['/apps/register/add'] },
    goBack: { route: ['/apps/register/list'] },
    delete: { show: true },
    save:   { disabled: !myForm.valid }
  }"
/>
```

### Tela somente leitura (apenas Editar e Voltar)

```html
<app-button-group
  [actions]="{
    insert:      { show: false },
    save:        { show: false },
    delete:      { show: false },
    active:      { show: false },
    inactive:    { show: false },
    pdfExport:   { show: false },
    excelExport: { show: false },
    expand:      { show: false },
    edit:   { route: ['/apps/register/edit', itemId] },
    goBack: { route: ['/apps/register/list'] }
  }"
/>
```

---

## Estrutura de arquivos

```
button-group/
├── ActionConfig.ts           # Interface de configuração de ação individual
├── ActionsButtonConfig.ts    # Interface com todas as ações disponíveis
├── button-group.component.ts
├── button-group.component.html
├── button-group.component.scss
└── README.md
```
