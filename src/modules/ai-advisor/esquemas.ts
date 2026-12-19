import { z } from 'zod'

export const esquemaRecomendacion = z.object({
  productId: z.string().min(1),
  razon: z.string().min(1),
  confianza: z.number().min(0).max(1),
})

export type Recomendacion = z.infer<typeof esquemaRecomendacion>
