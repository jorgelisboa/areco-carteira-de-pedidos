# Planejamento do protótipo Areco

## Objetivo da próxima versão

Consolidar uma demonstração de ponta a ponta em que uma pessoa entra com seu cargo, consulta somente os pedidos autorizados, cria ou ajusta filtros, gera um relatório congelado em PDF e consegue explicar os critérios usados. O administrador acompanha a operação inteira por um painel com indicadores, relatórios e auditoria.

## Revisão dos componentes principais

| Componente | Estado atual | Próximo cuidado |
|---|---|---|
| `AppShell` e `MainView` | Mantém a sidebar, cabeçalho, rota ativa, navegação responsiva e `Outlet`. | Centralizar o registro de permissões e adicionar estados de rota protegida e carregamento. |
| `AppSidebar` | Mostra grupos e itens conforme o cargo, permite recolher no desktop e abre como painel no celular. | Cobrir foco, retorno ao botão de menu e estados de grupo aberto em testes de interface. |
| `LoginPage` e `SessionProvider` | Escolhe uma conta fictícia e carrega a sessão uma vez. | Separar o manifesto de contas do carregamento da base e registrar falhas de entrada para auditoria. |
| `CarteiraPage` | Combina filtros manuais, filtro rápido, prévia e ação de geração. | Extrair `ReportFilters`, persistir rascunho e adicionar desfazer para alterações assistidas. |
| `FiltroAssistente` | Oferece chat local e condição SQL limitada, com proposta revisável. | Manter linguagem natural como adaptador substituível, mostrar campos afetados e testar casos ambíguos. |
| `OrdersTable` | Renderiza as mesmas linhas usadas no total e no PDF. | Adicionar ordenação explícita, paginação somente visual e estado vazio com ação de ajuste. |
| `gerarRelatorio` e `pdf` | Congela linhas, soma valores, gera PDF e grava relatório e auditoria em transação local. | Garantir idempotência por tentativa, falha recuperável e validação de acesso ao arquivo. |
| `DashboardPage` | Mostra indicadores e gráfico de situação para o administrador. | Derivar os indicadores de uma função de domínio e permitir período de referência selecionável. |

## Ordem de implementação

### 1. Contratos de domínio

- Definir `CriteriosRelatorio`, `PropostaFiltro`, `RelatorioGerado` e `EventoAuditoria` como contratos compartilhados.
- Criar funções puras para situação, período, escopo por cargo, agrupamento e totais.
- Injetar a data de referência em todas as consultas e no dashboard.
- Cobrir permissões, datas-limite inclusivas, consulta vazia, soma em centavos e pedidos cancelados.

### 2. Sessão e persistência local

- Manter uma única carga por entrada com dados já autorizados.
- Versionar o IndexedDB e tratar migração de dados antigos.
- Separar operações de leitura, emissão de relatório, compartilhamento e auditoria.
- Validar o cargo novamente ao abrir uma rota ou relatório por identificador.

### 3. Carteira e filtros

- Extrair os filtros em um componente controlado por `CriteriosRelatorio`.
- Permitir campo de data, período, cliente, vendedor, situação e agrupamento.
- Exibir o resumo dos filtros aplicados acima da tabela e no detalhe salvo.
- Adicionar salvar como modelo e reabrir modelo sem perder o contexto da sessão.

### 4. Assistência por IA

- Manter a interpretação local como fallback determinístico.
- Definir uma interface de adaptador para trocar o interpretador por um modelo menor depois.
- Mostrar proposta, campos alterados, limitações de escopo e ações `Aplicar`, `Descartar` e `Desfazer`.
- Nunca permitir que a IA gere, compartilhe ou altere dados sem a ação explícita da pessoa.
- Não executar SQL livre. Converter somente uma gramática de filtros permitida em critérios de domínio.

### 5. Relatórios, PDF e auditoria

- Fazer a tabela e o PDF consumirem o mesmo resultado congelado.
- Registrar tentativa, sucesso ou falha, autor, critérios resolvidos, contagem e total.
- Bloquear envio duplicado e manter filtros na tela depois de uma falha.
- Testar download por autor, gestor e administrador.

### 6. Administração e acabamento

- Completar dashboard com período, filtros e indicadores derivados do domínio.
- Manter relatórios gerados com filtros por autor, período, quantidade e resultado.
- Adicionar estados de carregamento, erro, vazio e confirmação nas páginas administrativas.
- Revisar teclado, foco, contraste, rolagem de tabela e largura de 390 px e 1280 px.

## Critérios de aceite

- A analista vê apenas a própria carteira e os próprios relatórios.
- O gestor vê todos os vendedores da equipe e pode compartilhar modelos permitidos.
- O administrador vê todos os módulos, pedidos, relatórios, usuários e eventos.
- “Entregas atrasadas desta semana” gera uma proposta revisável e altera a prévia somente depois de `Aplicar filtro`.
- Uma condição SQL fora da gramática permitida é recusada sem tocar nos dados.
- O PDF contém as mesmas linhas, filtros, total e situação exibidos na tela.
- Uma falha de geração preserva os critérios e permite tentar novamente.
- O histórico não mostra resultados incompletos.
- `npm run typecheck`, `npm run lint`, `npm test` e `npm run build` passam antes da gravação da demonstração.

## Fora do escopo

- Backend real, API externa ou banco de produção.
- Execução de SQL livre contra dados da empresa.
- Automação que publica, compartilha ou altera dados sem revisão humana.
- Construção de todos os módulos do ERP.
