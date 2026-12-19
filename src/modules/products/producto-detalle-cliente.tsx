'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Loading, Error } from '@/components/ui'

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

      <div className="flex flex-col lg:flex-row gap-8">
        <div className="lg:w-1/2">
          <div className="aspect-square bg-zinc-100 rounded-xl overflow-hidden flex items-center justify-center text-zinc-400 text-sm font-medium">
            {datos.name.slice(0, 24)}…
          </div>
        </div>

        <div className="lg:w-1/2 flex flex-col gap-4">
          <h1 className="text-3xl font-bold">{datos.name}</h1>
          {datos.marca && (
            <p className="text-sm text-zinc-500">
              Marca: {datos.marca.name}
            </p>
          )}
          {datos.categorias.length > 0 && (
            <p className="text-sm text-zinc-500">
              Categorías: {datos.categorias.map((c) => c.name).join(', ')}
            </p>
          )}
          {datos.description && (
            <p className="text-zinc-700 leading-relaxed">
              {datos.description}
            </p>
          )}
          <div className="mt-6 flex items-baseline gap-2">
            <span className="text-3xl font-bold">
              ${(datos.price / 100).toFixed(2)}
            </span>
            <span className="text-zinc-500">
              {datos.stock > 0 ? `En stock (${datos.stock})` : 'Agotado'}
            </span>
          </div>
        </div>
      </div>
    </main>
  )
}
