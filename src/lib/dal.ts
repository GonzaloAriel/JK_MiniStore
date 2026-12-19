import 'server-only'
import { cache } from 'react'
import { cookies } from 'next/headers'
import { descifrar } from '@/lib/sesion'

export type Sesion = { userId: string }

export const verificarSesion = cache(
  async (): Promise<{ isAuth: true; userId: string } | null> => {
    const cookie = (await cookies()).get('session')?.value
    const sesion = await descifrar(cookie)
    if (!sesion?.userId) return null
    return { isAuth: true, userId: sesion.userId }
  },
)
