import type { FastifyPluginAsync } from 'fastify'
import googleCallback from './callback.ts'
import googleSignIn from './sign-in.ts'

const google: FastifyPluginAsync = async (fastify) => {
  fastify.register(googleSignIn, { prefix: '/sign-in' })
  fastify.register(googleCallback, { prefix: '/callback' })
}

export default google
