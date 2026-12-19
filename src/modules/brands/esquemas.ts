import { z } from 'zod'

export const esquemaMarca = z.object({
  name: z.string().min(1, 'El nombre es obligatorio'),
  slug: z.string().min(1).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug inválido'),
})

export type Marca = z.infer<typeof esquemaMarca>
