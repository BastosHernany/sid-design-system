import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocSectionComponent } from '../../shared/doc-section.component';

@Component({
  selector: 'app-schematics-doc',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DocSectionComponent],
  templateUrl: './schematics-doc.component.html',
  styleUrl: './schematics-doc.component.scss',
})
export class SchematicsDocComponent {
  readonly codeInstallCli = `npm install -g @angular/cli`;

  readonly codeVerifyCli = `ng version`;

  readonly codeCreateProject = `npx @angular/cli@21.0.3 new meu-projeto`;

  readonly codeCliPrompts = `? Which stylesheet format would you like to use?
  CSS
❯ Sass (SCSS)         <-- selecione esta opção
  Sass (Indented)
  Less

? Do you want to enable Server-Side Rendering (SSR) and
  Static Site Generation (SSG/Prerendering)? (y/N)
N                     <-- pressione Enter`;

  readonly codeOpenVsCode = `cd meu-projeto
code .`;

  readonly codeNpmrc = `//registry.npmjs.org/:_authToken=SEU_NPM_TOKEN_AQUI
legacy-peer-deps=true`;

  readonly codeNgAdd = `ng add @rodrigo3v/schematics-s1d3s`;

  readonly codeSchematicsPrompts = `? Qual projeto você quer customizar? meu-projeto

? Deseja adicionar a estrutura de pastas (components, services, etc)? (Y/n)
Y

? Deseja adicionar a pasta de estilos SASS? (Y/n)
Y

? Quais funcionalidades você quer adicionar?
❯◉ Routing configurado
 ◉ Gerenciamento de estado
 ◉ HTTP Interceptors
 ◉ Guards de autenticação`;

  readonly codeFolderStructure = `meu-projeto/
├── src/
│   ├── app/
│   │   ├── components/
│   │   ├── services/
│   │   ├── guards/
│   │   ├── interceptors/
│   │   └── store/
│   ├── styles/
│   └── assets/
├── .npmrc
├── angular.json
├── package.json
└── tsconfig.json`;

  readonly codeServe = `ng serve`;

  readonly codeCrud = `ng generate @rodrigo3v/schematics-s1d3s:generate-crud --name=usuarios`;
}
