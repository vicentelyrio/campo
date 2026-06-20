import { defineConfig } from 'rolldown'
import { dts } from 'rolldown-plugin-dts'

export default defineConfig({
  input: 'src/index.ts',
  platform: 'browser',
  output: {
    dir: 'dist',
    format: 'esm',
  },
  plugins: [dts()],
})
