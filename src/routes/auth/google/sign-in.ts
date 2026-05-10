import type { FastifyPluginAsync } from 'fastify'
import { proxyToAuth } from '../../../lib/auth-handler.ts'

const googleSignIn: FastifyPluginAsync = async (fastify) => {
  fastify.get('/', async (request, reply) => {
    return proxyToAuth(request, reply, '/api/auth/sign-in/social', {
      method: 'POST',
      body: {
        provider: 'google',
        callbackURL: `${process.env['BETTER_AUTH_URL']}/auth/google/callback`,
      },
    })
  })
}

export default googleSignIn
