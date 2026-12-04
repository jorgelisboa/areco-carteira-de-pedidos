# Entidades e regras de negócio

Comece pelo vocabulário que a área comercial reconhece. Modele os registros e rode os exemplos abaixo antes de construir telas. O banco da demonstração é local e contém somente dados fictícios.

## Entidades e relações

| Tipo | Dados mínimos e significado |
|---|---|
| `Equipe` | Identificador e nome. Agrupa vendedores e define o alcance do gestor. |
| `Usuario` | Identificador, nome fictício, cargo e vínculo comercial. Um analista tem um vendedor e uma equipe associados. Um gestor tem uma equipe. O administrador atua sobre cadastros e eventos. |
| `Vendedor` e `Cliente` | Vendedor pertence a uma equipe. Cliente tem identificador e nome de exibição. O pedido guarda seus vínculos com ambos. |
| `Pedido` | Identificador, número legível, cliente, vendedor, emissão, entrega prevista, entrega realizada opcional, cancelamento e valor em centavos de real. Cada linha da carteira representa um pedido. |
| `CriteriosRelatorio` | Campo de data (emissão ou entrega prevista), período, cliente, vendedor, situação, colunas e agrupamento opcional por cliente ou vendedor. É o contrato comum da interface, dos modelos e da assistência por IA. |
| `ModeloRelatorio` | Identificador, título, critérios, origem padrão ou autor, visibilidade pessoal ou de equipe e equipe quando aplicável. Pode guardar um período relativo, como “esta semana”. |
| `RelatorioGerado` | Identificador da execução, autor, instante, título, critérios com datas resolvidas, colunas, linhas congeladas com os nomes exibidos, total em centavos e PDF daquela geração. |
| `EventoAuditoria` | Identificador, instante, ator, ação, resultado e identificador da execução quando aplicável. Para relatório, guarde campo de data, período, contagem e motivo de falha quando houver. Para compartilhamento, identifique o modelo e a equipe. |

Use chaves estáveis para vínculos e inteiros para somas monetárias. Guarde datas comerciais como `AAAA-MM-DD` e instantes de eventos com fuso. Apresente datas e valores em pt-BR. Um período inclui as duas datas-limite. A semana da demonstração vai de segunda a domingo no fuso de São Paulo.

**Situação do pedido.** Avalie nesta ordem: cancelado, entregue, atrasado e em aberto. Um pedido pendente fica atrasado quando a previsão é anterior à data de referência. A linha congelada guarda a situação exibida no momento da emissão do relatório.

## Escopo por cargo

| Decisão | Analista | Gestor | Administrador |
|---|---|---|---|
| Visualizar pedidos, gerar relatório | Do próprio vendedor | Da própria equipe | Sem acesso comercial |
| Visualizar clientes e vendedores nos filtros | Presentes no seu escopo | Presentes no seu escopo | Sem filtros comerciais |
| Usar modelos | Padrão, próprios e compartilhados com sua equipe | Mesmo alcance | Sem acesso comercial |
| Salvar modelo pessoal / compartilhar com equipe | Salvar pessoal | Salvar pessoal e compartilhar com sua equipe | Sem acesso comercial |
| Consultar histórico e baixar PDF | Próprias execuções | Próprias execuções | Consulta somente os metadados de auditoria |
| Consultar usuários, cargos e eventos | — | — | Sim |

Aplique a mesma política ao carregar dados, executar ações locais e abrir resultados por identificador. Se um pedido de IA mencionar um vendedor fora do alcance, informe a limitação e preserve os critérios atuais. Filtre também as opções dos seletores. Em produção, a autorização exigiria validação em um serviço confiável. Aqui ela demonstra a regra usando dados sintéticos no navegador.

## Base de demonstração

Gere uma base única com Faker em pt-BR, semente fixa e data comercial de referência **02/12/2026**, visível no seletor de período. Mantenha esse relógio injetável. Os horários da auditoria registram a execução efetiva. Crie duas equipes e pelo menos dois vendedores na equipe do gestor demonstrado. Inclua clientes recorrentes para que agrupar altere de fato a leitura.

Reserve os exemplos abaixo como registros explícitos e complete a base com o gerador. Todos os quatro exemplos estão em aberto na data de referência. Os resultados da última coluna consideram o subconjunto desses quatro pedidos.

| Pedido | Vendedor e equipe | Emissão | Entrega prevista | Entra em “entregas desta semana”? |
|---|---|---|---|---|
| P-101 | Vendedor da analista, Sul | 26/11/2026 | 04/12/2026 | Sim para a analista e para o gestor Sul |
| P-102 | Vendedor da analista, Sul | 01/12/2026 | 08/12/2026 | Fica fora. Entra no filtro de emissão desta semana. |
| P-103 | Outro vendedor, Sul | 21/11/2026 | 03/12/2026 | Sim para o gestor Sul |
| P-104 | Vendedor, Norte | 24/11/2026 | 04/12/2026 | Visível somente a um perfil comercial com acesso à carteira Norte |

Inclua entre os demais pedidos exemplos cancelados, entregues e pendentes com previsão vencida. Use semente e data-base fixas para obter o mesmo conjunto após reiniciar o navegador. [Faker e localização](https://fakerjs.dev/guide/localization.html) · [Geração reproduzível](https://fakerjs.dev/guide/usage.html)

## Carga única e relatórios

1. **Entrada.** A aplicação chama o serviço local `abrirSessao(usuarioId)` uma vez por entrada. Ele inicializa a base se necessário, recupera o histórico persistido e devolve apenas o conjunto permitido. Um manifesto com as três contas fictícias basta para o seletor anterior ao login. Use a memória da sessão para navegar e filtrar. Ao atualizar o navegador, reabra a sessão uma única vez para a identidade da aba, se houver.
2. **Consulta.** A função pura que seleciona pedidos recebe o conjunto autorizado e os critérios. Resolve as datas, filtra, agrupa e calcula os totais. Tabela, contagem e exportação partem desse mesmo resultado. Paginar a tela é uma decisão de apresentação. O PDF contém todas as linhas selecionadas.
3. **Geração.** Ao clicar em **Gerar relatório**, capture os critérios atuais e crie um identificador para a tentativa. Gere o PDF a partir do resultado congelado. Grave resultado, arquivo e evento de sucesso em uma transação local. Atualize o estado em memória depois da confirmação da gravação.
4. **Falha e repetição.** Se a geração ou a gravação falhar, mantenha os filtros, informe o erro e ofereça nova tentativa. Registre a falha quando o armazenamento estiver disponível. Um duplo clique ou a repetição da mesma gravação deve produzir um único resultado concluído para aquela tentativa.
5. **Leitura posterior.** O histórico reabre as linhas, totais e PDF da execução. Um modelo, por sua vez, permite rodar novamente os critérios. Antes de devolver um PDF guardado, valide o acesso ao registro pela sessão ativa.

**Aceite de domínio.** Verifique os quatro casos da tabela, uma consulta vazia, a soma de valores em centavos e o acesso direto ao PDF de outro usuário. Um resultado salvo continua igual depois de mudar os filtros e recarregar a aplicação.
