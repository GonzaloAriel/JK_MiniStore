import Link from 'next/link'
import MobileMenu from './mobile-menu'

export default function Header() {
  return (
    <header className="border-b border-zinc-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-xl text-emerald-500 font-bold tracking-tight">mini<span className="text-zinc-500">store</span></span>
        </Link>

        <nav className="hidden md:flex gap-6 text-sm font-medium">
          <Link href="/" className="text-zinc-600 hover:text-zinc-900">
            Inicio
          </Link>
          <Link href="/productos" className="text-zinc-600 hover:text-zinc-900">
            Catálogo
          </Link>
          <Link href="/api/categorias" className="text-zinc-600 hover:text-zinc-900">
            Categorías
          </Link>
          <Link href="/api/marcas" className="text-zinc-600 hover:text-zinc-900">
            Marcas
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <MobileMenu />
          <Link href="/login" className="text-sm font-medium text-zinc-600 hover:text-zinc-900">
            Ingresar
          </Link>
          <Link href="/signup" className="text-sm font-medium text-white bg-zinc-900 hover:bg-zinc-800 px-3 py-1.5 rounded-md">
            Regístrate
          </Link>
        </div>
      </div>
    </header>
  )
}
