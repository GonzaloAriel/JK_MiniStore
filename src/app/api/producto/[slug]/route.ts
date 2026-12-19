import { productoPorSlug } from '@/modules/products/servicios'

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params
  const producto = await productoPorSlug(slug)
  if (!producto) {
    return Response.json({ error: 'Producto no encontrado' }, { status: 404 })
  }
  return Response.json(producto)
}
