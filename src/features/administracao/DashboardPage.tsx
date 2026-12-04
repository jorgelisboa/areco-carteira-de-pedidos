import { Activity, AlertTriangle, CheckCircle2, FileText, Package, UsersRound } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { PageHeader } from '@/components/PageHeader'
import { valorEmReais } from '@/domain/relatorios'
import { useSessao } from '@/features/sessao/contexto'

const metricas = [
  { id: 'pedidos', titulo: 'Pedidos na base', icon: Package },
  { id: 'valor', titulo: 'Valor em carteira', icon: FileText },
  { id: 'abertos', titulo: 'Em aberto', icon: Activity },
  { id: 'atrasados', titulo: 'Atrasados', icon: AlertTriangle },
  { id: 'entregues', titulo: 'Entregues', icon: CheckCircle2 },
  { id: 'usuarios', titulo: 'Usuários ativos', icon: UsersRound },
] as const

export function DashboardPage() {
  const sessao = useSessao()
  const hoje = '2026-12-02'
  const pedidos = sessao.pedidos
  const total = pedidos.reduce((sum, pedido) => sum + pedido.valorCentavos, 0)
  const cancelados = pedidos.filter(pedido => pedido.cancelado).length
  const entregues = pedidos.filter(pedido => pedido.entregaRealizada).length
  const atrasados = pedidos.filter(pedido => !pedido.cancelado && !pedido.entregaRealizada && pedido.entregaPrevista < hoje).length
  const abertos = pedidos.length - cancelados - entregues - atrasados
  const porSituacao = [
    { nome: 'Em aberto', valor: abertos, cor: 'bg-[#2c3f4d]' },
    { nome: 'Atrasados', valor: atrasados, cor: 'bg-[#b44e26]' },
    { nome: 'Entregues', valor: entregues, cor: 'bg-[#3f7d5b]' },
    { nome: 'Cancelados', valor: cancelados, cor: 'bg-[#9aa6ad]' },
  ]
  const maior = Math.max(...porSituacao.map(item => item.valor), 1)
  const valores: Record<(typeof metricas)[number]['id'], string | number> = {
    pedidos: pedidos.length,
    valor: valorEmReais(total),
    abertos,
    atrasados,
    entregues,
    usuarios: sessao.usuarios.length,
  }
  return <>
    <PageHeader titulo="Visão geral" descricao="Indicadores da operação comercial e atividade da plataforma." />
    <section aria-label="Indicadores principais" className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
      {metricas.map(({ id, titulo, icon: Icon }) => <Card className="p-5" key={id}>
        <div className="flex items-center justify-between gap-3"><p className="text-xs font-semibold text-muted-foreground">{titulo}</p><Icon aria-hidden="true" className="size-4 text-primary" /></div>
        <p className="mt-3 text-2xl font-semibold tabular-nums text-heading">{valores[id]}</p>
      </Card>)}
    </section>
    <section className="mt-6 grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
      <Card className="p-5">
        <div className="flex items-center justify-between gap-3"><div><h2 className="font-semibold text-heading">Pedidos por situação</h2><p className="mt-1 text-xs text-muted-foreground">Data de referência · 02/12/2026</p></div><span className="text-xs text-muted-foreground">{pedidos.length} pedidos</span></div>
        <div className="mt-6 space-y-4">{porSituacao.map(item => <div key={item.nome}>
          <div className="mb-1 flex justify-between text-xs"><span>{item.nome}</span><strong className="text-heading">{item.valor}</strong></div>
          <div className="h-3 rounded-full bg-background"><div className={'h-3 rounded-full ' + item.cor} style={{ width: `${(item.valor / maior) * 100}%` }} /></div>
        </div>)}</div>
      </Card>
      <Card className="p-5"><h2 className="font-semibold text-heading">Atividade recente</h2><p className="mt-1 text-xs text-muted-foreground">Últimas execuções registradas</p>
        <div className="mt-5 space-y-4">{sessao.eventos.slice(0, 5).map(evento => <div className="border-l-2 border-primary pl-3" key={evento.id}><p className="text-sm font-medium text-heading">{evento.acao}</p><p className="mt-1 text-xs text-muted-foreground">{evento.ator} · {evento.resultado}</p></div>)}
          {!sessao.eventos.length && <p className="text-sm text-muted-foreground">Nenhuma atividade registrada ainda.</p>}</div>
      </Card>
    </section>
  </>
}
