import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useParams } from 'react-router'
import { Download, FolderClock } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { PageHeader } from '@/components/PageHeader'
import { instanteLocal, type Relatorio } from '@/domain/relatorios'
import { useSessao } from '@/features/sessao/contexto'
import { OrdersTable } from './OrdersTable'

export function HistoricoPage() {
  const { relatorios, usuario, usuarios } = useSessao()
  const [autor, setAutor] = useState('')
  const [minimo, setMinimo] = useState('')
  const [situacao, setSituacao] = useState('')
  const [desde, setDesde] = useState('')
  const [ate, setAte] = useState('')
  const filtrados = useMemo(() => relatorios.filter(r => {
    const dia = r.instante.slice(0, 10)
    const quantidade = r.linhas.length
    return (!autor || r.autorId === autor) && (!minimo || quantidade >= Number(minimo)) &&
      (!situacao || (situacao === 'vazio' ? quantidade === 0 : quantidade > 0)) &&
      (!desde || dia >= desde) && (!ate || dia <= ate)
  }), [ate, autor, desde, minimo, relatorios, situacao])
  return <>
    <PageHeader titulo="Relatórios gerados" descricao={usuario.cargo === 'administrador' ? 'Visão completa das execuções de todos os usuários.' : 'Consulte suas execuções e baixe o PDF de cada relatório.'} />
    <Card className="mb-4 flex flex-wrap gap-4 p-4">
      <label className="campo-label">Autor<select className="campo" value={autor} onChange={e => setAutor(e.target.value)}><option value="">Todos os autores</option>{usuarios.map(u => <option key={u.id} value={u.id}>{u.nome}</option>)}</select></label>
      <label className="campo-label">Quantidade mínima<input className="campo" type="number" min="0" placeholder="Ex.: 5" value={minimo} onChange={e => setMinimo(e.target.value)} /></label>
      <label className="campo-label">Resultado<select className="campo" value={situacao} onChange={e => setSituacao(e.target.value)}><option value="">Todos</option><option value="comPedidos">Com pedidos</option><option value="vazio">Sem pedidos</option></select></label>
      <label className="campo-label">Gerado de<input className="campo" type="date" max={ate} value={desde} onChange={e => setDesde(e.target.value)} /></label>
      <label className="campo-label">Gerado até<input className="campo" type="date" min={desde} value={ate} onChange={e => setAte(e.target.value)} /></label>
    </Card>
    <Card className="divide-y divide-border">
      {filtrados.length ? filtrados.map(r => <div key={r.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
        <div><Link className="font-semibold text-primary underline" to={r.id}>{r.titulo}</Link><p className="mt-1">{r.resumo}</p>
          <p className="mt-1 text-xs text-muted-foreground">{r.autor} · {instanteLocal(r.instante)}</p></div>
        <span>{r.linhas.length} pedido(s)</span></div>) :
        <div className="p-6"><FolderClock className="mb-3 size-5 text-muted-foreground" /><h2 className="font-semibold">{relatorios.length ? 'Nenhum relatório corresponde aos filtros' : 'Nenhum relatório gerado'}</h2>
          <Link to="/comercial/carteira" className="btn-secondary mt-4">Abrir carteira</Link></div>}
    </Card>
  </>
}

function PdfSalvo({ relatorio }: { relatorio: Relatorio }) {
  const link = useRef<HTMLAnchorElement>(null)
  useEffect(() => {
    if (!link.current) return
    const href = URL.createObjectURL(relatorio.pdf)
    link.current.href = href
    return () => URL.revokeObjectURL(href)
  }, [relatorio])
  return <a ref={link} className="btn-primary" download={'carteira-' + relatorio.id + '.pdf'}><Download className="size-4" />Baixar PDF</a>
}

export function RelatorioPage() {
  const { id } = useParams()
  const { usuario, relatorios } = useSessao()
  const r = relatorios.find(r => r.id === id && (usuario.cargo === 'administrador' || r.autorId === usuario.id))
  if (!r) return <><PageHeader titulo="Relatório indisponível" /><Link className="btn-secondary" to="/atividade/relatorios">Voltar ao histórico</Link></>
  return <>
    <PageHeader titulo={r.titulo} descricao={r.autor + ' · ' + instanteLocal(r.instante)}><PdfSalvo key={r.id} relatorio={r} /></PageHeader>
    <p className="mb-4"><strong>Filtros aplicados</strong> · {r.resumo}</p>
    <OrdersTable linhas={r.linhas} totalCentavos={r.totalCentavos} />
  </>
}
