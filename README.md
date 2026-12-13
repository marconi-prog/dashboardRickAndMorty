# dashboardRickAndMorty

Dashboard web para consultar **personagens** e **episódios** da série *Rick and Morty*, consumindo em tempo real a API pública [The Rick and Morty API](https://rickandmortyapi.com/documentation).

## Identificação

| Campo           | Valor                              |
| --------------- | ---------------------------------- |
| Nome completo   | Marconi Farias                     |
| Matrícula       | **01783919**   |

---

## Demonstração

![Dashboard Rick and Morty](docs/screenshots/dashboard.png)

## Sumário

1. [Objetivo da aplicação](#objetivo-da-aplicação)
2. [Funcionalidades](#funcionalidades)
3. [Tecnologias utilizadas e versões](#tecnologias-utilizadas-e-versões)
4. [Requisitos de ambiente](#requisitos-de-ambiente)
5. [Sistemas operacionais compatíveis](#sistemas-operacionais-compatíveis)
6. [Pré-requisitos de instalação](#pré-requisitos-de-instalação)
7. [Como clonar o repositório](#como-clonar-o-repositório)
8. [Como instalar as dependências](#como-instalar-as-dependências)
9. [Como executar a aplicação](#como-executar-a-aplicação)
10. [Endereço e porta local](#endereço-e-porta-local)
11. [API utilizada](#api-utilizada)
12. [Endpoints consumidos](#endpoints-consumidos)
13. [Necessidade de internet](#necessidade-de-internet)
14. [Instruções completas para executar em outro computador](#instruções-completas-para-executar-em-outro-computador)
15. [Scripts disponíveis](#scripts-disponíveis)
16. [Estrutura do projeto](#estrutura-do-projeto)
17. [Solução de problemas](#solução-de-problemas)
18. [Limitações conhecidas](#limitações-conhecidas)
19. [Licença](#licença)

---

## Objetivo da aplicação

Oferecer uma interface rápida, responsiva e em tema escuro para explorar o universo de *Rick and Morty*:

- consultar os **826 personagens** catalogados pela API, com busca por nome e filtros por status, espécie e gênero;
- consultar os **51 episódios**, com busca por nome ou pelo código do episódio (por exemplo, `S01E01`);
- navegar entre personagens e episódios: cada personagem lista os episódios em que aparece e cada episódio lista o seu elenco.

Todos os dados exibidos vêm diretamente da API. Não há backend próprio, banco de dados nem dados simulados.

## Funcionalidades

### Tela de personagens (`/personagens`)

- Card de cada personagem com **imagem, nome, status, espécie, gênero, origem e localização atual**.
- **Pesquisa por nome** com espera de 400 ms após a digitação, para não disparar uma requisição a cada tecla.
- **Filtros por status** (vivo, morto, desconhecido), **espécie** e **gênero**, combináveis entre si e com a busca.
- **Paginação real** baseada nos metadados `info.next` e `info.prev` da API (veja [Como a paginação funciona](#como-a-paginação-funciona)).
- Estados de **carregamento** (esqueleto animado dos cards), **sem resultados** e **erro**, com botão para tentar novamente.
- **Detalhe do personagem** em página própria (`/personagens/:id`), com todos os atributos e a lista de episódios em que aparece.

### Tela de episódios (`/episodios`)

- Cada linha exibe **nome, código (ex.: S01E01), data de exibição, temporada e número do episódio**.
- A **temporada** e o **número** são extraídos do código devolvido pela API (`S03E07` → temporada 3, episódio 7).
- **Pesquisa por nome** e **filtro por código**, usando os parâmetros `name` e `episode` da API. O código aceita trechos: `S02` lista a temporada 2 inteira, `E01` lista o primeiro episódio de cada temporada, `S03E07` encontra um episódio específico.
- Paginação real, carregamento, estado sem resultados e tratamento de erros.
- **Detalhe do episódio** (`/episodios/:id`) com o elenco completo.

### Comportamentos gerais

- Filtros e página ficam na URL (`/personagens?status=Alive&page=2`): é possível recarregar a página, compartilhar o link e usar os botões voltar/avançar do navegador.
- Ao voltar de um detalhe, a listagem reabre com os mesmos filtros e a mesma página.
- Respostas da API ficam em cache por 5 minutos (TanStack Query), evitando requisições repetidas.
- Falhas temporárias são repetidas automaticamente (até 3 novas tentativas, com espera de 1 s, 2 s e 4 s).
- Layout responsivo: barra lateral em telas grandes, cabeçalho com abas em tablets e celulares.
- Tema escuro por padrão, foco visível para navegação por teclado e respeito à preferência de movimento reduzido do sistema.
- Página "não encontrada" para endereços inexistentes e para personagens/episódios com id inválido.

### Como a paginação funciona

A API devolve, em toda listagem, o objeto:

```json
{ "info": { "count": 826, "pages": 42, "next": "https://rickandmortyapi.com/api/character?page=2", "prev": null } }
```

- O botão **Próxima** só fica ativo quando `info.next` não é `null`; a página de destino é lida da própria URL em `info.next`.
- O botão **Anterior** só fica ativo quando `info.prev` não é `null`; a página de destino é lida da URL em `info.prev`.
- O indicador "Página X de Y" usa `info.pages`, e o total de resultados usa `info.count`.
- Os filtros ativos são mantidos ao trocar de página.

## Tecnologias utilizadas e versões

Versões instaladas e registradas no `package-lock.json`:

| Tecnologia                                   | Versão   | Uso no projeto                                   |
| -------------------------------------------- | -------- | ------------------------------------------------ |
| [React](https://react.dev)                   | 19.3.1   | Biblioteca de interface                          |
| React DOM                                    | 19.3.1   | Renderização no navegador                        |
| [TypeScript](https://www.typescriptlang.org) | 6.0.3    | Tipagem estática                                 |
| [Vite](https://vite.dev)                     | 8.4.2    | Servidor de desenvolvimento e build              |
| @vitejs/plugin-react                         | 6.3.1    | Integração do React com o Vite                   |
| [Tailwind CSS](https://tailwindcss.com)      | 4.3.5    | Estilização                                      |
| @tailwindcss/vite                            | 4.3.5    | Integração do Tailwind com o Vite                |
| [React Router](https://reactrouter.com)      | 7.18.7   | Rotas e estado da URL                            |
| [TanStack Query](https://tanstack.com/query) | 5.108.7  | Requisições, cache, novas tentativas e paginação |
| [Lucide React](https://lucide.dev)           | 1.91.0   | Ícones                                           |
| @fontsource-variable/bricolage-grotesque     | 5.3.2    | Fonte Bricolage Grotesque, servida localmente    |
| ESLint                                       | 10.17.0  | Análise estática do código                       |
| typescript-eslint                            | 8.75.0   | Regras de ESLint para TypeScript                 |

## Requisitos de ambiente

| Requisito     | Versão                                                                                           |
| ------------- | ------------------------------------------------------------------------------------------------ |
| **Node.js**   | **24 LTS ou 26 LTS (recomendado)**. Também funciona com 22.13 ou superior. O mínimo técnico é 20.19, mas o Node 20 já não recebe atualizações. |
| **npm**       | 10 ou superior (já vem junto com o Node.js)                                                      |
| **Git**       | Qualquer versão recente, para clonar o repositório                                               |
| **Navegador** | Chrome ou Edge 111+, Firefox 128+, Safari 16.4+                                                  |
| **Internet**  | Obrigatória (veja [Necessidade de internet](#necessidade-de-internet))                           |

Os limites de versão do Node.js vêm das dependências (Vite 8 e ESLint 10) e estão declarados no campo `engines` do `package.json`.

## Sistemas operacionais compatíveis

A aplicação roda em qualquer sistema com suporte às versões de Node.js acima:

- **Windows** 10 e 11 (64 bits), usando PowerShell, Prompt de Comando ou Git Bash;
- **macOS** 13.5 (Ventura) ou superior, em Macs Intel ou Apple Silicon;
- **Linux** 64 bits (x64 ou arm64), como Ubuntu 22.04+, Debian 12+, Fedora 39+ e derivados.

Não há dependências nativas ou específicas de sistema operacional: os mesmos comandos funcionam nos três sistemas.

## Pré-requisitos de instalação

1. **Node.js** (o npm é instalado junto):
   - Baixe a versão **LTS** em <https://nodejs.org/pt> e instale com as opções padrão.
   - Alternativa para quem gerencia várias versões: [nvm](https://github.com/nvm-sh/nvm) (macOS/Linux), [nvm-windows](https://github.com/coreybutler/nvm-windows) ou [fnm](https://github.com/Schniz/fnm).
2. **Git**:
   - Windows: <https://git-scm.com/download/win>
   - macOS: `xcode-select --install` ou <https://git-scm.com/download/mac>
   - Linux (Debian/Ubuntu): `sudo apt install git`

Depois de instalar, **feche e abra o terminal** e confira as versões:

```bash
node -v
```

```bash
npm -v
```

```bash
git --version
```

O `node -v` deve mostrar `v22.13.0` ou superior (de preferência `v24.x` ou `v26.x`).

## Como clonar o repositório

Substitua `SEU-USUARIO` pelo usuário do GitHub onde o repositório está publicado:

```bash
git clone https://github.com/SEU-USUARIO/dashboardRickAndMorty.git
```

```bash
cd dashboardRickAndMorty
```

> Sem Git, também é possível baixar o ZIP pelo botão **Code → Download ZIP** do GitHub, extrair e abrir um terminal dentro da pasta extraída.

## Como instalar as dependências

Dentro da pasta do projeto:

```bash
npm install
```

O comando baixa as dependências listadas no `package.json` (cerca de 180 pacotes) para a pasta `node_modules`. Leva menos de um minuto em uma conexão comum.

> Para instalar exatamente as versões registradas no `package-lock.json`, use `npm ci` no lugar de `npm install`.

## Como executar a aplicação

### Modo de desenvolvimento

```bash
npm run dev
```

O terminal mostrará algo como:

```text
  VITE v8.4.2  ready in 250 ms

  ➜  Local:   http://localhost:5173/
```

Abra **<http://localhost:5173>** no navegador. Para encerrar o servidor, pressione `Ctrl + C` no terminal.

### Versão de produção (opcional)

Gera os arquivos otimizados na pasta `dist/` e os serve localmente:

```bash
npm run build
```

```bash
npm run preview
```

Abra **<http://localhost:4173>** no navegador.

## Endereço e porta local

| Modo                              | Comando           | Endereço                  |
| --------------------------------- | ----------------- | ------------------------- |
| Desenvolvimento                   | `npm run dev`     | <http://localhost:5173>   |
| Pré-visualização do build         | `npm run preview` | <http://localhost:4173>   |

Rotas da aplicação:

| Rota               | Tela                                    |
| ------------------ | --------------------------------------- |
| `/`                | Redireciona para `/personagens`         |
| `/personagens`     | Lista de personagens                    |
| `/personagens/:id` | Detalhe de um personagem                |
| `/episodios`       | Lista de episódios                      |
| `/episodios/:id`   | Detalhe de um episódio                  |

Se a porta 5173 já estiver em uso, o Vite escolhe automaticamente a próxima livre (5174, 5175…) e mostra o endereço correto no terminal.

## API utilizada

**The Rick and Morty API**: <https://rickandmortyapi.com>

- Documentação: <https://rickandmortyapi.com/documentation>
- URL base: `https://rickandmortyapi.com/api`
- API REST pública e gratuita: **não exige cadastro, chave de acesso nem variáveis de ambiente**.
- Aceita requisições diretas do navegador (CORS liberado), por isso o projeto não precisa de backend.
- A URL base está definida em `src/lib/http.ts`.

## Endpoints consumidos

Todos são requisições `GET`:

| Endpoint                                                          | Onde é usado                                             |
| ----------------------------------------------------------------- | -------------------------------------------------------- |
| `/character?page={n}&name={nome}&status={status}&species={espécie}&gender={gênero}` | Lista de personagens com busca, filtros e paginação |
| `/character/{id}`                                                 | Detalhe de um personagem                                 |
| `/character/{id1},{id2},...`                                      | Elenco de um episódio (uma única requisição)             |
| `/episode?page={n}&name={nome}&episode={código}`                  | Lista de episódios com busca, filtro por código e paginação |
| `/episode/{id}`                                                   | Detalhe de um episódio                                   |
| `/episode/{id1},{id2},...`                                        | Episódios em que um personagem aparece (uma única requisição) |
| `/character/avatar/{id}.jpeg`                                     | Imagens dos personagens (URL fornecida no campo `image`) |

Valores aceitos pelos filtros:

| Parâmetro | Valores                                                                                                  |
| --------- | -------------------------------------------------------------------------------------------------------- |
| `status`  | `Alive`, `Dead`, `unknown`                                                                               |
| `gender`  | `Female`, `Male`, `Genderless`, `unknown`                                                                |
| `species` | `Human`, `Alien`, `Humanoid`, `Animal`, `Robot`, `Mythological Creature`, `Cronenberg`, `Poopybutthole`, `Disease`, `unknown` |
| `episode` | Código completo ou parcial: `S01E01`, `S02`, `E05`                                                       |

Quando uma busca não encontra nada, a API responde com **HTTP 404** (`"There is nothing here"`). A aplicação trata essa resposta como "nenhum resultado", e não como erro.

## Necessidade de internet

**Sim, é necessária conexão com a internet:**

1. na instalação (`npm install`), para baixar as dependências do registro do npm;
2. durante o uso, porque todos os personagens, episódios e imagens são carregados em tempo real de `https://rickandmortyapi.com`.

Sem conexão, a aplicação abre, mas exibe a mensagem de erro com o botão **Tentar novamente**. A fonte tipográfica é servida pelo próprio projeto e não depende de serviços externos.

## Instruções completas para executar em outro computador

Passo a passo a partir de um computador sem nada instalado:

1. **Instale o Node.js LTS** em <https://nodejs.org/pt> (o npm vem junto).
2. **Instale o Git** em <https://git-scm.com/downloads>.
3. **Abra um terminal novo** (PowerShell ou Prompt de Comando no Windows; Terminal no macOS e Linux) e confirme as instalações:

   ```bash
   node -v
   ```

   ```bash
   git --version
   ```

4. **Escolha uma pasta** para o projeto (por exemplo, a pasta de documentos) e clone o repositório:

   ```bash
   git clone https://github.com/SEU-USUARIO/dashboardRickAndMorty.git
   ```

5. **Entre na pasta** do projeto:

   ```bash
   cd dashboardRickAndMorty
   ```

6. **Instale as dependências** (precisa de internet):

   ```bash
   npm install
   ```

7. **Inicie a aplicação**:

   ```bash
   npm run dev
   ```

8. **Abra o navegador** em <http://localhost:5173>. A tela de personagens aparece com os dados carregados da API.
9. Para **encerrar**, volte ao terminal e pressione `Ctrl + C`.

Nenhuma configuração adicional é necessária: não há arquivo `.env`, chave de API, banco de dados ou backend.

## Scripts disponíveis

| Comando             | O que faz                                                        |
| ------------------- | ---------------------------------------------------------------- |
| `npm run dev`       | Inicia o servidor de desenvolvimento em <http://localhost:5173>  |
| `npm run build`     | Verifica os tipos (TypeScript) e gera o build de produção em `dist/` |
| `npm run preview`   | Serve o conteúdo de `dist/` em <http://localhost:4173>           |
| `npm run typecheck` | Executa somente a verificação de tipos do TypeScript             |
| `npm run lint`      | Executa o ESLint em todo o código                                |

## Estrutura do projeto

```text
dashboardRickAndMorty/
├── public/
│   └── portal.svg               # Ícone da aba do navegador
├── src/
│   ├── components/
│   │   ├── characters/          # Card, grade, filtros, status e episódios do personagem
│   │   ├── episodes/            # Linha, lista, filtros e código do episódio
│   │   ├── layout/              # Barra lateral, cabeçalho móvel, marca e cabeçalho de página
│   │   └── ui/                  # Componentes genéricos: botões, campos, paginação, estados
│   ├── hooks/                   # Consultas (TanStack Query), filtros na URL, debounce
│   ├── layouts/                 # Layout base com navegação
│   ├── lib/                     # Cliente HTTP, cache, paginação, datas e rótulos
│   ├── pages/                   # Telas: listas, detalhes, 404 e erro
│   ├── routes/                  # Definição das rotas
│   ├── services/                # Comunicação com a API (personagens e episódios)
│   ├── styles/                  # Tailwind e tokens visuais (cores, fontes, animações)
│   ├── types/                   # Tipos TypeScript das respostas da API
│   ├── App.tsx                  # Provedores (TanStack Query e React Router)
│   └── main.tsx                 # Ponto de entrada
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json / tsconfig.app.json / tsconfig.node.json
├── vite.config.ts
├── eslint.config.js
├── LICENSE
└── README.md
```

Separação de responsabilidades:

- **`services/`** sabe apenas *como* falar com a API (URLs, parâmetros, formato das respostas).
- **`hooks/`** decide *quando* buscar: chaves de cache, paginação, filtros lidos da URL.
- **`components/`** e **`pages/`** apenas exibem dados e repassam ações do usuário.
- **`types/`** concentra os contratos da API, compartilhados por todas as camadas.

## Solução de problemas

| Problema | Solução |
| -------- | ------- |
| `node` ou `npm` "não é reconhecido como um comando" | Reinstale o Node.js e abra um **terminal novo** depois da instalação. |
| No PowerShell: "a execução de scripts foi desabilitada neste sistema" | Use o **Prompt de Comando** (cmd), ou execute uma vez `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` no PowerShell. |
| Aviso `EBADENGINE` ou erro de sintaxe ao rodar `npm run dev` | A versão do Node.js é antiga. Instale o Node.js 24 ou 26 LTS. |
| A porta 5173 já está em uso | O Vite usa a próxima porta livre; abra o endereço mostrado no terminal. |
| A página mostra "Não houve resposta da Rick and Morty API" | Verifique a internet. A API também limita requisições muito seguidas: aguarde alguns segundos e clique em **Tentar novamente**. |
| Erros estranhos após atualizar dependências | Apague a pasta `node_modules` e rode `npm install` novamente. |

## Limitações conhecidas

- **Dependência da API externa**: se `rickandmortyapi.com` estiver fora do ar, a aplicação mostra o estado de erro até o serviço voltar.
- **Limite de requisições da API**: muitas requisições em sequência recebem HTTP 429 por alguns segundos. A aplicação repete automaticamente, mas em casos extremos o estado de erro pode aparecer; basta tentar novamente.
- **Filtro de espécie por trecho**: a API compara a espécie por trecho do texto. Filtrar por "Humano" (`Human`) também traz humanoides (`Humanoid`). A interface avisa quando isso acontece.
- **Textos da API em inglês**: nomes de personagens, episódios e locais são exibidos como a API os fornece. Status, gênero, espécie e datas são traduzidos para português.
- **Hospedagem estática**: para publicar o build em um servidor, é preciso configurá-lo para devolver `index.html` em qualquer rota (comportamento padrão de SPAs). Os comandos `npm run dev` e `npm run preview` já fazem isso.

## Licença

Distribuído sob a licença MIT. Consulte o arquivo [LICENSE](./LICENSE).

Rick and Morty é uma marca de seus respectivos proprietários. Este é um projeto acadêmico, sem fins comerciais, que utiliza dados públicos da The Rick and Morty API.
# dashboardRickAndMorty
