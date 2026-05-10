import type { FastifyReply, FastifyRequest } from 'fastify'
import { auth } from './auth.ts'

export async function applyWebResponse(response: Response, reply: FastifyReply) {
  reply.status(response.status)
  for (const [key, value] of response.headers.entries()) {
    reply.header(key, value)
  }
  const text = await response.text()
  if (!text) return reply.send()
  const contentType = response.headers.get('content-type') ?? ''
  return reply.send(contentType.includes('json') ? JSON.parse(text) : text)
}

export async function proxyToAuth(
  req: FastifyRequest,
  reply: FastifyReply,
  authPath: string,
  override?: { method?: string; body?: unknown },
) {
  const url = new URL(authPath, process.env['BETTER_AUTH_URL']!)

  // Preserve original query string (needed for OAuth callbacks)
  const qs = req.url.includes('?') ? req.url.slice(req.url.indexOf('?')) : ''
  if (qs) url.search = qs

  const headers = new Headers()
  for (const [key, value] of Object.entries(req.headers)) {
    if (value != null) headers.set(key, Array.isArray(value) ? value.join(', ') : value)
  }

  const method = override?.method ?? req.method
  const body = override?.body ?? req.body

  const webRequest = new Request(url.toString(), {
    method,
    headers,
    body: method === 'GET' || method === 'HEAD' ? null : JSON.stringify(body),
  })

  const response = await auth.handler(webRequest)
  return applyWebResponse(response, reply)
}
