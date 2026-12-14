import { toPng } from 'html-to-image'
import JSZip from 'jszip'

// Read an image the user picked and shrink it so it fits in browser storage.
export function readImage(file: File, max = 900): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(reader.error)
    reader.onload = () => {
      const img = new Image()
      img.onerror = () => reject(new Error('Not an image'))
      img.onload = () => {
        const k = Math.min(1, max / Math.max(img.width, img.height))
        const c = document.createElement('canvas')
        c.width = Math.round(img.width * k); c.height = Math.round(img.height * k)
        c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height)
        resolve(c.toDataURL('image/webp', 0.86))
      }
      img.src = reader.result as string
    }
    reader.readAsDataURL(file)
  })
}

export function download(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url; a.download = name
  document.body.appendChild(a); a.click(); a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 2000)
}

export const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

// Render on-screen creatives to real PNG files and download them as one zip.
export async function exportCreatives(nodes: HTMLElement[], names: string[], zipName: string, manifest: string[][], onProgress?: (n: number) => void) {
  const zip = new JSZip()
  for (let i = 0; i < nodes.length; i++) {
    const data = await toPng(nodes[i], { pixelRatio: 3, cacheBust: true })
    zip.file(`${names[i]}.png`, data.split(',')[1], { base64: true })
    onProgress?.(i + 1)
  }
  zip.file('manifest.csv', manifest.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n'))
  download(await zip.generateAsync({ type: 'blob' }), zipName)
}
