import { useState, type ReactNode } from 'react'
import { abrirSessao, type Sessao } from '@/data/sessao'
import { ContextoSessao, type Acesso } from './contexto'

export const SessionProvider = ({ inicial, children }: { inicial: Sessao | null; children: ReactNode }) => {
  const [sessao, setSessao] = useState(inicial)
  const entrar = async (id: string) => {
    const dados = await abrirSessao(id)
    sessionStorage.setItem('areco.conta', id)
    setSessao(dados)
  }
  const sair = () => {
    sessionStorage.removeItem('areco.conta')
    setSessao(null)
  }
  const atualizar: Acesso['atualizar'] = (origem, proxima) => {
    setSessao(anterior => anterior?.id === origem.id ? proxima(anterior) : anterior)
  }
  return <ContextoSessao.Provider value={{ sessao, entrar, sair, atualizar }}>{children}</ContextoSessao.Provider>
}
