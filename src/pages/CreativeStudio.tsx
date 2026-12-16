import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useNavigate } from 'react-router-dom'
import { motion } from 'motion/react'
import {
  AlertTriangle, ArrowLeftRight, Check, CheckCircle2, Download, FolderUp, Image, ImagePlus, Languages, Layers, Palette, Play, Plus,
  RefreshCw, Rocket, ScanSearch, ShoppingBag, Trophy, Type, Upload, UserRound, Maximize2, StickyNote,
} from 'lucide-react'
import { angles, brandById } from '../data/mock'
import { adMetrics, type AdRow } from '../data/campaigns'
import { exportCreatives, readImage, slug } from '../lib/files'
import { useApp } from '../components/AppState'
import { BatchLog } from '../components/BatchLog'
import { useEngineBatches } from '../data/batches'
import { BrandLogo } from '../components/BrandLogo'
import { Badge, Button, Card, CardHeader, Chip, Field, Modal, PageHeader, Progress, Tabs, Toggle, cx, inputCls } from '../components/ui'
import { CreativeTile, ProductShape, layoutFor, layoutLabel, modelPhoto, type Format, type Layout } from '../components/CreativeTile'

type Phase = 'setup' | 'generating' | 'done'
type RuleId = 'swap' | 'hook' | 'product' | 'resize' | 'arabic' | 'colour' | 'format'
type Lang = 'en' | 'ar'

const rules: { id: RuleId; label: string; how: string; icon: typeof ArrowLeftRight }[] = [
  { id: 'swap', label: 'Swap the sides', how: 'On-model photo left and product right becomes product left and model right. Same proven layout, new first glance.', icon: ArrowLeftRight },
  { id: 'hook', label: 'New hook, proven layout', how: 'Keeps the winning layout and product, tries the other approved headlines.', icon: Type },
  { id: 'product', label: 'Other bestsellers', how: 'Puts the next bestsellers from the shop into the winning layout.', icon: ShoppingBag },
  { id: 'resize', label: 'Every placement', how: 'Rebuilds each winner for Feed 4:5, Square 1:1 and Stories/Reels 9:16 with safe zones.', icon: Maximize2 },
  { id: 'arabic', label: 'Arabic mirror', how: 'Native Gulf Arabic copy, layout flipped right-to-left.', icon: Languages },
  { id: 'colour', label: 'Inverted colourway', how: 'Light background version of a dark winner, or the other way round.', icon: Palette },
  { id: 'format', label: 'Your new formats', how: 'Builds the formats your team uploaded below with this brand\'s assets.', icon: Layers },
]
const ruleShort: Record<RuleId, string> = { swap: 'Swapped sides', hook: 'New hook', product: 'Other product', resize: 'New placement', arabic: 'Arabic mirror', colour: 'New colourway', format: 'New format' }

type Season = { key: string; en: string; ar: string; does: string[] }
function readNote(note: string, productNames: string[]): Season | null {
  const n = note.toLowerCase()
  const pct = n.match(/(\d{1,2})\s?%/)
  const gift = productNames.filter((p) => /gift|set|box|bundle/i.test(p))
  const giftLine = gift.length ? `Puts gift products first: ${gift.slice(0, 2).join(', ')}` : 'Leads with the hero product'
  if (/christmas|xmas|kerst|new year|holiday|festive/.test(n)) return { key: 'holiday', en: pct ? `${pct[1]}% off · Holiday gift` : 'Holiday gift', ar: 'هدية الموسم', does: ['Adds a "Holiday gift" badge to every creative', giftLine, 'Prefers the gifting headlines from the library', 'Leaves out "summer" and "heat" copy'] }
  if (/ramadan|eid/.test(n)) return { key: 'ramadan', en: 'Ramadan Kareem', ar: 'رمضان كريم', does: ['Adds a "Ramadan Kareem" badge', giftLine, 'Uses Arabic first, English second', 'Calmer copy, no loud discount words'] }
  if (/national day|uae day/.test(n)) return { key: 'nd', en: 'National Day', ar: 'اليوم الوطني', does: ['Adds a "National Day" badge', 'Uses Arabic first', giftLine] }
  if (pct || /sale|white friday|black friday|discount|off/.test(n)) return { key: 'sale', en: pct ? `${pct[1]}% off` : 'Sale', ar: pct ? `خصم ${pct[1]}%` : 'تخفيضات', does: [`Adds a "${pct ? pct[1] + '% off' : 'Sale'}" badge`, 'Shows the price on every creative', 'Pushes urgency headlines first'] }
  if (/free (delivery|shipping)/.test(n)) return { key: 'free', en: 'Free delivery', ar: 'توصيل مجاني', does: ['Adds a "Free delivery" badge', 'Shows the price on every creative'] }
  return null
}

const presetNotes = [
  'It is Christmas and New Year, focus on gifting',
  'White Friday: 20% off everything this week',
  'Free delivery in the UAE this week',
  'Ramadan starts soon, keep it calm and elegant',
]

type UploadedFormat = { name: string; thumb: string; layout: Layout; status: 'reading' | 'ready'; found: string }
const formatGuesses: { layout: Layout; found: string }[] = [
  { layout: 'grid', found: 'Three panels: on-model photo, packshot, offer card' },
  { layout: 'review', found: 'Review card with stars, quote and packshot' },
  { layout: 'model-full', found: 'Full-bleed on-model photo with a small product card' },
]

type Out = { bp: AdRow; rule: RuleId; p: number; h: number; f: Format; l: Lang; layout: Layout; invert?: boolean; qa: 'pass' | 'review'; reason?: string }

export default function CreativeStudio() {
  const { brandId, toast, addHours, addBatch, me, can, updateClient, addPortalItem, connFor, brief, campaigns } = useApp()
  const navigate = useNavigate()
  const brand = brandById(brandId)
  const model = modelPhoto(brand)

  // 1. Winners from Meta, last 30 days
  const statics = useMemo(() => campaigns
    .filter((c) => c.client === brand.id && c.platform === 'Meta')
    .flatMap((c) => c.adsets.flatMap((s) => s.ads))
    .filter((a) => a.kind === 'Static')
    .map((a) => ({ a, m: adMetrics(a, 30) }))
    .filter((x) => x.m.spend > 300)
    .sort((x, y) => y.m.roas - x.m.roas), [campaigns, brand.id])
  const [picked, setPicked] = useState<string[]>([])
  const winners = useMemo(() => [...statics.slice(0, 6), ...statics.slice(6).filter((x) => picked.includes(x.a.id))], [statics, picked])
  const [view, setView] = useState<'build' | 'log'>('build')
  const engineBatches = useEngineBatches()
  const [why, setWhy] = useState('')
  const [on, setOn] = useState<Record<RuleId, boolean>>({ swap: true, hook: true, product: true, resize: true, arabic: true, colour: false, format: true })
  const [formats, setFormats] = useState<Format[]>(['4:5', '1:1', '9:16'])
  const [langs, setLangs] = useState<Lang[]>(['en', 'ar'])
  const [count, setCount] = useState<24 | 50 | 100>(50)
  const [showPrice, setShowPrice] = useState(true)
  const [note, setNote] = useState('')
  const [uploads, setUploads] = useState<UploadedFormat[]>([])
  const [phase, setPhase] = useState<Phase>('setup')
  const [progress, setProgress] = useState(0)
  const [filter, setFilter] = useState<'all' | RuleId | 'review'>('all')
  const [limit, setLimit] = useState(24)
  const [aiOpen, setAiOpen] = useState(false)
  const [addOpen, setAddOpen] = useState(false)
  const [np, setNp] = useState({ name: '', price: '', photo: '' })
  const [exporting, setExporting] = useState<number | null>(null)
  const [sent, setSent] = useState(false)
  const [shared, setShared] = useState(false)
  const grid = useRef<HTMLDivElement>(null)
  const results = useRef<HTMLDivElement>(null)
  const suggestions = (angles[brandId] ?? []).map((a) => a.title).filter((t) => !brand.headlines.some((h) => h.en === t))
  const season = readNote(note, brand.products.map((p) => p.name))

  useEffect(() => { setPhase('setup'); setPicked(winners.slice(0, 3).map((w) => w.a.id)); setUploads([]) }, [brandId]) // eslint-disable-line react-hooks/exhaustive-deps

  const toggle = <T,>(arr: T[], v: T, set: (x: T[]) => void) => set(arr.includes(v) ? (arr.length > 1 ? arr.filter((x) => x !== v) : arr) : [...arr, v])
  const blueprints = winners.filter((w) => picked.includes(w.a.id)).map((w) => w.a)
  const readyFormats = uploads.filter((u) => u.status === 'ready')
  const activeRules = rules.map((r) => r.id).filter((id) => on[id] && (id !== 'format' || readyFormats.length > 0) && (id !== 'arabic' || langs.includes('ar')))

  const uploadPhoto = async (i: number, f?: File) => {
    if (!f) return
    try {
      const photo = await readImage(f)
      updateClient(brand.id, { products: brand.products.map((p, j) => (j === i ? { ...p, photo } : p)) })
      toast(`Packshot added to ${brand.products[i].name}`)
    } catch { toast('That file is not an image') }
  }
  const uploadModel = async (f?: File) => {
    if (!f) return
    try { updateClient(brand.id, { modelPhoto: await readImage(f) }); toast('On-model photo added to the library') } catch { toast('That file is not an image') }
  }
  const uploadFormat = async (f?: File) => {
    if (!f) return
    try {
      const thumb = await readImage(f, 500)
      const g = formatGuesses[uploads.length % formatGuesses.length]
      const item: UploadedFormat = { name: f.name.replace(/\.[^.]+$/, ''), thumb, layout: g.layout, status: 'reading', found: g.found }
      setUploads((u) => [...u, item])
      setTimeout(() => { setUploads((u) => u.map((x) => (x === item ? { ...x, status: 'ready' } : x))); setOn((o) => ({ ...o, format: true })) }, 1600)
    } catch { toast('That file is not an image') }
  }
  const addProduct = () => {
    if (!np.name.trim()) return toast('Give the product a name')
    updateClient(brand.id, { products: [...brand.products, { name: np.name.trim(), price: +np.price || 0, shape: 'box', photo: np.photo || undefined }] })
    setAddOpen(false); setNp({ name: '', price: '', photo: '' })
    toast('Product added')
  }

  // Build the batch: every creative is a winner + one variation rule, assembled from library assets.
  const creatives = useMemo(() => {
    const list: Out[] = []
    if (!blueprints.length || !activeRules.length) return list
    const P = brand.products.length, H = brand.headlines.length
    const giftIdx = brand.products.findIndex((p) => /gift|set|box|bundle/i.test(p.name))
    for (let i = 0; i < count; i++) {
      const bp = blueprints[i % blueprints.length]
      const rule = activeRules[Math.floor(i / blueprints.length) % activeRules.length]
      const k = Math.floor(i / (blueprints.length * activeRules.length))
      const c = bp.creative
      let layout: Layout = layoutFor(c.variant)
      let p = c.productIdx, h = c.headlineIdx
      let l: Lang = i < blueprints.length && langs.includes(c.lang) ? c.lang : langs[Math.floor(i / 2) % langs.length]
      let f: Format = i < blueprints.length && formats.includes(c.format) ? c.format : formats[i % formats.length]
      let invert: boolean | undefined
      if (rule === 'swap') layout = layout === 'model-left' ? 'model-right' : layout === 'model-right' ? 'model-left' : model ? 'model-right' : layout === 'split' ? 'hero' : 'split'
      if (rule === 'hook') h = (c.headlineIdx + 1 + k) % H
      if (rule === 'product') p = (c.productIdx + 1 + k) % P
      if (rule === 'resize') f = formats[(formats.indexOf(f) + 1 + k) % formats.length]
      if (rule === 'arabic') l = c.lang === 'ar' && langs.includes('en') ? 'en' : 'ar'
      if (rule === 'colour') invert = true
      if (rule === 'format') layout = readyFormats[k % readyFormats.length].layout
      if (k > 0 && rule !== 'hook') h = (h + k) % H
      if (season?.key === 'holiday' && giftIdx >= 0 && rule !== 'product' && i % 2 === 0) p = giftIdx
      const review = i % 11 === 7
      list.push({ bp, rule, p, h, f, l, layout, invert, qa: review ? 'review' : 'pass', reason: review ? (i % 2 ? 'Logo below minimum size' : 'Headline runs onto 4 lines') : undefined })
    }
    return list
  }, [blueprints, activeRules, count, formats, langs, brand, model, readyFormats, season?.key]) // eslint-disable-line react-hooks/exhaustive-deps

  const shown = creatives.filter((c) => filter === 'all' || (filter === 'review' ? c.qa === 'review' : c.rule === filter))
  const visible = shown.slice(0, limit)
  const assetCount = brand.products.length + brand.headlines.length + (model ? 1 : 0) + 1 + readyFormats.length

  const generate = () => {
    if (!blueprints.length) return toast('Pick at least one winning ad first')
    if (!activeRules.length) return toast('Turn on at least one variation')
    setPhase('generating'); setProgress(0); setSent(false); setShared(false); setFilter('all'); setLimit(24)
    setTimeout(() => results.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50)
    let x = 0
    const id = setInterval(() => {
      x += 3 + Math.random() * 5
      setProgress(Math.min(100, x))
      if (x >= 100) { clearInterval(id); setTimeout(() => { setPhase('done'); addHours(Math.round(count / 3)) }, 300) }
      if (x >= 100) setWhy(`These ${blueprints.length} ads have the best return for ${brand.name} in the last 30 days (best: ${winners.find((w) => blueprints.includes(w.a))?.m.roas.toFixed(1) ?? '–'}x). We keep what works and change one thing at a time: ${activeRules.map((r) => ruleShort[r].toLowerCase()).join(', ')}.${note.trim() ? ` Note: ${note.trim()}` : ''}`)
    }, 110)
  }

  const downloadZip = async () => {
    const nodes = Array.from(grid.current?.querySelectorAll<HTMLElement>('[data-export]') ?? [])
    const list = visible.slice(0, nodes.length)
    const names = list.map((c, i) => `${String(i + 1).padStart(3, '0')}_${slug(brand.products[c.p % brand.products.length].name)}_${c.layout}_${c.f.replace(':', 'x')}_${c.l}`)
    const manifest = [['file', 'based_on_winner', 'variation', 'product', 'headline', 'format', 'language', 'brand_qa'], ...list.map((c, i) => [names[i] + '.png', c.bp.name, ruleShort[c.rule], brand.products[c.p % brand.products.length].name, c.l === 'ar' ? brand.headlines[c.h].ar || brand.headlines[c.h].en : brand.headlines[c.h].en, c.f, c.l.toUpperCase(), c.qa === 'pass' ? 'passed' : c.reason ?? 'check'])]
    setExporting(0)
    try { await exportCreatives(nodes, names, `${slug(brand.name)}_creatives.zip`, manifest, setExporting); toast(`${nodes.length} PNG files downloaded`) } catch { toast('Export failed, try again') }
    setExporting(null)
  }

  const section = (n: number, title: string, sub: string) => (
    <div className="mb-5 mt-14 flex items-end gap-4 first:mt-0">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-fg">{n}</div>
      <div><h2 className="text-lg font-semibold tracking-tight">{title}</h2><p className="mt-0.5 text-sm text-muted">{sub}</p></div>
    </div>
  )

  return (
    <div className="pb-28">
      <PageHeader
        title="Creative Engine"
        sub="Builds new ads from what already wins in Meta. Every creative is assembled pixel-perfect from real assets: packshots, on-model photos, logo and approved copy. Nothing is AI-generated."
        right={<div className="flex items-center gap-2.5 rounded-full border border-line bg-surface py-1 pl-1 pr-4 text-[13px] font-medium"><BrandLogo brand={brand} size={28} round />{brand.name}</div>}
      />

      <div className="mb-10 flex items-center gap-3">
        <Tabs value={view} onChange={setView} tabs={[{ id: 'build', label: 'Build new creatives' }, { id: 'log', label: 'Batch log' }]} />
        <span className="text-[13px] text-muted">{view === 'build' ? 'Every approved batch is saved in the batch log with its why.' : 'Every batch with its date, creatives, research and why. Trace good campaigns back to the batch.'}</span>
      </div>

      {view === 'log' && <BatchLog engineBatches={engineBatches.list} onIterate={(ids) => {
        if (!ids.length) return toast('This batch has no live image ads to build on yet')
        setPicked(ids); setPhase('setup'); setView('build'); window.scrollTo(0, 0); document.getElementById('main')?.scrollTo(0, 0)
        toast(`${ids.length} ${ids.length === 1 ? "ad" : "ads"} from this batch loaded as blueprints`)
      }} />}

      {view === 'build' && <>
      {brief && brief.client === brand.id && (
        <div className="mb-8 rounded-[var(--radius)] border border-line bg-surface px-5 py-4 text-[13px] text-muted">Working from the brief <b className="font-medium text-fg">{brief.angle}</b>. Its headlines are in the copy library.</div>
      )}

      {section(1, 'What already wins in Meta', `${brand.name}'s best static ads of the last 30 days. Pick the ones the engine should build on.`)}
      {winners.length === 0 ? (
        <Card className="p-8 text-center text-sm text-muted">No static ads with enough spend yet. Upload a format below to start.</Card>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {winners.map(({ a, m }, i) => {
            const sel = picked.includes(a.id)
            return (
              <button key={a.id} onClick={() => setPicked(sel ? picked.filter((x) => x !== a.id) : [...picked, a.id])}
                className={cx('lift group flex gap-4 rounded-[var(--radius)] border bg-surface p-4 text-left transition-colors cursor-pointer', sel ? 'border-accent ring-1 ring-accent' : 'border-line hover:border-line-strong')}>
                <div className="w-28 shrink-0"><CreativeTile brand={brand} productIdx={a.creative.productIdx} headlineIdx={a.creative.headlineIdx} format="4:5" lang={a.creative.lang} variant={a.creative.variant} /></div>
                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex items-center gap-2">
                    {i === 0 && <Badge tone="success"><Trophy size={11} /> Top winner</Badge>}
                    <span className={cx('ml-auto flex h-5 w-5 items-center justify-center rounded-full border', sel ? 'border-accent bg-accent text-accent-fg' : 'border-line-strong')}>{sel && <Check size={12} />}</span>
                  </div>
                  <div className="mt-2 truncate font-mono text-[11px] text-faint" title={a.name}>{a.name}</div>
                  <div className="mt-1 text-[13px] text-muted">{layoutLabel[layoutFor(a.creative.variant)]}</div>
                  <div className="mt-auto grid grid-cols-3 gap-2 pt-3 text-xs">
                    <div><div className="text-faint">ROAS</div><div className="tnum text-sm font-semibold">{m.roas.toFixed(1)}x</div></div>
                    <div><div className="text-faint">CTR</div><div className="tnum text-sm font-medium">{m.ctr.toFixed(1)}%</div></div>
                    <div><div className="text-faint">Spend</div><div className="tnum text-sm font-medium">{(m.spend / 1000).toFixed(1)}k</div></div>
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      )}

      {section(2, 'Assets the engine builds with', 'Real files only. Add new packshots or on-model photos and they are used in the next batch.')}
      <div className="grid gap-5 lg:grid-cols-2">
        <Card>
          <CardHeader title="Packshots" sub="Synced from the client's Shopify" icon={<ShoppingBag size={16} />} right={<Badge tone="success">{brand.products.length} products</Badge>} />
          <div className="grid grid-cols-2 gap-3 p-5 sm:grid-cols-3">
            {brand.products.map((p, i) => (
              <div key={p.name + i} className="group relative rounded-2xl border border-line p-2.5">
                <div className="aspect-square rounded-xl p-3" style={{ background: brand.colors.bg }}><ProductShape shape={p.shape} photo={p.photo} color={brand.colors.fg} accent={brand.colors.accent} /></div>
                <div className="mt-2 truncate text-[12px] font-medium">{p.name}</div>
                <div className="text-[11px] text-faint">AED {p.price.toLocaleString()}{p.photo ? ' · own photo' : ''}</div>
                <label className="absolute right-3.5 top-3.5 rounded-full bg-surface/90 p-1.5 text-muted opacity-0 shadow-sm transition group-hover:opacity-100 hover:text-fg cursor-pointer" title="Replace packshot (PNG with transparent background works best)">
                  <ImagePlus size={13} /><input type="file" accept="image/*" className="hidden" onChange={(e) => uploadPhoto(i, e.target.files?.[0])} />
                </label>
              </div>
            ))}
            <button onClick={() => setAddOpen(true)} className="flex min-h-36 flex-col items-center justify-center gap-1.5 rounded-2xl border border-dashed border-line-strong text-[12px] text-muted hover:text-fg cursor-pointer"><Plus size={16} /> Add product</button>
          </div>
        </Card>
        <div className="grid gap-5">
          <Card>
            <CardHeader title="On-model photos" sub="From the client's shoots" icon={<UserRound size={16} />} />
            <div className="flex items-center gap-4 p-5">
              {model ? <img src={model} alt="" className="h-28 w-[84px] rounded-xl object-cover" /> : <div className="flex h-28 w-[84px] items-center justify-center rounded-xl bg-surface-2 text-[11px] text-faint">None yet</div>}
              <div className="flex-1 text-[13px] text-muted">Used for split layouts and full-bleed creatives. The engine crops to each format and keeps the face in frame.
                <label className="mt-3 flex w-fit items-center gap-1.5 rounded-full border border-line px-3.5 py-1.5 text-xs font-medium text-fg hover:border-line-strong cursor-pointer"><Upload size={13} /> Upload photo<input type="file" accept="image/*" className="hidden" onChange={(e) => uploadModel(e.target.files?.[0])} /></label>
              </div>
            </div>
          </Card>
          <Card>
            <CardHeader title="Logo and colours" sub="Brand kit, locked" icon={<Palette size={16} />} />
            <div className="flex items-center gap-4 p-5">
              <BrandLogo brand={brand} size={56} />
              <div className="flex gap-2">{[brand.colors.bg, brand.colors.fg, brand.colors.accent].map((c) => <div key={c} className="text-center"><div className="h-9 w-9 rounded-full ring-1 ring-line" style={{ background: c }} /><div className="mt-1 font-mono text-[9px] text-faint">{c}</div></div>)}</div>
              <div className="ml-auto text-right text-[12px] text-muted">Logo min. 8% width<br />Inter · Noto Kufi Arabic</div>
            </div>
          </Card>
        </div>
        <Card className="lg:col-span-2">
          <CardHeader title="Approved copy" sub="Headlines the client signed off, in English and Arabic" icon={<Type size={16} />} right={<Button size="sm" variant="ghost" onClick={() => setAiOpen(!aiOpen)}>Suggest more</Button>} />
          <div className="grid gap-2 p-5 md:grid-cols-2">
            {brand.headlines.map((h) => (
              <div key={h.en} className="flex items-baseline justify-between gap-3 rounded-xl bg-surface-2 px-4 py-3">
                <div className="text-sm">{h.en}</div>
                <div className="font-arabic text-xs text-muted" dir="rtl">{h.ar}</div>
              </div>
            ))}
            {aiOpen && (
              <div className="rounded-xl border border-dashed border-line-strong p-3 md:col-span-2">
                <div className="mb-2 text-xs text-muted">Ideas from winning angles. Added only after you approve them.</div>
                {suggestions.length === 0 && <div className="py-1 text-[13px] text-muted">No new suggestions for {brand.name}</div>}
                {suggestions.map((t) => (
                  <div key={t} className="flex items-center justify-between py-1 text-[13px] text-muted">
                    {t}
                    <button className="text-xs font-medium text-accent cursor-pointer" onClick={() => { updateClient(brand.id, { headlines: [...brand.headlines, { en: t, ar: '' }] }); toast('Added to the copy library') }}>+ Add</button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </Card>
      </div>

      {section(3, 'Smart variations', 'How the engine turns one winner into many new ads. It changes one thing at a time, so every test is clean.')}
      <div className="grid gap-5 lg:grid-cols-[1fr_380px]">
        <Card>
          <div className="divide-y divide-line">
            {rules.map((r) => {
              const disabled = (r.id === 'format' && readyFormats.length === 0) || (r.id === 'arabic' && !langs.includes('ar'))
              return (
                <div key={r.id} className={cx('flex items-start gap-4 px-6 py-4', disabled && 'opacity-50')}>
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface-2 text-muted"><r.icon size={15} /></div>
                  <div className="flex-1">
                    <div className="text-sm font-medium">{r.label}</div>
                    <div className="mt-0.5 text-[13px] text-muted">{r.how}{r.id === 'format' && readyFormats.length === 0 ? ' Upload a format first.' : ''}</div>
                  </div>
                  <Toggle on={on[r.id] && !disabled} onChange={(v) => !disabled && setOn({ ...on, [r.id]: v })} />
                </div>
              )
            })}
          </div>
        </Card>
        <Card className="p-6">
          <div className="text-sm font-medium">Example: swap the sides</div>
          <div className="mt-1 text-[13px] text-muted">{model ? 'The winner has the model left. The engine tests the mirror image.' : 'Add an on-model photo to unlock split layouts.'}</div>
          <div className="mt-5 grid grid-cols-2 gap-3">
            <div><CreativeTile brand={brand} layout="model-left" format="1:1" productIdx={winners[0]?.a.creative.productIdx ?? 0} headlineIdx={winners[0]?.a.creative.headlineIdx ?? 0} showPrice={showPrice} /><div className="mt-2 text-center text-[11px] text-faint">Winner</div></div>
            <div><CreativeTile brand={brand} layout="model-right" format="1:1" productIdx={winners[0]?.a.creative.productIdx ?? 0} headlineIdx={winners[0]?.a.creative.headlineIdx ?? 0} showPrice={showPrice} /><div className="mt-2 text-center text-[11px] text-faint">New variation</div></div>
          </div>
        </Card>
      </div>

      {section(4, 'Formats', 'The layouts the engine can build. Upload a reference ad, for example one that reaches a new audience, and the engine rebuilds it with this brand\'s assets.')}
      <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
        {(['model-left', 'split', 'hero', 'review', 'model-full'] as Layout[]).map((l) => (
          <div key={l} className="rounded-[var(--radius)] border border-line bg-surface p-3">
            <CreativeTile brand={brand} layout={l} format="4:5" showPrice={showPrice} />
            <div className="mt-2.5 text-[12px] font-medium">{layoutLabel[l]}</div>
            <div className="text-[11px] text-faint">In the library</div>
          </div>
        ))}
        {uploads.map((u, i) => (
          <div key={i} className="rounded-[var(--radius)] border border-accent/40 bg-surface p-3">
            {u.status === 'reading' ? (
              <div className="relative overflow-hidden rounded-lg" style={{ aspectRatio: '4 / 5' }}>
                <img src={u.thumb} alt="" className="h-full w-full object-cover opacity-60" />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-surface/60 text-[12px] font-medium"><ScanSearch size={18} className="text-accent" /> Reading layout…</div>
              </div>
            ) : (
              <CreativeTile brand={brand} layout={u.layout} format="4:5" showPrice={showPrice} />
            )}
            <div className="mt-2.5 truncate text-[12px] font-medium">{u.status === 'ready' ? layoutLabel[u.layout] : u.name}</div>
            <div className="text-[11px] text-faint">{u.status === 'ready' ? `From your upload "${u.name}"` : 'Uploaded just now'}</div>
            {u.status === 'ready' && <div className="mt-2 rounded-lg bg-accent/8 px-2.5 py-2 text-[11px] text-accent">Found: {u.found}. Can be built with {brand.name}'s assets.</div>}
          </div>
        ))}
        <label className="flex min-h-60 flex-col items-center justify-center gap-2 rounded-[var(--radius)] border border-dashed border-line-strong bg-surface/50 p-4 text-center text-[12px] text-muted hover:border-accent hover:text-fg cursor-pointer">
          <Upload size={18} />
          <span className="font-medium text-fg">Upload a new format</span>
          <span>A screenshot of any ad you like. PNG or JPG.</span>
          <input type="file" accept="image/*" className="hidden" onChange={(e) => { uploadFormat(e.target.files?.[0]); e.target.value = '' }} />
        </label>
      </div>

      {section(5, 'Notes for this batch', 'Tell the engine what is going on, like you would tell a designer. It adjusts copy, badges and product choice.')}
      <Card className="p-6">
        <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
          <div>
            <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={4} placeholder="e.g. It's Christmas, focus on gifting and add a festive touch" className="w-full resize-none rounded-2xl border border-line bg-surface-2 px-4 py-3 text-sm outline-none focus:border-fg/40" />
            <div className="mt-3 flex flex-wrap gap-2">{presetNotes.map((t) => <Chip key={t} active={note === t} onClick={() => setNote(t)}>{t}</Chip>)}</div>
          </div>
          <div className="rounded-2xl bg-surface-2 p-5">
            <div className="flex items-center gap-2 text-sm font-medium"><StickyNote size={15} className="text-muted" /> What the engine will do</div>
            {season ? (
              <ul className="mt-3 space-y-2 text-[13px] text-muted">
                {season.does.map((d) => <li key={d} className="flex gap-2"><Check size={14} className="mt-0.5 shrink-0 text-success" />{d}</li>)}
              </ul>
            ) : (
              <p className="mt-3 text-[13px] text-muted">{note.trim() ? 'Noted. The engine keeps this in mind for copy choice; no layout changes needed.' : 'No notes. The batch follows the winners as they are.'}</p>
            )}
          </div>
        </div>
      </Card>

      {section(6, 'Output', 'Placements, languages and price. Change the batch size in the bar below.')}
      <Card className="flex flex-wrap items-center gap-x-10 gap-y-4 px-6 py-5">
        <div className="flex items-center gap-2 text-[13px] text-muted">Placements {(['4:5', '1:1', '9:16'] as Format[]).map((f) => <Chip key={f} active={formats.includes(f)} onClick={() => toggle(formats, f, setFormats)}>{f === '4:5' ? 'Feed 4:5' : f === '1:1' ? 'Square 1:1' : 'Stories 9:16'}</Chip>)}</div>
        <div className="flex items-center gap-2 text-[13px] text-muted">Languages
          <Chip active={langs.includes('en')} onClick={() => toggle(langs, 'en', setLangs)}>English</Chip>
          <Chip active={langs.includes('ar')} onClick={() => toggle(langs, 'ar', setLangs)}><span className="font-arabic">العربية</span></Chip>
        </div>
        <Toggle on={showPrice} onChange={setShowPrice} label="Show price from the shop" />
      </Card>

      <div ref={results} className="scroll-mt-6">
        {phase !== 'setup' && section(7, 'Your new creatives', 'Every creative shows which winner it came from and what changed.')}
        {phase === 'generating' && (
          <Card className="flex min-h-[420px] flex-col items-center justify-center gap-6 p-10">
            <div className="text-center">
              <div className="text-lg font-medium">Assembling {count} creatives…</div>
              <div className="mt-1 text-sm text-muted">{progress < 25 ? 'Reading the winners from Meta' : progress < 45 ? 'Loading packshots, on-model photos and logo' : progress < 75 ? `Placing assets in ${formats.length} formats, pixel by pixel` : progress < 92 ? 'Brand QA: logo size, colours, copy length, claims' : 'Building contact sheet'}</div>
            </div>
            <div className="w-full max-w-md"><Progress value={progress} /></div>
          </Card>
        )}
        {phase === 'done' && (
          <Card>
            <CardHeader
              title={<span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-success" /> {creatives.length} creatives ready</span>}
              sub={`Built from ${blueprints.length} winners and ${assetCount} assets. 0 AI-generated pixels. ${creatives.filter((c) => c.qa === 'review').length} flagged by Brand QA.`}
            />
            <div className="flex flex-wrap gap-2 border-b border-line px-6 py-4">
              <Chip active={filter === 'all'} onClick={() => setFilter('all')}>All {creatives.length}</Chip>
              {activeRules.map((r) => <Chip key={r} active={filter === r} onClick={() => setFilter(r)}>{ruleShort[r]} {creatives.filter((c) => c.rule === r).length}</Chip>)}
              <Chip active={filter === 'review'} onClick={() => setFilter('review')}>Check {creatives.filter((c) => c.qa === 'review').length}</Chip>
            </div>
            <div ref={grid} className="grid grid-cols-2 items-start gap-6 p-6 md:grid-cols-3 xl:grid-cols-4">
              {visible.map((c, i) => (
                <motion.div key={`${filter}-${i}`} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(i, 12) * 0.03 }} className="group">
                  <div data-export><CreativeTile brand={brand} productIdx={c.p} headlineIdx={c.h} format={c.f} lang={c.l} layout={c.layout} invert={c.invert} showPrice={showPrice || season?.key === 'sale'} badge={season ? (c.l === 'ar' ? season.ar : season.en) : undefined} /></div>
                  <div className="mt-2.5 flex flex-wrap items-center gap-1.5 text-[11px]">
                    <span className="rounded-full bg-accent/10 px-2 py-0.5 font-medium text-accent">{ruleShort[c.rule]}</span>
                    <span className="rounded-full bg-surface-2 px-2 py-0.5 text-muted">{c.f}</span>
                    <span className="rounded-full bg-surface-2 px-2 py-0.5 text-muted">{c.l.toUpperCase()}</span>
                    <button className="ml-auto text-faint opacity-0 transition group-hover:opacity-100 cursor-pointer" title="Rebuild" onClick={() => toast('Rebuilt with the fix applied')}><RefreshCw size={12} /></button>
                  </div>
                  <div className="mt-1 truncate text-[11px] text-faint" title={c.bp.name}>From {c.bp.name}</div>
                  <div className="mt-0.5 flex items-center gap-1 text-[11px]">{c.qa === 'pass' ? <><CheckCircle2 size={12} className="text-success" /><span className="text-muted">QA passed</span></> : <><AlertTriangle size={12} className="text-warning" /><span className="text-warning">{c.reason}</span></>}</div>
                </motion.div>
              ))}
            </div>
            {shown.length > limit && <div className="flex justify-center pb-6"><Button onClick={() => setLimit(shown.length)}>Show all {shown.length}</Button></div>}
            <div className="border-t border-line px-6 py-4">
              <label className="text-[12px] font-medium text-faint">Why this batch, saved in the batch log</label>
              <textarea value={why} onChange={(e) => setWhy(e.target.value)} rows={2} className="mt-1.5 w-full resize-none rounded-2xl border border-line bg-surface-2 px-4 py-2.5 text-[13px] outline-none focus:border-fg/40" />
            </div>
            <div className="sticky bottom-0 flex flex-wrap items-center gap-2 rounded-b-[var(--radius)] border-t border-line bg-surface/95 p-4 backdrop-blur">
              <Button variant="ai" disabled={sent} onClick={() => {
                addBatch({ client: brandId, count: creatives.length, kind: 'Statics', formats, langs: langs.map((l) => l.toUpperCase()), from: 'Creative Engine', createdBy: me!.name })
                engineBatches.add({ code: `${brand.initials}-${200 + engineBatches.list.filter((x) => x.client === brand.id).length}`, client: brand.id, title: season ? `${season.en} · ${blueprints.length} winners remixed` : `${blueprints.length} winners remixed`, technique: 'Iterate on a winner', why, count: creatives.length, owner: me!.id, adIds: [], status: 'Testing', fromEngine: true,
                  examples: winners.filter((w) => blueprints.includes(w.a)).slice(0, 4).map((w) => ({ source: 'Winning ad', hook: brand.headlines[w.a.creative.headlineIdx % brand.headlines.length].en, note: `${w.m.roas.toFixed(1)}x return, 30 days` })) })
                setSent(true)
                if (can('launch')) { toast('Batch sent to Launch Center, ready to go live'); navigate('/launch') } else toast('Batch sent to the media buyer in Launch Center')
              }}><Rocket size={15} /> {sent ? 'Sent to Launch Center' : 'Approve & launch'}</Button>
              <Button onClick={downloadZip} disabled={exporting !== null}><Download size={15} /> {exporting !== null ? `Rendering ${exporting}/${visible.length}…` : `Download ${visible.length} PNGs`}</Button>
              <Button onClick={() => { const d = connFor(brand.id).drive; toast(d.status === 'connected' ? `Saved to Drive: ${d.folder} / Creatives / ${new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}` : `Connect ${brand.name}'s Drive first (Clients, Accounts)`) }}><FolderUp size={15} /> Deliver to Drive</Button>
              <Button variant="ghost" className="ml-auto" onClick={generate}><RefreshCw size={14} /> Build again</Button>
              <Button variant="ghost" disabled={shared} onClick={() => { addPortalItem({ client: brand.id, kind: 'batch', title: `${creatives.length} statics · ${formats.join(', ')} · ${langs.map((l) => l.toUpperCase()).join(' + ')}`, status: 'waiting' }); setShared(true); toast(`Shared in ${brand.name}'s portal for approval`) }}><Image size={15} /> {shared ? 'Shared with client' : 'Share with client'}</Button>
            </div>
          </Card>
        )}
      </div>
      </>}

      {view === 'build' && phase !== 'done' && createPortal(
        <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 lg:left-60">
          <div className="mx-auto max-w-[1320px] px-5 pb-5 lg:px-12">
            <div className="pointer-events-auto flex items-center gap-4 rounded-full border border-line bg-surface/95 py-2 pl-5 pr-2 shadow-[0_8px_30px_rgba(0,0,0,0.10)] backdrop-blur">
              <div className="flex items-center gap-2 text-[12px] text-muted"><span className="hidden sm:inline">Output</span> {([24, 50, 100] as const).map((c) => <Chip key={c} active={count === c} onClick={() => setCount(c)}>{c}</Chip>)}</div>
              <span className="hidden truncate text-[12px] text-muted md:inline">{blueprints.length} winners · {activeRules.length} variations · {formats.join(', ')} · {langs.map((l) => l.toUpperCase()).join(' + ')}{season ? ` · ${season.en}` : ''}</span>
              <Button variant="primary" className="ml-auto" onClick={generate} disabled={phase === 'generating'}><Play size={14} /> Build {count} creatives</Button>
            </div>
          </div>
        </div>,
        document.body,
      )}

      <Modal open={addOpen} onClose={() => setAddOpen(false)} title={`Add product to ${brand.name}`} footer={<><Button variant="ghost" onClick={() => setAddOpen(false)}>Cancel</Button><Button variant="primary" onClick={addProduct}>Add product</Button></>}>
        <div className="space-y-3">
          <Field label="Product name"><input className={inputCls} value={np.name} onChange={(e) => setNp({ ...np, name: e.target.value })} placeholder="e.g. Royal Oud Gift Set" /></Field>
          <Field label="Price (AED)"><input className={inputCls} type="number" value={np.price} onChange={(e) => setNp({ ...np, price: e.target.value })} placeholder="390" /></Field>
          <Field label="Packshot" hint="A PNG with a transparent background looks best">
            <div className="flex items-center gap-3">
              <div className="h-16 w-16 shrink-0 rounded-md p-1" style={{ background: brand.colors.bg }}>{np.photo && <img src={np.photo} alt="" className="h-full w-full object-contain" />}</div>
              <input type="file" accept="image/*" className="text-[12px] text-muted" onChange={async (e) => { const f = e.target.files?.[0]; if (f) { try { setNp({ ...np, photo: await readImage(f) }) } catch { toast('That file is not an image') } } }} />
            </div>
          </Field>
        </div>
      </Modal>
    </div>
  )
}

