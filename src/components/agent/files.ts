import type { CollectionInfo, CollectionScreen } from '../../data/collections/stratum'

export function downloadBlob(blob: Blob, name: string) {
  const href = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = href
  anchor.download = name
  document.body.append(anchor)
  anchor.click()
  anchor.remove()
  window.setTimeout(() => URL.revokeObjectURL(href), 30_000)
}

async function localAsset(url: string) {
  const response = await fetch(url)
  if (!response.ok || response.headers.get('content-type')?.includes('text/html')) {
    throw new Error('Unable to load file: ' + url)
  }
  return response
}

export async function downloadArchive(collection: CollectionInfo, screens: readonly CollectionScreen[], includeGuide: boolean, prompt: string, name: string, includeAlternates = false) {
  const { zipSync } = await import('fflate')
  const entries = screens.flatMap(screen => includeAlternates ? screen.previews : screen.previews.slice(0, 1))
  const files: Record<string, Uint8Array> = { 'Prompt.md': new TextEncoder().encode(prompt) }
  const assets = entries.map(file => ({ key: 'screenshots/' + file.file, url: file.src }))
  if (includeGuide) assets.push({ key: 'DESIGN.md', url: collection.guideUrl })
  await Promise.all(assets.map(async ({ key, url }) => {
    const response = await localAsset(url)
    files[key] = new Uint8Array(await response.arrayBuffer())
  }))
  const zipped = zipSync(files, { level: 0 })
  const blob = new Blob([Uint8Array.from(zipped)], { type: 'application/zip' })
  downloadBlob(blob, name)
}

export async function copyImage(url: string) {
  if (typeof ClipboardItem === 'undefined' || !navigator.clipboard?.write) throw new Error('Image clipboard unavailable')
  const png = localAsset(url).then(response => response.blob()).then(async blob => {
    const bitmap = await createImageBitmap(blob)
    try {
      const canvas = document.createElement('canvas')
      canvas.width = bitmap.width
      canvas.height = bitmap.height
      const context = canvas.getContext('2d')
      if (!context) throw new Error('Image context unavailable')
      context.drawImage(bitmap, 0, 0)
      return await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob(png => png ? resolve(png) : reject(new Error('Image conversion failed')), 'image/png')
      })
    } finally { bitmap.close() }
  })
  await navigator.clipboard.write([new ClipboardItem({ 'image/png': png })])
}
