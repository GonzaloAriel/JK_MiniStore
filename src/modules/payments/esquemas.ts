import { z } from 'zod'

export const esquemaPago = z.object({
  pedidoId: z.string().min(1),
  monto: z.number().int().nonnegative(),
  metodo: z.enum(['tarjeta', 'transferencia', 'efectivo']),
})

export type Pago = z.infer<typeof esquemaPago>
