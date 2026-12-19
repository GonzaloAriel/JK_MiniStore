import 'server-only'
import type { ConsultaProductos, ProductoDetalle } from './esquemas'
import { esquemaConsultaProductos, esquemaProductoDetalle } from './esquemas'
import { repositorioProductos } from './repositorio'

export async function listarProductos(
  consulta: ConsultaProductos,
): Promise<{
  productos: ProductoDetalle[]
  total: number
  pagina: number
  porPagina: number
  totalPaginas: number
}> {
  const parse = esquemaConsultaProductos.safeParse(consulta)
  if (!parse.success) {
    return { productos: [], total: 0, pagina: 1, porPagina: 12, totalPaginas: 0 }
  }
  const { pagina, porPagina } = parse.data

  const { productos, total } = await repositorioProductos.findMany(parse.data)

  const mapeados: ProductoDetalle[] = productos.map((p) => ({
    id: p.id,
    name: p.name,
    slug: p.slug,
    description: p.description,
    price: p.price,
    stock: p.stock,
    imagen: p.imagen,
    marca: p.marca
      ? { id: p.marca.id, name: p.marca.name, slug: p.marca.slug }
      : null,
    categorias: p.productoCategorias.map((pc) => ({
      id: pc.categoria.id,
      name: pc.categoria.name,
      slug: pc.categoria.slug,
    })),
    createdAt: p.createdAt.toISOString(),
  }))

  const validado = esquemaProductoDetalle.array().safeParse(mapeados)
  const productosFinal = validado.success ? validado.data : mapeados

  return {
    productos: productosFinal,
    total,
    pagina,
    porPagina,
    totalPaginas: Math.ceil(total / porPagina),
  }
}

export async function productoPorSlug(slug: string): Promise<ProductoDetalle | null> {
  const producto = await repositorioProductos.findBySlug(slug)
  if (!producto) return null

  const detalle: ProductoDetalle = {
    id: producto.id,
    name: producto.name,
    slug: producto.slug,
    description: producto.description,
    price: producto.price,
    stock: producto.stock,
    imagen: producto.imagen,
    marca: producto.marca
      ? { id: producto.marca.id, name: producto.marca.name, slug: producto.marca.slug }
      : null,
    categorias: producto.productoCategorias.map((pc) => ({
      id: pc.categoria.id,
      name: pc.categoria.name,
      slug: pc.categoria.slug,
    })),
    createdAt: producto.createdAt.toISOString(),
  }

  const validado = esquemaProductoDetalle.safeParse(detalle)
  return validado.success ? validado.data : detalle
}
