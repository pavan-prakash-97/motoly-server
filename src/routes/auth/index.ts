import type { FastifyPluginAsync } from 'fastify'
import google from './google/index.ts'
import otp from './otp/index.ts'

const authRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.register(google, { prefix: '/google' })
  fastify.register(otp, { prefix: '/otp' })
}

export default authRoutes
