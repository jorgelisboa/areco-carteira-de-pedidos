import { createContext, useContext } from 'react'
import type { Sessao } from '@/data/sessao'

export interface Acesso {
  sessao: Sessao | null
  entrar: (id: string) => Promise<void>
  sair: () => void
  atualizar: (origem: Sessao, proxima: (anterior: Sessao) => Sessao) => void
}
export const ContextoSessao = createContext<Acesso | null>(null)
export function useAcesso() {
  const acesso = useContext(ContextoSessao)
  if (!acesso) throw new Error('Sessão indisponível.')
  return acesso
}
export function useSessao() {
  const { sessao } = useAcesso()
  if (!sessao) throw new Error('A sessão terminou.')
  return sessao
}
