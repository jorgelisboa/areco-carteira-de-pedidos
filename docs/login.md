# Login com imagem e contas de demonstração

Parta do bloco oficial **login-02** do shadcn/ui. Ele oferece formulário à esquerda, área de imagem à direita e formulário em coluna única nas telas menores. Adapte o bloco à rota React Router `/login` do projeto Vite. [Bloco login-02](https://ui.shadcn.com/blocks/login#login-02) · [Instalação para Vite](https://ui.shadcn.com/docs/installation/vite)

## Composição

- **Esquerda.** Logo sobre grafite, título **Entrar na demonstração**, rótulo **Conta de demonstração**, seletor com três contas e botão **Entrar**. Exiba nome fictício e cargo em cada opção. Um texto curto explica o alcance da conta selecionada, por exemplo, “Você verá os pedidos da sua carteira”.
- **Direita.** Use uma fotografia realista de uma operação comercial brasileira, por exemplo, uma área de expedição com prateleiras e pedidos preparados. Prefira uma imagem produzida para o protótipo, sem textos legíveis de clientes. Entregue-a localmente em WebP e recorte com `object-cover`. A fotografia é decorativa e recebe `alt=""`. A imagem é uma escolha do projeto. [Referência de marca e fotografia institucional](https://www.areco.com.br/)
- **Responsivo.** A partir de 1024 px, use as duas colunas do bloco. Abaixo disso, mantenha a coluna do formulário, com largura máxima de 360 px e margem lateral de 24 px. Use o mesmo botão terracota do restante da plataforma.

## Contrato da entrada

1. Mostre as três identidades fictícias como opções estáticas do formulário. O cargo pertence à conta. A pessoa escolhe a identidade com que deseja explorar a demonstração.
2. Ao enviar, desabilite o botão, mostre **Entrando…** e invoque uma vez `abrirSessao(usuarioId)`. A função entrega identidade, permissões e dados no escopo daquela pessoa. A tela trata falha com mensagem junto ao formulário e **Tentar novamente**.
3. Navegue para o destino do cargo definido no [mapa de páginas](navegacao-e-paginas.md). Ao sair, descarte o estado da sessão, a seleção de relatório, a proposta de IA e o rascunho de filtros. Uma nova entrada começa com a carteira da nova conta.

Esta experiência simula a autenticação localmente. Remova do bloco os links de cadastro, recuperação de senha e provedores sociais que exigiriam serviços externos. O fluxo pede apenas uma identidade fictícia.

**Aceite.** Entre com as três contas usando teclado e repita em tela estreita. Uma tentativa pendente só inicia uma carga. Depois de sair da conta de gestor e entrar como analista, confira o nome no rodapé, os itens da sidebar e os pedidos visíveis.
