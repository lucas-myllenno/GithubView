# GithubTree

Aplicação web desenvolvida em Angular para pesquisar usuários e visualizar os repositórios e commits públicos de uma conta do GitHub.

A interface permite informar um nome de usuário, consultar os dados pela API pública do GitHub e navegar pelas informações do perfil, pelos repositórios encontrados e pelo histórico de commits de cada projeto.

## Funcionalidades

- Pesquisa de usuários do GitHub;
- Consulta dos dados públicos do perfil;
- Listagem dos repositórios públicos do usuário;
- Seleção de um repositório;
- Visualização dos commits e das informações disponíveis no histórico;
- Interface responsiva baseada em Angular Material e Flex Layout;
- Rotas separadas para pesquisa e apresentação dos resultados.

## Tecnologias

- Angular 11;
- TypeScript;
- Angular Material;
- Angular CDK;
- Angular Flex Layout;
- RxJS;
- GitHub REST API;
- Karma e Jasmine;
- Protractor.

## Executando o projeto

É necessário ter Node.js e uma versão compatível do npm instalada.

```bash
npm install
npm start
```

Depois, abra `http://localhost:4200/`.

Para compilar a aplicação:

```bash
npm run build
```

Os arquivos de produção são gerados em `dist/github-tree-project/`.

Para executar os testes unitários:

```bash
npm test
```

Para executar os testes end-to-end:

```bash
npm run e2e
```

## Como usar

1. Abra a página inicial.
2. Informe o nome de usuário do GitHub.
3. Confirme a pesquisa.
4. Selecione um repositório da lista.
5. Consulte o perfil e o histórico de commits do projeto selecionado.

## Integração com a API

O serviço `GithubService` utiliza o endereço configurado em `src/environments/environment.ts`:

```text
https://api.github.com
```

Endpoints utilizados:

- `GET /users/{username}` — dados do usuário;
- `GET /users/{username}/repos` — repositórios públicos;
- `GET /repos/{username}/{repository}/commits` — commits do repositório.

Os dados podem estar sujeitos aos limites públicos da API do GitHub e à disponibilidade da rede.

## Estrutura principal

```text
src/app/
├── modules/
│   ├── commits-timeline/
│   ├── repositories-accordion/
│   ├── toolbar/
│   └── user-info-panel/
├── pages/
│   ├── projects-info-page/
│   └── user-search-page/
├── services/
│   └── github.service.ts
├── app-routing.module.ts
├── app.component.ts
└── app.module.ts
```

- `GithubService` encapsula as consultas HTTP à API;
- `UserSearchPageComponent` recebe o nome do usuário e inicia a navegação;
- `ProjectsInfoPageComponent` consulta o perfil e controla o repositório selecionado;
- Os módulos em `modules/` apresentam commits, repositórios, perfil e barra de ferramentas.

## Exemplos de uso

Seleção de usuário:

![Selecionando um usuário](recordings/Selecionando%20o%20usuario.gif "Selecionando um usuário")

Pesquisa de repositório:

![Pesquisando um repositório](recordings/Pesquisando%20um%20reposit%C3%B3rio.gif "Pesquisando um repositório")

Visualização dos commits:

![Visualizando os commits](recordings/Selecionando%20reposit%C3%B3rios.gif "Visualizando os commits")
