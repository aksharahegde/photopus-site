// Turns the screenshots in images/ into AVIF + WebP in public/img/, named <name>-<width>.<ext>.
// Images are cached for a week, so bump v4 here and in app/app.vue when a picture changes.
// The widths here must match the srcsets in app/app.vue.
import { mkdirSync } from 'node:fs'
import sharp from 'sharp'

const jobs = [
  // [source, output name, widths, crop to this aspect (w/h) or keep]
  ['hero.png', 'hero', [480, 720, 960, 1392]],
  ['auto-before.jpg', 'auto-before', [300, 600]],
  ['auto-after.jpg', 'auto-after', [300, 600]],
  ['tile-mono.jpg', 'tile-mono', [280], 4 / 3],
  ['tile-auto.jpg', 'tile-auto', [280], 4 / 3],
  ['tile-local.jpg', 'tile-local', [280], 4 / 3],
  ['tile-blur.jpg', 'tile-blur', [280], 4 / 3],
  ['feat-light.jpg', 'feat-light', [290]],
  ['feat-colour.jpg', 'feat-colour', [290]],
  ['feat-effects.png', 'feat-effects', [300]],
  ['feat-crop.png', 'feat-crop', [300]],
  ['feat-dehaze.png', 'feat-dehaze', [290]],
  ['feat-histogram.png', 'feat-histogram', [290]],
  ['feat-describe.png', 'feat-describe', [608]],
  ['feat-presets.png', 'feat-presets', [275]],
  ['feat-shoot.png', 'feat-shoot', [280]],
  ['feat-compare.png', 'feat-compare', [876]],
]

mkdirSync('public/img/v4', { recursive: true })
await Promise.all(jobs.flatMap(([src, name, widths, aspect]) => widths.flatMap((w) => {
  const resize = aspect ? { width: w, height: Math.round(w / aspect), fit: 'cover' } : { width: w }
  const base = sharp(`images/${src}`).resize(resize)
  return [
    base.clone().avif({ quality: 60, effort: 6 }).toFile(`public/img/v4/${name}-${w}.avif`),
    base.clone().webp({ quality: 78 }).toFile(`public/img/v4/${name}-${w}.webp`),
  ]
})))
console.log('images: done')
