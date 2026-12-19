import 'server-only'
import { repositorioCategorias } from './repositorio'

export async function listarCategorias() {
  return repositorioCategorias.listar()
}
