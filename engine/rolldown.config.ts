import { defineConfig } from "rolldown"
import { dts } from "rolldown-plugin-dts"

export default defineConfig({
  input: { index: "src/index.ts" },
  platform: "neutral",
  external: ["bitecs"],
  output: {
    dir: "dist",
    format: "esm",
  },
  plugins: [dts()],
})
