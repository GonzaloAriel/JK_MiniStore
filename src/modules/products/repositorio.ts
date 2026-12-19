import { prisma } from '@/lib/prisma'
import type { ConsultaProductos } from './esquemas'

export const repositorioProductos = {
  findMany: async (consulta: ConsultaProductos) => {
    const { q, marca, categoria, orden, pagina, porPagina } = consulta
    const skip = (pagina - 1) * porPagina

    const where: {
      name?: { contains: string; mode: 'insensitive' }
      marcaId?: string
      productoCategorias?: { some: { categoriaId: string } }
    } = {}

    if (q) {
      where.name = { contains: q, mode: 'insensitive' }
    }
    if (marca) {
      where.marcaId = marca
    }
    if (categoria) {
      where.productoCategorias = { some: { categoriaId: categoria } }
    }

    const [productos, total] = await Promise.all([
      prisma.product.findMany({
        where,
        include: {
          marca: { select: { id: true, name: true, slug: true } },
          productoCategorias: {
            include: { categoria: { select: { id: true, name: true, slug: true } } },
          },
        },
        orderBy: construirOrden(orden),
        skip,
        take: porPagina,
      }),
      prisma.product.count({ where}),
    ])

    return { productos, total }
  },

  findBySlug: async (slug: string) => {
    return prisma.product.findUnique({
      where: { slug },
      include: {
        marca: { select: { id: true, name: true, slug: true } },
        productoCategorias: {
          include: { categoria: { select: { id: true, name: true, slug: true } } },
        },
      },
    })
  },

  create: (datos: {
    name: string
    slug: string
    description?: string | null
    price: number
    stock?: number
  }) => prisma.product.create({ data: datos }),
}

function construirOrden(orden: string) {
  switch (orden) {
    case 'precio-asc':
      return { price: 'asc' as const }
    case 'precio-desc':
      return { price: 'desc' as const }
    default:
      return { createdAt: 'desc' as const }
  }
}
