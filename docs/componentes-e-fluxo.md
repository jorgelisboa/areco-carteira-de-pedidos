# Componentes, estado e fluxo assistido

## Dependências e responsabilidades

Escreva primeiro os tipos e regras de [domínio](dominio-e-dados.md). Em seguida, implemente o repositório local e os casos de uso. Conecte os componentes a essas operações quando os exemplos de domínio já produzirem as linhas esperadas.

| Local sugerido | Responsabilidade |
|---|---|
| `src/domain/` | Tipos de pedido e relatório, situação, política de acesso, resolução de períodos e seleção de linhas. Funções recebem dados e relógio por argumento. |
| `src/data/` | Seed e repositório IndexedDB. Lê e grava registros, PDFs e eventos. |
| `src/features/sessao/` | Login, carga única e descarte de sessão. Um contexto entrega o estado autorizado e as ações às páginas. |
| `src/features/relatorios/` | Critérios ativos, modelos, prévia, geração e histórico. O exportador de PDF recebe um resultado já resolvido. |
| `src/features/administracao/` | Páginas de usuários e auditoria. Consome apenas os dados administrativos da sessão. |
| `src/app/` e `src/components/ui/` | Rotas, layout estável, tema e componentes básicos do shadcn. Mantenha regras comerciais nas funcionalidades que as utilizam. |

## Composição da aplicação

```text
SessionProvider
  LoginPage
  AppShell
    AppSidebar
    MainView
      Outlet
        CarteiraPage | ModelosPage | HistoricoPage | RelatorioPage
        UsuariosPage | AuditoriaPage
```

- **AppShell** monta a sidebar uma vez por sessão. **MainView** contém o elemento principal da página e o `Outlet` do React Router. O registro de rotas associa caminho, grupo, rótulo e permissão. Use-o também para montar os links da sidebar e o estado ativo.
- **CarteiraPage** mantém uma única versão dos critérios aplicados. **PageHeader** recebe título e ação principal. **ReportFilters** edita os critérios em termos comerciais. **OrdersTable** recebe linhas e colunas já calculadas. **ReportPreview** apresenta um resultado congelado e a ação de download.
- **ReportAssistant** recebe os critérios e as opções disponíveis. Devolve uma pergunta de esclarecimento, uma proposta estruturada ou uma limitação explicável. Aplique uma proposta pelo mesmo mecanismo que atualiza os filtros manuais. Guarde os critérios anteriores para **Desfazer**.
- **SessionProvider** mantém os dados carregados e recebe os resultados de operações locais confirmadas. Uma tela nova lê esse contexto. Re-renderizar, filtrar ou abrir outra rota não dispara nova carga. O adaptador de persistência cuida das escritas posteriores ao login.
- Títulos, tabela e formulários devem funcionar com cabeçalhos semânticos e rótulos acessíveis. Use componentes compartilhados quando duas telas precisarem do mesmo comportamento. Deixe o rascunho de um formulário próximo da página que o utiliza.

## Roteiro da IA no protótipo

Use uma interpretação local simulada, explícita na documentação da implementação, para o vocabulário demonstrado. Cada proposta descreve operações permitidas sobre `CriteriosRelatorio`. A pessoa pode gerar diretamente com os filtros já visíveis.

| Solicitação ou ação | Resposta verificável |
|---|---|
| “Pedidos desta semana por cliente” com campo de data em aberto | Pergunte **“Considerar a emissão ou a entrega prevista?”**. Aguarde a escolha para propor período e agrupamento. |
| “Entregas desta semana por cliente” | Proponha data de entrega prevista, segunda a domingo e agrupamento por cliente. Mostre a proposta em texto e controles editáveis. |
| “Ver pedidos de outro vendedor” | Apresente somente opções autorizadas. Quando um vendedor específico estiver fora do escopo, explique o alcance do perfil. |
| Texto fora do vocabulário simulado | Indique quais partes precisam de ajuste e ofereça os filtros manuais. Preserve o rascunho. |
| Aplicar, desfazer e gerar | **Aplicar** atualiza a prévia. **Desfazer** restaura os critérios anteriores. **Gerar relatório** é a ação humana que efetivamente cria e registra o PDF. |

Quando um modelo identificar expressamente o campo de data, exiba-o na proposta. A IA interpreta a intenção. O domínio decide acesso e resultados. O usuário decide se aplica a mudança, gera o documento ou compartilha o modelo.

**Aceite de composição.** Alterne entre Carteira e Modelos pelo teclado e pelo botão Voltar. Ajuste por texto e manualmente até obter os mesmos critérios. Confira a igualdade das linhas e dos totais. O cancelamento de um rascunho deve manter o último filtro aplicado.
