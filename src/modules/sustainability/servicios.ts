import type { AtributoSostenibilidad } from './esquemas'

export function tieneCertificacion(atributo: AtributoSostenibilidad): boolean {
  return Boolean(atributo.certificacion)
}
