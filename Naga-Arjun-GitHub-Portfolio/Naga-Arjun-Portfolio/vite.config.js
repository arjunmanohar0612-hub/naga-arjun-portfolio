import fs from 'node:fs'
import path from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const VIRTUAL_MODULE_ID = 'virtual:public-certificates'
const RESOLVED_VIRTUAL_ID = `\0${VIRTUAL_MODULE_ID}`
const IMAGE_EXTS = new Set(['.jpg', '.jpeg', '.png', '.webp'])
const CERT_EXTS = new Set([...IMAGE_EXTS, '.pdf'])

function formatTitleFromFilename(filename) {
  const stem = path.basename(filename, path.extname(filename))
  return stem
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\b\w/g, (ch) => ch.toUpperCase())
}

function scanCertificatesDir(rootDir) {
  const certsDir = path.join(rootDir, 'public', 'certificates')
  if (!fs.existsSync(certsDir)) return []

  const entries = fs.readdirSync(certsDir, { withFileTypes: true })
  const files = entries
    .filter((entry) => entry.isFile())
    .map((entry) => entry.name)
    .filter((name) => CERT_EXTS.has(path.extname(name).toLowerCase()))
    .sort((a, b) => a.localeCompare(b))

  const pdfStems = new Set(
    files
      .filter((name) => path.extname(name).toLowerCase() === '.pdf')
      .map((name) => path.basename(name, path.extname(name)).toLowerCase())
  )

  const previewImageByPdfStem = new Map()
  for (const name of files) {
    const ext = path.extname(name).toLowerCase()
    if (!IMAGE_EXTS.has(ext)) continue
    const stem = path.basename(name, ext).toLowerCase()
    const cleanStem = stem.replace(/-(preview|thumb|cover)$/i, '')
    if (pdfStems.has(cleanStem)) {
      previewImageByPdfStem.set(cleanStem, `/certificates/${encodeURIComponent(name)}`)
    }
  }

  return files
    .filter((name) => {
      const ext = path.extname(name).toLowerCase()
      if (!IMAGE_EXTS.has(ext)) return true
      const stem = path.basename(name, ext).toLowerCase()
      const cleanStem = stem.replace(/-(preview|thumb|cover)$/i, '')
      return !pdfStems.has(cleanStem)
    })
    .map((name) => {
      const ext = path.extname(name).toLowerCase()
      const isPdf = ext === '.pdf'
      const stem = path.basename(name, ext).toLowerCase()
      return {
        id: `public-${stem}`,
        fileName: name,
        fileUrl: `/certificates/${encodeURIComponent(name)}`,
        fileType: isPdf ? 'pdf' : 'image',
        previewImage: isPdf ? previewImageByPdfStem.get(stem) || null : null,
        title: formatTitleFromFilename(name),
      }
    })
}

function publicCertificatesPlugin() {
  let rootDir = process.cwd()

  return {
    name: 'public-certificates-manifest',
    configResolved(config) {
      rootDir = config.root
    },
    resolveId(id) {
      if (id === VIRTUAL_MODULE_ID) {
        return RESOLVED_VIRTUAL_ID
      }
      return null
    },
    load(id) {
      if (id === RESOLVED_VIRTUAL_ID) {
        const items = scanCertificatesDir(rootDir)
        return `export default ${JSON.stringify(items)};`
      }
      return null
    },
    configureServer(server) {
      const certsDir = path.join(rootDir, 'public', 'certificates')
      server.watcher.add(certsDir)

      const handleFileEvent = (filePath) => {
        if (!filePath.startsWith(certsDir)) return
        const mod = server.moduleGraph.getModuleById(RESOLVED_VIRTUAL_ID)
        if (mod) {
          server.moduleGraph.invalidateModule(mod)
          server.ws.send({ type: 'full-reload' })
        }
      }

      server.watcher.on('add', handleFileEvent)
      server.watcher.on('unlink', handleFileEvent)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), publicCertificatesPlugin()],
})
