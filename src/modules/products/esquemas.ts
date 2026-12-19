import { z } from 'zod'

export const esquemaProducto = z.object({
  name: z.string().min(1, 'El nombre es obligatorio'),
  slug: z.string().min(1).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug inválido'),
  description: z.string().nullable().optional(),
  price: z.number().int().nonnegative(),
  stock: z.number().int().nonnegative().default(0),
})

export const esquemaConsultaProductos = z.object({
  q: z.string().optional(),
  marca: z.string().optional(),
  categoria: z.string().optional(),
  orden: z.enum(['recientes', 'precio-asc', 'precio-desc']).default('recientes'),
  pagina: z.coerce.number().min(1).default(1),
  porPagina: z.coerce.number().min(1).max(100).default(12),
})

export type Producto = z.infer<typeof esquemaProducto>
export type ConsultaProductos = z.infer<typeof esquemaConsultaProductos>

export const esquemaProductoDetalle = z.object({
  id: z.string(),
  name: z.string(),
  slug: z.string(),
  description: z.string().nullable(),
  price: z.number(),
  stock: z.number(),
  imagen: z.string().nullable(),
  marca: z.object({ id: z.string(), name: z.string(), slug: z.string() }).nullable(),
  categorias: z.array(z.object({ id: z.string(), name: z.string(), slug: z.string() })),
  createdAt: z.string(),
})

export type ProductoDetalle = z.infer<typeof esquemaProductoDetalle>
