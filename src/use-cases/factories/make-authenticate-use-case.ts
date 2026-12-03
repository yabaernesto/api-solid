import { PrismaUsersRepository } from '@/repositories/prisma/prisma-users-repository'
import { AuthenticateUseCase } from '../authenticate'

export function makeAuthenticateUseCase() {
  // D - Dependency Inversion Principle: O arquivo que precisar das dependencias, e o arquivo que deve enviar as dependencias
  const usersRepository = new PrismaUsersRepository()
  const authenticateUseCase = new AuthenticateUseCase(usersRepository)
  return authenticateUseCase
}
