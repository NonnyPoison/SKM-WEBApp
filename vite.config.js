import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'

function localDbSavePlugin() {
  return {
    name: 'local-school-db-save',
    configureServer(server) {
      server.middlewares.use('/api/save-db', (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405
          res.end('Method Not Allowed')
          return
        }
        let body = ''
        req.on('data', (chunk) => {
          body += chunk
        })
        req.on('end', () => {
          try {
            JSON.parse(body)
            const target = path.resolve(process.cwd(), 'public/data/school-db.json')
            fs.mkdirSync(path.dirname(target), { recursive: true })
            fs.writeFileSync(target, body, 'utf8')
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ ok: true }))
          } catch (err) {
            res.statusCode = 400
            res.end(JSON.stringify({ ok: false, error: err.message }))
          }
        })
      })
    },
  }
}

export default defineConfig({
  base: process.env.GITHUB_ACTIONS ? '/SKM-WEBApp/' : '/',
  plugins: [react(), localDbSavePlugin()],
})
