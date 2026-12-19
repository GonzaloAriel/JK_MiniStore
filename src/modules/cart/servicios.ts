import type { Carrito } from './esquemas'

export function totalUnidades(carrito: Carrito): number {
  return carrito.items.reduce((total, item) => total + item.cantidad, 0)
}
