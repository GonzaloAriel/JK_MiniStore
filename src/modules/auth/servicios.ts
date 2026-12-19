import 'server-only'
import type { Credenciales, Registro } from './esquemas'
import { repositorioAuth } from './repositorio'
import { hashPassword, verificarPassword } from '@/lib/cripto'

export async function buscarUsuarioPorEmail(email: string) {
  return repositorioAuth.buscarPorEmail(email)
}

export async function crearUsuario(datos: Registro) {
  const hash = hashPassword(datos.password)
  return repositorioAuth.crear({ name: datos.name, email: datos.email, password: hash })
}

export async function validarCredenciales(credenciales: Credenciales): Promise<boolean> {
  const usuario = await repositorioAuth.buscarPorEmail(credenciales.email)
  if (!usuario) return false
  return verificarPassword(credenciales.password, usuario.password)
}
