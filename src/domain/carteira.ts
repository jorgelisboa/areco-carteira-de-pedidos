export interface Equipe {
  id: string
  nome: string
}

export interface Vendedor {
  id: string
  nome: string
  equipeId: string
}

export interface Cliente {
  id: string
  nome: string
}

export type Usuario = { id: string; nome: string } & (
  | { cargo: 'analista'; vendedorId: string; equipeId: string }
  | { cargo: 'gestor'; equipeId: string }
  | { cargo: 'administrador' }
)

export interface Pedido {
  id: string
  numero: string
  clienteId: string
  vendedorId: string
  emissao: string
  entregaPrevista: string
  entregaRealizada?: string
  cancelado: boolean
  valorCentavos: number
}

export function pedidosPermitidos(
  usuario: Usuario,
  pedidos: readonly Pedido[],
  vendedores: readonly Vendedor[],
) {
  if (usuario.cargo === 'administrador') return [...pedidos]

  const vendedoresPermitidos = new Set(
    vendedores
      .filter(vendedor => vendedor.equipeId === usuario.equipeId &&
        (usuario.cargo === 'gestor' || vendedor.id === usuario.vendedorId))
      .map(vendedor => vendedor.id),
  )
  return pedidos.filter(pedido => vendedoresPermitidos.has(pedido.vendedorId))
}

export function consultarPeriodo(
  pedidosPermitidos: readonly Pedido[],
  campo: 'emissao' | 'entregaPrevista',
  inicio: string,
  fim: string,
) {
  const pedidos = pedidosPermitidos.filter(pedido => pedido[campo] >= inicio && pedido[campo] <= fim)
  const totalCentavos = pedidos.reduce((total, pedido) => total + pedido.valorCentavos, 0)
  return { pedidos, totalCentavos }
}
