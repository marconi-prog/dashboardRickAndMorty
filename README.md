# Rick and Morty Dashboard

Dashboard web desenvolvido para explorar personagens e episódios da série *Rick and Morty*, consumindo dados em tempo real da [The Rick and Morty API](https://rickandmortyapi.com/documentation).

## Identificação

| Campo | Informação |
|---|---|
| Projeto | Rick and Morty Dashboard |
| Desenvolvedor | Marconi Farias |
| Matrícula | 01783919 |
| Repositório | [GitHub](https://github.com/marconi-prog/dashboardRickAndMorty) |

---

## Demonstração

![Rick and Morty Dashboard](docs/screenshots/dashboard.png)

## Sumário

1. Objetivo da aplicação
2. Funcionalidades
3. Tecnologias utilizadas
4. Requisitos de ambiente
5. Sistemas operacionais compatíveis
6. Ferramentas necessárias
7. Clonagem do repositório
8. Instalação das dependências
9. Inicialização da aplicação
10. Endereço e porta local
11. API utilizada
12. Endpoints consumidos
13. Necessidade de conexão com a internet
14. Execução em outro computador
15. Scripts disponíveis
16. Estrutura do projeto
17. Solução de problemas
18. Limitações conhecidas
19. Licença

---

## 1. Objetivo da aplicação

O projeto tem como objetivo disponibilizar uma interface web responsiva e intuitiva para consultar informações do universo de *Rick and Morty*.

A aplicação permite explorar personagens e episódios, realizar pesquisas, aplicar filtros e visualizar informações detalhadas.

Os dados são obtidos diretamente da API pública, sem necessidade de backend próprio ou banco de dados.

## 2. Funcionalidades

### Personagens

- Listagem de personagens.
- Exibição de imagens e informações.
- Pesquisa por nome.
- Filtros por status, espécie e gênero.
- Paginação integrada à API.
- Visualização detalhada de cada personagem.
- Consulta dos episódios em que cada personagem aparece.

### Episódios

- Listagem de episódios.
- Exibição de nome, código e data de exibição.
- Pesquisa por nome.
- Filtros por código do episódio.
- Paginação.
- Visualização detalhada dos episódios.
- Consulta dos personagens presentes em cada episódio.

### Recursos adicionais

- Interface responsiva.
- Tema escuro.
- Navegação por rotas.
- Cache de requisições.
- Tratamento de erros.
- Indicadores de carregamento.
- Persistência dos filtros na URL.

## 3. Tecnologias utilizadas

| Tecnologia | Versão | Finalidade |
|---|---|---|
| React | 19.3.1 | Construção da interface |
| React DOM | 19.3.1 | Renderização da aplicação |
| TypeScript | 6.0.3 | Tipagem estática |
| Vite | 8.4.2 | Servidor e build |
| Tailwind CSS | 4.3.5 | Estilização |
| React Router | 7.18.7 | Gerenciamento de rotas |
| TanStack Query | 5.108.7 | Requisições e cache |
| Lucide React | 1.91.0 | Ícones |
| ESLint | 10.17.0 | Análise estática |

As versões apresentadas correspondem às dependências registradas no projeto.

## 4. Requisitos de ambiente

Para instalar e executar a aplicação, são necessários:

| Requisito | Versão ou especificação |
|---|---|
| Node.js | 20.19+, 22.13+ ou 24+ |
| npm | Compatível com a versão instalada do Node.js |
| Git | Versão recente |
| Navegador | Chrome, Firefox, Edge ou Safari atualizado |
| Internet | Necessária para instalação e consumo da API |

**Recomendação:** utilizar Node.js 24 LTS ou uma versão LTS mais recente compatível com o projeto.

A compatibilidade do Node.js está definida no campo `engines` do arquivo `package.json`.

## 5. Sistemas operacionais compatíveis

A aplicação pode ser executada nos seguintes sistemas operacionais:

- Windows 10 e Windows 11 (64 bits).
- macOS 13.5 ou superior, em processadores Intel e Apple Silicon.
- Linux 64 bits, incluindo Ubuntu, Debian, Fedora e distribuições derivadas.

Não existem dependências específicas de um único sistema operacional.

## 6. Ferramentas necessárias

Antes de executar o projeto, instale:

**Node.js e npm**

Download: https://nodejs.org/pt

O npm é instalado junto com o Node.js.

**Git**

Download: https://git-scm.com/downloads

**Navegador**

Recomenda-se utilizar uma versão atualizada do Google Chrome, Mozilla Firefox, Microsoft Edge ou Safari.

Para verificar se as ferramentas estão instaladas, execute:

```bash
node -v
npm -v
git --version
```

## 7. Clonagem do repositório

Abra o terminal e execute:

```bash
git clone https://github.com/marconi-prog/dashboardRickAndMorty.git
```

Entre na pasta do projeto:

```bash
cd dashboardRickAndMorty
```

## 8. Instalação das dependências

Com o terminal aberto dentro da pasta do projeto, execute:

```bash
npm install
```

Esse comando instala todas as dependências necessárias para executar a aplicação, conforme definido no `package.json`.

Como alternativa, para instalar exatamente as versões registradas no `package-lock.json`, utilize:

```bash
npm ci
```

É necessário possuir conexão com a internet durante esse processo.

## 9. Inicialização da aplicação

Após instalar as dependências, execute:

```bash
npm run dev
```

O Vite iniciará o servidor de desenvolvimento.

A aplicação estará disponível no endereço:

```text
http://localhost:5173
```

Para encerrar a execução, pressione `Ctrl + C` no terminal.

### Build de produção

Para gerar os arquivos otimizados da aplicação, execute:

```bash
npm run build
```

Os arquivos serão gerados na pasta `dist/`.

Para visualizar a versão de produção localmente:

```bash
npm run preview
```

O endereço padrão será:

```text
http://localhost:4173
```

## 10. Endereço e porta local

A aplicação utiliza as seguintes configurações:

| Ambiente | Endereço | Porta |
|---|---|---|
| Desenvolvimento | http://localhost:5173 | 5173 |
| Pré-visualização | http://localhost:4173 | 4173 |

Essas configurações estão definidas no arquivo `vite.config.ts`.

Caso a porta 5173 esteja ocupada, o Vite poderá utilizar automaticamente outra porta disponível, informando o endereço correto no terminal.

### Rotas disponíveis

| Rota | Descrição |
|---|---|
| `/` | Redirecionamento para personagens |
| `/personagens` | Listagem de personagens |
| `/personagens/:id` | Detalhes do personagem |
| `/episodios` | Listagem de episódios |
| `/episodios/:id` | Detalhes do episódio |

## 11. API utilizada

O projeto utiliza a **The Rick and Morty API**, uma API REST pública e gratuita.

- Site oficial: https://rickandmortyapi.com
- Documentação: https://rickandmortyapi.com/documentation
- URL base: https://rickandmortyapi.com/api

A API não exige cadastro, autenticação ou chave de acesso.

As requisições são realizadas diretamente pelo navegador, sem necessidade de um servidor backend próprio.

## 12. Endpoints consumidos

Os principais endpoints utilizados são:

| Endpoint | Finalidade |
|---|---|
| `/character` | Listagem de personagens |
| `/character/{id}` | Detalhes de um personagem |
| `/character/{id1},{id2}` | Consulta de múltiplos personagens |
| `/episode` | Listagem de episódios |
| `/episode/{id}` | Detalhes de um episódio |
| `/episode/{id1},{id2}` | Consulta de múltiplos episódios |

As requisições utilizam o método HTTP `GET`.

Os filtros e parâmetros de paginação são enviados diretamente à API.

## 13. Necessidade de conexão com a internet

**Sim. A aplicação necessita de conexão com a internet.**

A conexão é necessária em dois momentos:

1. **Instalação:** para baixar as dependências do projeto utilizando npm.
2. **Execução:** para consultar personagens, episódios e imagens disponibilizados pela Rick and Morty API.

Sem conexão com a internet, a aplicação poderá ser inicializada localmente, mas não conseguirá carregar os dados externos.

Caso a API esteja indisponível, a aplicação apresentará uma mensagem de erro e permitirá tentar novamente.

## 14. Execução em outro computador

Para executar o projeto em outro computador, siga os procedimentos:

1. Instale o Node.js em https://nodejs.org/pt.
2. Instale o Git em https://git-scm.com/downloads.
3. Abra o terminal.
4. Clone o repositório:

```bash
git clone https://github.com/marconi-prog/dashboardRickAndMorty.git
```

5. Acesse a pasta:

```bash
cd dashboardRickAndMorty
```

6. Instale as dependências:

```bash
npm install
```

7. Inicialize a aplicação:

```bash
npm run dev
```

8. Acesse o endereço:

```text
http://localhost:5173
```

Não é necessário configurar banco de dados, backend, arquivo `.env` ou chave de autenticação da API.

## 15. Scripts disponíveis

O projeto disponibiliza os seguintes comandos:

| Comando | Descrição |
|---|---|
| `npm run dev` | Inicializa o servidor de desenvolvimento |
| `npm run build` | Verifica os tipos e gera o build de produção |
| `npm run preview` | Executa a pré-visualização do build |
| `npm run typecheck` | Executa a verificação de tipos |
| `npm run lint` | Executa a análise estática com ESLint |

## 16. Estrutura do projeto

```text
dashboardRickAndMorty/
├── public/
├── docs/
│   └── screenshots/
├── src/
│   ├── components/
│   │   ├── characters/
│   │   ├── episodes/
│   │   ├── layout/
│   │   └── ui/
│   ├── hooks/
│   ├── layouts/
│   ├── lib/
│   ├── pages/
│   ├── routes/
│   ├── services/
│   ├── styles/
│   ├── types/
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── package-lock.json
├── vite.config.ts
├── tsconfig.json
└── eslint.config.js
```

## 17. Solução de problemas

| Problema | Solução |
|---|---|
| Node.js não encontrado | Instale o Node.js e reinicie o terminal. |
| npm não reconhecido | Verifique a instalação do Node.js e o PATH. |
| Erro de dependências | Execute `npm install` novamente. |
| Porta 5173 ocupada | Utilize o endereço alternativo informado pelo Vite. |
| API indisponível | Verifique a conexão com a internet e tente novamente. |
| Página sem dados | Confira a disponibilidade da API externa. |

## 18. Limitações conhecidas

- A aplicação depende da disponibilidade da API externa.
- Não possui backend próprio.
- Não possui banco de dados local.
- Os dados são carregados por requisições HTTP.
- A utilização das funcionalidades de consulta depende de conexão com a internet.
- A API pode apresentar limitações temporárias de requisições.

## 19. Licença

Este projeto está disponibilizado sob a licença MIT.

Consulte o arquivo [LICENSE](./LICENSE) para obter mais informações.

Rick and Morty é uma propriedade de seus respectivos detentores de direitos autorais. Este projeto possui finalidade acadêmica e utiliza informações disponibilizadas publicamente pela The Rick and Morty API.
