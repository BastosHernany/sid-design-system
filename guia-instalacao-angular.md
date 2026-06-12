#  Manual de Instalação — Projeto Angular

> **Público-alvo:** Desenvolvedores Júnior, Pleno e Sênior  
> **Stack:** Angular 21 · SCSS · Schematics S1D3S  
> **Última atualização:** Junho/2026

---

##  Pré-requisitos

Antes de começar, certifique-se de ter instalado:

| Ferramenta | Versão mínima | Como verificar |
|---|---|---|
| Node.js | 18+ | `node -v` |
| npm | 9+ | `npm -v` |
| VS Code | Qualquer | — |

---

##  Passo a Passo

### Passo 1 — Instalar o Angular CLI globalmente

Execute o comando abaixo no terminal para instalar o Angular CLI de forma global na sua máquina:

```bash
npm install -g @angular/cli
```

> **O que isso faz?** Instala o CLI (Command Line Interface) do Angular globalmente, disponibilizando o comando `ng` em qualquer pasta do seu sistema.

---

### Passo 2 — Verificar se o Angular foi instalado

Confirme que a instalação foi bem-sucedida:

```bash
ng version
```

Se tudo correu bem, você verá informações sobre a versão do Angular CLI instalada.

---

### Passo 3 — Criar o projeto Angular

Crie um novo projeto com a **versão 21.0.3** do Angular. Substitua `meu-projeto` pelo nome desejado para a sua aplicação:

```bash
npx @angular/cli@21.0.3 new meu-projeto
```

Durante a criação, o CLI vai fazer algumas perguntas. Veja como responder:

####  Qual formato de estilo você quer usar?

Selecione a opção **Sass (SCSS)**:

```
? Which stylesheet format would you like to use?
  CSS
❯ Sass (SCSS)    <-- selecione esta opção
  Sass (Indented)
  Less
```

####  Habilitar Server-Side Rendering (SSR) e Static Site Generation (SSG)?

Pressione **`N`** e depois **Enter** para desabilitar:

```
? Do you want to enable Server-Side Rendering (SSR) and Static Site Generation (SSG/Prerendering)? (y/N)
N   <-- digite N e pressione Enter
```

---

### Passo 4 — Abrir o projeto no VS Code

Aguarde a mensagem de sucesso no terminal:

```
✔ Packages installed successfully.
```

Então, acesse a pasta do projeto e abra no VS Code:

```bash
cd meu-projeto
code .
```

> **Alternativa:** Abra o VS Code manualmente e use `File > Open Folder` para selecionar a pasta do projeto.

---

### Passo 5 — Criar o arquivo `.npmrc`

Dentro do projeto, crie um novo arquivo chamado **`.npmrc`** na raiz do projeto (mesmo nível do `package.json`).

Cole o seguinte conteúdo dentro do arquivo:

```
//registry.npmjs.org/:_authToken=SEU_NPM_TOKEN_AQUI
legacy-peer-deps=true
```

> **Por que isso é necessário?**  
> - A primeira linha autentica o acesso ao registry privado do npm.  
> - `legacy-peer-deps=true` evita conflitos de dependências entre pacotes com versões diferentes.

> ⚠️ **Atenção:** O arquivo `.npmrc` contém um token de autenticação. Certifique-se de que ele está listado no `.gitignore` se este repositório for público.

---

### Passo 6 — Instalar os Schematics

Com o terminal aberto **dentro da pasta do projeto**, execute:

```bash
ng add @rodrigo3v/schematics-s1d3s
```

O CLI vai perguntar se pode instalar e executar o pacote. Pressione **Enter** ou **`Y`** para confirmar:

```
ℹ Using package manager: npm
✔ Found compatible package version: @rodrigo3v/schematics-s1d3s
✔ Package information loaded.

The package @rodrigo3v/schematics-s1d3s will be installed and executed.
Would you like to proceed? (Y/n)
Y   <-- pressione Enter ou Y
```

---

### Passo 7 — Responder às perguntas dos Schematics

O instalador vai guiar você por uma série de perguntas. Veja como responder cada uma:

#### 1. Qual projeto você quer customizar?

Digite o **nome do projeto** criado no Passo 3:

```
? Qual projeto você quer customizar? meu-projeto
```

#### 2. Deseja adicionar a estrutura de pastas?

Pressione **Enter** ou **`Y`** para confirmar:

```
? Deseja adicionar a estrutura de pastas (components, services, etc)? (Y/n)
Y   <-- pressione Enter ou Y
```

#### 3. Deseja adicionar a pasta de estilos SASS?

Pressione **Enter** ou **`Y`** para confirmar:

```
? Deseja adicionar a pasta de estilos SASS? (Y/n)
Y   <-- pressione Enter ou Y
```

#### 4. Quais funcionalidades você quer adicionar?

Use as teclas **`↓` (seta para baixo)** e **`Espaço`** para selecionar **todas as opções**. Depois pressione **Enter**:

```
? Quais funcionalidades você quer adicionar?
❯◉ Routing configurado
 ◉ Gerenciamento de estado
 ◉ HTTP Interceptors
 ◉ Guards de autenticação
```

> **Como navegar:** Use `↓` para mover entre as opções e `Espaço` para marcar/desmarcar. Todas devem estar marcadas com `◉` antes de pressionar Enter.

---

## Instalação Concluída

Aguarde o processo finalizar. Quando aparecer a mensagem abaixo, sua aplicação está pronta:

```
✔ Packages installed successfully.
```

 **Parabéns! A aplicação Angular está configurada e pronta para o desenvolvimento.**

---

##  Estrutura de Pastas Gerada

Após a instalação, o projeto terá uma estrutura similar a esta:

```
meu-projeto/
├── src/
│   ├── app/
│   │   ├── components/       # Componentes reutilizáveis
│   │   ├── services/         # Serviços e lógica de negócio
│   │   ├── guards/           # Guards de autenticação
│   │   ├── interceptors/     # HTTP Interceptors
│   │   └── store/            # Gerenciamento de estado
│   ├── styles/               # Estilos SASS globais
│   └── assets/
├── .npmrc                    # Configuração do npm (criado no Passo 5)
├── angular.json
├── package.json
└── tsconfig.json
```

---

## ▶ Iniciando o servidor de desenvolvimento

Para rodar a aplicação localmente:

```bash
ng serve
```

Acesse no navegador: [http://localhost:4200](http://localhost:4200)

---

## Problemas comuns

| Problema | Possível causa | Solução |
|---|---|---|
| `ng: command not found` | CLI não instalado globalmente | Execute novamente o Passo 1 |
| Erro de permissão no npm | Falta de permissões no sistema | Use `sudo` (Linux/Mac) ou abra como Admin (Windows) |
| Conflito de dependências | `legacy-peer-deps` não configurado | Verifique se o `.npmrc` foi criado corretamente no Passo 5 |
| `Packages installed successfully` não aparece | Timeout ou erro de rede | Verifique sua conexão e tente novamente |

---

>
