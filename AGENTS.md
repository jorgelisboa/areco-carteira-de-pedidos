# Protótipo comercial Areco

O analista abre a Carteira de pedidos, ajusta os critérios em português e escolhe **Gerar relatório**. Essa ação consulta os dados fictícios da sessão, produz o PDF, guarda o resultado e registra a execução. O usuário pode explicar por que um pedido entrou no relatório olhando os filtros aplicados.

## Por onde começar

| Ao trabalhar em | Leia |
|---|---|
| Entidades, permissões, seed, sessão ou geração de relatórios | [Domínio e dados](docs/dominio-e-dados.md) |
| Sidebar, URLs, ações ou estados de uma página | [Navegação e páginas](docs/navegacao-e-paginas.md) |
| Marca, cores, textos, medidas ou estados visuais | [Tema Areco](docs/tema-areco.md) |
| Login, imagem de capa, escolha de conta ou saída | [Login de demonstração](docs/login.md) |
| Componentes React, estado, filtros ou ajuste com IA | [Componentes e fluxo](docs/componentes-e-fluxo.md) |
| Projeto Vite, instalação, dependências ou verificação técnica | [Stack e bibliotecas](docs/stack-e-bibliotecas.md) |

## Sequência de construção

1. Modele as entidades e as regras em TypeScript. Rode os exemplos de pedidos do guia de domínio e confira os resultados para analista e gestor.
2. Conecte o login simulado à carga única da sessão. A entrada de cada cargo deve levar a uma página à qual ele tenha acesso.
3. Monte o tema e o percurso **Carteira → Gerar relatório → Histórico → Baixar PDF**. Confira se os pedidos e totais do arquivo coincidem com os da tela.
4. Acrescente modelos, ajuste assistido e telas administrativas. Valide uma solicitação ambígua, uma permissão negada, um resultado vazio e uma falha recuperável.

**Hipótese a validar:** uma pessoa da área comercial consegue gerar as entregas da semana por cliente e explicar a diferença entre emissão e previsão de entrega. No teste de uso, observe conclusão sem ajuda, tempo até o PDF e escolha do campo de data. Registre resultados efetivamente observados no discovery.

A versão de demonstração usa textos em português do Brasil, dados fictícios e serviços locais. A origem do recorte é a Carteira de Pedidos apresentada no vídeo do processo seletivo. [Demonstração da Areco](https://www.youtube.com/watch?v=QpcC_8txLrc)
