import { z } from 'zod'

export const esquemaAtributoSostenibilidad = z.object({
  nombre: z.string().min(1),
  valor: z.string().min(1),
  certificacion: z.string().optional(),
})

export type AtributoSostenibilidad = z.infer<typeof esquemaAtributoSostenibilidad>
