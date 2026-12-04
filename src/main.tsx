import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { abrirSessao, type Sessao } from '@/data/sessao'

const root = createRoot(document.getElementById('root')!)
async function iniciar() {
  let inicial: Sessao | null = null
  let falhaInicial: string | undefined
  try {
    const id = sessionStorage.getItem('areco.conta')
    if (id) {
      root.render(<p role="status" className="p-6">Abrindo sessão…</p>)
      inicial = await abrirSessao(id)
    }
  } catch {
    falhaInicial = 'Não foi possível retomar a sessão. Escolha uma conta para tentar novamente.'
  }
  root.render(<StrictMode><App inicial={inicial} falhaInicial={falhaInicial} /></StrictMode>)
}
void iniciar()
