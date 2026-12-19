import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-white mt-auto">
      <div className="mx-auto max-w-7xl px-6 py-8">
        <p className="text-center text-sm text-zinc-500">
          mini store &middot; catálogo de productos
        </p>
        <div className="mt-4 flex justify-center gap-6 text-sm">
          <Link href="/productos" className="text-zinc-500 hover:text-zinc-900">
            Catálogo
          </Link>
          <Link href="/login" className="text-zinc-500 hover:text-zinc-900">
            Cuenta
          </Link>
        </div>
      </div>
    </footer>
  )
}
