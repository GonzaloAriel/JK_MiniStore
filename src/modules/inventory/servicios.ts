import type { AjusteInventario } from './esquemas'

export function esEntrada(ajuste: AjusteInventario): boolean {
  return ajuste.cantidad > 0
}
