'use client'
import { login } from '@/modules/auth/acciones'
import { useActionState } from 'react'

export default function FormularioLogin() {
  const [estado, accion, pendiente] = useActionState(login, { error: undefined })
  return (
    <form action={accion} className="space-y-3">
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
        Ingresar
      </button>
      <p className="text-sm">
        ¿No tienes cuenta? <a href="/signup" className="underline">
          Regístrate
        </a>
      </p>
    </form>
  )
}
