import { consultarPeriodo, type Pedido, type Vendedor, type Cliente } from './carteira'

export const dataReferencia = '2026-12-02'
export const camposData = { entregaPrevista: 'Entrega prevista', emissao: 'Emissão' }
export const periodos = { todos: 'Todo o período', semana: 'Esta semana' }
export type Criterios = { campo: keyof typeof camposData; periodo: keyof typeof periodos; clienteId?: string; vendedorId?: string; situacao?: string }
export type Modelo = { id: string; titulo: string; criterios: Criterios; autorId?: string; equipeId?: string }
export type Linha = ReturnType<typeof consultarCarteira>['linhas'][number]
export interface Relatorio {
  id: string
  autorId: string
  autor: string
  instante: string
  titulo: string
  resumo: string
  linhas: Linha[]
  totalCentavos: number
  pdf: Blob
}
export interface Evento {
  id: string
  instante: string
  ator: string
  acao: string
  resultado: 'Sucesso' | 'Falha'
  resumo: string
  referencia: string
}

export const formatarData = (iso: string) => iso.split('-').reverse().join('/')
const reais = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })
export const valorEmReais = (centavos: number) => reais.format(centavos / 100)
export const instanteLocal = (iso: string) => new Date(iso).toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo', dateStyle: 'short', timeStyle: 'short' })

function situacao(pedido: Pedido, hoje: string) {
  if (pedido.cancelado) return 'Cancelado'
  if (pedido.entregaRealizada) return 'Entregue'
  return pedido.entregaPrevista < hoje ? 'Atrasado' : 'Em aberto'
}

export function consultarCarteira(dados: { pedidos: Pedido[]; vendedores: Vendedor[]; clientes: Cliente[] }, criterios: Criterios, hoje = dataReferencia) {
  const segunda = new Date(hoje + 'T00:00:00Z')
  segunda.setUTCDate(segunda.getUTCDate() - (segunda.getUTCDay() + 6) % 7)
  const domingo = new Date(segunda)
  domingo.setUTCDate(domingo.getUTCDate() + 6)
  const semana = criterios.periodo === 'semana'
  const inicio = semana ? segunda.toISOString().slice(0, 10) : ''
  const fim = semana ? domingo.toISOString().slice(0, 10) : '9999-12-31'
  const filtrados = consultarPeriodo(dados.pedidos, criterios.campo, inicio, fim).pedidos.filter(p =>
    (!criterios.clienteId || p.clienteId === criterios.clienteId) && (!criterios.vendedorId || p.vendedorId === criterios.vendedorId) &&
    (!criterios.situacao || situacao(p, hoje) === criterios.situacao))
  const totalCentavos = filtrados.reduce((total, pedido) => total + pedido.valorCentavos, 0)
  const linhas = filtrados.map(p => ({
    numero: p.numero, cliente: dados.clientes.find(c => c.id === p.clienteId)!.nome,
    vendedor: dados.vendedores.find(v => v.id === p.vendedorId)!.nome,
    emissao: p.emissao, entregaPrevista: p.entregaPrevista, situacao: situacao(p, hoje), valorCentavos: p.valorCentavos,
  }))
  const periodo = semana ? formatarData(inicio) + ' a ' + formatarData(fim) : periodos.todos
  return { linhas, totalCentavos, resumo: camposData[criterios.campo] + ' · ' + periodo }
}
