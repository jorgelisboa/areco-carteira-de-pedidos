# Tema Areco para o protótipo

## Evidências do site

A página inicial carrega Inter no corpo e declara também a família Harabara. No tema padrão claro, o CSS associa o destaque de ação ao tom terracota da escala terciária, o texto forte a um grafite azulado e a superfície ao branco. Os controles médios têm 44 px de altura. Os tokens de campo e cartão têm raio de 4 px. O mesmo CSS contém uma variante chamada `arc` com outros valores. A referência abaixo é a raiz padrão do site consultada em 2 de dezembro de 2026. [Página inicial](https://www.areco.com.br/) · [CSS de cores e medidas](https://www.areco.com.br/_next/static/chunks/9a4c2d8a7607bbdd.css) · [CSS das fontes](https://www.areco.com.br/_next/static/chunks/85e2ac62087a5f1c.css)

O cabeçalho usa o arquivo transparente `ArecoNew.png`, com marca branca e proporção de 1540 × 422. Use esse arquivo sobre o grafite na sidebar e em uma pequena faixa grafite no login. Preserve a proporção, deixe 12 px livres em volta e dê ao logo o nome acessível “Areco”. Na implementação, guarde uma cópia local para que a aplicação também abra offline. [Logo referenciado pelo cabeçalho](https://www.areco.com.br/ArecoNew.png)

## Tokens do protótipo

Os valores da tabela vêm do CSS público. Os nomes semânticos e a distribuição entre sidebar, tabela e botões são decisões deste protótipo. Declare os tokens uma vez no tema do Tailwind e faça as variáveis dos componentes shadcn apontarem para eles.

| Uso no produto | Token | Valor | Referência no CSS da Areco |
|---|---|---|---|
| Fundo da área principal | `background` | `#F5F5F7` | `--app-bg` |
| Painel e linhas da tabela | `card` | `#FFFFFF` | `--app-surface` |
| Sidebar e títulos fortes | `sidebar`, `heading` | `#1C272F` | `--app-text-strong` |
| Texto de leitura | `foreground` | `#414048` | `--app-text` |
| Texto secundário em superfície branca | `muted-foreground` | `#6F6E74` | `--app-text-muted` |
| Divisória de tabela e painel | `border` | `#E0E8EF` | `--app-border` |
| Botão principal e hover | `primary`, `primary-hover` | `#B44E26`, `#954221` | Terciários 700 e 800 |
| Fundo de item ativo na sidebar | `sidebar-accent` | `#2C3F4D` | Primário 400 |
| Contorno de foco | `ring` | `#3E8FF3` | `--app-focus` |

Use texto branco nos botões terracota e nos itens ativos da sidebar. O contraste entre branco e o botão principal é de aproximadamente 5,2:1. Reserve a borda clara para separação visual. Em campos que precisam de contorno para serem reconhecidos, use `#49708C` (primário 200). Use anel de foco de 2 px com afastamento e rótulos visíveis. Para estados na tabela, associe texto e cor, por exemplo, **Entregue** em verde escuro, **Atrasado** em vermelho escuro e **Em aberto** em grafite.

## Medidas e composição propostas

- **Tipografia.** Inter, seguida da família de sistema. Título de página 24/32 px, peso 600. Texto e controles 14/20 px. Metadados 12/16 px. Valores em reais à direita, com números tabulares e duas casas decimais.
- **Espaçamento.** Use 4, 8, 12, 16, 24 e 32 px. Campos, botões e cartões com raio de 4 px. Separe tabela, filtros e cabeçalho com alinhamento e uma divisória de 1 px.
- **Desktop.** Sidebar de 240 px com marca no topo e perfil no rodapé. Conteúdo com 24 px de margem. Posicione **Gerar relatório** no cabeçalho da Carteira e os filtros acima da tabela.
- **Tela estreita.** Abra a sidebar como painel lateral, que devolve o foco ao botão de menu ao fechar. Empilhe título e ações. A tabela ganha rolagem horizontal própria. Preserve acesso ao número do pedido e à data escolhida.
- **Aceite visual.** Em 390 px e 1280 px de largura, alcance os filtros, **Gerar relatório** e **Baixar PDF**. Percorra o fluxo por teclado. Verifique marca legível, foco visível, estados escritos por extenso e ausência de rolagem horizontal na página inteira.
