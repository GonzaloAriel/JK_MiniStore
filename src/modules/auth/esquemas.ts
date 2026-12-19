import { z } from 'zod'

export const esquemaCredenciales = z.object({
  email: z.email(),
  password: z.string().min(8),
})

export const esquemaRegistro = z.object({
  name: z.string().min(2, 'El nombre debe tener al menos 2 caracteres').trim(),
  email: z.email('El correo no es válido').trim(),
  password: z
    .string()
    .min(8, 'La contraseña debe tener al menos 8 caracteres')
    .regex(/[a-zA-Z]/, 'Debe contener al menos una letra')
    .regex(/[0-9]/, 'Debe contener al menos un número')
    .regex(/[^a-zA-Z0-9]/, 'Debe contener al menos un carácter especial')
    .trim(),
})

export type Credenciales = z.infer<typeof esquemaCredenciales>
export type Registro = z.infer<typeof esquemaRegistro>
