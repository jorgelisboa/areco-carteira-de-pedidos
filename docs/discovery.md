# Discovery · Carteira de pedidos

## Pessoa e pergunta

Marina representa uma analista comercial que atende clientes e acompanha a carteira do seu vendedor. Um cliente pergunta o que ainda vai receber naquela semana. Consultar os pedidos emitidos no período pode omitir uma entrega combinada antes e incluir um pedido previsto para a semana seguinte. A hipótese é que expressar o recorte em português e revisar os campos antes da emissão ajuda a pessoa a chegar ao relatório e a explicar a seleção.

## Evidência e decisões

| Referência | Observação | Decisão |
|---|---|---|
| *Desafio de produto – Design Engineer*, pp. 1–3, fornecido pela Areco | O público pode conhecer bem o negócio sem dominar consultas. A imagem da p. 2 mostra o Gerador de Cubos e uma lista de campos técnicos. | Investigar a passagem da pergunta comercial para critérios verificáveis. |
| Guia de navegação do projeto, que descreve a Carteira de Pedidos na demonstração indicada no briefing | O relatório parte de um módulo de negócio e passa por consulta e impressão. | Preservar a entrada pela Carteira e permitir conferir a prévia antes de guardar um arquivo. |
| Tema documentado da Areco | Inter, a cor de ação terracota e a área grafite já identificam o produto nas referências do projeto. | Usar a mesma linguagem visual no formulário, no detalhe e no histórico. |
| Quatro pedidos exemplificados no guia de domínio | O mesmo pedido pode pertencer a semanas diferentes conforme o campo de data e o perfil altera quais pedidos estão disponíveis. | Tornar o campo de data visível e aplicar o recorte à carteira da sessão. |

[Navegação e referência da demonstração](navegacao-e-paginas.md) · [Tema e fontes de marca](tema-areco.md) · [Exemplos de domínio](dominio-e-dados.md)

## O que foi observado no protótipo

A sessão automatizada usou a conta de Marina e a semana de 30/11 a 06/12/2026. Pela **emissão**, o P-102 é o único resultado. Foi emitido em 01/12 e tem previsão de entrega em 08/12. A proposta para **entregas em aberto desta semana** alterou a seleção somente após **Aplicar filtro**. Entraram P-101, P-108, P-111 e P-114. O P-101, emitido em 26/11, entra por ter entrega prevista para 04/12. O P-105 tem previsão na semana e fica de fora pela situação **Cancelado**.

No recorte da Cedro Distribuidora, filtrar cancelados na semana retornou zero. Na geração dos quatro pedidos em aberto, uma falha de armazenamento induzida na sessão de teste preservou os filtros e permitiu nova tentativa. Após recarregar a aplicação, o histórico continha uma execução concluída. O PDF baixado continha os mesmos quatro pedidos e o total de R$ 20.498,45. A auditoria registrou falha e sucesso. Esses resultados vêm de execução técnica. O estudo com analistas ainda está pendente.

## Pessoa, agente e limites

O assistente reconhece termos da demonstração e propõe alterações nos filtros. A analista confere o campo de data, o período e a situação, aplica ou descarta a proposta, inspeciona as linhas e decide gerar o arquivo. As permissões de acesso são responsabilidade da aplicação. O escopo escolhido evita executar consultas livres, escrever no ERP ou enviar dados a um modelo externo. Ele permite avaliar a decisão sobre os critérios usando apenas dados fictícios.

## Próximo teste

Dar a uma analista a tarefa de obter os pedidos em aberto com entrega prevista na semana e explicar, a um colega, por que o P-101 aparece e o P-102 fica fora. Manter a instrução sem indicar qual campo escolher.

| O que observar | Como registrar |
|---|---|
| Conclusão sem ajuda | Se conseguiu gerar, localizar e baixar o PDF correto e em que ponto precisou de ajuda. |
| Tempo até o arquivo | Do início da tarefa até o download do primeiro arquivo correto. Anotar retrabalho. |
| Compreensão da data | Campo escolhido inicialmente, correções feitas e explicação dada sobre os dois pedidos. |

Repetir com filtros manuais e com o assistente em tarefas equivalentes, alternando a ordem entre participantes. Se o arquivo sair correto mas a pessoa escolher a data por tentativa e erro, revisar os rótulos e a explicação da proposta. A tela de histórico e o PDF hoje resumem campo de data e período. Preservar também cliente, vendedor e situação no resumo e oferecer **Desfazer** após aplicar uma proposta são prioridades para a próxima iteração.
