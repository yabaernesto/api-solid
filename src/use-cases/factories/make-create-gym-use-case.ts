import { PrismaGymsRepository } from '@/repositories/prisma/prisma-gyms-repository'
import { CreateGymUseCase } from '../create-gym'

export function makeCreateGymUseCase() {
  // D - Dependency Inversion Principle: O arquivo que precisar das dependencias, e o arquivo que deve enviar as dependencias
  const gymsRepository = new PrismaGymsRepository()

  const useCase = new CreateGymUseCase(gymsRepository)
  return useCase
}
