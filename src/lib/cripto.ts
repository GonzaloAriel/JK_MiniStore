import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto'

const LONGITUD_SAL = 16
const LONGITUD_HASH = 64

export function hashPassword(password: string): string {
  const salt = randomBytes(LONGITUD_SAL).toString('hex')
  const hash = scryptSync(password, salt, LONGITUD_HASH).toString('hex')
  return `${salt}:${hash}`
}

export function verificarPassword(password: string, almacenado: string): boolean {
  const [sal, hash] = almacenado.split(':')
  if (!sal || !hash || sal.length !== 32 || hash.length !== 128) return false
  const candidato = scryptSync(password, sal, LONGITUD_HASH).toString('hex')
  return timingSafeEqual(Buffer.from(candidato, 'hex'), Buffer.from(hash, 'hex'))
}
