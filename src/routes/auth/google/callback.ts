import type { FastifyPluginAsync } from 'fastify'
import { proxyToAuth } from '../../../lib/auth-handler.ts'

// Google redirects here with ?code=...&state=...
// We rewrite the path to Better Auth's internal callback handler
const googleCallback: FastifyPluginAsync = async (fastify) => {
  fastify.get('/', async (request, reply) => {
    return proxyToAuth(request, reply, '/api/auth/callback/google')
  })
}

export default googleCallback
