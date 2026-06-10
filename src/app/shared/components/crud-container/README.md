# CrudContainer Package

Pacote base para geração de telas CRUD via **Angular Schematics**. Contém modelo completo de listagem, formulário, visualização e serviço genérico, com nomenclatura padronizada para substituição automática.

## Estrutura de Arquivos

```
crud-container/
├── crud-container.types.ts       # Tipos: CrudItem e CrudItemAddress
├── crud-container.service.ts     # Serviço de dados (signal-based)
├── crud-container-data.ts        # MOCK_DATA genérico para desenvolvimento
├── crud-container.routes.ts      # Rotas do módulo
│
├── crud-container-list/          # Tela de listagem com tabela e paginação
│   ├── crud-container-list.component.ts
│   ├── crud-container-list.component.html
│   └── confirm-delete-dialog.component.ts
│
├── crud-container-form/          # Formulário de criação (tela nova)
│   ├── crud-container-form.component.ts
│   ├── crud-container-form.component.html
│   └── added-dialog/
│
├── crud-container-view/          # Tela de visualização (somente leitura)
│   ├── crud-container-view.component.ts
│   └── crud-container-view.component.html
│
└── README.md
```

---

## Modelo de Dados — `CrudItem`

```ts
// crud-container.types.ts
export class CrudItem {
  id: number;
  attribute1String: string;   // Ex: Nome, Código
  attribute2String: string;   // Ex: Sigla, Tipo
  attribute3Number: number;   // Ex: Capacidade, Código numérico
  attribute4Number: number;
  attribute5Boolean: boolean;
  attribute6Boolean: boolean;
  attribute7ArrayString: string[];  // Ex: Tags, Atributos
  attribute8ArrayString: string[];
  attribute9Object: { ... };        // Objeto genérico aninhado
  attribute10String: string;
  attribute11String: string;
  attribute12Number: number;
  attribute13Object: CrudItemAddress; // Endereço completo
  attribute14String: string;
  attribute15String: string;
  attribute16String: string;  // Ex: Telefone
  attribute17String: string;  // Ex: E-mail
  attribute18Number: number;  // Ex: Latitude
  attribute19Number: number;  // Ex: Longitude
  completed: boolean;
  isSelected: boolean;
}
```

### `CrudItemAddress` (attribute13Object)

| Campo | Representa |
|---|---|
| `subAttribute1String` | Logradouro |
| `subAttribute2String` | Número |
| `subAttribute3String` | Bairro |
| `subAttribute4String` | Cidade |
| `subAttribute5String` | Estado (UF) |
| `subAttribute6String` | CEP |
| `subAttribute7String` | Complemento (opcional) |

---

## Serviço — `CrudContainerService`

```ts
import { CrudContainerService } from './crud-container.service';

// Injetar no construtor
constructor(private crudService: CrudContainerService) {}

// Métodos disponíveis
this.crudService.getItemList();              // CrudItem[]
this.crudService.addItem(newItem);          // void
this.crudService.updateItem(id, updatedItem); // void
this.crudService.deleteItem(id);            // void
```

---

## Rotas

As rotas são registradas via `crud-container.routes.ts`:

| Path | Componente |
|---|---|
| `register/list` | `AppCrudContainerListComponent` |
| `register/add-register` | `AppAddCrudContainerComponent` |
| `register/view-register/:id` | `AppCrudContainerViewComponent` |
| `register/edit-register/:id` | `AppEditCrudContainerComponent` |

---

## Exemplo de uso no `AppModule` / `routes.ts`

```ts
import { AppsRoutes } from './shared/components/crud-container/crud-container.routes';

// Adicionar ao array de rotas do app
{
  path: 'apps',
  loadChildren: () => AppsRoutes,
}
```

---

## Como usar como base para Schematics

Ao gerar um novo módulo CRUD a partir deste pacote via schematics, substitua:

| Placeholder genérico | Valor real do domínio |
|---|---|
| `CrudItem` | Ex: `Policial`, `Viatura`, `Ocorrencia` |
| `CrudItemAddress` | Ex: `EnderecoPolicial` |
| `attribute1String` | Ex: `nome`, `matricula`, `placa` |
| `attribute2String` | Ex: `posto`, `tipo` |
| `attribute13Object` | Ex: `endereco`, `localizacao` |
| `crud-container` | Ex: `policial`, `viatura` |
| `register` | Ex: `policial`, `viatura` |
| `CrudContainerService` | Ex: `PolicialService` |

---

## MOCK_DATA

O arquivo `crud-container-data.ts` contém dois registros genéricos para desenvolvimento e demonstração. Em produção, substitua a inicialização do `signal` no serviço por uma chamada HTTP real.

```ts
// crud-container.service.ts — troque MOCK_DATA por chamada real:
private itemList = signal<CrudItem[]>([]);

ngOnInit() {
  this.http.get<CrudItem[]>('/api/items').subscribe(data => {
    this.itemList.set(data);
  });
}
```
