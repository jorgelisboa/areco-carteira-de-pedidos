import { BarChart3, BookOpen, Files, FolderClock, ScrollText, UsersRound } from 'lucide-react'
import type { Usuario } from '@/domain/carteira'

type Cargo = Usuario['cargo']
const comercial: readonly Cargo[] = ['analista', 'gestor', 'administrador']
const administrativo: readonly Cargo[] = ['administrador']

export const destinos = [
  { id: 'dashboard', grupo: 'Administração', titulo: 'Visão geral', caminho: '/administracao', icone: BarChart3, cargos: administrativo },
  { id: 'carteira', grupo: 'Comercial', titulo: 'Carteira de pedidos', caminho: '/comercial/carteira', icone: BookOpen, cargos: comercial },
  { id: 'modelos', grupo: 'Comercial', titulo: 'Modelos de relatório', caminho: '/comercial/modelos', icone: Files, cargos: comercial },
  { id: 'historico', grupo: 'Atividade', titulo: 'Relatórios gerados', caminho: '/atividade/relatorios', icone: FolderClock, cargos: comercial },
  { id: 'usuarios', grupo: 'Administração', titulo: 'Usuários e cargos', caminho: '/administracao/usuarios', icone: UsersRound, cargos: administrativo },
  { id: 'auditoria', grupo: 'Administração', titulo: 'Auditoria', caminho: '/administracao/auditoria', icone: ScrollText, cargos: administrativo },
] as const

export type Destino = typeof destinos[number]
export function inicio(cargo: Cargo) {
  return cargo === 'administrador' ? '/administracao' : '/comercial/carteira'
}
export function permite(cargo: Cargo, destino: Destino) {
  return destino.cargos.includes(cargo)
}
