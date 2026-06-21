import { defineConfig } from 'rolldown'
import { dts } from 'rolldown-plugin-dts'

export default defineConfig({
  input: { index: 'src/index.ts' },
  platform: 'neutral',
  external: ['bitecs'],
  output: {
    dir: 'dist',
    format: 'esm',
  },
  resolve: {
    alias: {
      '@core': new URL('./src/core', import.meta.url).pathname,
      '@features': new URL('./src/features', import.meta.url).pathname,
      '@game': new URL('./src/game', import.meta.url).pathname,
      '@world': new URL('./src/world', import.meta.url).pathname,
    },
  },
  plugins: [dts()],
})
