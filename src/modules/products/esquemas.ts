import { z } from 'zod'

export const esquemaProducto = z.object({
  name: z.string().min(1, 'El nombre es obligatorio'),
  slug: z.string().min(1).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug inválido'),
  description: z.string().nullable().optional(),
  price: z.number().int().nonnegative(),
  stock: z.number().int().nonnegative().default(0),
})

export const esquemaConsultaProductos = z.object({
  orden: z.enum(['recientes', 'precio-asc', 'precio-desc']).default('recientes'),
})

export type Producto = z.infer<typeof esquemaProducto>
export type ConsultaProductos = z.infer<typeof esquemaConsultaProductos>
