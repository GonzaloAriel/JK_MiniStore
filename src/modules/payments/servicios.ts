import type { Pago } from './esquemas'

export function pagoCuadra(pago: Pago, totalPedido: number): boolean {
  return pago.monto === totalPedido
}
