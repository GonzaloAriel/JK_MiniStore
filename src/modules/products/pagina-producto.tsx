import 'server-only'
import Link from 'next/link'
import { productoPorSlug } from './servicios'
import { Error } from '@/components/ui/error'

export default async function PaginaProducto({
  params,
}: {
  params: { slug: string }
}) {
  const producto = await productoPorSlug(params.slug)

  if (!producto) {
    return (
      <main className="mx-auto max-w-7xl px-6 py-8">
        <Error message="Producto no encontrado" />
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-7xl px-6 py-8">
      <Link href="/productos" className="text-sm text-zinc-500 underline mb-4 inline-block">
        ← Volver al catálogo
      </Link>

      <div className="flex flex-col lg:flex-row gap-8">
        <div className="lg:w-1/2">
          <div className="aspect-square bg-zinc-100 rounded-xl overflow-hidden flex items-center justify-center text-zinc-400 text-sm font-medium">
            {producto.name.slice(0, 24)}…
          </div>
        </div>

        <div className="lg:w-1/2 flex flex-col gap-4">
          <h1 className="text-3xl font-bold">{producto.name}</h1>
          {producto.marca && (
            <p className="text-sm text-zinc-500">
              Marca: {producto.marca.name}
            </p>
          )}
          {producto.categorias.length > 0 && (
            <p className="text-sm text-zinc-500">
              Categorías: {producto.categorias.map((c) => c.name).join(', ')}
            </p>
          )}
          {producto.description && (
            <p className="text-zinc-700 leading-relaxed">
              {producto.description}
            </p>
          )}
          <div className="mt-6 flex items-baseline gap-2">
            <span className="text-3xl font-bold">
              ${(producto.price / 100).toFixed(2)}
            </span>
            <span className="text-zinc-500">
              {producto.stock > 0 ? `En stock (${producto.stock})` : 'Agotado'}
            </span>
          </div>
        </div>
      </div>
    </main>
  )
}
