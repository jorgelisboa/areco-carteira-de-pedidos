import type { Criterios } from '@/domain/relatorios'

export type PropostaFiltro = Partial<Criterios>
export type Interpretacao = { proposta?: PropostaFiltro; mensagem: string }
const situacoes = ['Em aberto', 'Atrasado', 'Entregue', 'Cancelado']

export function interpretarLinguagemNatural(texto: string, clientes: string[], vendedores: string[]): Interpretacao {
  const textoNormalizado = texto.trim().toLowerCase()
  if (!textoNormalizado) return { mensagem: 'Escreva uma solicitação, como “entregas atrasadas por cliente”.' }
  const proposta: PropostaFiltro = {}
  if (textoNormalizado.includes('emiss')) proposta.campo = 'emissao'
  if (textoNormalizado.includes('entrega') || textoNormalizado.includes('previs')) proposta.campo = 'entregaPrevista'
  if (textoNormalizado.includes('semana')) proposta.periodo = 'semana'
  const situacao = situacoes.find(item => textoNormalizado.includes(item.toLowerCase())) ??
    (textoNormalizado.includes('atrasad') ? 'Atrasado' : textoNormalizado.includes('entreg') && !textoNormalizado.includes('entrega') ? 'Entregue' : undefined)
  if (situacao) proposta.situacao = situacao
  const cliente = clientes.find(item => textoNormalizado.includes(item.toLowerCase()))
  if (cliente) proposta.clienteId = cliente
  const vendedor = vendedores.find(item => textoNormalizado.includes(item.toLowerCase()))
  if (vendedor) proposta.vendedorId = vendedor
  if (!Object.keys(proposta).length) return { mensagem: 'Não encontrei um critério conhecido. Tente mencionar emissão, entrega, semana, cliente, vendedor ou situação.' }
  return { proposta, mensagem: 'Encontrei uma combinação de filtros. Revise a proposta antes de aplicar.' }
}

export function interpretarSql(sql: string, clientes: { id: string; nome: string }[], vendedores: { id: string; nome: string }[]): Interpretacao {
  const texto = sql.trim()
  if (!texto) return { mensagem: 'Digite uma condição SQL para criar o filtro.' }
  if (!/^(where\s+)?[\w\s_.'=<>-]+$/i.test(texto)) return { mensagem: 'Use apenas condições simples de filtro. A consulta não é executada no banco.' }
  const proposta: PropostaFiltro = {}
  if (/(emissao)\s*(?:>=|=)\s*['"]\d{4}-\d{2}-\d{2}['"]/i.test(texto)) proposta.campo = 'emissao'
  if (/(entrega_prevista)\s*(?:>=|=)\s*['"]\d{4}-\d{2}-\d{2}['"]/i.test(texto)) proposta.campo = 'entregaPrevista'
  if (/periodo\s*=\s*['"]semana['"]/i.test(texto)) proposta.periodo = 'semana'
  const estado = texto.match(/situacao\s*=\s*['"]([^'"]+)['"]/i)
  if (estado) {
    const encontrado = situacoes.find(item => item.toLowerCase() === estado[1].toLowerCase())
    if (encontrado) proposta.situacao = encontrado
  }
  const cliente = texto.match(/cliente(?:_id)?\s*=\s*['"]([^'"]+)['"]/i)
  if (cliente) {
    const encontrado = clientes.find(item => item.id === cliente[1] || item.nome.toLowerCase() === cliente[1].toLowerCase())
    if (encontrado) proposta.clienteId = encontrado.id
  }
  const vendedor = texto.match(/vendedor(?:_id)?\s*=\s*['"]([^'"]+)['"]/i)
  if (vendedor) {
    const encontrado = vendedores.find(item => item.id === vendedor[1] || item.nome.toLowerCase() === vendedor[1].toLowerCase())
    if (encontrado) proposta.vendedorId = encontrado.id
  }
  if (!Object.keys(proposta).length) return { mensagem: 'Não reconheci essa condição. Use campos como situacao, cliente_id, vendedor_id ou periodo.' }
  return { proposta, mensagem: 'Filtro SQL interpretado com segurança. Confira a proposta antes de aplicar.' }
}
