import { defineConfig } from "rolldown"

export default defineConfig({
  input: "src/main.ts",
  platform: "browser",
  output: {
    dir: "dist",
    format: "esm",
  },
})
