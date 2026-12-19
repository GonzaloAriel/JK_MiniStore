import type { Recomendacion } from './esquemas'

export function ordenarRecomendaciones(recomendaciones: Recomendacion[]): Recomendacion[] {
  return [...recomendaciones].sort((a, b) => b.confianza - a.confianza)
}
