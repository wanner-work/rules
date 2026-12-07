import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import type { IncomingMessage, ServerResponse } from 'node:http'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import { redact } from '@tanstack/redact/vite'
import { tanstackRouter } from '@tanstack/router-plugin/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

const CODESTYLE_PATH = fileURLToPath(
  new URL('../CODESTYLE.md', import.meta.url)
)
const CODESTYLE_FILES = ['CODESTYLE.md', 'codestyle.md']

function serveCodestyle(
  request: IncomingMessage,
  response: ServerResponse,
  next: () => void
) {
  const pathname = request.url?.split(/[?#]/)[0]?.slice(1) ?? ''

  if (!CODESTYLE_FILES.includes(pathname)) {
    next()
    return
  }

  if (!existsSync(CODESTYLE_PATH)) {
    response.statusCode = 404
    response.end('CODESTYLE.md not found')
    return
  }

  response.setHeader('Content-Type', 'text/markdown; charset=utf-8')
  response.end(readFileSync(CODESTYLE_PATH, 'utf8'))
}

function codestyle(): Plugin {
  return {
    name: 'rules:codestyle',
    configureServer(server) {
      server.watcher.add(CODESTYLE_PATH)
      server.middlewares.use(serveCodestyle)
    },
    configurePreviewServer(server) {
      // The preview server matches file names case-sensitively, so the
      // lowercase alias is missing on case-insensitive file systems.
      server.middlewares.use(serveCodestyle)
    },
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'CODESTYLE.md',
        source: readFileSync(CODESTYLE_PATH, 'utf8')
      })
    },
    writeBundle(options) {
      // Case-sensitive file systems (e.g. Vercel) also get the lowercase alias.
      // On case-insensitive ones it resolves to the same file and is skipped.
      const directory = options.dir ?? 'dist'
      const lowercase = join(directory, 'codestyle.md')

      if (!existsSync(lowercase)) {
        writeFileSync(lowercase, readFileSync(CODESTYLE_PATH, 'utf8'))
      }
    }
  }
}

export default defineConfig({
  plugins: [
    tanstackRouter({
      target: 'react',
      routesDirectory: './src/routes',
      generatedRouteTree: './src/routeTree.gen.ts',
      autoCodeSplitting: true
    }),
    tailwindcss(),
    react({ compiler: true }),
    redact(),
    codestyle()
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  }
})
