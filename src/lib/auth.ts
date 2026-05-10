import { betterAuth } from 'better-auth'
import { emailOTP } from 'better-auth/plugins'
import pg from 'pg'
import { sendOtpEmail } from './mailer.ts'

const pool = new pg.Pool({ connectionString: process.env['DATABASE_URL']! })

export const auth = betterAuth({
  baseURL: process.env['BETTER_AUTH_URL']!,
  secret: process.env['BETTER_AUTH_SECRET']!,
  database: pool,
  socialProviders: {
    google: {
      clientId: process.env['GOOGLE_CLIENT_ID']!,
      clientSecret: process.env['GOOGLE_CLIENT_SECRET']!,
    },
  },
  plugins: [
    emailOTP({
      async sendVerificationOTP({ email, otp }: { email: string; otp: string }) {
        await sendOtpEmail({ to: email, otp })
      },
      otpLength: 6,
      expiresIn: 300,
    }),
  ],
})
