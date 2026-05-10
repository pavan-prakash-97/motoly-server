# motoly-server

## Writing routes

One HTTP method per file at `'/'`, Zod schema at the top, handler as third arg. Group folders have an `index.ts` that composes files with prefixes.

**Route file:**
```ts
import { z } from 'zod'
import type { FastifyInstance, FastifyPluginAsync } from 'fastify'
import type { ZodTypeProvider } from '@fastify/type-provider-zod'

const BodySchema = z.object({ field: z.string() })

const handler: FastifyPluginAsync = async (fastify: FastifyInstance) => {
  fastify.withTypeProvider<ZodTypeProvider>().post(
    '/',
    { schema: { body: BodySchema }, preHandler: [] },
    async (request, reply) => {
      const { field } = request.body
      return { data: field }
    },
  )
}

export default handler
```

**Group index:**
```ts
import type { FastifyPluginAsync } from 'fastify'
import create from './create.ts'

const group: FastifyPluginAsync = async (fastify) => {
  fastify.register(create, { prefix: '/create' })
}

export default group
```

Register new groups in `src/routes/index.ts` with `fastify.register(group, { prefix: '/name' })`.
