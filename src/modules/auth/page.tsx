import FormularioLogin from '@/modules/auth/ui/formulario-login'

export default async function PaginaLogin() {
  return (
    <main className="max-w-md mx-auto p-8">
      <h1 className="mb-6 text-2xl font-bold">Iniciar sesión</h1>
      <FormularioLogin />
    </main>
  )
}
