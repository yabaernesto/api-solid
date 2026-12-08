import { PrismaGymsRepository } from '@/repositories/prisma/prisma-gyms-repository'
import { FetchNearbyUseCase } from '../fetch-nearby-gyms'

export function makeFetchNearbyGymsUseCase() {
  // D - Dependency Inversion Principle: O arquivo que precisar das dependencias, e o arquivo que deve enviar as dependencias
  const prismaGymsRepository = new PrismaGymsRepository()

  const useCase = new FetchNearbyUseCase(prismaGymsRepository)
  return useCase
}
