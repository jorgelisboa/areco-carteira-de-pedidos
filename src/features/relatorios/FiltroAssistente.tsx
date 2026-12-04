import { useState } from 'react'
import { Bot, Code2, MessageCircle, Play, Sparkles, X } from 'lucide-react'
import { camposData, periodos } from '@/domain/relatorios'
import { interpretarLinguagemNatural, interpretarSql, type PropostaFiltro } from './filtroInterpretador'
import type { Cliente, Vendedor } from '@/domain/carteira'

type Props = { clientes: Cliente[]; vendedores: Vendedor[]; aplicar: (proposta: PropostaFiltro) => void }

export function FiltroAssistente({ clientes, vendedores, aplicar }: Props) {
  const [aberto, setAberto] = useState(false)
  const [modo, setModo] = useState<'sql' | 'chat'>('chat')
  const [sql, setSql] = useState("situacao = 'Atrasado'")
  const [mensagem, setMensagem] = useState('')
  const [texto, setTexto] = useState('')
  const [proposta, setProposta] = useState<PropostaFiltro>()
  const [historico, setHistorico] = useState<{ autor: string; texto: string }[]>([])
  const nomes = { cliente: (id?: string) => clientes.find(item => item.id === id)?.nome, vendedor: (id?: string) => vendedores.find(item => item.id === id)?.nome }
  const resumir = (filtro: PropostaFiltro) => [filtro.campo && camposData[filtro.campo], filtro.periodo && periodos[filtro.periodo], filtro.situacao,
    filtro.clienteId && nomes.cliente(filtro.clienteId), filtro.vendedorId && nomes.vendedor(filtro.vendedorId)].filter(Boolean).join(' · ')
  function interpretar() {
    const resultado = modo === 'sql' ? interpretarSql(sql, clientes, vendedores) : interpretarLinguagemNatural(texto, clientes.map(item => item.nome), vendedores.map(item => item.nome))
    if (resultado.proposta && modo === 'chat') {
      const cliente = clientes.find(item => item.nome === resultado.proposta?.clienteId)
      const vendedor = vendedores.find(item => item.nome === resultado.proposta?.vendedorId)
      if (cliente) resultado.proposta.clienteId = cliente.id
      if (vendedor) resultado.proposta.vendedorId = vendedor.id
    }
    setMensagem(resultado.mensagem)
    setProposta(resultado.proposta)
    if (modo === 'chat' && texto.trim()) setHistorico(atual => [...atual, { autor: 'Você', texto: texto.trim() }, { autor: 'Assistente', texto: resultado.mensagem }])
    setTexto('')
  }
  if (!aberto) return <button type="button" className="btn-secondary" onClick={() => setAberto(true)}><Sparkles className="size-4" />Criar filtro</button>
  return <div className="filtro-builder" aria-label="Criar filtro">
    <div className="flex items-center justify-between gap-3"><div><h2 className="font-semibold text-heading">Criar filtro rápido</h2><p className="mt-1 text-xs text-muted-foreground">Monte uma condição e revise antes de aplicar.</p></div><button type="button" className="nav-icon text-heading" aria-label="Fechar criador de filtro" onClick={() => setAberto(false)}><X className="size-4" /></button></div>
    <div className="mt-4 flex gap-2 border-b border-border"><button type="button" className={'assist-tab ' + (modo === 'chat' ? 'assist-tab-active' : '')} onClick={() => setModo('chat')}><MessageCircle className="size-4" />Linguagem natural</button><button type="button" className={'assist-tab ' + (modo === 'sql' ? 'assist-tab-active' : '')} onClick={() => setModo('sql')}><Code2 className="size-4" />SQL de filtro</button></div>
    {modo === 'chat' ? <div className="mt-4"><div className="chat-box" aria-live="polite">{historico.length ? historico.map((item, index) => <p key={index} className={item.autor === 'Você' ? 'chat-user' : 'chat-assistant'}><strong>{item.autor}</strong>{item.texto}</p>) : <p className="text-sm text-muted-foreground"><Bot className="mr-2 inline size-4" />Assistente local pronto. Experimente “entregas atrasadas desta semana”.</p>}</div><div className="mt-3 flex gap-2"><input className="campo flex-1" aria-label="Pedido em linguagem natural" placeholder="Ex.: entregas atrasadas desta semana" value={texto} onChange={event => setTexto(event.target.value)} onKeyDown={event => { if (event.key === 'Enter') interpretar() }} /><button type="button" className="btn-primary" onClick={interpretar}><Play className="size-4" />Interpretar</button></div></div> : <div className="mt-4"><label className="campo-label max-w-none">Condição SQL<textarea className="campo min-h-24 font-mono text-xs" aria-label="Condição SQL" value={sql} onChange={event => setSql(event.target.value)} /></label><p className="mt-2 text-xs text-muted-foreground">Campos aceitos: situacao, cliente_id, vendedor_id, periodo e datas. O texto é interpretado localmente.</p><button type="button" className="btn-primary mt-3" onClick={interpretar}><Code2 className="size-4" />Validar SQL</button></div>}
    {mensagem && <p role="status" className="mt-3 text-sm text-muted-foreground">{mensagem}</p>}
    {proposta && <div className="mt-4 rounded-sm border border-[#e7b29d] bg-[#fff8f5] p-3"><p className="text-xs font-semibold uppercase tracking-wide text-primary">Proposta revisável</p><p className="mt-1 font-medium text-heading">{resumir(proposta)}</p><div className="mt-3 flex gap-2"><button type="button" className="btn-primary" onClick={() => { aplicar(proposta); setProposta(undefined); setMensagem('Filtro aplicado à prévia.') }}>Aplicar filtro</button><button type="button" className="btn-secondary" onClick={() => setProposta(undefined)}>Descartar</button></div></div>}
    <p className="mt-4 flex items-center gap-1.5 text-xs text-muted-foreground"><Bot className="size-3.5" />Assistente local leve, sem envio de dados externos.</p>
  </div>
}
