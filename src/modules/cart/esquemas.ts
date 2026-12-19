import { z } from 'zod'

export const esquemaItemCarrito = z.object({
  productId: z.string().min(1),
  cantidad: z.number().int().positive(),
})

export const esquemaCarrito = z.object({
  items: z.array(esquemaItemCarrito),
})

export type ItemCarrito = z.infer<typeof esquemaItemCarrito>
export type Carrito = z.infer<typeof esquemaCarrito>
