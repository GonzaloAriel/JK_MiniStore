import { describe, expect, it } from 'vitest'
import { hashPassword, verificarPassword } from './cripto'

describe('hashPassword', () => {
  it('verifica contraseña correcta y rechaza la incorrecta', () => {
    const guardada = hashPassword('ministore-demo-1')
    expect(verificarPassword('ministore-demo-1', guardada)).toBe(true)
    expect(verificarPassword('otra-clave-2', guardada)).toBe(false)
  })

  it('rechaza un almacenamiento corrupto', () => {
    expect(verificarPassword('ministore-demo-1', 'salt:hashinvalido')).toBe(false)
    expect(verificarPassword('ministore-demo-1', 'invalido')).toBe(false)
  })
})
