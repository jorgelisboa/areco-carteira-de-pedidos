import { useId, useState } from 'react'
import { NavLink, useLocation } from 'react-router'
import { ChevronDown, LogOut, X } from 'lucide-react'
import { cargos } from '@/data/contas'
import { useAcesso, useSessao } from '@/features/sessao/contexto'
import { cn } from '@/lib/utils'
import { destinos, permite } from './navegacao'

export function AppSidebar({ compacta, fechar }: { compacta: boolean; fechar?: () => void }) {
  const { usuario } = useSessao()
  const { sair } = useAcesso()
  const id = useId()
  const { pathname } = useLocation()
  const [recolhidos, setRecolhidos] = useState<Partial<Record<string, string>>>({})
  const itens = destinos.filter(d => permite(usuario.cargo, d))
  const grupos = [...new Set(itens.map(d => d.grupo))]
  const iniciais = usuario.nome.split(' ').map(n => n[0]).join('')
  return (
    <div className="flex h-full flex-col bg-sidebar text-white" data-compacta={compacta}>
      <div className={cn('flex h-[76px] shrink-0 items-center justify-between border-b border-white/10 px-6', compacta && 'justify-center px-2')}>
        <img className={compacta ? 'w-12' : 'w-[114px]'} src="/ArecoNew.png" alt="Areco" />
        {fechar && <button type="button" aria-label="Fechar menu" className="nav-icon" onClick={fechar}><X /></button>}
      </div>
      <nav aria-label="Navegação principal" className="flex-1 overflow-y-auto px-3 py-5">
        {grupos.map(grupo => {
          const aberto = compacta || recolhidos[grupo] !== pathname
          return <div key={grupo} className="mb-6">
            {compacta ? <h2 className="sr-only">{grupo}</h2> :
              <button className="nav-group" aria-expanded={aberto} aria-controls={id + grupo} onClick={() =>
                setRecolhidos(valor => ({ ...valor, [grupo]: aberto ? pathname : undefined }))}>
                {grupo}<ChevronDown aria-hidden="true" className={cn('size-4', !aberto && '-rotate-90')} />
              </button>}
            <ul id={id + grupo} hidden={!aberto} className={cn('space-y-1', !compacta && 'ml-2 border-l border-white/15 pl-2')}>
              {itens.filter(d => d.grupo === grupo).map(({ id, caminho, icone: Icone, titulo }) =>
                <li key={id}><NavLink to={caminho} onClick={fechar} title={compacta ? titulo : undefined}
                  className={({ isActive }) => cn('nav-link', compacta && 'justify-center px-0', isActive && 'nav-active')}>
                  <Icone aria-hidden="true" className="size-[18px] shrink-0" />
                  <span className={compacta ? 'sr-only' : undefined}>{titulo}</span>
                </NavLink></li>)}
            </ul>
          </div>
        })}
      </nav>
      <footer className={cn('border-t border-white/10 p-4', compacta && 'px-2')}>
        <div className={cn('mb-2 flex items-center gap-3', compacta && 'justify-center')}>
          <span aria-hidden="true" title={usuario.nome} className="grid size-9 shrink-0 place-items-center rounded-full bg-sidebar-accent text-xs font-semibold">{iniciais}</span>
          <div className={compacta ? 'sr-only' : undefined}><p className="font-semibold">{usuario.nome}</p><p className="text-xs text-slate-300">{cargos[usuario.cargo]}</p></div>
        </div>
        <button type="button" title="Sair" className={cn('nav-link w-full', compacta && 'justify-center px-0')} onClick={sair}>
          <LogOut className="size-4" aria-hidden="true" /><span className={compacta ? 'sr-only' : undefined}>Sair</span>
        </button>
      </footer>
    </div>
  )
}
