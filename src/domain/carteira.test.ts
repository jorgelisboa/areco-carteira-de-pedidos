import { describe, expect, it } from 'vitest'
import { consultarPeriodo, pedidosPermitidos, type Pedido, type Usuario } from './carteira'

const vendedores = [
  { id: 'ana', nome: 'Ana', equipeId: 'sul' },
  { id: 'rui', nome: 'Rui', equipeId: 'sul' },
  { id: 'bia', nome: 'Bia', equipeId: 'norte' },
]
const analista: Usuario = { id: 'a', nome: 'Ana', cargo: 'analista', equipeId: 'sul', vendedorId: 'ana' }
const gestor: Usuario = { id: 'g', nome: 'Ivo', cargo: 'gestor', equipeId: 'sul' }
const administrador: Usuario = { id: 's', nome: 'Eva', cargo: 'administrador' }

function pedido(numero: string, vendedorId: string, emissao: string, entregaPrevista: string, valorCentavos: number): Pedido {
  return { id: numero, numero, clienteId: 'cliente', vendedorId, emissao, entregaPrevista, cancelado: false, valorCentavos }
}

const pedidos = [
  pedido('P-101', 'ana', '2026-11-26', '2026-12-04', 1005),
  pedido('P-102', 'ana', '2026-12-01', '2026-12-08', 2020),
  pedido('P-103', 'rui', '2026-11-21', '2026-12-03', 3010),
  pedido('P-104', 'bia', '2026-11-24', '2026-12-04', 4015),
]

describe('carteira da semana de 02/12/2026', () => {
  it.each([
    { usuario: analista, campo: 'entregaPrevista', numeros: ['P-101'], total: 1005 },
    { usuario: gestor, campo: 'entregaPrevista', numeros: ['P-101', 'P-103'], total: 4015 },
    { usuario: analista, campo: 'emissao', numeros: ['P-102'], total: 2020 },
    { usuario: gestor, campo: 'emissao', numeros: ['P-102'], total: 2020 },
    { usuario: administrador, campo: 'emissao', numeros: ['P-102'], total: 2020 },
  ] as const)('$usuario.cargo por $campo', ({ usuario, campo, numeros, total }) => {
    const carteira = pedidosPermitidos(usuario, pedidos, vendedores)
    const resultado = consultarPeriodo(carteira, campo, '2026-11-30', '2026-12-06')
    expect(resultado.pedidos.map(pedido => pedido.numero)).toEqual(numeros)
    expect(resultado.totalCentavos).toBe(total)
  })
})
