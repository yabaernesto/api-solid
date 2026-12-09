import 'dotenv/config'
import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient } from '../../generated/prisma/client'

import { env } from '@/env'

function createPrismaClient() {
  const connectionString = process.env.DATABASE_URL
  const schema = connectionString
    ? new URL(connectionString).searchParams.get('schema') ?? undefined
    : undefined

  const adapter = new PrismaPg(
    {
      connectionString,
      options: schema ? `-c search_path="${schema}"` : undefined,
    },
    schema ? { schema } : undefined,
  )

  return new PrismaClient({
    adapter,
    log: env.NODE_ENV === 'dev' ? ['query'] : [],
  })
}

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
  prismaDatabaseUrl: string | undefined
}

function getPrismaClient() {
  const databaseUrl = process.env.DATABASE_URL

  if (!globalForPrisma.prisma || globalForPrisma.prismaDatabaseUrl !== databaseUrl) {
    if (globalForPrisma.prisma) {
      void globalForPrisma.prisma.$disconnect()
    }

    globalForPrisma.prisma = createPrismaClient()
    globalForPrisma.prismaDatabaseUrl = databaseUrl
  }

  return globalForPrisma.prisma
}

export const prisma = new Proxy({} as PrismaClient, {
  get(_target, prop) {
    const client = getPrismaClient() as unknown as Record<string | symbol, unknown>
    const value = client[prop]

    if (typeof value === 'function') {
      return (value as (...args: unknown[]) => unknown).bind(client)
    }

    return value
  },
})
