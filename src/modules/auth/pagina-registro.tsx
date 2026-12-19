import FormularioRegistro from '@/modules/auth/ui/formulario-registro'

export default async function PaginaRegistro() {
  return (
    <main className="max-w-md mx-auto p-8">
      <h1 className="mb-6 text-2xl font-bold">Crear cuenta</h1>
      <FormularioRegistro />
    </main>
  )
}
