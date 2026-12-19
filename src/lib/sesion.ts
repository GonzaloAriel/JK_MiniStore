import 'server-only'
import { cookies } from 'next/headers'
import { createHmac, timingSafeEqual } from 'node:crypto'

const SECRET = process.env.SESSION_SECRET
if (!SECRET) {
  throw new Error('Falta SESSION_SECRET en el entorno')
}
const KEY = new TextEncoder().encode(SECRET)

type Payload = { userId: string; exp: number }

function codificar(obj: Record<string, unknown>): string {
  return Buffer.from(JSON.stringify(obj)).toString('base64url')
}

function firmar(contenido: string): string {
  return createHmac('sha256', KEY).update(contenido).digest('base64url')
}

export async function cifrar(payload: Payload): Promise<string> {
  const ahora = Math.floor(Date.now() / 1000)
  const contenido = `${codificar({ alg: 'HS256', typ: 'JWT' })}.${codificar({ ...payload, exp: ahora + 7 * 24 * 60 * 60 })}`
  return `${contenido}.${firmar(contenido)}`
}

export async function descifrar(token = ''): Promise<Payload | null> {
  try {
    const [headerB64, payloadB64, firma] = token.split('.')
    if (!headerB64 || !payloadB64 || !firma) return null
    const contenido = `${headerB64}.${payloadB64}`
    const esperada = firmar(contenido)
    const sigA = Buffer.from(firma, 'base64url')
    const sigB = Buffer.from(esperada, 'base64url')
    if (sigA.length !== sigB.length || !timingSafeEqual(sigA, sigB)) return null
    const payload = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8')) as Payload
    if (payload.exp < Math.floor(Date.now() / 1000)) return null
    return payload
  } catch {
    return null
  }
}

export async function crearSesion(userId: string): Promise<void> {
  const expira = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
  const cookieStore = await cookies()
  cookieStore.set(
    'session',
    await cifrar({ userId, exp: Math.floor(expira.getTime() / 1000) }),
    { httpOnly: true, secure: true, sameSite: 'lax', path: '/', expires: expira },
  )
}

export async function eliminarSesion(): Promise<void> {
  const cookieStore = await cookies()
  cookieStore.delete('session')
}

export async function actualizarSesion(token = ''): Promise<void> {
  const payload = await descifrar(token)
  if (!payload) {
    await eliminarSesion()
    return
  }
  const expira = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
  const cookieStore = await cookies()
  cookieStore.set(
    'session',
    await cifrar({ userId: payload.userId, exp: Math.floor(expira.getTime() / 1000) }),
    { httpOnly: true, secure: true, sameSite: 'lax', path: '/', expires: expira },
  )
}
