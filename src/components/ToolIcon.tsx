import { siClaude, siCalendly, siFigma, siGoogletagmanager, siHotjar, siLoom, siN8n, siNotion, siPinterest, siStripe, siZoom, siGmail, siGoogle, siGoogleanalytics, siGooglecalendar, siGooglechrome, siGoogledocs, siGoogledrive, siGooglemeet, siGooglesheets, siInstagram, siMeta, siShopify, siSnapchat, siTiktok, siWhatsapp, siXero, siYoutube } from 'simple-icons'
import { Image as ImageIcon } from 'lucide-react'

// Small app logos (simple-icons, CC0) so every agent shows which tool it works in.
const icons: Record<string, { path: string; hex: string }> = {
  meta: siMeta, tiktok: siTiktok, shopify: siShopify, drive: siGoogledrive, whatsapp: siWhatsapp, instagram: siInstagram,
  gmail: siGmail, sheets: siGooglesheets, docs: siGoogledocs, google: siGoogle, analytics: siGoogleanalytics,
  calendar: siGooglecalendar, meet: siGooglemeet, youtube: siYoutube, xero: siXero, chrome: siGooglechrome, snapchat: siSnapchat,
  loom: siLoom, notion: siNotion, n8n: siN8n, calendly: siCalendly, stripe: siStripe, zoom: siZoom, figma: siFigma, hotjar: siHotjar, gtm: siGoogletagmanager, pinterest: siPinterest, claude: siClaude,
}

// Tools without a public logo in the icon set get a calm lettered tile.
const lettered: Record<string, [string, string]> = { triplewhale: ['TW', '#2f6bff'], klaviyo: ['K', '#232426'], slack: ['S', '#4a154b'], ghl: ['HL', '#1b8cf2'], canva: ['C', '#7d2ae8'], shopify_collab: ['S', '#7AB55C'] }

export function ToolIcon({ name, size = 14, mono }: { name: string; size?: number; mono?: boolean }) {
  if (lettered[name]) { const [t, c] = lettered[name]; return <span className="inline-flex shrink-0 items-center justify-center rounded-[4px] font-semibold text-white" style={{ width: size, height: size, background: c, fontSize: size * (t.length > 1 ? 0.42 : 0.58) }}>{t}</span> }
  if (name === 'vikst') return <img src="/favicon.png" alt="" width={size} height={size} className="shrink-0 rounded-[3px]" />
  if (name === 'engine') return <ImageIcon size={size} strokeWidth={1.8} className="shrink-0 text-muted" />
  const i = icons[name]
  if (!i) return <span className="inline-block shrink-0 rounded-full bg-faint" style={{ width: size * 0.5, height: size * 0.5 }} />
  const dark = i.hex === '000000' || i.hex === 'FFFC00' || i.hex === 'FFFFFF'
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className="shrink-0" aria-hidden>
      <path d={i.path} fill={mono || dark ? 'currentColor' : `#${i.hex}`} />
    </svg>
  )
}
