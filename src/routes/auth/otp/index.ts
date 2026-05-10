import type { FastifyPluginAsync } from 'fastify'
import sendOtp from './send.ts'
import verifyOtp from './verify.ts'

const otp: FastifyPluginAsync = async (fastify) => {
  fastify.register(sendOtp, { prefix: '/send' })
  fastify.register(verifyOtp, { prefix: '/verify' })
}

export default otp
