# GithubView

Aplicação web desenvolvida em Angular para pesquisar usuários e visualizar os repositórios e commits públicos de uma conta do GitHub.

A interface permite informar um nome de usuário, consultar os dados pela API pública do GitHub e navegar pelas informações do perfil, pelos repositórios encontrados e pelo histórico de commits de cada projeto.

## Funcionalidades

- Pesquisa de usuários do GitHub;
- Consulta dos dados públicos do perfil;
- Listagem dos repositórios públicos do usuário;
- Resumo de estrelas, pull requests mergeados, contribuições do ano e sequência atual;
- Seleção de um repositório;
- Visualização dos commits e da atividade recente;
- Interface responsiva baseada em Angular Material e Tailwind CSS;
- Rotas separadas para pesquisa e apresentação dos resultados.

## Tecnologias

- Angular 22;
- TypeScript 7;
- Angular Material;
- Angular CDK;
- Tailwind CSS;
- RxJS;
- GitHub REST API;
- Vitest.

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

Os arquivos de produção são gerados em `dist/github-view/`.

Para executar os testes unitários:

```bash
npm test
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
- `GET /repos/{username}/{repository}/commits` — commits do repositório;
- `GET /search/issues` — pull requests mergeados;
- `GET /search/commits` — commits do ano atual.

Os dados podem estar sujeitos aos limites públicos da API do GitHub e à disponibilidade da rede.

## Estrutura principal

```text
src/app/
├── pages/
│   ├── buscar-usuario-page/
│   └── usuario-perfil-page/
├── modules/
│   ├── commits-timeline/
│   ├── repositories-accordion/
│   └── toolbar/
├── services/
│   └── github.service.ts
├── app.config.ts
├── app.routes.ts
├── app.component.ts
└── main.ts
```

As páginas são componentes standalone conectados pelo Angular Router. `GithubService`
centraliza as chamadas HTTP à API do GitHub, enquanto os componentes de commits,
repositórios e barra de ferramentas compõem a interface.

## Screenshots

Visualização do perfil:

![Visualizando os commits](screenshots/perfil-usuario.png "Visualizando os commits")

Seleção de usuário:

![Selecionando um usuário](screenshots/buscar-usuario.png "Selecionando um usuário")
