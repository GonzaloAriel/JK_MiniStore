import { z } from 'zod'

export const esquemaAjusteInventario = z.object({
  productId: z.string().min(1),
  cantidad: z.number().int(),
  motivo: z.string().min(1).optional(),
})

export type AjusteInventario = z.infer<typeof esquemaAjusteInventario>
