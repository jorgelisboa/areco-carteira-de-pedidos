// Cada fala corresponde a uma legenda. "voz" ajusta somente a pronúncia de siglas,
// números e valores. Os tempos são calculados com o áudio efetivamente sintetizado.
export const cenas = [
  { id:'abertura', etapa:'Carteira de pedidos', titulo:'O que falta entregar esta semana?', plano:'Abertura sobre fotografia de expedição do próprio protótipo.', falas:[
    'Um cliente liga para o comercial. Ele quer saber o que ainda vai receber nesta semana.',
    'Na carteira de pedidos, a resposta muda conforme a data que a analista escolhe.',
  ]},
  { id:'origem', etapa:'Discovery', titulo:'Da pergunta comercial ao campo de consulta', plano:'Recorte do Gerador de Cubos reproduzido na página 2 do briefing. Destaque para a lista de campos.', falas:[
    'O material do desafio mostra um editor de consultas com campos técnicos.',
    'A analista conhece seus pedidos. A dificuldade que escolhi investigar é traduzir a pergunta dela para o filtro certo.',
  ]},
  { id:'login', etapa:'Quem usa', titulo:'A carteira de Marina', plano:'Tela de entrada com a conta fictícia de Marina Costa selecionada.', falas:[
    'No protótipo, Marina é analista comercial. Ela entra com uma conta de demonstração.',
  ]},
  { id:'carteira', etapa:'Quem usa', titulo:'Cada perfil começa com o seu alcance', plano:'Gravação da entrada e da carteira autorizada. Filtros ficam acima da prévia.', falas:[
    'Marina vê a própria carteira. Um gestor pode consultar os vendedores da equipe.',
    'O protótipo usa dados fictícios e roda no navegador.',
  ]},
  { id:'emissao', etapa:'O problema', titulo:'Emissão responde a outra pergunta', plano:'Selecionar Emissão e Esta semana. Aproximar o único pedido da prévia.', falas:[
    'Marina escolhe a semana da demonstração e filtra pela emissão. Aparece um pedido.',
    {texto:'O P-102 foi emitido em 1º de dezembro, mas a entrega está prevista para o dia 8.',voz:'O pedido cento e dois foi emitido em primeiro de dezembro, mas a entrega está prevista para o dia oito.'},
    'Se ela usar essa lista para planejar as entregas da semana, vai deixar pedidos importantes de fora.',
  ]},
  { id:'pedido', etapa:'A melhoria', titulo:'Pedir em português', plano:'Na aba Linguagem natural, digitar o pedido no assistente local.', falas:[
    'Em Criar filtro, Marina escreve do jeito que falaria com a equipe.',
    '“Entregas em aberto desta semana.”',
  ]},
  { id:'proposta', etapa:'Decisão humana', titulo:'Revisar antes de aplicar', plano:'Clicar em Interpretar e aproximar a proposta real, com os botões Aplicar filtro e Descartar.', falas:[
    'O assistente local reconhece três critérios. Entrega prevista, esta semana e situação em aberto.',
    'A prévia continua com o pedido anterior. Marina pode descartar a sugestão ou aplicá-la.',
  ]},
  { id:'abertos', etapa:'A melhoria', titulo:'A prévia muda com a decisão de Marina', plano:'Aplicar a proposta e fechar o painel. Enquadrar os quatro pedidos e o total.', falas:[
    'Ao aplicar, aparecem quatro pedidos em aberto.',
    {texto:'O P-101, da Cedro Distribuidora, foi emitido em novembro e tem entrega prevista para 4 de dezembro.',voz:'O pedido cento e um, da Cedro Distribuidora, foi emitido em novembro e tem entrega prevista para quatro de dezembro.'},
    'É por isso que ele entra agora. Marina consegue explicar a seleção olhando a própria linha.',
  ]},
  { id:'vazio', etapa:'Exceções', titulo:'Quando nenhum pedido atende aos filtros', plano:'Captura da combinação Cedro Distribuidora + Cancelado, com contagem e total zerados.', falas:[
    'Se Marina consultar os cancelados da Cedro nessa semana, a lista fica vazia.',
    'Os critérios continuam visíveis. Ela pode ajustar a consulta e voltar aos quatro pedidos em aberto.',
  ]},
  { id:'falha', etapa:'Exceções', titulo:'Uma falha de gravação tem saída', plano:'Falha provocada apenas no navegador de teste. Mostrar o alerta e a ação Tentar novamente.', falas:[
    'Só Marina decide quando gerar o relatório. Nesta demonstração, simulamos uma falha ao salvá-lo.',
    'A tela preserva os filtros e oferece uma nova tentativa.',
  ]},
  { id:'salvo', etapa:'Resultado', titulo:'Da prévia ao relatório salvo', plano:'Gravação da nova tentativa, abrindo o detalhe salvo.', falas:[
    'Na segunda tentativa, o relatório é salvo com os quatro pedidos que Marina conferiu.',
  ]},
  { id:'historico', etapa:'Resultado', titulo:'Reabrir a mesma execução', plano:'Listagem do histórico após recarregar a aplicação.', falas:[
    'Mesmo depois de recarregar a página, Marina encontra a execução em Relatórios gerados.',
  ]},
  { id:'download', etapa:'Resultado', titulo:'Baixar o arquivo daquela execução', plano:'Abrir o registro a partir do histórico e acionar Baixar PDF.', falas:[
    'Ela abre o registro e baixa o arquivo daquela execução.',
  ]},
  { id:'pdf', etapa:'Conferência', titulo:'Os números chegam ao arquivo', plano:'Primeira página do PDF realmente baixado, recortada ao cabeçalho e à tabela.', falas:[
    {texto:'O PDF traz os mesmos quatro pedidos e o mesmo total da prévia, R$ 20.498,45.',voz:'O pê dê éfe traz os mesmos quatro pedidos e o mesmo total da prévia, vinte mil quatrocentos e noventa e oito reais e quarenta e cinco centavos.'},
  ]},
  { id:'auditoria', etapa:'Rastreabilidade', titulo:'Quem gerou e o que aconteceu', plano:'Como administradora, abrir Auditoria. Mostrar os eventos de falha e de sucesso.', falas:[
    'Na auditoria, a administradora vê as duas tentativas, com autora, horário e resultado.',
    'A assistência sugere filtros. A emissão e as permissões ficam sob controle da aplicação e de quem opera.',
  ]},
  { id:'fecho', etapa:'Próxima validação', titulo:'A analista consegue explicar o resultado?', plano:'Encerramento com as três observações previstas para o teste de uso.', falas:[
    'O próximo passo é entregar a mesma tarefa a analistas comerciais, sem orientar a escolha da data.',
    'Eu observaria se chegam ao arquivo sem ajuda, quanto tempo levam e como explicam a inclusão de um pedido.',
    'Esse teste mostraria se a mudança resolve a dificuldade que motivou o protótipo.',
  ]},
]
