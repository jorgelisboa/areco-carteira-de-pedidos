import { openDB, type DBSchema } from 'idb'
import { pedidosPermitidos, type Pedido, type Vendedor, type Cliente, type Usuario } from '@/domain/carteira'
import { consultarCarteira, type Criterios, type Evento, type Modelo, type Relatorio } from '@/domain/relatorios'
import { contas } from './contas'
import base from './carteira.json'

interface Banco extends DBSchema {
  modelos: { key: string; value: Modelo }
  relatorios: { key: string; value: Relatorio; indexes: { autorId: string } }
  eventos: { key: string; value: Evento }
}

function abrirBanco() {
  return openDB<Banco>('areco-comercial', 1, {
    upgrade(db) {
      const modelos = db.createObjectStore('modelos', { keyPath: 'id' })
      modelos.add({ id: 'entregas', titulo: 'Entregas desta semana', criterios: { campo: 'entregaPrevista', periodo: 'semana' } })
      modelos.add({ id: 'emitidos', titulo: 'Pedidos emitidos na semana', criterios: { campo: 'emissao', periodo: 'semana' } })
      modelos.add({ id: 'carteira-sul', autorId: 'rafael', titulo: 'Carteira completa da equipe', criterios: { campo: 'entregaPrevista', periodo: 'todos' } })
      db.createObjectStore('relatorios', { keyPath: 'id' }).createIndex('autorId', 'autorId')
      db.createObjectStore('eventos', { keyPath: 'id' })
    },
  })
}

export interface Sessao {
  id: string
  usuario: Usuario
  pedidos: Pedido[]
  vendedores: Vendedor[]
  clientes: Cliente[]
  modelos: Modelo[]
  relatorios: Relatorio[]
  usuarios: readonly Usuario[]
  eventos: Evento[]
}

export async function abrirSessao(id: string): Promise<Sessao> {
  const usuario = contas.find(conta => conta.id === id)
  if (!usuario) throw new Error('Conta indisponível.')
  const sessao: Sessao = { id: crypto.randomUUID(), usuario, pedidos: [], vendedores: [], clientes: [], modelos: [], relatorios: [], usuarios: [], eventos: [] }
  const db = await abrirBanco()
  try {
    if (usuario.cargo === 'administrador') {
      const [modelos, relatorios, eventos] = await Promise.all([db.getAll('modelos'), db.getAll('relatorios'), db.getAll('eventos')])
      return { ...sessao, usuarios: contas, pedidos: [...base.pedidos], vendedores: [...base.vendedores], clientes: [...base.clientes],
        modelos, relatorios: relatorios.sort(recentes), eventos: eventos.sort(recentes) }
    }
    const pedidos = pedidosPermitidos(usuario, base.pedidos, base.vendedores)
    const [modelos, relatorios] = await Promise.all([db.getAll('modelos'), db.getAllFromIndex('relatorios', 'autorId', usuario.id)])
    return {
      ...sessao, pedidos,
      clientes: base.clientes.filter(c => pedidos.some(p => p.clienteId === c.id)),
      vendedores: base.vendedores.filter(v => pedidos.some(p => p.vendedorId === v.id)),
      modelos: modelos.filter(m => !m.autorId || m.autorId === id || m.equipeId === usuario.equipeId),
      relatorios: relatorios.sort(recentes),
    }
  } finally {
    db.close()
  }
}

function recentes(a: { instante: string }, b: { instante: string }) {
  return b.instante.localeCompare(a.instante)
}

export async function compartilharModelo(usuario: Usuario, id: string) {
  if (usuario.cargo !== 'gestor') throw new Error('Somente o gestor pode compartilhar modelos.')
  const db = await abrirBanco()
  try {
    const tx = db.transaction(['modelos', 'eventos'], 'readwrite')
    const modelos = tx.objectStore('modelos')
    const modelo = await modelos.get(id)
    if (!modelo || modelo.autorId !== usuario.id) throw new Error('Modelo indisponível.')
    if (modelo.equipeId === usuario.equipeId) return modelo
    const compartilhado = { ...modelo, equipeId: usuario.equipeId }
    await Promise.all([
      modelos.put(compartilhado),
      tx.objectStore('eventos').add({ id: crypto.randomUUID(), instante: new Date().toISOString(), ator: usuario.nome,
        acao: 'Compartilhar modelo', resultado: 'Sucesso', referencia: id, resumo: modelo.titulo + ' · Equipe ' + usuario.equipeId }),
      tx.done,
    ])
    return compartilhado
  } finally {
    db.close()
  }
}

export async function gerarRelatorio(sessao: Sessao, criterios: Criterios, id: string): Promise<Relatorio> {
  const { usuario } = sessao
  const resultado = consultarCarteira(sessao, criterios)
  const instante = new Date().toISOString()
  const evento = { id, instante, ator: usuario.nome, acao: 'Gerar relatório', referencia: id,
    resumo: resultado.resumo + ' · ' + resultado.linhas.length + ' pedido(s)' }
  const db = await abrirBanco()
  try {
    const { gerarPdf } = await import('@/features/relatorios/pdf')
    const relatorio = { id, ...resultado, autor: usuario.nome, autorId: usuario.id, instante, titulo: 'Carteira de pedidos',
      pdf: gerarPdf(resultado, usuario.nome, instante) }
    const tx = db.transaction(['relatorios', 'eventos'], 'readwrite')
    const existentes = tx.objectStore('relatorios')
    const anterior = await existentes.get(id)
    if (anterior) {
      if (anterior.autorId !== usuario.id) throw new Error('Relatório indisponível.')
      return anterior
    }
    await Promise.all([existentes.add(relatorio), tx.objectStore('eventos').put({ ...evento, resultado: 'Sucesso' }), tx.done])
    return relatorio
  } catch (erro) {
    await db.put('eventos', { ...evento, id: crypto.randomUUID(), resultado: 'Falha',
      resumo: evento.resumo + ' · ' + (erro instanceof Error ? erro.message : 'Falha na geração') }).catch(() => {})
    throw erro
  } finally {
    db.close()
  }
}
