import { writeFileSync } from 'node:fs'
import { fakerPT_BR as faker } from '@faker-js/faker'

faker.seed(20261202)
const vendedores = [
  { id: 'v-marina', nome: 'Marina Costa', equipeId: 'sul' },
  { id: 'v-caio', nome: 'Caio Almeida', equipeId: 'sul' },
  { id: 'v-luana', nome: 'Luana Brito', equipeId: 'norte' },
]
const clientes = ['Cedro Distribuidora', 'Casa Mantiqueira', 'Armazém Horizonte', 'Oficina do Vale',
  'Comercial Aurora', 'Mercado das Flores'].map((nome, i) => ({ id: 'c' + i, nome }))

function pedido(n, v, c, emissao, entregaPrevista) {
  return { id: 'p' + n, numero: 'P-' + n, vendedorId: vendedores[v].id, clienteId: clientes[c].id,
    emissao, entregaPrevista, cancelado: false, valorCentavos: faker.number.int({ min: 24590, max: 968040 }) }
}

const pedidos = [
  pedido(101, 0, 0, '2026-11-26', '2026-12-04'), pedido(102, 0, 1, '2026-12-01', '2026-12-08'),
  pedido(103, 1, 2, '2026-11-21', '2026-12-03'), pedido(104, 2, 3, '2026-11-24', '2026-12-04'),
]
for (let i = 0; i < 18; i++) {
  const emissao = faker.date.between({ from: '2026-11-15T00:00:00Z', to: '2026-11-27T00:00:00Z' }).toISOString().slice(0, 10)
  const entrega = faker.date.between({ from: '2026-11-28T00:00:00Z', to: '2026-12-12T00:00:00Z' }).toISOString().slice(0, 10)
  const item = pedido(105 + i, i % 3, faker.number.int({ min: 0, max: clientes.length - 1 }), emissao, entrega)
  if (i % 7 === 0) item.cancelado = true
  else if (i % 5 === 0) item.entregaRealizada = '2026-12-01'
  pedidos.push(item)
}
writeFileSync(new URL('../src/data/carteira.json', import.meta.url), JSON.stringify({ clientes, vendedores, pedidos }, null, 2) + '\n')
