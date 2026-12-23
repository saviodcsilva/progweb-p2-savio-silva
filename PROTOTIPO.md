# Protótipo — Projeto 2

**Autor** Sávio da Costa Silva · Ciência da Computação · UEPB

## O produto

A Loja Esportiva permite que a equipe de atendimento cadastre clientes, confira seus contatos e remova cadastros da lista.

## Link do Figma

[Abrir o protótipo da Loja Esportiva](https://www.figma.com/proto/1pkgfwzVHc5MX0RdjPFQeb/Projeto-2---S%C3%A1vio-da-Costa-Silva?node-id=2-2&t=RfRJROpYuFZ1LDSL-0&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=2%3A2)

## Telas do fluxo principal

1. **Lista inicial (01)** — A lista começa com Ana Lima, Bruno Souza e Carla Dias. A opção **Preencher exemplo** simula o preenchimento do formulário.
2. **Cadastro preenchido (02)** — O formulário mostra os dados de Marina Costa. A ação **Cadastrar cliente** conclui o cadastro.
3. **Cadastro concluído (04)** — A confirmação identifica Marina Costa pelo nome. A lista passa de três para quatro clientes e mostra Marina na última linha. O botão **Voltar à lista inicial** permite repetir o fluxo.

O cenário **E-mail duplicado (03)** mostra o endereço de Ana Lima no cadastro de Marina. O campo destaca o problema e exibe a mensagem “Este e-mail já está cadastrado”. A opção **Corrigir e-mail** permite retomar o formulário com o endereço de Marina.

## Estados da lista

| Estado | Tela | O que a pessoa vê |
|---|---|---|
| Vazio | 05 | O contador indica zero e a tela orienta a usar o formulário para cadastrar o primeiro cliente. |
| Carregando | 06 | Um indicador de espera acompanha a mensagem “Carregando clientes…”. |
| Erro | 07 | A mensagem informa que a lista não carregou e oferece o botão **Tentar de novo**. |
| Sucesso | 01 e 04 | A tabela mostra os contatos e a quantidade de clientes. Após o cadastro, o aviso confirma a inclusão. |

O Figma simula o carregamento e a falha de consulta. Na S7, a aplicação React usa dados locais e restaura a lista inicial ao recarregar a página.

## Os três problemas do Projeto 1 que este projeto resolve

| Nº no REL_HEURISTICA.md | Problema | Heurística | Gravidade (0–4) | Como resolvo |
|---|---|---|---|---|
| 1 | O subtítulo descrevia as tecnologias da página. | 8 — Estética e design minimalista | 1 | O Figma orienta a cadastrar e gerenciar contatos. No React, o subtítulo é “Cadastro de clientes”. |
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

No Figma, a biblioteca reúne botões, campos de formulário, avisos e linhas da tabela.

## Teste com uma pessoa

**Érica Fernandes** — A tarefa proposta foi cadastrar um cliente no protótipo e conferir se ele aparecia na lista.

A pessoa considerou o cadastro intuitivo. Disse que as opções estavam visíveis e que os rótulos facilitavam a identificação dos campos.

1. **Dificuldade para corrigir dados.** Na lista de clientes, a pessoa encontrou apenas a opção **Remover**. Sentiu falta de **Editar** para corrigir um erro de cadastro ou atualizar o telefone ou o e-mail de um cliente.
2. **Dúvida sobre a idade dos clientes.** Ao comentar o formulário, a pessoa perguntou se a loja permite cadastrar menores de idade. O protótipo não informa se há restrição de idade. A dúvida surgiu na conversa após o teste e não impediu o cadastro.

A pessoa também sugeriu incluir a data de nascimento para oferecer descontos ou lembranças de aniversário. Antes de acrescentar o campo, vale definir com a loja se essa informação é necessária.
