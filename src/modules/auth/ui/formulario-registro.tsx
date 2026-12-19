'use client'
import { registro } from '@/modules/auth/acciones'
import { useActionState } from 'react'

export default function FormularioRegistro() {
  const [estado, accion, pendiente] = useActionState(registro, { error: undefined })
  return (
    <form action={accion} className="space-y-3">
      <label className="flex flex-col gap-1">
        <span className="text-sm">Nombre</span>
        <input name="name" placeholder="Nombre" required className="border rounded p-2 w-full" />
      </label>
      <label className="flex flex-col gap-1">
        <span className="text-sm">Correo</span>
        <input
          name="email"
          type="email"
          placeholder="correo@ejemplo.com"
          required
          className="border rounded p-2 w-full"
        />
      </label>
      <label className="flex flex-col gap-1">
        <span className="text-sm">Contraseña</span>
        <input
          name="password"
          type="password"
          placeholder="••••••••"
          required
          className="border rounded p-2 w-full"
        />
      </label>
      {estado?.error && <p className="text-sm text-red-500">{estado.error}</p>}
      <button disabled={pendiente} type="submit" className="bg-black text-white px-4 py-2 rounded hover:bg-zinc-800">
        Crear cuenta
      </button>
      <p className="text-sm">
        ¿Ya tienes cuenta? <a href="/login" className="underline">
          Inicia sesión
        </a>
      </p>
    </form>
  )
}
