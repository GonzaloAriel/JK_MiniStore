import type { Pedido } from './esquemas'

export function calcularTotal(pedido: Pedido): number {
  return pedido.items.reduce(
    (total, item) => total + item.cantidad * item.precioUnitario,
    0,
  )
}
