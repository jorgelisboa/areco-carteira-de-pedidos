import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { Navigate, Outlet, useLocation } from 'react-router'
import { ChevronRight, Menu, PanelLeftClose, PanelLeftOpen } from 'lucide-react'
import { useAcesso } from '@/features/sessao/contexto'
import { AppSidebar } from './AppSidebar'
import { destinos, permite } from './navegacao'

const telaPequena = window.matchMedia('(max-width: 47.999rem)')
function observarTela(mudou: () => void) {
  telaPequena.addEventListener('change', mudou)
  return () => telaPequena.removeEventListener('change', mudou)
}

function MainView() {
  return <main id="conteudo" tabIndex={-1} className="mx-auto w-full max-w-[1440px] px-4 py-6 sm:p-6"><Outlet /></main>
}

export function AppShell() {
  const { sessao } = useAcesso()
  const { pathname } = useLocation()
  const pequena = useSyncExternalStore(observarTela, () => telaPequena.matches)
  const [compacta, setCompacta] = useState(false)
  const [aberto, setAberto] = useState(false)
  const painel = useRef<HTMLDialogElement>(null)
  const botao = useRef<HTMLButtonElement>(null)
  useEffect(() => { painel.current?.close() }, [pathname])
  if (!sessao) return <Navigate replace to="/login" />
  const destino = destinos.find(d => (pathname === d.caminho || pathname.startsWith(d.caminho + '/')) && permite(sessao.usuario.cargo, d))
  const Icone = pequena ? Menu : compacta ? PanelLeftOpen : PanelLeftClose
  const rotulo = pequena ? 'Abrir menu' : compacta ? 'Expandir menu' : 'Recolher menu'
  const fechar = () => painel.current?.close()
  return <div className="flex min-h-dvh">
    <a className="skip-link" href="#conteudo">Ir para o conteúdo</a>
    {pequena ? <dialog id="menu-lateral" ref={painel} aria-label="Menu de navegação" className="drawer"
      onClick={e => { if (e.target === e.currentTarget) fechar() }}
      onClose={() => { setAberto(false); botao.current?.focus() }}>
      <AppSidebar compacta={false} fechar={fechar} />
    </dialog> : <aside id="menu-lateral" className={'sticky top-0 h-dvh shrink-0 ' + (compacta ? 'w-16' : 'w-60')}>
      <AppSidebar compacta={compacta} />
    </aside>}
    <div className="min-w-0 flex-1">
      <header className="flex h-[76px] items-center gap-3 border-b border-border bg-card px-4 sm:gap-4 sm:px-6">
        <button ref={botao} type="button" aria-label={rotulo} title={rotulo} aria-controls="menu-lateral"
          aria-expanded={pequena ? aberto : !compacta} className="menu-trigger"
          onClick={() => { if (pequena) { painel.current?.showModal(); setAberto(true) } else setCompacta(!compacta) }}>
          <Icone className="size-5" aria-hidden="true" />
        </button>
        <div className="h-5 border-l border-border" />
        <p className="flex items-center gap-2 text-sm text-muted-foreground">
          {destino ? <>{destino.grupo}<ChevronRight aria-hidden="true" className="size-3" /><span className="font-medium text-heading">{destino.titulo}</span></> : 'Navegação'}
        </p>
      </header>
      <MainView />
    </div>
  </div>
}
