# Loja Esportiva · Clientes e pedidos

Sávio da Costa Silva · Programação Web · UEPB · Projeto 2

A equipe de atendimento pode cadastrar clientes, atualizar contatos e acompanhar os pedidos de cada cliente. A aplicação usa React, Vite, Bootstrap e React Router. Os registros ficam no SQLite da API do Projeto 1.

- [Aplicação publicada na Vercel](https://progweb-p2-savio-silva.vercel.app/)
- [API da loja no Render](https://p1-savio-api.onrender.com)
- [Código do Projeto 1](https://github.com/saviodcsilva/progweb-p1-savio-silva)
- [Protótipo navegável no Figma](https://www.figma.com/proto/1pkgfwzVHc5MX0RdjPFQeb/Projeto-2---S%C3%A1vio-da-Costa-Silva?node-id=2-2&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=2%3A2)
- [Wireframe, problemas da S6 e teste de uso](PROTOTIPO.md)

## Execução local

Use Node 22.12 ou superior. Clone os dois repositórios. No Projeto 1, copie `backend/.env.example` para `backend/.env` se ainda não existir. Inclua `http://localhost:5173` em `CORS_ORIGIN`, separando as origens por vírgula, sem espaços.

No primeiro terminal, a partir do Projeto 1, inicie a API em http://localhost:3000.

```sh
cd backend
npm ci
npm run dev
```

No segundo terminal, a partir do Projeto 2, inicie o frontend.

```sh
cd frontend
npm ci
npm run dev -- --port 5173 --strictPort
```

Abra http://localhost:5173. Para trocar a API, crie `frontend/.env` conforme o exemplo e reinicie o Vite. Dentro de `frontend`, use `npm run lint` e `npm run build` para validar o código.

## Rotas

| Caminho | Operações |
| --- | --- |
| `/` | Listar, cadastrar, editar e remover clientes. O telefone é opcional. |
| `/pedidos` | Listar, registrar, editar e remover pedidos. Cada pedido tem um cliente, um total positivo e um status. |
| Demais caminhos | Exibir página não encontrada e oferecer retorno à lista de clientes. |

As duas listas indicam carregamento, erro com nova tentativa, ausência de registros e sucesso. Para excluir um cliente com pedidos, é necessário remover primeiro os pedidos vinculados.

## O que mudou depois da avaliação da S6

| Problema | Solução |
| --- | --- |
| O subtítulo descrevia tecnologias. | O cabeçalho identifica a loja e oferece as opções Clientes e Pedidos. O título indica a seção atual. |
| A confirmação era genérica. | O aviso informa o nome da pessoa e a operação realizada. |
| O erro de e-mail aparecia longe do campo. | O formulário preserva os valores, direciona o foco ao e-mail e associa a mensagem ao campo com aria-describedby. |

O teste da S7 também apontou a falta da opção Editar. Agora é possível corrigir os contatos sem remover o cadastro.

## Organização e publicação

As páginas definem quais serviços e componentes usar. O componente Painel controla a busca, as tentativas e a edição. Os serviços preparam os dados e chamam `src/api.js`, que trata as respostas HTTP. A pasta `s8/banco-react` contém a atividade bancária separada e usa a API de `s3/banco-api` do Projeto 1.

A Vercel usa a pasta `frontend` e recebe `VITE_API_URL` com a URL HTTPS da API. O arquivo `vercel.json` encaminha rotas internas ao index.html. No Render, inclua a origem da aplicação em `CORS_ORIGIN`. O primeiro acesso pode demorar enquanto o serviço gratuito inicia.
