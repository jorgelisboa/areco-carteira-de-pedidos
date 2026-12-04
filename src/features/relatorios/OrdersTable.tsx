import { formatarData, valorEmReais, type Linha } from '@/domain/relatorios'
import { Card } from '@/components/ui/card'

export function OrdersTable({ linhas, totalCentavos }: { linhas: Linha[]; totalCentavos: number }) {
  return <Card className="overflow-hidden">
    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-4">
      <h2 className="font-semibold text-heading">Pedidos <span className="ml-1 text-muted-foreground">({linhas.length})</span></h2>
      <p className="text-muted-foreground">Total <strong className="ml-1 font-semibold text-heading tabular-nums">{valorEmReais(totalCentavos)}</strong></p>
    </div>
    {linhas.length ? <div className="overflow-x-auto" role="region" aria-label="Tabela de pedidos" tabIndex={0}><table className="dados">
      <thead><tr>{['Pedido', 'Cliente', 'Vendedor', 'Emissão', 'Entrega prevista', 'Situação', 'Valor'].map(c => <th key={c} className={c === 'Valor' ? 'text-right' : ''}>{c}</th>)}</tr></thead>
      <tbody>{linhas.map(p => <tr key={p.numero}>
        <th scope="row">{p.numero}</th><td>{p.cliente}</td><td>{p.vendedor}</td>
        <td>{formatarData(p.emissao)}</td><td>{formatarData(p.entregaPrevista)}</td>
        <td><span className="situacao" data-situacao={p.situacao}>{p.situacao}</span></td>
        <td className="text-right font-medium">{valorEmReais(p.valorCentavos)}</td>
      </tr>)}</tbody>
    </table></div> : <p className="p-6">Nenhum pedido corresponde aos filtros aplicados.</p>}
  </Card>
}
