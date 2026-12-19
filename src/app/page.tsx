import Link from 'next/link'
import { Suspense } from 'react'
import { listarProductos } from '@/modules/products/servicios'
import type { ProductoDetalle } from '@/modules/products/esquemas'
import { Loading } from '@/components/ui/loading'

async function Destacados() {
  const resultado = await listarProductos({
    orden: 'recientes',
    pagina: 1,
    porPagina: 4,
  })
  const productos: ProductoDetalle[] = resultado.productos

  if (productos.length === 0) return null

  return (
    <section className="mx-6 md:mx-12 mt-12">
      <h2 className="text-xl font-bold mb-6">Destacados</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {productos.map((p) => (
          <Link
            key={p.id}
            href={`/producto/${p.slug}`}
            className="flex flex-col gap-3"
          >
            <div className="aspect-square bg-zinc-200 rounded-lg overflow-hidden flex items-center justify-center text-zinc-400 text-sm">
              {p.name.slice(0, 18)}…
            </div>
            <h3 className="text-base font-semibold">{p.name}</h3>
            <p className="text-zinc-500 text-sm">${(p.price / 100).toFixed(2)}</p>
          </Link>
        ))}
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <div className="flex flex-col">
      <section className="relative bg-zinc-900 text-white p-8 md:p-16 rounded-xl overflow-hidden mx-6 md:mx-12 mt-8">
        <div className="relative z-10 max-w-2xl">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight">
            mini store
          </h1>
          <p className="mt-4 text-zinc-300 text-lg">
            Catálogo de productos de informática y gaming. Envíos rápidos y
            stock real.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Link
              href="/productos"
              className="flex-1 bg-white text-zinc-900 font-semibold py-3 px-6 rounded-md text-center hover:bg-zinc-100"
            >
              Ver catálogo
            </Link>
            <Link
              href="/login"
              className="flex-1 border border-white text-white font-semibold py-3 px-6 rounded-md text-center hover:bg-white/10"
            >
              Mi cuenta
            </Link>
          </div>
        </div>
      </section>

      <Suspense fallback={<Loading />}>
        <Destacados />
      </Suspense>
    </div>
  )
}
