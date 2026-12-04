import { useEffect, useRef, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import { FileText } from 'lucide-react'
import { PageHeader } from '@/components/PageHeader'
import { Card } from '@/components/ui/card'
import { gerarRelatorio } from '@/data/sessao'
import { camposData, consultarCarteira, dataReferencia, formatarData, periodos, type Criterios } from '@/domain/relatorios'
import { useAcesso, useSessao } from '@/features/sessao/contexto'
import { OrdersTable } from './OrdersTable'
import { FiltroAssistente } from './FiltroAssistente'

export function CarteiraPage() {
  const sessao = useSessao()
  const { atualizar } = useAcesso()
  const [params, setParams] = useSearchParams()
  const criterios: Criterios = {
    campo: params.get('campo') === 'emissao' ? 'emissao' : 'entregaPrevista',
    periodo: params.get('periodo') === 'semana' ? 'semana' : 'todos',
    clienteId: params.get('clienteId') || undefined,
    vendedorId: params.get('vendedorId') || undefined,
    situacao: params.get('situacao') || undefined,
  }
  const { usuario } = sessao
  const resultado = consultarCarteira(sessao, criterios)
  const [gerando, setGerando] = useState(false)
  const [erro, setErro] = useState(false)
  const ocupado = useRef(false)
  const montado = useRef(true)
  useEffect(() => { montado.current = true; return () => { montado.current = false } }, [])
  const navegar = useNavigate()
  function aplicarFiltro(proposta: Partial<Criterios>) {
    const proximo = { ...criterios, ...proposta }
    setParams({ campo: proximo.campo, periodo: proximo.periodo, clienteId: proximo.clienteId ?? '', vendedorId: proximo.vendedorId ?? '', situacao: proximo.situacao ?? '' }, { replace: true })
  }
  async function gerar() {
    if (ocupado.current) return
    ocupado.current = true
    setGerando(true)
    setErro(false)
    try {
      const relatorio = await gerarRelatorio(sessao, criterios, crypto.randomUUID())
      atualizar(sessao, anterior => ({ ...anterior, relatorios: [relatorio, ...anterior.relatorios] }))
      if (montado.current) navegar('/atividade/relatorios/' + relatorio.id)
    } catch { setErro(true) }
    finally { ocupado.current = false; setGerando(false) }
  }
  return <>
    <PageHeader titulo="Carteira de pedidos" descricao={usuario.cargo === 'gestor' ? 'Pedidos dos vendedores da equipe Sul.' : 'Pedidos vinculados à sua carteira comercial.'}>
      <button className="btn-primary" disabled={gerando} onClick={gerar}><FileText className="size-4" />{gerando ? 'Gerando PDF…' : erro ? 'Tentar novamente' : 'Gerar relatório'}</button>
    </PageHeader>
    {erro && <p role="alert" className="erro">Não foi possível gerar e guardar o relatório. Seus filtros foram preservados.</p>}
    <Card className="mb-4 p-4">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2"><div><h2 className="font-semibold text-heading">Filtros</h2><p className="mt-1 text-xs text-muted-foreground">Ajuste os critérios ou crie um filtro rápido.</p></div>
        <div className="flex items-center gap-3"><span className="text-xs text-muted-foreground">Data de referência · {formatarData(dataReferencia)}</span><FiltroAssistente clientes={sessao.clientes} vendedores={sessao.vendedores} aplicar={aplicarFiltro} /></div></div>
      <div className="flex flex-wrap gap-4">
        <label className="campo-label">Campo de data<select className="campo" value={criterios.campo} onChange={e => aplicarFiltro({ campo: e.target.value === 'emissao' ? 'emissao' : 'entregaPrevista' })}>
          {Object.entries(camposData).map(([id, nome]) => <option key={id} value={id}>{nome}</option>)}
        </select></label>
        <label className="campo-label">Período<select className="campo" value={criterios.periodo} onChange={e => aplicarFiltro({ periodo: e.target.value === 'semana' ? 'semana' : 'todos' })}>
          {Object.entries(periodos).map(([id, nome]) => <option key={id} value={id}>{nome}</option>)}
        </select></label>
        <label className="campo-label">Cliente<select className="campo" value={criterios.clienteId ?? ''} onChange={e => aplicarFiltro({ clienteId: e.target.value })}>
          <option value="">Todos os clientes</option>{sessao.clientes.map(cliente => <option key={cliente.id} value={cliente.id}>{cliente.nome}</option>)}
        </select></label>
        <label className="campo-label">Vendedor<select className="campo" value={criterios.vendedorId ?? ''} onChange={e => aplicarFiltro({ vendedorId: e.target.value })}>
          <option value="">Todos os vendedores</option>{sessao.vendedores.map(vendedor => <option key={vendedor.id} value={vendedor.id}>{vendedor.nome}</option>)}
        </select></label>
        <label className="campo-label">Situação<select className="campo" value={criterios.situacao ?? ''} onChange={e => aplicarFiltro({ situacao: e.target.value })}>
          <option value="">Todas as situações</option><option>Em aberto</option><option>Atrasado</option><option>Entregue</option><option>Cancelado</option>
        </select></label>
      </div>
    </Card>
    <OrdersTable {...resultado} />
  </>
}
