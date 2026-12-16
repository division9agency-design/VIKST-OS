// Creative batch log: every batch the team ships, with the date, the creatives, the "why" and the research behind it.
// Ads in the campaign data are linked to the batch they came from, so a good campaign can be traced back to its batch.
// All data is fictional and generated from a fixed seed.
import { useEffect, useState } from 'react'
import { angles, competitorAds, type Brand } from './mock'
import { adMetrics, type AdRow, type Campaign } from './campaigns'

export type Technique = 'Competitor ads' | 'Iterate on a winner' | 'Customer reviews' | 'Trend scout' | 'Season plan' | 'Offer test'
export const techniques: Technique[] = ['Iterate on a winner', 'Competitor ads', 'Customer reviews', 'Trend scout', 'Season plan', 'Offer test']
export type BatchStatus = 'In production' | 'Testing' | 'Live' | 'Winner' | 'Stopped'
export type Example = { source: string; hook: string; note: string }
export type Batch = {
  id: string; code: string; client: string; date: string; ts: number; title: string; technique: Technique
  why: string; examples: Example[]; count: number; owner: string; adIds: string[]; status?: BatchStatus; fromEngine?: boolean
}

function rng(seed: string) {
  let h = 2166136261
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619)
  return () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296 }
}
const dayMs = 86400000
const startOfToday = () => { const d = new Date(); d.setHours(10, 0, 0, 0); return d.getTime() }
export const fmtDate = (ts: number) => new Date(ts).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })

const quotes: Record<string, string[]> = {
  default: ['It actually lasts', 'Worth every dirham', 'Arrived the same day', 'My go-to gift now'],
  'sahra-skin': ['Finally no white cast', 'It does not melt in this heat', 'My skin stopped burning'],
  'dune-active': ['I ran 10k at 6am and stayed dry', 'Fits like it was made for me'],
  'oud-amber': ['Still there at midnight', 'People ask what I am wearing', 'Smells far more expensive'],
}
const trends = ['split-screen "8am vs midnight" stills', 'founder talking to camera, no music', 'price-anchor carousel', 'unboxing with Arabic captions', 'POV gifting reels']
const owners = ['u8', 'u1', 'u8', 'u2', 'u1', 'u3']

/** All ads of a client with their campaign, used to link ads to batches. */
export const clientAds = (campaigns: Campaign[], client: string) =>
  campaigns.filter((c) => c.client === client).flatMap((c) => c.adsets.flatMap((s) => s.ads.map((a) => ({ a, campaign: c.name, platform: c.platform }))))

export function seedBatchesFor(b: Brand, campaigns: Campaign[]): Batch[] {
  const r = rng('batches-' + b.id)
  const today = startOfToday()
  const ads = clientAds(campaigns.filter((c) => !c.createdBy), b.id)
  const angleList = angles[b.id] ?? [{ title: 'Problem and solution', reason: '', score: 70 }]
  const comps = competitorAds.filter((c) => c.category === b.id)
  const out: Batch[] = []
  const n = 30 + Math.floor(r() * 8) // about 7 to 9 batches a week for one client
  for (let i = 0; i < n; i++) {
    const age = Math.floor((i / n) * 34) + (r() < 0.5 ? 0 : 1)
    const ts = today - age * dayMs - Math.floor(r() * 6) * 3600000
    const technique = techniques[Math.floor(r() * techniques.length)]
    const angle = angleList[i % angleList.length]
    const product = b.products[Math.floor(r() * b.products.length)].name
    const comp = comps[i % Math.max(1, comps.length)]
    const q = (quotes[b.id] ?? quotes.default)[i % (quotes[b.id] ?? quotes.default).length]
    const trend = trends[i % trends.length]
    let why = '', examples: Example[] = [], title = ''
    if (technique === 'Competitor ads' && comp) {
      title = `${comp.angle}, our version`
      why = `${comp.brand} has run "${comp.hook.replace(/"/g, '')}" for ${comp.days} days. Ads that run that long usually make money, so we tested the same angle for ${b.name}, in English and Arabic.`
      examples = [{ source: comp.brand, hook: comp.hook.replace(/"/g, ''), note: `${comp.format}, running ${comp.days} days` }]
    } else if (technique === 'Customer reviews') {
      title = `"${q}"`
      why = `Customers keep writing "${q}" in reviews and on WhatsApp. We used their exact words as headlines on the ${product}.`
      examples = [{ source: 'Shopify reviews', hook: q, note: '14 reviews say this' }, { source: 'WhatsApp support', hook: q.toLowerCase(), note: '6 chats this month' }]
    } else if (technique === 'Trend scout') {
      title = `Trend: ${trend.split(',')[0]}`
      why = `${trend.charAt(0).toUpperCase() + trend.slice(1)} is the format growing fastest in the UAE this week. We built it with ${b.name}'s own photos.`
      examples = [{ source: 'TikTok Creative Center', hook: trend, note: 'Top 5 in UAE this week' }]
    } else if (technique === 'Season plan') {
      title = `Holiday gifting · ${product}`
      why = `Gift sales peak in the two weeks before New Year. Last year this window brought 31% of December revenue, so this batch leads with gifting.`
      examples = [{ source: 'Last year, same week', hook: 'The gift they will actually use', note: '4.9x return' }]
    } else if (technique === 'Offer test') {
      title = `Bundle vs full price · ${product}`
      why = `Average order is below target. We test a bundle offer against full price to lift order value without a discount war.`
      examples = [{ source: 'Shopify data', hook: 'Buy 2, get free delivery', note: 'AOV +18% on similar brands' }]
    } else {
      title = `${angle.title}, new hooks`
      why = `The "${angle.title}" ads are our best performers. This batch keeps the winning layout and only changes the hook and product, so we learn what drives it.`
      examples = [{ source: 'Our winning ad', hook: angle.ad ?? angle.title, note: 'Top 3 ad last 30 days' }]
    }
    out.push({
      id: `${b.id}-b${i}`, code: `${b.initials}-${String(n - i + 100).padStart(3, '0')}`, client: b.id, date: fmtDate(ts), ts, title, technique, why, examples,
      count: [8, 10, 12, 12, 16, 20, 24, 30][Math.floor(r() * 8)], owner: owners[Math.floor(r() * owners.length)], adIds: [],
    })
  }
  // Link every live ad to one older batch (deterministic), so results can be traced back.
  const older = out.filter((x) => today - x.ts > 3 * dayMs)
  ads.forEach((x, k) => { const t = older[(k * 7 + x.a.id.length) % older.length]; if (t) t.adIds.push(x.a.id) })
  return out.sort((a, z) => z.ts - a.ts)
}

export type BatchResult = { spend: number; revenue: number; roas: number; ctr: number; purchases: number; ads: { a: AdRow; campaign: string; platform: string }[] }
export function batchResult(batch: Batch, campaigns: Campaign[]): BatchResult {
  const all = clientAds(campaigns, batch.client).filter((x) => batch.adIds.includes(x.a.id))
  const ms = all.map((x) => adMetrics(x.a, 30))
  const spend = ms.reduce((s, m) => s + m.spend, 0), revenue = ms.reduce((s, m) => s + m.revenue, 0)
  const clicks = ms.reduce((s, m) => s + m.clicks, 0), imps = ms.reduce((s, m) => s + m.impressions, 0)
  return { spend, revenue, roas: spend ? revenue / spend : 0, ctr: imps ? (clicks / imps) * 100 : 0, purchases: ms.reduce((s, m) => s + m.purchases, 0), ads: all }
}
export function statusOf(batch: Batch, res: BatchResult, accountRoas: number): BatchStatus {
  if (batch.status) return batch.status
  const age = (startOfToday() - batch.ts) / dayMs
  if (age < 1.5) return 'In production'
  if (!res.ads.length) return age < 6 ? 'Testing' : 'Stopped'
  return res.roas >= accountRoas * 1.2 ? 'Winner' : 'Live'
}

// Batches made in the Creative Engine during the demo, kept in this browser (cleared by ?reset).
const KEY = 'vikst-batches'
export function useEngineBatches() {
  const [list, setList] = useState<Batch[]>(() => { try { return JSON.parse(localStorage.getItem(KEY) || '[]') } catch { return [] } })
  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(list)) }, [list])
  const add = (b: Omit<Batch, 'id' | 'ts' | 'date'>) => { const ts = Date.now(); setList((l) => [{ ...b, id: 'e' + ts, ts, date: fmtDate(ts) }, ...l]) }
  return { list, add }
}
