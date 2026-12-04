# Sidebar e páginas

O vídeo organiza os relatórios dentro de módulos de negócio e mostra **Carteira de Pedidos**, edição da consulta e teste de impressão. Preserve o ponto de entrada comercial. No protótipo, o usuário trabalha com pedidos, clientes e datas. Os critérios visíveis descrevem a consulta que será realizada ao gerar o relatório. [Vídeo de referência](https://www.youtube.com/watch?v=QpcC_8txLrc)

## Mapa da primeira versão

| Grupo e item da sidebar | Rota | Quem acessa | O que a página faz |
|---|---|---|---|
| Comercial → Carteira de pedidos | `/comercial/carteira` | Analista e gestor | Abre os pedidos permitidos. Ajusta data de emissão ou entrega prevista, período, cliente, vendedor, situação, colunas e agrupamento. Permite gerar relatório ou salvar o recorte como modelo. |
| Comercial → Modelos de relatório | `/comercial/modelos` | Analista e gestor | Lista modelos padrão, pessoais e da equipe. **Usar modelo** abre a Carteira com os critérios preenchidos. O gestor pode confirmar o compartilhamento de um modelo com a equipe. |
| Atividade → Relatórios gerados | `/atividade/relatorios` | Analista e gestor | Lista as execuções concluídas do próprio usuário com data, autor, título e quantidade de pedidos. Um clique abre o resultado salvo. |
| Administração → Usuários e cargos | `/administracao/usuarios` | Administrador | Lista contas fictícias, cargo, equipe e resumo dos acessos. Na primeira versão, a página é de consulta. |
| Administração → Auditoria | `/administracao/auditoria` | Administrador | Filtra eventos por autor, período e resultado. Exibe ação, horário, identificador da execução e resumo dos critérios, preservando o escopo administrativo. |

A rota pública `/login` fica fora da sidebar. O detalhe `/atividade/relatorios/:id` abre dentro do grupo Atividade e mostra os filtros aplicados, a tabela congelada e **Baixar PDF**. O rodapé da sidebar contém nome, cargo e **Sair**. Grupos sem páginas acessíveis são omitidos. Esta versão concentra as funções comerciais e administrativas em destinos funcionais.

## Comportamento de navegação

- Depois da entrada, analista e gestor chegam à Carteira. Administrador chega à Auditoria. O link selecionado acompanha a URL, inclusive ao usar Voltar e Avançar.
- Abrir uma URL protegida sem sessão leva ao login. Uma rota fora do cargo informa **“Seu perfil não tem acesso a esta área”** e oferece retorno à página inicial do cargo. Um identificador inexistente ou inacessível mostra **“Relatório indisponível”**.
- Em **Modelos**, a pessoa vê o escopo de cada item. Abrir um modelo compartilhado resolve os critérios para a carteira de quem abriu. Valores relativos como “esta semana” são calculados ao usar o modelo.
- Na Carteira, **Gerar relatório** já usa os filtros visíveis. No sucesso, abra o detalhe salvo. O histórico reabre esse mesmo resultado. O clique em **Baixar PDF** recupera o arquivo daquela execução.

## Estados que fazem parte do fluxo

| Situação | Resposta esperada |
|---|---|
| Carregando a sessão ou gerando PDF | Identifique a operação em andamento, preserve o contexto e impeça envio duplicado. |
| Filtros sem pedidos | Exiba o período e o campo de data usados, contagem zero e **Ajustar filtros**. Uma emissão solicitada pode produzir um relatório identificado com zero pedidos. |
| Histórico ou modelos pessoais vazios | Aponte a ação útil, **Abrir carteira** ou **Salvar como modelo**. Mantenha os modelos padrão disponíveis. |
| Falha de geração ou persistência | Preserve critérios, diga qual ação falhou e ofereça **Tentar novamente**. O histórico contém apenas resultados concluídos. |
| Ajuste por IA | Mostre os critérios propostos com **Aplicar** e **Descartar**. Depois de aplicar, ofereça **Desfazer**. |
