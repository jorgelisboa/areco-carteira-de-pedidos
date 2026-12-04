import { useRef, useState, type FormEvent } from 'react'
import { Navigate } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { alcances, cargos, contas } from '@/data/contas'
import { inicio } from '@/app/navegacao'
import { useAcesso } from './contexto'

export function LoginPage({ falhaInicial }: { falhaInicial?: string }) {
  const { sessao, entrar } = useAcesso()
  const [id, setId] = useState(contas[0].id)
  const [erro, setErro] = useState(falhaInicial)
  const [carregando, setCarregando] = useState(false)
  const enviando = useRef(false)
  if (sessao) return <Navigate to={inicio(sessao.usuario.cargo)} replace />
  const conta = contas.find(c => c.id === id)!
  async function enviar(e: FormEvent) {
    e.preventDefault()
    if (enviando.current) return
    enviando.current = true
    setCarregando(true)
    setErro(undefined)
    try { await entrar(id) }
    catch { setErro('Não foi possível abrir os dados da conta neste navegador.') }
    finally { enviando.current = false; setCarregando(false) }
  }
  return <main className="grid min-h-dvh bg-card lg:grid-cols-2">
    <div className="flex flex-col items-start p-6 lg:p-10">
      <div className="rounded-sm bg-sidebar p-3"><img src="/ArecoNew.png" alt="Areco" width="102" height="28" /></div>
      <div className="flex w-full flex-1 items-center justify-center py-12">
        <form onSubmit={enviar} className="w-full max-w-[360px]">
          <h1 className="text-2xl leading-8 font-semibold text-heading">Entrar na demonstração</h1>
          <p className="mt-2 text-muted-foreground">Escolha uma conta fictícia para explorar a plataforma.</p>
          <label className="mt-8 mb-2 block font-medium" htmlFor="conta">Conta de demonstração</label>
          <select id="conta" className="campo w-full" disabled={carregando} value={id} onChange={e => setId(e.target.value)}>
            {contas.map(c => <option key={c.id} value={c.id}>{c.nome} · {cargos[c.cargo]}</option>)}
          </select>
          <p className="mt-2 text-sm text-muted-foreground">{alcances[conta.cargo]}.</p>
          {erro && <p role="alert" className="erro">{erro}</p>}
          <button disabled={carregando} className="btn-primary mt-6 w-full">{carregando ? 'Entrando…' : erro ? 'Tentar novamente' : 'Entrar'}<ArrowRight aria-hidden="true" className="size-4" /></button>
        </form>
      </div>
    </div>
    <div className="relative hidden bg-sidebar lg:block">
      <img src="/expedicao.webp" alt="" className="absolute inset-0 size-full object-cover" />
    </div>
  </main>
}
