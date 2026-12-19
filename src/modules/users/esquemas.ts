import { z } from 'zod'

export const esquemaNombre = z.object({
  name: z.string().min(1, 'El nombre es obligatorio'),
})

export type Nombre = z.infer<typeof esquemaNombre>
