import { describe, expect, it } from 'vitest'
import { esquemaConsultaProductos, esquemaProducto } from '@/modules/products/esquemas'

describe('esquemaProducto', () => {
  it('acepta un producto válido y aplica stock por defecto 0', () => {
    const producto = esquemaProducto.parse({
      name: 'Teclado mecánico',
      slug: 'teclado-mecanico',
      price: 4999,
    })
    expect(producto.stock).toBe(0)
  })

  it('rechaza nombre vacío', () => {
    expect(() =>
      esquemaProducto.parse({ name: '', slug: 'teclado', price: 100 })
    ).toThrow()
  })

  it('rechaza slug con mayúsculas o espacios', () => {
    expect(() =>
      esquemaProducto.parse({ name: 'X', slug: 'Teclado Mecanico', price: 100 })
    ).toThrow()
  })

  it('rechaza precio negativo o no entero', () => {
    expect(() => esquemaProducto.parse({ name: 'X', slug: 'x', price: -1 })).toThrow()
    expect(() => esquemaProducto.parse({ name: 'X', slug: 'x', price: 10.5 })).toThrow()
  })
})

describe('esquemaConsultaProductos', () => {
  it('ordena por recientes por defecto', () => {
    expect(esquemaConsultaProductos.parse({}).orden).toBe('recientes')
  })

  it('acepta precio-asc y precio-desc', () => {
    expect(esquemaConsultaProductos.parse({ orden: 'precio-asc' }).orden).toBe('precio-asc')
    expect(esquemaConsultaProductos.parse({ orden: 'precio-desc' }).orden).toBe(
      'precio-desc'
    )
  })

  it('rechaza un orden inválido', () => {
    expect(() => esquemaConsultaProductos.parse({ orden: 'raro' })).toThrow()
  })
})
