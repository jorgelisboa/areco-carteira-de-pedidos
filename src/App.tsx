import { Fragment } from 'react'
import { BrowserRouter, Link, Navigate, Route, Routes } from 'react-router'
import { AppShell } from '@/app/AppShell'
import { destinos, inicio, permite, type Destino } from '@/app/navegacao'
import { PageHeader } from '@/components/PageHeader'
import type { Sessao } from '@/data/sessao'
import { UsuariosPage, AuditoriaPage } from '@/features/administracao/Paginas'
import { DashboardPage } from '@/features/administracao/DashboardPage'
import { CarteiraPage } from '@/features/relatorios/CarteiraPage'
import { ModelosPage } from '@/features/relatorios/ModelosPage'
import { HistoricoPage, RelatorioPage } from '@/features/relatorios/HistoricoPage'
import { useSessao } from '@/features/sessao/contexto'
import { LoginPage } from '@/features/sessao/LoginPage'
import { SessionProvider } from '@/features/sessao/SessionProvider'

const paginas = { dashboard: DashboardPage, carteira: CarteiraPage, modelos: ModelosPage, historico: HistoricoPage, usuarios: UsuariosPage, auditoria: AuditoriaPage }

function Retorno({ titulo }: { titulo: string }) {
  const { usuario } = useSessao()
  return <><PageHeader titulo={titulo} /><Link className="btn-secondary" to={inicio(usuario.cargo)}>Voltar à minha área</Link></>
}
function Pagina({ destino, detalhe = false }: { destino: Destino; detalhe?: boolean }) {
  const { usuario } = useSessao()
  if (!permite(usuario.cargo, destino)) return <Retorno titulo="Seu perfil não tem acesso a esta área" />
  const Componente = detalhe ? RelatorioPage : paginas[destino.id]
  return <Componente />
}
function Inicio() {
  const { usuario } = useSessao()
  return <Navigate replace to={inicio(usuario.cargo)} />
}

export default function App({ inicial, falhaInicial }: { inicial: Sessao | null; falhaInicial?: string }) {
  return <BrowserRouter><SessionProvider inicial={inicial}><Routes>
    <Route path="/login" element={<LoginPage falhaInicial={falhaInicial} />} />
    <Route element={<AppShell />}>
      <Route index element={<Inicio />} />
      {destinos.map(destino => <Fragment key={destino.id}>
        <Route path={destino.caminho} element={<Pagina destino={destino} />} />
        {destino.id === 'historico' && <Route path={destino.caminho + '/:id'} element={<Pagina destino={destino} detalhe />} />}
      </Fragment>)}
      <Route path="*" element={<Retorno titulo="Página indisponível" />} />
    </Route>
  </Routes></SessionProvider></BrowserRouter>
}
