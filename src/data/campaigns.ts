// Meta-style campaign data for the demo. Generated from a fixed seed, so every visit shows the same numbers.
// Structure follows Ads Manager: campaign -> ad set -> ad, with 30 days of daily metrics per ad.

import { brands, type Brand } from './mock'
import { seedClientConnections } from './connections'
import type { Format } from '../components/CreativeTile'

export type AdStatus = 'Active' | 'Paused' | 'Learning'
export type Day = { date: string; spend: number; impressions: number; clicks: number; purchases: number; revenue: number; reach: number }
export type AdRow = {
  id: string
  name: string
  status: AdStatus
  kind: 'Static' | 'Video'
  creative: { productIdx: number; headlineIdx: number; format: Format; lang: 'en' | 'ar'; variant: number }
  daily: Day[]
}
export type AdSet = { id: string; name: string; audience: string; budget: number; status: AdStatus; ads: AdRow[] }
export type Campaign = { id: string; client: string; platform: 'Meta' | 'TikTok' | 'Snapchat'; name: string; objective: string; status: AdStatus; adsets: AdSet[]; createdBy?: string }

export const DAYS = 60
const today = new Date(2026, 11, 14)
export const dateLabel = (i: number) => {
  const d = new Date(today); d.setDate(d.getDate() - (DAYS - 1 - i))
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
}

function rng(seed: string) {
  let h = 1779033703 ^ seed.length
  for (let i = 0; i < seed.length; i++) { h = Math.imul(h ^ seed.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19) }
  return () => {
    h = Math.imul(h ^ (h >>> 16), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909)
    return ((h ^= h >>> 16) >>> 0) / 4294967296
  }
}

const short = (s: string) => s.replace(/[^A-Za-z0-9 ]/g, '').split(' ').filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase() + w.slice(1)).join('')
const fmtCode = (f: Format) => f.replace(':', 'x')

type Plan = { name: string; objective: string; share: number; sets: { name: string; audience: string; share: number; warm?: boolean }[] }
const metaPlans: Plan[] = [
  { name: 'PROS_Broad', objective: 'Purchases', share: 0.45, sets: [
    { name: 'Broad UAE 24-44', audience: 'Broad · UAE · 24-44 · all genders', share: 0.5 },
    { name: 'LAL 1% Purchasers', audience: 'Lookalike 1% of 180-day purchasers', share: 0.3 },
    { name: 'Interest Stack', audience: 'Interests: luxury, gifting, online shopping', share: 0.2 },
  ] },
  { name: 'ASC_Catalog', objective: 'Advantage+ Shopping', share: 0.35, sets: [
    { name: 'Advantage+ All placements', audience: 'Advantage+ audience · UAE', share: 1 },
  ] },
  { name: 'RET_30d', objective: 'Purchases', share: 0.2, sets: [
    { name: 'Visitors 30d', audience: 'Website visitors, last 30 days', share: 0.6, warm: true },
    { name: 'Add to cart 14d', audience: 'Added to cart, no purchase, 14 days', share: 0.4, warm: true },
  ] },
]
const otherPlan = (p: string): Plan => ({ name: 'PROS_Hooks', objective: p === 'TikTok' ? 'Complete payment' : 'Purchases', share: 1, sets: [
  { name: `${p} Broad 18-40`, audience: `Broad · UAE · 18-40 · ${p}`, share: 0.7 },
  { name: `${p} Engagers 60d`, audience: `Engaged with ${p} profile, 60 days`, share: 0.3, warm: true },
] })

// Ads that tell a story on the call: a fatigued video and a clear winner.
const story: Record<string, { fatigue?: boolean; winner?: boolean }> = {}

function makeAds(b: Brand, platform: string, set: { name: string; warm?: boolean }, setBudget: number, idBase: string, r: () => number, count: number): AdRow[] {
  const out: AdRow[] = []
  for (let i = 0; i < count; i++) {
    const kind: AdRow['kind'] = platform === 'Meta' ? (r() < 0.55 ? 'Static' : 'Video') : 'Video'
    const productIdx = Math.floor(r() * b.products.length)
    const headlineIdx = Math.floor(r() * b.headlines.length)
    const format: Format = kind === 'Video' ? '9:16' : (['4:5', '1:1', '9:16'] as Format[])[Math.floor(r() * 3)]
    const lang: 'en' | 'ar' = r() < 0.3 ? 'ar' : 'en'
    const p = b.products[productIdx]
    const hook = short(b.headlines[headlineIdx].en)
    const name = `${b.initials}_${kind === 'Static' ? 'Static' : 'UGC'}_${short(p.name)}_${hook}_${fmtCode(format)}_${lang.toUpperCase()}`
    const id = `${idBase}-a${i}`
    const s = story[id] ?? {}
    const quality = s.winner ? 1.9 : 0.45 + r() * 1.25
    const fatigue = s.fatigue || r() < 0.12
    const startDay = r() < 0.15 ? DAYS - 3 - Math.floor(r() * 4) : 0
    const share = (0.4 + r()) / count
    const cpm = (platform === 'Meta' ? 22 : platform === 'TikTok' ? 14 : 11) * (set.warm ? 1.6 : 1) * (0.85 + r() * 0.3)
    const baseCtr = (set.warm ? 0.018 : 0.011) * quality
    const cvr = (set.warm ? 0.045 : 0.022) * (0.7 + quality * 0.4)
    const aov = p.price * (1.05 + r() * 0.3)
    const daily: Day[] = []
    for (let d = 0; d < DAYS; d++) {
      if (d < startDay) { daily.push({ date: dateLabel(d), spend: 0, impressions: 0, clicks: 0, purchases: 0, revenue: 0, reach: 0 }); continue }
      const age = (d - startDay) / DAYS
      const decay = fatigue ? Math.max(0.35, 1 - Math.max(0, age - 0.4) * 1.6) : 1
      const weekend = [4, 5].includes((d + 1) % 7) ? 1.12 : 1
      const spend = Math.round(setBudget * share * (0.8 + r() * 0.4) * weekend)
      const impressions = Math.round((spend / cpm) * 1000)
      const clicks = Math.round(impressions * baseCtr * decay * (0.85 + r() * 0.3))
      const purchases = Math.floor(clicks * cvr * Math.max(decay, 0.55) * (0.7 + r() * 0.6) + r())
      const reach = Math.round(impressions / (1.15 + (fatigue ? age * 3.2 : age * 0.9)))
      daily.push({ date: dateLabel(d), spend, impressions, clicks, purchases, revenue: Math.round(purchases * aov), reach })
    }
    const status: AdStatus = startDay > DAYS - 5 ? 'Learning' : r() < 0.08 ? 'Paused' : 'Active'
    out.push({ id, name, status, kind, creative: { productIdx, headlineIdx, format, lang, variant: ((v) => (kind === 'Static' && v >= 2 ? v + 2 : v))(Math.floor(r() * 4)) }, daily })
  }
  return out
}

function build(b: Brand): Campaign[] {
  const r = rng(b.id)
  const conn = seedClientConnections[b.id]
  const platforms = (conn?.ads ?? []).filter((a) => a.status !== 'not_connected' && a.platform !== 'Google').map((a) => a.platform as Campaign['platform'])
  const daily = b.spend / 30
  const metaShare = platforms.length > 1 ? 0.72 : 1
  const out: Campaign[] = []
  for (const platform of platforms.length ? platforms : (['Meta'] as Campaign['platform'][])) {
    const pBudget = platform === 'Meta' ? daily * metaShare : (daily * (1 - metaShare)) / Math.max(1, platforms.length - 1)
    const plans = platform === 'Meta' ? metaPlans : [otherPlan(platform)]
    plans.forEach((plan, pi) => {
      const cid = `${b.id}-${platform}-${pi}`
      const adsets: AdSet[] = plan.sets.map((s, si) => {
        const budget = Math.round((pBudget * plan.share * s.share) / 10) * 10
        const sid = `${cid}-s${si}`
        return { id: sid, name: s.name, audience: s.audience, budget, status: 'Active', ads: makeAds(b, platform, s, budget, sid, r, 2 + Math.floor(r() * 3)) }
      })
      out.push({ id: cid, client: b.id, platform, name: `${b.initials}_${platform.toUpperCase()}_${plan.name}_2026`, objective: plan.objective, status: 'Active', adsets })
    })
  }
  // Calibrate revenue so the account lands near the client's real ROAS.
  const all = out.flatMap((c) => c.adsets.flatMap((s) => s.ads))
  const spend = all.reduce((x, a) => x + a.daily.reduce((y, d) => y + d.spend, 0), 0)
  const rev = all.reduce((x, a) => x + a.daily.reduce((y, d) => y + d.revenue, 0), 0)
  const k = rev ? (b.roas * spend) / rev : 1
  all.forEach((a) => a.daily.forEach((d) => { d.revenue = Math.round(d.revenue * k) }))
  return out
}

story['dune-active-Meta-0-s0-a1'] = { fatigue: true }
story['sahra-skin-Meta-0-s0-a0'] = { winner: true }
story['sahra-skin-TikTok-0-s0-a1'] = { fatigue: true }
story['noor-atelier-Meta-1-s0-a0'] = { winner: true }

export const seedCampaigns: Campaign[] = brands.flatMap(build)

// ---------- Metrics ----------
export type Metrics = { spend: number; impressions: number; clicks: number; purchases: number; revenue: number; reach: number; ctr: number; cpc: number; cpm: number; cpa: number; roas: number; freq: number }
export const sumDays = (days: Day[]): Metrics => {
  const t = days.reduce((a, d) => ({ spend: a.spend + d.spend, impressions: a.impressions + d.impressions, clicks: a.clicks + d.clicks, purchases: a.purchases + d.purchases, revenue: a.revenue + d.revenue, reach: a.reach + d.reach }), { spend: 0, impressions: 0, clicks: 0, purchases: 0, revenue: 0, reach: 0 })
  return {
    ...t,
    ctr: t.impressions ? (t.clicks / t.impressions) * 100 : 0,
    cpc: t.clicks ? t.spend / t.clicks : 0,
    cpm: t.impressions ? (t.spend / t.impressions) * 1000 : 0,
    cpa: t.purchases ? t.spend / t.purchases : 0,
    roas: t.spend ? t.revenue / t.spend : 0,
    freq: t.reach ? t.impressions / t.reach : 0,
  }
}
export const lastDays = (a: AdRow, n: number) => a.daily.slice(-n)
export const adMetrics = (a: AdRow, n: number) => sumDays(lastDays(a, n))
export const mergeDays = (ads: AdRow[], n: number): Day[] =>
  Array.from({ length: n }, (_, i) => {
    const idx = DAYS - n + i
    return ads.reduce<Day>((acc, a) => {
      const d = a.daily[idx]
      return d ? { date: d.date, spend: acc.spend + d.spend, impressions: acc.impressions + d.impressions, clicks: acc.clicks + d.clicks, purchases: acc.purchases + d.purchases, revenue: acc.revenue + d.revenue, reach: acc.reach + d.reach } : acc
    }, { date: dateLabel(idx), spend: 0, impressions: 0, clicks: 0, purchases: 0, revenue: 0, reach: 0 })
  })

// A launched batch becomes a new campaign in Learning with its first day of data.
export function campaignFromLaunch(b: Brand, platform: Campaign['platform'], count: number, budget: number, by: string, kind: 'Statics' | 'Videos'): Campaign {
  const id = `${b.id}-launch-${Date.now()}-${platform}`
  const r = rng(id)
  const ads: AdRow[] = Array.from({ length: Math.min(count, 8) }, (_, i) => {
    const productIdx = i % b.products.length
    const headlineIdx = i % b.headlines.length
    const format: Format = kind === 'Videos' ? '9:16' : (['4:5', '1:1', '9:16'] as Format[])[i % 3]
    const lang: 'en' | 'ar' = i % 4 === 3 ? 'ar' : 'en'
    const daily: Day[] = Array.from({ length: DAYS }, (_, d) => {
      if (d < DAYS - 1) return { date: dateLabel(d), spend: 0, impressions: 0, clicks: 0, purchases: 0, revenue: 0, reach: 0 }
      const spend = Math.round((budget / Math.min(count, 8)) * 0.35 * (0.8 + r() * 0.4))
      const impressions = Math.round((spend / 24) * 1000)
      const clicks = Math.round(impressions * 0.012 * (0.7 + r() * 0.6))
      const purchases = Math.round(clicks * 0.02 * (0.5 + r()))
      return { date: dateLabel(d), spend, impressions, clicks, purchases, revenue: Math.round(purchases * b.products[productIdx].price * 1.1), reach: Math.round(impressions / 1.05) }
    })
    return { id: `${id}-a${i}`, name: `${b.initials}_${kind === 'Statics' ? 'Static' : 'UGC'}_${short(b.products[productIdx].name)}_${short(b.headlines[headlineIdx].en)}_${fmtCode(format)}_${lang.toUpperCase()}`, status: 'Learning', kind: kind === 'Statics' ? 'Static' : 'Video', creative: { productIdx, headlineIdx, format, lang, variant: i }, daily }
  })
  return { id, client: b.id, platform, name: `${b.initials}_${platform.toUpperCase()}_PROS_Conv_202612_NewBatch`, objective: 'Purchases', status: 'Learning', createdBy: by, adsets: [{ id: `${id}-s0`, name: 'Broad UAE 24-44', audience: 'Broad · UAE · 24-44', budget, status: 'Learning', ads }] }
}
