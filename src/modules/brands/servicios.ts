import type { Marca } from './esquemas'

export function normalizarMarca(datos: Marca): Marca {
  return { name: datos.name.trim(), slug: datos.slug.trim().toLowerCase() }
}
