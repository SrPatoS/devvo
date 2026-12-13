<div align="center">
  <h1>Devvo</h1>
  <p>Repositório principal de apresentação do projeto <strong>Devvo</strong>, desenvolvido como Trabalho de Conclusão de Curso (TCC) para a <strong>Universidade Federal Rural da Amazônia (UFRA)</strong>.</p>

</div>

## Sobre o Projeto

O Devvo é uma plataforma educacional gamificada com foco no ensino de programação e raciocínio lógico. A plataforma tem como objetivo aumentar o engajamento de estudantes de tecnologia através de mecânicas de jogos aplicadas ao aprendizado, reduzindo a evasão e a frustração comum nos estágios iniciais de aprendizado de código. 

O código está organizado em um monorepo com Bun workspaces e Turborepo.

| Pasta | Aplicação |
| --- | --- |
| [`apps/api`](apps/api) | API Hono em Bun, com MongoDB, Redis/Dragonfly e RabbitMQ |
| [`apps/web`](apps/web) | Site e aplicação web em React e Vite |
| [`apps/mobile`](apps/mobile) | Aplicação React Native com Expo |

## Como rodar localmente

Instale Bun 1.3.11, Node.js 22 e Docker com Compose v2. Execute os comandos na raiz do repositório.

```sh
bun install --frozen-lockfile
```

Crie os arquivos locais a partir dos exemplos, mantendo o mesmo valor de chave de API nos clientes e no backend.

| Copie | Para |
| --- | --- |
| `apps/api/.env.example` | `apps/api/.env.develop` |
| `apps/web/.env.example` | `apps/web/.env` |
| `apps/mobile/.env.example` | `apps/mobile/.env`, se for rodar no celular |

```sh
bun run infra:up
bun run seed
bun run dev
```

Abra [localhost:5173](http://localhost:5173), crie uma conta e vá a **Perfil → Editar perfil**. Escolha um nível de dificuldade, marque JavaScript e salve para carregar a trilha de demonstração. A API escuta na porta 7777. Para conferir a conexão com os valores do exemplo:

```sh
curl -H 'x-api-key: devvo-local' http://localhost:7777/ping
```

Use `bun run dev:api` e `bun run dev:web` se preferir iniciar cada processo separadamente. `bun run build:web` gera o frontend em `apps/web/dist`. `bun run infra:down` para os contêineres locais e preserva o volume do MongoDB.

### App mobile

O app usa módulos nativos do Firebase e Google Sign-In. Para Android, configure um projeto Firebase próprio para o identificador definido em `apps/mobile/app.json` e coloque o `google-services.json` correspondente em `apps/mobile/`. Configure o SDK do Android e execute:

```sh
cd apps/mobile
bun run android
```

Para iniciar o Metro com um development build já instalado, rode `bun run dev:mobile` na raiz. O emulador Android usa `10.0.2.2` para acessar a API. Em aparelho físico, use o IP da máquina na rede local em `EXPO_PUBLIC_API_BASE_URL`.

Login Google requer um cliente OAuth próprio. Configure o ID completo nos clientes e o valor antes de `.apps.googleusercontent.com` em `GOOGLE_AUTH_ID` na API. Push remoto requer um projeto Expo/EAS próprio. O setup web com e-mail e senha usa as configurações locais e dispensa Firebase. Os valores dos exemplos são exclusivos para desenvolvimento local.

## Funcionalidades Principais

* **Trilhas de Aprendizado Interativas:** Lições estruturadas que guiam o aluno desde os conceitos básicos até tópicos avançados de desenvolvimento.
* **Sistema de Progressão e XP:** Os usuários ganham pontos de experiência e sobem de nível conforme completam exercícios e lições.
* **Mecânicas de Retenção (Streaks e Vidas):** Sistema de ofensiva diária para incentivar a prática constante e sistema de vidas durante as sessões de exercícios (quizzes).
* **Ligas Competitivas:** Divisões sazonais onde os usuários competem entre si com base na quantidade de XP adquirido.
* **Personalização de Avatar:** Sistema dinâmico de avatares gamificados, onde os usuários podem customizar suas identidades na plataforma de acordo com as conquistas desbloqueadas.

## Tecnologias Utilizadas

Abaixo está o quadro principal do stack tecnológico adotado para construir todo o ecossistema robusto do projeto:

| Componente | Tecnologias / Ferramentas |
| :--- | :--- |
| **Mobile (Estudantes)** | React Native, Expo, Firebase Analytics |
| **Backend & Infraestrutura** | Hono, Bun, Dragonfly, Nginx, Docker |
| **Banco de Dados** | MongoDB |

## Demonstração Visual

Abaixo você pode conferir a interface e a identidade visual do projeto:

<p align="center">
  <img src="./images/image.png" width="22%" />
  <img src="./images/image%20copy.png" width="22%" />
  <img src="./images/image%20copy%202.png" width="22%" />
  <img src="./images/image%20copy%203.png" width="22%" />
</p>

## Status do Projeto

Abaixo o acompanhamento do cronograma e avaliação acadêmica:

| Etapa | Status | Nota |
| :--- | :--- | :---: |
| **Pré-Projeto** | Concluído e Aprovado | **10,0** |
| **TCC Final** | Concluído e Aprovado | **10,0** |

O repositório documenta o projeto acadêmico e permite executá-lo em ambiente próprio.

## Licença

O código do Devvo é distribuído sob a [licença MIT](LICENSE). Dependências e materiais de terceiros seguem suas respectivas licenças.

## Histórico

O histórico das branches de origem foi importado para `apps/mobile`, `apps/api` e `apps/web`. A filtragem removeu configurações e credenciais de infraestrutura e mudou os hashes dos commits. Para consultar a linhagem de uma aplicação, use, por exemplo, `git log --full-history -- apps/mobile`.
