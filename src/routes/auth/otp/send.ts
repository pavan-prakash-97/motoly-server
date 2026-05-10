import { z } from 'zod'
import type { FastifyInstance, FastifyPluginAsync } from 'fastify'
import type { ZodTypeProvider } from '@fastify/type-provider-zod'
import { proxyToAuth } from '../../../lib/auth-handler.ts'
import { sendWhatsAppOtp } from '../../../lib/whatsapp-otp.ts'

const BodySchema = z.object({
  identifier: z.string().min(1),
  channel: z.enum(['email', 'whatsapp']),
})

const sendOtp: FastifyPluginAsync = async (fastify: FastifyInstance) => {
  fastify.withTypeProvider<ZodTypeProvider>().post(
    '/',
    { schema: { body: BodySchema } },
    async (request, reply) => {
      const { identifier, channel } = request.body

      if (channel === 'email') {
        return proxyToAuth(request, reply, '/api/auth/email-otp/send-otp', {
          method: 'POST',
          body: { email: identifier, type: 'sign-in' },
        })
      }

      try {
        await sendWhatsAppOtp(identifier)
        return reply.send({ message: 'OTP sent via WhatsApp' })
      } catch {
        return reply.status(500).send({ error: 'Failed to send WhatsApp OTP' })
      }
    },
  )
}

export default sendOtp
