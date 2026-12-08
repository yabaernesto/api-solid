import { PrismaGymsRepository } from '@/repositories/prisma/prisma-gyms-repository'
import { PrismCheckInsRepository } from '@/repositories/prisma/prisma-check-ins-repository'
import { CheckInUseCase } from '../check-in'

export function makeCheckInUseCase() {
  // D - Dependency Inversion Principle: O arquivo que precisar das dependencias, e o arquivo que deve enviar as dependencias
  const prismaCheckInsRepository = new PrismCheckInsRepository()
  const prismaGymsRepository = new PrismaGymsRepository()

  const useCase = new CheckInUseCase(
    prismaCheckInsRepository,
    prismaGymsRepository,
  )

  return useCase
}
