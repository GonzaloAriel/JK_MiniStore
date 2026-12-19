import 'server-only'
import Link from 'next/link'
import { Suspense } from 'react'
import { Loading } from '@/components/ui/loading'
import ProductoDetalleCliente from '@/modules/products/producto-detalle-cliente'

async function ContenedorProducto({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  return <ProductoDetalleCliente slug={slug} />
}

export default function PaginaProducto({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  return (
    <main className="mx-auto max-w-7xl px-6 py-8">
      <Link href="/productos" className="text-sm text-zinc-500 underline mb-4 inline-block">
        ← Volver al catálogo
      </Link>
      <Suspense fallback={<Loading />}>
        <ContenedorProducto params={params} />
      </Suspense>
    </main>
  )
}
