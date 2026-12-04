import { describe, expect, it } from 'vitest'
import { destinos, inicio, permite } from './navegacao'

describe('navegação por cargo', () => {
  it.each([
    { cargo: 'analista', inicial: '/comercial/carteira', visiveis: ['carteira', 'modelos', 'historico'] },
    { cargo: 'gestor', inicial: '/comercial/carteira', visiveis: ['carteira', 'modelos', 'historico'] },
    { cargo: 'administrador', inicial: '/administracao', visiveis: ['dashboard', 'carteira', 'modelos', 'historico', 'usuarios', 'auditoria'] },
  ] as const)('mostra os destinos de $cargo e permite abrir sua página inicial', ({ cargo, inicial, visiveis }) => {
    const acessiveis = destinos.filter(d => permite(cargo, d))
    expect(acessiveis.map(d => d.id)).toEqual(visiveis)
    expect(inicio(cargo)).toBe(inicial)
    expect(acessiveis.map(d => d.caminho)).toContain(inicial)
  })
})
