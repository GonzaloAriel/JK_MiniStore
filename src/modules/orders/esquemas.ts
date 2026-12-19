import { z } from 'zod'

export const esquemaPedido = z.object({
  items: z.array(z.object({
    productId: z.string().min(1),
    cantidad: z.number().int().positive(),
    precioUnitario: z.number().int().nonnegative(),
  })),
})

export type Pedido = z.infer<typeof esquemaPedido>
