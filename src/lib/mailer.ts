import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransport({
  host: process.env['SMTP_HOST']!,
  port: Number(process.env['SMTP_PORT'] ?? 587),
  secure: process.env['SMTP_SECURE'] === 'true',
  auth: {
    user: process.env['SMTP_USER']!,
    pass: process.env['SMTP_PASS']!,
  },
})

export async function sendOtpEmail({ to, otp }: { to: string; otp: string }) {
  await transporter.sendMail({
    from: process.env['SMTP_FROM']!,
    to,
    subject: 'Your verification code',
    text: `Your OTP is: ${otp}. It expires in 5 minutes.`,
    html: `<p>Your OTP is: <strong>${otp}</strong>. It expires in 5 minutes.</p>`,
  })
}
