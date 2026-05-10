import 'dotenv/config'
import 'reflect-metadata'
import Fastify from 'fastify'
import { serializerCompiler, validatorCompiler } from '@fastify/type-provider-zod'
import { AppDataSource } from './data-source.ts'
import routes from './routes/index.ts'

const app = Fastify({ logger: true })
app.setValidatorCompiler(validatorCompiler)
app.setSerializerCompiler(serializerCompiler)

app.get('/health', async () => ({ status: 'ok' }))

app.register(routes)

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
