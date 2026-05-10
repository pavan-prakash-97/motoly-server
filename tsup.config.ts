import { defineConfig } from 'tsup'

export default defineConfig({
  entry: ['src/index.ts', 'src/data-source.ts'],
  format: ['esm'],
  target: 'node22',
  sourcemap: true,
  clean: true,
})
