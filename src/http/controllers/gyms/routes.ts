import type { FastifyInstance } from 'fastify'

import { verifyJWT } from '../../middlewares/verify-jwt'

export async function gymsRoutes(app: FastifyInstance) {
  // hook que o user precisa estar autenticado
  app.addHook('onRequest', verifyJWT)
}
