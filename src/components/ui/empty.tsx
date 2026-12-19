import Link from 'next/link'

export function Empty({ mensaje = 'No se encontraron productos' }: { mensaje?: string }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[40vh] gap-2 text-zinc-500">
      <p className="text-sm font-medium">{mensaje}</p>
      <Link href="/productos" className="text-sm text-zinc-900 underline">
        Ver catálogo
      </Link>
    </div>
  )
}
