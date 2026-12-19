import 'server-only'
import { repositorioMarcas } from './repositorio'

export async function listarMarcas() {
  return repositorioMarcas.listar()
}
