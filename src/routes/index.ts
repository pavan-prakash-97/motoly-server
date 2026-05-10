import type { FastifyPluginAsync } from 'fastify'
import authRoutes from './auth/index.ts'

const routes: FastifyPluginAsync = async (fastify) => {
  fastify.register(authRoutes, { prefix: '/auth' })
}

export default routes
