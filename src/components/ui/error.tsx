import Link from 'next/link'

export function Error({ message = 'Ocurrió un error' }: { message?: string }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[40vh] gap-2 text-zinc-500">
      <p className="text-sm font-medium">{message}</p>
      <Link href="/" className="text-sm text-zinc-900 underline">
        Volver al inicio
      </Link>
    </div>
  )
}
