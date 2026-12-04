import type { Usuario } from '@/domain/carteira'

export const contas: readonly Usuario[] = [
  { id: 'marina', nome: 'Marina Costa', cargo: 'analista', equipeId: 'sul', vendedorId: 'v-marina' },
  { id: 'rafael', nome: 'Rafael Nunes', cargo: 'gestor', equipeId: 'sul' },
  { id: 'helena', nome: 'Helena Prado', cargo: 'administrador' },
]

export const cargos = { analista: 'Analista', gestor: 'Gestor', administrador: 'Administrador' }
export const alcances = {
  analista: 'Pedidos do próprio vendedor',
  gestor: 'Pedidos dos vendedores da sua equipe',
  administrador: 'Todos os pedidos, relatórios, usuários e eventos de auditoria',
}
