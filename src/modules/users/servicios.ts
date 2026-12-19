import type { Nombre } from './esquemas'

export function normalizarNombre(datos: Nombre): string {
  return datos.name.trim()
}
