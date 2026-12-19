import { listarCategorias } from '@/modules/categorias/servicios'

export async function GET() {
  const categorias = await listarCategorias()
  return Response.json(categorias)
}
