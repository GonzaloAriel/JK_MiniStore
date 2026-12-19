import { listarMarcas } from '@/modules/marcas/servicios'

export async function GET() {
  const marcas = await listarMarcas()
  return Response.json(marcas)
}
