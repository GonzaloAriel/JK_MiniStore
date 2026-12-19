import { prisma } from '@/lib/prisma'

export const repositorioMarcas = {
  listar: () =>
    prisma.marca.findMany({
      orderBy: { name: 'asc' },
      select: { id: true, name: true, slug: true },
    }),
}
