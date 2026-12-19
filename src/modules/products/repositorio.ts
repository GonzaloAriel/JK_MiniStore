import { prisma } from '@/lib/prisma'

export const repositorioProductos = {
  findMany: (orden: { createdAt: 'desc' } | { price: 'asc' | 'desc' }) =>
    prisma.product.findMany({ orderBy: orden }),
  create: (datos: {
    name: string
    slug: string
    description?: string | null
    price: number
    stock?: number
  }) => prisma.product.create({ data: datos }),
}
