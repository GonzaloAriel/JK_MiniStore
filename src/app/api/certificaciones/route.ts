import { listarCertificaciones } from '@/modules/sustainability/servicios'

export async function GET() {
  const certificaciones = await listarCertificaciones()
  return Response.json(certificaciones)
}
