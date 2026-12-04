import { jsPDF } from 'jspdf'
import autoTable from 'jspdf-autotable'
import { formatarData, instanteLocal, valorEmReais, type consultarCarteira } from '@/domain/relatorios'

export function gerarPdf(resultado: ReturnType<typeof consultarCarteira>, autor: string, instante: string) {
  const pdf = new jsPDF({ orientation: 'landscape' })
  pdf.setFontSize(18)
  pdf.text('Carteira de pedidos', 14, 18)
  pdf.setFontSize(10)
  pdf.text([resultado.resumo, autor + ' · ' + instanteLocal(instante),
    resultado.linhas.length + ' pedido(s) · Total ' + valorEmReais(resultado.totalCentavos)], 14, 26)
  autoTable(pdf, {
    startY: 43, head: [['Pedido', 'Cliente', 'Vendedor', 'Emissão', 'Entrega prevista', 'Situação', 'Valor']],
    body: resultado.linhas.map(p => [p.numero, p.cliente, p.vendedor, formatarData(p.emissao), formatarData(p.entregaPrevista), p.situacao, valorEmReais(p.valorCentavos)]),
    headStyles: { fillColor: [28, 39, 47] }, columnStyles: { 6: { halign: 'right' } },
  })
  const paginas = pdf.getNumberOfPages()
  for (let n = 1; n <= paginas; n++) {
    pdf.setPage(n)
    pdf.setFontSize(9)
    pdf.text(n + ' / ' + paginas, 283, 204, { align: 'right' })
  }
  return pdf.output('blob')
}
