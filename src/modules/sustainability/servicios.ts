import 'server-only'
import { prisma } from '@/lib/prisma'

export async function listarCertificaciones() {
  return prisma.certificacion.findMany({
    orderBy: { nombre: 'asc' },
    select: { id: true, nombre: true, descripcion: true },
  })
}
