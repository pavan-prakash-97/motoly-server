import crypto from 'crypto'
import { AppDataSource } from '../data-source.ts'
import { Session } from '../entities/Session.ts'
import { User } from '../entities/User.ts'
import { Verification } from '../entities/Verification.ts'
import { sendOtpWhatsapp } from './whatsapp.ts'

const OTP_TTL_MS = 5 * 60 * 1000
const SESSION_TTL_MS = 30 * 24 * 60 * 60 * 1000

// Prefix keeps WhatsApp OTPs separate from email OTPs in the verification table
const waKey = (phone: string) => `wa:${phone}`

export async function sendWhatsAppOtp(phone: string): Promise<void> {
  const otp = crypto.randomInt(100_000, 1_000_000).toString()
  const repo = AppDataSource.getRepository(Verification)

  await repo.delete({ identifier: waKey(phone) })
  await repo.save(
    repo.create({
      id: crypto.randomUUID(),
      identifier: waKey(phone),
      value: otp,
      expiresAt: new Date(Date.now() + OTP_TTL_MS),
    }),
  )

  await sendOtpWhatsapp(phone, otp)
}

export async function verifyWhatsAppOtp(
  phone: string,
  otp: string,
): Promise<{ token: string; user: { id: string; name: string; email: string } }> {
  const verRepo = AppDataSource.getRepository(Verification)
  const userRepo = AppDataSource.getRepository(User)
  const sessionRepo = AppDataSource.getRepository(Session)

  const record = await verRepo.findOne({ where: { identifier: waKey(phone) } })

  if (!record || record.expiresAt < new Date() || record.value !== otp) {
    throw new Error('Invalid or expired OTP')
  }
  await verRepo.delete({ id: record.id })

  // Synthetic email keeps phone users in the same user table without schema changes
  const syntheticEmail = `wa_${phone.replace(/\D/g, '')}@phone.local`
  let user = await userRepo.findOne({ where: { email: syntheticEmail } })
  if (!user) {
    user = userRepo.create({
      id: crypto.randomUUID(),
      name: phone,
      email: syntheticEmail,
      emailVerified: true,
      image: null,
    })
    await userRepo.save(user)
  }

  const token = crypto.randomBytes(32).toString('base64url')
  await sessionRepo.save(
    sessionRepo.create({
      id: crypto.randomUUID(),
      token,
      userId: user.id,
      expiresAt: new Date(Date.now() + SESSION_TTL_MS),
      ipAddress: null,
      userAgent: null,
    }),
  )

  return { token, user: { id: user.id, name: user.name, email: user.email } }
}
