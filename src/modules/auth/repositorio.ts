import 'server-only'
import { prisma } from '@/lib/prisma'

export const repositorioAuth = {
  buscarPorEmail: (email: string) =>
    prisma.usuario.findUnique({
      where: { email },
      select: { id: true, email: true, name: true, password: true },
    }),
  crear: (datos: { name: string; email: string; password: string }) =>
    prisma.usuario.create({ data: datos }),
}
