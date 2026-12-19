import { listarProductos } from '@/modules/products/servicios'
import type { ConsultaProductos } from '@/modules/products/esquemas'

const ORDENES: ConsultaProductos['orden'][] = ['recientes', 'precio-asc', 'precio-desc']

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const ordenRaw = searchParams.get('orden')
  const consulta: ConsultaProductos = {
    q: searchParams.get('q') || undefined,
    marca: searchParams.get('marca') || undefined,
    categoria: searchParams.get('categoria') || undefined,
    orden: ORDENES.includes(ordenRaw as ConsultaProductos['orden'])
      ? (ordenRaw as ConsultaProductos['orden'])
      : 'recientes',
    pagina: Number(searchParams.get('pagina') || 1),
    porPagina: Number(searchParams.get('porPagina') || 12),
  }
  const resultado = await listarProductos(consulta)
  return Response.json(resultado)
}
