# banco-react (Semana 8)

O painel de clientes e contas da Semana 7, agora ligado à API do Projeto 1.
É o resultado da Parte A do Mãos à Obra da Semana 8 de Programação Web (UEPB, 2026.2).

O que este projeto mostra:

- `useEffect` buscando os dados na API quando a página aparece;
- os quatro estados de tela: carregando, erro (com "Tentar de novo"), vazio e sucesso;
- cadastro, edição e remoção pela API, com a mensagem de erro da API no aviso;
- rotas com o React Router: `/` (clientes), `/contas` e a página de endereço não encontrado;
- `VITE_API_URL` para apontar para a API publicada, e `vercel.json` para as rotas funcionarem no deploy.

## Do que ele precisa

1. **Node 22.12 ou superior** (`node -v`).
2. **A API da disciplina rodando em `http://localhost:3000`**: a pasta `s3/banco-api` do seu repositório do Projeto 1, ou a do `S5_banco-api-sqlite.zip`, do material da Semana 5.
3. **Uma linha a mais no CORS da API.** Em `s3/banco-api/src/app.js`, acrescente a porta do Vite à lista de origens:

```js
app.use(cors({
  origin: [
    'http://localhost:5500',
    'http://127.0.0.1:5500',
    'http://localhost:5173',   // Semana 8: o Vite (React)
  ],
}));
```

## Como rodar

Em um terminal, a API:

```bash
cd s3/banco-api
npm install
npm run dev
```

Em outro terminal, este projeto:

```bash
npm install
npm run dev
```

Abra `http://localhost:5173`.

## Comandos

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento, na porta 5173 |
| `npm run lint` | Confere o código com o ESLint |
| `npm run build` | Gera a pasta `dist/`, que é o que vai para o deploy |
| `npm run preview` | Serve a pasta `dist/` na porta 4173, para conferir o build |

## Estrutura

```
src/
├── main.jsx            # ponto de entrada: StrictMode e BrowserRouter
├── App.jsx             # a moldura: cabeçalho e rotas
├── config.js           # onde a API mora (VITE_API_URL ou localhost:3000)
├── api.js              # camada HTTP: fetch, JSON e status
├── services/           # o que a tela pode pedir à API, com as validações do front
├── components/         # cabeçalho, aviso, formulários, listas e estados de lista
└── pages/              # uma página por rota
```

## Observações

- O `package.json` usa o React Router 7. Com Node 22.22 ou superior, `npm install react-router@latest` instala a versão 8. O código deste projeto é o mesmo nas duas.
- Em desenvolvimento, cada página faz a busca duas vezes: é o `StrictMode` testando o efeito. No build, é uma vez.
- O `npm run preview` usa a porta 4173, que não está no CORS da API. Para testar o build com dados, acrescente `http://localhost:4173` à lista de origens.
