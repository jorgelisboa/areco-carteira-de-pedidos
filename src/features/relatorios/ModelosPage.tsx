import { useState } from 'react'
import { Link, createSearchParams } from 'react-router'
import { ArrowRight, Files } from 'lucide-react'
import { compartilharModelo } from '@/data/sessao'
import { camposData, periodos, type Modelo } from '@/domain/relatorios'
import { useAcesso, useSessao } from '@/features/sessao/contexto'
import { PageHeader } from '@/components/PageHeader'
import { Card } from '@/components/ui/card'

export function ModelosPage() {
  const sessao = useSessao()
  const { atualizar } = useAcesso()
  const [confirmar, setConfirmar] = useState<string>()
  const [salvando, setSalvando] = useState(false)
  const [mensagem, setMensagem] = useState('')
  async function compartilhar(modelo: Modelo) {
    setSalvando(true)
    try {
      const salvo = await compartilharModelo(sessao.usuario, modelo.id)
      atualizar(sessao, anterior => ({ ...anterior, modelos: anterior.modelos.map(m => m.id === salvo.id ? salvo : m) }))
      setConfirmar(undefined)
      setMensagem('Modelo compartilhado com a equipe Sul.')
    } catch { setMensagem('Não foi possível compartilhar. Tente novamente.') }
    finally { setSalvando(false) }
  }
  return <>
    <PageHeader titulo="Modelos de relatório" descricao="Abra um modelo para aplicar os critérios à sua carteira." />
    <div className="grid items-start gap-4 xl:grid-cols-2">
      {sessao.modelos.map(m => <Card className="p-5" key={m.id}>
        <div className="mb-3 flex items-center gap-2 text-xs text-muted-foreground"><Files className="size-4" />{m.equipeId ? 'Equipe Sul' : m.autorId ? 'Pessoal' : 'Padrão'}</div>
        <h2 className="font-semibold text-heading">{m.titulo}</h2>
        <p className="mt-1 text-muted-foreground">{camposData[m.criterios.campo]} · {periodos[m.criterios.periodo]}</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link className="btn-secondary" to={{ pathname: '/comercial/carteira', search: createSearchParams(m.criterios).toString() }}>Usar modelo<ArrowRight className="size-4" /></Link>
          {sessao.usuario.cargo === 'gestor' && m.autorId === sessao.usuario.id && !m.equipeId && confirmar !== m.id &&
            <button className="btn-text" onClick={() => setConfirmar(m.id)}>Compartilhar com a equipe</button>}
        </div>
        {confirmar === m.id && <div className="mt-4 border-t border-border pt-3">
          <p>Compartilhar este modelo com a equipe Sul?</p><div className="mt-2 flex gap-2">
            <button className="btn-primary" disabled={salvando} onClick={() => compartilhar(m)}>Confirmar</button>
            <button className="btn-secondary" disabled={salvando} onClick={() => setConfirmar(undefined)}>Cancelar</button>
          </div></div>}
      </Card>)}
    </div>
    <p role="status" className="mt-4">{mensagem}</p>
  </>
}
