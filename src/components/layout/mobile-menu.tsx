'use client'
import Link from 'next/link'
import { useState } from 'react'

export default function MobileMenu() {
  const [open, setOpen] = useState(false)

  const items = [
    { href: '/', label: 'Inicio' },
    { href: '/productos', label: 'Catálogo' },
    { href: '/api/categorias', label: 'Categorías' },
    { href: '/api/marcas', label: 'Marcas' },
    { href: '/login', label: 'Ingresar' },
    { href: '/signup', label: 'Regístrate' },
  ]

  return (
    <>
      <button
        className="md:hidden flex items-center text-zinc-600 hover:text-zinc-900"
        onClick={() => setOpen((o) => !o)}
      >
        {open ? (
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
        ) : (
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
        )}
      </button>

      {open && (
        <div className="md:hidden fixed inset-0 z-50 flex flex-col bg-white">
          <div className="flex items-center justify-between px-6 py-4 border-b">
            <span className="font-semibold">Menú</span>
            <button onClick={() => setOpen(false)} className="text-zinc-600 hover:text-zinc-900">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
          <nav className="flex-1 px-6 py-4 space-y-2">
            {items.map((item) => (
              <Link key={item.href} href={item.href} className="block text-sm text-zinc-600 hover:text-zinc-900 px-3 py-2 rounded hover:bg-zinc-50">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </>
  )
}
