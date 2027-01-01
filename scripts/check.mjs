// Speed guard: fails the build if the page ships JS or outgrows one round trip.
import { readFileSync } from 'node:fs'
import { brotliCompressSync } from 'node:zlib'

const html = readFileSync('.output/public/index.html', 'utf8')
const kb = brotliCompressSync(html).length / 1024
const scripts = html.match(/<script\b(?![^>]*type="(?:application\/ld\+json|speculationrules)")[^>]*>/g) ?? []
const modulePreloads = html.match(/<link[^>]+rel="modulepreload"/g) ?? []
const stylesheets = html.match(/<link[^>]+rel="stylesheet"/g) ?? []

const fails = []
if (scripts.length) fails.push(`${scripts.length} <script> tag(s): ${scripts.join(' ')}`)
if (modulePreloads.length) fails.push(`${modulePreloads.length} modulepreload link(s)`)
if (stylesheets.length) fails.push(`${stylesheets.length} render-blocking stylesheet(s)`)
if (kb > 14) fails.push(`HTML is ${kb.toFixed(1)} KB brotli, budget 14 KB`)

console.log(`index.html: ${(html.length / 1024).toFixed(1)} KB raw, ${kb.toFixed(1)} KB brotli`)
if (fails.length) { console.error('FAIL\n- ' + fails.join('\n- ')); process.exit(1) }
console.log('OK: no JS, no blocking CSS, within budget')
