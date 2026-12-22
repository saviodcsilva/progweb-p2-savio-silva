# Protótipo — Projeto 2

**Autor** Sávio da Costa Silva · Ciência da Computação · UEPB

## O produto

A Loja Esportiva permite que a equipe de atendimento cadastre clientes, confira seus contatos e remova cadastros da lista.

## Telas do fluxo principal

1. **Clientes** — consultar a lista e começar um cadastro.
2. **Novo cliente** — preencher nome, e-mail e telefone opcional. Se o e-mail já existir, corrigir o endereço sem perder os outros dados.
3. **Lista atualizada** — conferir o nome no aviso de sucesso e a nova linha na lista.

O protótipo prevê quatro estados da lista. Quando vazia, ela orienta a fazer o primeiro cadastro. Durante a espera, exibe “Carregando clientes…”. Se a consulta falhar, oferece “Tentar de novo”. No sucesso, exibe os registros e o resultado da ação. Na S7, o React usa dados locais. Espera e falha da consulta pertencem ao protótipo.

## Os três problemas do Projeto 1 que este projeto resolve

| Nº no REL_HEURISTICA.md | Problema | Heurística | Gravidade (0–4) | Como resolvo |
|---|---|---|---|---|
| 1 | O subtítulo descrevia as tecnologias da página. | 8 — Estética e design minimalista | 1 | O cabeçalho identifica a tarefa como “Cadastro de clientes”. |
| 2 | A mensagem de sucesso não dizia quem entrou na lista. | 1 — Visibilidade do estado do sistema | 1 | O aviso inclui o nome do cliente cadastrado. |
| 3 | O aviso de e-mail duplicado ficava longe do campo. | 9 — Reconhecer e corrigir erros | 2 | O formulário mostra a orientação junto ao campo, associa o texto ao e-mail e leva o foco até ele. |

As três mudanças estão implementadas no frontend da S7.

## Wireframe e componentes

Os números no desenho correspondem aos problemas da S6. O 1 marca o cabeçalho, o 2 indica onde aparece o aviso e o 3 identifica o campo de e-mail. As setas à direita mostram que cada linha é uma instância de ItemCliente.

![Wireframe da tela de clientes desenhado no papel](docs/s7/wireframe.jpg)

- **Cabecalho** identifica a loja e a tarefa. **Aviso** apresenta o resultado da ação.
- **FormCliente** controla nome, e-mail e telefone. Envia os valores ao componente pai e limpa os campos apenas quando o cadastro dá certo.
- **ListaClientes** mostra a tabela ou a orientação para o primeiro cadastro. Cada **ItemCliente** representa um registro e oferece a opção de removê-lo.
- **Estado** — App guarda a lista e o aviso. FormCliente guarda os três valores digitados. A quantidade de clientes é calculada a partir da lista.

## Link do Figma

[Inserir o link de apresentação depois de verificar o acesso em janela anônima.]

## Teste com uma pessoa

- Participante — [primeiro nome ou relação com o autor]
- Tarefa proposta — cadastrar um cliente e conferir se ele apareceu na lista.
- Primeira dificuldade observada — [em que tela aconteceu e o que a pessoa fez]
- Segunda dificuldade observada — [em que tela aconteceu e o que a pessoa fez]
