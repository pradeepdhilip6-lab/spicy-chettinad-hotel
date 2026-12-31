import { build } from 'esbuild'
import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.dirname(fileURLToPath(import.meta.url))
const indexHtml = await readFile(path.join(root, 'index.html'), 'utf8')

const result = await build({
  entryPoints: [path.join(root, 'src/main.jsx')],
  bundle: true,
  format: 'iife',
  jsx: 'automatic',
  minify: true,
  outdir: path.join(root, '.standalone-tmp'),
  write: false,
  logLevel: 'warning',
})

const js = result.outputFiles.find((f) => f.path.endsWith('.js'))?.text || ''
const css = result.outputFiles.find((f) => f.path.endsWith('.css'))?.text || ''

const standalone = indexHtml.replace(
  '<script type="module" src="/src/main.jsx"></script>',
  () => `<style>${css}</style>\n    <script>${js.replace(/<\/script>/gi, '<\\/script>')}</script>`,
)

const outFile = path.join(root, 'Spicy Chettinad Hotel.html')
await writeFile(outFile, standalone, 'utf8')
console.log(`Created ${outFile} (${(standalone.length / 1024).toFixed(0)} KB)`)
