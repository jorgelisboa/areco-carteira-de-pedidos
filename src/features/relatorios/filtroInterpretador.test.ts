import { describe, expect, it } from 'vitest'
import { interpretarLinguagemNatural, interpretarSql } from './filtroInterpretador'

describe('criador de filtros', () => {
  it('propõe entrega atrasada na semana a partir de linguagem natural', () => {
    const resultado = interpretarLinguagemNatural('entregas atrasadas desta semana', [], [])
    expect(resultado.proposta).toEqual({ campo: 'entregaPrevista', periodo: 'semana', situacao: 'Atrasado' })
  })

  it('interpreta apenas condições SQL simples', () => {
    const resultado = interpretarSql("situacao = 'Entregue' AND periodo = 'semana'", [], [])
    expect(resultado.proposta).toEqual({ situacao: 'Entregue', periodo: 'semana' })
  })

  it('recusa comandos SQL fora do filtro', () => {
    expect(interpretarSql('DROP TABLE pedidos', [], []).proposta).toBeUndefined()
  })
})
