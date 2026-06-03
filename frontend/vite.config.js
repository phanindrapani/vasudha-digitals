import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const frontendRoot = fileURLToPath(new URL('.', import.meta.url))

export default defineConfig({
  root: frontendRoot,
  publicDir: path.resolve(frontendRoot, '..', 'public'),
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] })
  ]
})
