'use server'
import { redirect } from 'next/navigation'
import type { Credenciales, Registro } from './esquemas'
import { crearSesion, eliminarSesion } from '@/lib/sesion'
import { crearUsuario, buscarUsuarioPorEmail, validarCredenciales } from './servicios'

export type EstadoAuth = { error?: string }

export async function login(_estado: EstadoAuth, formData: FormData): Promise<EstadoAuth> {
  const credenciales: Credenciales = {
    email: String(formData.get('email') ?? ''),
    password: String(formData.get('password') ?? ''),
  }
  if (!credenciales.email || !credenciales.password) {
    return { error: 'Correo y contraseña son obligatorios' }
  }
  const valido = await validarCredenciales(credenciales)
  if (!valido) return { error: 'Correo o contraseña incorrectos' }
  const usuario = await buscarUsuarioPorEmail(credenciales.email)
  if (!usuario) return { error: 'Correo o contraseña incorrectos' }
  await crearSesion(usuario.id)
  redirect('/productos')
}

export async function registro(_estado: EstadoAuth, formData: FormData): Promise<EstadoAuth> {
  const datos: Registro = {
    name: String(formData.get('name') ?? ''),
    email: String(formData.get('email') ?? ''),
    password: String(formData.get('password') ?? ''),
  }
  try {
    await crearUsuario(datos)
  } catch {
    return { error: 'El correo ya está registrado' }
  }
  const usuario = await buscarUsuarioPorEmail(datos.email)
  if (!usuario) return { error: 'No se pudo crear la cuenta' }
  await crearSesion(usuario.id)
  redirect('/productos')
}

export async function logout(): Promise<never> {
  await eliminarSesion()
  redirect('/login')
}
