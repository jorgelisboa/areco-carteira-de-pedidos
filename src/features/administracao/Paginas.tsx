import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { PageHeader } from '@/components/PageHeader'
import { alcances, cargos } from '@/data/contas'
import { instanteLocal } from '@/domain/relatorios'
import { useSessao } from '@/features/sessao/contexto'

export function UsuariosPage() {
  const { usuarios } = useSessao()
  return <>
    <PageHeader titulo="Usuários e cargos" descricao="Contas da demonstração e alcance de cada perfil." />
    <Card className="overflow-x-auto"><table className="dados">
      <thead><tr><th>Nome</th><th>Cargo</th><th>Equipe</th><th>Acesso</th></tr></thead>
      <tbody>{usuarios.map(u => <tr key={u.id}><th scope="row">{u.nome}</th><td>{cargos[u.cargo]}</td>
        <td>{u.cargo === 'administrador' ? '—' : 'Sul'}</td><td>{alcances[u.cargo]}</td></tr>)}</tbody>
    </table></Card>
  </>
}

export function AuditoriaPage() {
  const { eventos, usuarios } = useSessao()
  const [ator, setAtor] = useState('')
  const [resultado, setResultado] = useState('')
  const [desde, setDesde] = useState('')
  const [ate, setAte] = useState('')
  const dataLocal = new Intl.DateTimeFormat('sv-SE', { timeZone: 'America/Sao_Paulo' })
  const visiveis = eventos.filter(e => {
    const dia = dataLocal.format(new Date(e.instante))
    return (!ator || e.ator === ator) && (!resultado || e.resultado === resultado) && (!desde || dia >= desde) && (!ate || dia <= ate)
  })
  return <>
    <PageHeader titulo="Auditoria" descricao="Execuções de relatórios e compartilhamentos de modelos." />
    <Card className="mb-4 flex flex-wrap gap-4 p-4">
      <label className="campo-label">Autor<select className="campo" value={ator} onChange={e => setAtor(e.target.value)}>
        <option value="">Todos</option>{usuarios.map(u => <option key={u.id}>{u.nome}</option>)}</select></label>
      <label className="campo-label">Resultado<select className="campo" value={resultado} onChange={e => setResultado(e.target.value)}>
        <option value="">Todos</option><option>Sucesso</option><option>Falha</option></select></label>
      <label className="campo-label">De<input className="campo" type="date" max={ate} value={desde} onChange={e => setDesde(e.target.value)} /></label>
      <label className="campo-label">Até<input className="campo" type="date" min={desde} value={ate} onChange={e => setAte(e.target.value)} /></label>
    </Card>
    <Card className="divide-y divide-border">
      {visiveis.length ? visiveis.map(e => <article key={e.id} className="p-4">
        <h2 className="font-semibold text-heading">{e.acao} · {e.resultado}</h2><p className="mt-1">{e.resumo}</p>
        <p className="mt-2 break-words text-xs text-muted-foreground">{e.ator} · {instanteLocal(e.instante)} · {e.referencia}</p>
      </article>) : <p className="p-6">{eventos.length ? 'Nenhum evento corresponde aos filtros.' : 'Nenhum evento registrado.'}</p>}
    </Card>
  </>
}
