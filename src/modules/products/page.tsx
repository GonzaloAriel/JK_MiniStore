'use client'
import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { Loading, Error, Empty } from '@/components/ui'

type Producto = {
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

type RespuestaProductos = {
  productos: Producto[]
  total: number
  pagina: number
  porPagina: number
  totalPaginas: number
}

type Filtros = {
  q: string
  marca: string
  categoria: string
  orden: string
}

export default function PageProductos() {
  const [filtros, setFiltros] = useState<Filtros>({
    q: '',
    marca: '',
    categoria: '',
    orden: 'recientes',
  })
  const [pagina, setPagina] = useState(1)
  const [datos, setDatos] = useState<RespuestaProductos | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [marcas, setMarcas] = useState<{ id: string; name: string }[]>([])
  const [categorias, setCategorias] = useState<{ id: string; name: string }[]>([])

  const query = useMemo(() => {
    const q = new URLSearchParams()
    if (filtros.q) q.set('q', filtros.q)
    if (filtros.marca) q.set('marca', filtros.marca)
    if (filtros.categoria) q.set('categoria', filtros.categoria)
    q.set('orden', filtros.orden)
    q.set('pagina', String(pagina))
    q.set('porPagina', '12')
    return q
  }, [filtros, pagina])

  useEffect(() => {
    let ignorar = false
    fetch(`/api/productos?${query}`)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.statusText)))
      .then((data) => {
        if (!ignorar) setDatos(data)
      })
      .catch((e) => {
        if (!ignorar) setError(String(e))
      })
    return () => {
      ignorar = true
    }
  }, [query])

  useEffect(() => {
    Promise.all([
      fetch('/api/marcas').then((r) => r.json()),
      fetch('/api/categorias').then((r) => r.json()),
    ]).then(([m, c]) => {
      setMarcas(m)
      setCategorias(c)
    })
  }, [])

  if (datos === null && error === null) return <Loading />
  if (error) return <Error message={error} />
  if (!datos || datos.productos.length === 0)
    return <Empty mensaje="No se encontraron productos con esos filtros" />

  const totalPaginas = datos.totalPaginas
  const paginaActual = Math.min(pagina, totalPaginas || 1)

  return (
    <div className="mx-auto max-w-7xl px-6 py-8">
      <div className="flex flex-col lg:flex-row gap-6">
        <aside className="lg:w-1/4 flex-shrink-0">
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-zinc-500 mb-1">
                Buscar
              </label>
              <input
                value={filtros.q}
                onChange={(e) => setFiltros({ ...filtros, q: e.target.value })}
                className="w-full border rounded px-3 py-1.5 text-sm focus:ring-2 focus:ring-zinc-900"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-zinc-500 mb-1">
                Marca
              </label>
              <select
                value={filtros.marca}
                onChange={(e) => {
                  setFiltros({ ...filtros, marca: e.target.value })
                  setPagina(1)
                }}
                className="w-full border rounded px-3 py-1.5 text-sm focus:ring-2 focus:ring-zinc-900"
              >
                <option value="">Todas</option>
                {marcas.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-zinc-500 mb-1">
                Categoría
              </label>
              <select
                value={filtros.categoria}
                onChange={(e) => {
                  setFiltros({ ...filtros, categoria: e.target.value })
                  setPagina(1)
                }}
                className="w-full border rounded px-3 py-1.5 text-sm focus:ring-2 focus:ring-zinc-900"
              >
                <option value="">Todas</option>
                {categorias.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-zinc-500 mb-1">
                Ordenar
              </label>
              <select
                value={filtros.orden}
                onChange={(e) => {
                  setFiltros({ ...filtros, orden: e.target.value })
                  setPagina(1)
                }}
                className="w-full border rounded px-3 py-1.5 text-sm focus:ring-2 focus:ring-zinc-900"
              >
                <option value="recientes">Recientes</option>
                <option value="precio-asc">Precio ascendente</option>
                <option value="precio-desc">Precio descendente</option>
              </select>
            </div>
          </div>
        </aside>

        <main className="flex-1">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <h1 className="text-2xl font-bold">Catálogo</h1>
            <p className="text-sm text-zinc-500">
              {datos.total} producto{datos.total !== 1 ? 's' : ''}
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {datos.productos.map((p) => (
              <Link
                key={p.id}
                href={`/producto/${p.slug}`}
                className="flex flex-col gap-3 bg-white rounded-lg border border-zinc-200 p-4 hover:shadow-md"
              >
                <div className="aspect-square bg-zinc-100 rounded overflow-hidden flex items-center justify-center text-zinc-400 text-sm font-medium">
                  {p.name.slice(0, 20)}…
                </div>
                <h3 className="text-base font-semibold line-clamp-1">{p.name}</h3>
                {p.marca && (
                  <p className="text-xs text-zinc-400">{p.marca.name}</p>
                )}
                <p className="text-lg font-bold mt-auto">
                  ${(p.price / 100).toFixed(2)}
                </p>
              </Link>
            ))}
          </div>

          <div className="mt-8 flex items-center justify-between gap-2">
            <button
              onClick={() => setPagina((p) => Math.max(p - 1, 1))}
              disabled={paginaActual <= 1}
              className="px-4 py-2 rounded border text-sm font-medium disabled:opacity-50"
            >
              Anterior
            </button>
            <span className="text-sm text-zinc-500">
              Página {paginaActual} de {totalPaginas || 1}
            </span>
            <button
              onClick={() => setPagina((p) => Math.min(p + 1, totalPaginas))}
              disabled={paginaActual >= totalPaginas}
              className="px-4 py-2 rounded border text-sm font-medium disabled:opacity-50"
            >
              Siguiente
            </button>
          </div>
        </main>
      </div>
    </div>
  )
}
