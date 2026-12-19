import { cacheLife } from 'next/cache'
import { esquemaConsultaProductos, listarProductos } from './index'

function formatearPrecio(centavos: number): string {
  return new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(centavos / 100)
}

export default async function PaginaProductos() {
  'use cache'
  cacheLife('minutes')

  const consulta = esquemaConsultaProductos.parse({ orden: 'recientes' })
  const productos = await listarProductos(consulta)

  return (
    <main className="p-8">
      <h1 className="mb-4 text-2xl font-bold">Productos</h1>
      {productos.length === 0 ? (
        <p>No hay productos todavía.</p>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {productos.map((producto) => (
            <li key={producto.id} className="rounded border p-4">
              <span className="font-medium">{producto.name}</span>
              <p className="text-sm text-zinc-500">{producto.slug}</p>
              <p className="mt-2 font-semibold">{formatearPrecio(producto.price)}</p>
              <p className="text-sm">Stock: {producto.stock}</p>
              {producto.description ? (
                <p className="mt-1 text-sm">{producto.description}</p>
              ) : null}
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}
