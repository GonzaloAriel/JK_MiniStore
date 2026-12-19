import { prisma } from '@/lib/prisma'

export const repositorioCategorias = {
  listar: () =>
    prisma.categoria.findMany({
      orderBy: { name: 'asc' },
      select: { id: true, name: true, slug: true },
    }),
}
