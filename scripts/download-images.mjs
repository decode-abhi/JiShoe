import { mkdir, writeFile } from 'node:fs/promises'
import { SITE, GALLERY, SERVICES, EXTRA_IMAGES } from '../src/data.js'
await mkdir('public/img', { recursive: true })
for (const f of [...GALLERY.map(g => g.file), ...SERVICES.map(s => s[0]), ...EXTRA_IMAGES]) {
  const r = await fetch(SITE + encodeURIComponent(f))
  if (!r.ok || !r.headers.get('content-type')?.startsWith('image')) { console.log('failed', f); continue }
  await writeFile('public/img/' + f, Buffer.from(await r.arrayBuffer())); console.log('saved', f)
}
