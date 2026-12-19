'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Loading, Error } from '@/components/ui'
import { IconoProducto } from '@/modules/products/icono-producto'

export type ProductoDetalle = {
  id: string
  name: string
  slug: string
  description: string | null
  price: number
  stock: number
  marca: { id: string; name: string; slug: string } | null
  categorias: { id: string; name: string; slug: string }[]
  createdAt: string
}

export default function ProductoDetalleCliente({
  slug,
}: {
  slug: string
}) {
  const [datos, setDatos] = useState<ProductoDetalle | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let ignorar = false
    fetch(`/api/producto/${encodeURIComponent(slug)}`)
      .then((r) => (r.ok ? r.json() : Promise.reject('Producto no encontrado')))
      .then((data) => {
        if (!ignorar) setDatos(data)
      })
      .catch((e) => {
        if (!ignorar) setError(String(e))
      })
    return () => {
      ignorar = true
    }
  }, [slug])

  if (datos === null && error === null) return <Loading />
  if (error) return <Error message={error} />
  if (!datos) return <Error message="Producto no encontrado" />

  return (
    <main className="mx-auto max-w-7xl px-6 py-8">
      <Link href="/productos" className="text-sm text-zinc-500 underline mb-4 inline-block">
        ← Volver al catálogo
      </Link>

      <div className="bg-zinc-900 border border-white rounded-xl p-6 md:p-8">
        <div className="flex flex-col lg:flex-row gap-8">
        <div className="lg:w-1/2">
          <IconoProducto slug={datos.slug} size={72} className="text-white" />
        </div>

        <div className="lg:w-1/2 flex flex-col gap-4">
          <h1 className="text-3xl font-bold text-white">{datos.name}</h1>
          {datos.marca && (
            <p className="text-sm text-zinc-400">
              Marca: {datos.marca.name}
            </p>
          )}
          {datos.categorias.length > 0 && (
            <p className="text-sm text-zinc-400">
              Categorías: {datos.categorias.map((c) => c.name).join(', ')}
            </p>
          )}
          {datos.description && (
            <p className="text-zinc-200 leading-relaxed">
              {datos.description}
            </p>
          )}
          <div className="mt-6 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-white">
              ${(datos.price / 100).toFixed(2)}
            </span>
            <span className="text-zinc-400">
              {datos.stock > 0 ? `En stock (${datos.stock})` : 'Agotado'}
            </span>
          </div>
        </div>
      </div>
    </div>
    </main>
  )
}
