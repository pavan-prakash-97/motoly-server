// Meta WhatsApp Business API — configure WHATSAPP_* env vars
// Swap the body shape for Twilio / any other provider as needed
export async function sendOtpWhatsapp(to: string, otp: string): Promise<void> {
  const res = await fetch(process.env['WHATSAPP_API_URL']!, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env['WHATSAPP_API_TOKEN']!}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      messaging_product: 'whatsapp',
      to,
      type: 'template',
      template: {
        name: 'otp_verification',
        language: { code: 'en_US' },
        components: [
          {
            type: 'body',
            parameters: [{ type: 'text', text: otp }],
          },
        ],
      },
    }),
  })

  if (!res.ok) {
    throw new Error(`WhatsApp API error ${res.status}: ${await res.text()}`)
  }
}
