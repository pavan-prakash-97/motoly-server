import { z } from 'zod'
import type { FastifyInstance, FastifyPluginAsync } from 'fastify'
import type { ZodTypeProvider } from '@fastify/type-provider-zod'
import { proxyToAuth } from '../../../lib/auth-handler.ts'
import { verifyWhatsAppOtp } from '../../../lib/whatsapp-otp.ts'

const BodySchema = z.object({
  identifier: z.string().min(1),
  otp: z.string().length(6),
  channel: z.enum(['email', 'whatsapp']),
})

const SESSION_TTL_SECONDS = 30 * 24 * 60 * 60

const verifyOtp: FastifyPluginAsync = async (fastify: FastifyInstance) => {
  fastify.withTypeProvider<ZodTypeProvider>().post(
    '/',
    { schema: { body: BodySchema } },
    async (request, reply) => {
      const { identifier, otp, channel } = request.body

      if (channel === 'email') {
        return proxyToAuth(request, reply, '/api/auth/sign-in/email-otp', {
          method: 'POST',
          body: { email: identifier, otp },
        })
      }

      try {
        const { token, user } = await verifyWhatsAppOtp(identifier, otp)
        const secure = process.env['NODE_ENV'] === 'production' ? '; Secure' : ''
        reply.header(
          'Set-Cookie',
          `better-auth.session_token=${token}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${SESSION_TTL_SECONDS}${secure}`,
        )
        return reply.send({ user })
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Verification failed'
        return reply.status(400).send({ error: message })
      }
    },
  )
}

export default verifyOtp
