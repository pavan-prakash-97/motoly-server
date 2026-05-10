import 'dotenv/config'
import 'reflect-metadata'
import Fastify from 'fastify'
import { AppDataSource } from './data-source.js'

const app = Fastify({ logger: true })

app.get('/health', async () => {
  return { status: 'ok' }
})

const start = async () => {
  try {
    await AppDataSource.initialize()
    app.log.info('Database connected')
    await app.listen({ port: Number(process.env['PORT'] ?? 3000), host: '0.0.0.0' })
  } catch (err) {
    app.log.error(err)
    process.exit(1)
  }
}

start()
