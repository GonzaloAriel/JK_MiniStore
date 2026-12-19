import type { ConsultaProductos, Producto } from './esquemas'
import { repositorioProductos } from './repositorio'

export type ProductoDetalle = {
  id: string
  name: string
  slug: string
  description: string | null
  price: number
  stock: number
  createdAt: Date
}

function construirOrden(consulta: ConsultaProductos) {
  switch (consulta.orden) {
    case 'precio-asc':
      return { price: 'asc' as const }
    case 'precio-desc':
      return { price: 'desc' as const }
    default:
      return { createdAt: 'desc' as const }
  }
}

export async function listarProductos(consulta: ConsultaProductos): Promise<ProductoDetalle[]> {
  return repositorioProductos.findMany(construirOrden(consulta))
}

export async function crearProducto(datos: Producto): Promise<ProductoDetalle> {
  return repositorioProductos.create(datos)
}
