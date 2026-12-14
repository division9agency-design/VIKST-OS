import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'motion/react'
import { AlertTriangle, Check, CheckCircle2, Download, FolderUp, Image, Languages, RefreshCw, ShieldCheck, ShoppingBag, Play, ImagePlus, Plus } from 'lucide-react'
import { angles, brandById } from '../data/mock'
import { exportCreatives, readImage, slug } from '../lib/files'
import { useApp } from '../components/AppState'
import { Badge, Button, Card, CardHeader, Chip, Field, Modal, PageHeader, Progress, Tabs, Toggle, cx, inputCls } from '../components/ui'
import { CreativeTile, ProductShape, type Format } from '../components/CreativeTile'

type Phase = 'setup' | 'generating' | 'done'

export default function CreativeStudio() {
  const { brandId, toast, addHours, addBatch, me, can, updateClient, addPortalItem, connFor, brief } = useApp()
  const navigate = useNavigate()
  const [sent, setSent] = useState(false)
  const brand = brandById(brandId)
  const [products, setProducts] = useState<number[]>([0])
  const [heads, setHeads] = useState<number[]>([0, 1])
  const [formats, setFormats] = useState<Format[]>(['1:1', '4:5', '9:16'])
  const [langs, setLangs] = useState<('en' | 'ar')[]>(['en', 'ar'])
  const [count, setCount] = useState<24 | 120 | 'all'>(24)
  const [pairwise, setPairwise] = useState(true)
  const [showPrice, setShowPrice] = useState(true)
  const [phase, setPhase] = useState<Phase>('setup')
  const [progress, setProgress] = useState(0)
  const [filter, setFilter] = useState<'all' | 'pass' | 'review'>('all')
  const [aiOpen, setAiOpen] = useState(false)
  const [addOpen, setAddOpen] = useState(false)
  const [np, setNp] = useState({ name: '', price: '', photo: '' })
  const [exporting, setExporting] = useState<number | null>(null)
  const [shared, setShared] = useState(false)
  const grid = useRef<HTMLDivElement>(null)
  const suggestions = (angles[brandId] ?? []).map((a) => a.title).filter((t) => !brand.headlines.some((h) => h.en === t))

  const uploadPhoto = async (i: number, f?: File) => {
    if (!f) return
    try {
      const photo = await readImage(f)
      updateClient(brand.id, { products: brand.products.map((p, j) => (j === i ? { ...p, photo } : p)) })
      toast(`Photo added to ${brand.products[i].name}`)
    } catch { toast('That file is not an image') }
  }
  const addProduct = () => {
    if (!np.name.trim()) return toast('Give the product a name')
    updateClient(brand.id, { products: [...brand.products, { name: np.name.trim(), price: +np.price || 0, shape: 'box', photo: np.photo || undefined }] })
    setProducts([...products, brand.products.length])
    setAddOpen(false); setNp({ name: '', price: '', photo: '' })
    toast('Product added')
  }
  const downloadZip = async () => {
    const nodes = Array.from(grid.current?.querySelectorAll<HTMLElement>('[data-export]') ?? [])
    const list = shown.slice(0, nodes.length)
    const names = list.map((c, i) => `${String(i + 1).padStart(2, '0')}_${slug(brand.products[c.p % brand.products.length].name)}_${c.f.replace(':', 'x')}_${c.l}`)
    const manifest = [['file', 'product', 'headline', 'format', 'language', 'brand_qa'], ...list.map((c, i) => [names[i] + '.png', brand.products[c.p % brand.products.length].name, c.l === 'ar' ? brand.headlines[c.h].ar || brand.headlines[c.h].en : brand.headlines[c.h].en, c.f, c.l.toUpperCase(), c.qa === 'pass' ? 'passed' : c.reason ?? 'check'])]
    setExporting(0)
    try { await exportCreatives(nodes, names, `${slug(brand.name)}_creatives.zip`, manifest, setExporting); toast(`${nodes.length} PNG files downloaded`) } catch { toast('Export failed, try again') }
    setExporting(null)
  }

  useEffect(() => { setPhase('setup'); setProducts([0]); setHeads(brief && brief.client === brandId ? brief.headlines.map((_, i) => i) : [0, 1]) }, [brandId]) // eslint-disable-line react-hooks/exhaustive-deps

  const toggle = <T,>(arr: T[], v: T, set: (x: T[]) => void) => set(arr.includes(v) ? (arr.length > 1 ? arr.filter((x) => x !== v) : arr) : [...arr, v])

  const combos = products.length * heads.length * formats.length * langs.length * 4
  const output = count === 'all' ? combos : Math.min(count, pairwise ? count : combos)

  const creatives = useMemo(() => {
    const list: { p: number; h: number; f: Format; l: 'en' | 'ar'; v: number; qa: 'pass' | 'review'; reason?: string }[] = []
    let i = 0
    for (const l of langs) for (const f of formats) for (const p of products) for (const h of heads) for (let v = 0; v < 2; v++) {
      const review = i % 9 === 5
      list.push({ p, h, f, l, v: v + i, qa: review ? 'review' : 'pass', reason: review ? (i % 2 ? 'Logo below minimum size' : 'Single word on last line') : undefined })
      i++
    }
    return list.slice(0, 24)
  }, [products, heads, formats, langs])

  const generate = () => {
    setPhase('generating'); setProgress(0); setSent(false); setShared(false)
    let x = 0
    const id = setInterval(() => {
      x += 4 + Math.random() * 6
      setProgress(Math.min(100, x))
      if (x >= 100) { clearInterval(id); setTimeout(() => { setPhase('done'); addHours(16) }, 300) }
    }, 120)
  }

  const shown = creatives.filter((c) => filter === 'all' || c.qa === filter)

  return (
    <div>
      <PageHeader
        title="Creative Engine"
        sub="Pick products and headlines, choose the output, and generate. Brand QA checks every creative; approved batches go to the Launch Center."
      />

      <div className="sticky top-0 z-20 -mx-1 mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-[var(--radius)] border border-line bg-surface/95 px-4 py-3 backdrop-blur">
        <div className="flex items-center gap-2 text-[13px]"><span className="h-5 w-5 rounded" style={{ background: brand.colors.bg, boxShadow: `inset 0 0 0 1px ${brand.colors.accent}66` }} /><b className="font-medium">{brand.name}</b></div>
        <div className="tnum flex flex-wrap items-center gap-1.5 text-[12px] text-muted">
          {[[products.length, 'product'], [heads.length, 'headline'], [formats.length, 'format'], [langs.length, 'language']].map(([n, l], i) => (
            <span key={l as string} className="flex items-center gap-1.5">{i > 0 && <span className="text-faint">×</span>}<span className="rounded-md bg-surface-2 px-2 py-0.5"><b className="font-medium text-fg">{n}</b> {l}{n === 1 ? '' : 's'}</span></span>
          ))}
          <span className="text-faint">→</span><span className="rounded-md bg-surface-2 px-2 py-0.5"><b className="font-medium text-fg">{output}</b> creatives{pairwise ? ', pairwise' : ''}</span>
        </div>
        <div className="ml-auto flex items-center gap-2">
          {phase === 'done' && <span className="text-[12px] text-success">{creatives.filter((c) => c.qa === 'pass').length} of {creatives.length} passed QA</span>}
          <Button variant="primary" onClick={generate} disabled={phase === 'generating'}><Play size={14} /> {phase === 'done' ? 'Generate again' : 'Generate'}</Button>
        </div>
      </div>

      {brief && brief.client === brand.id && (
        <div className="mb-4 rounded-[var(--radius)] border border-line bg-surface-2 px-4 py-3 text-[13px] text-muted">Working from the brief <b className="font-medium text-fg">{brief.angle}</b>. Its headlines are added to the library and selected.</div>
      )}
      <div className="grid gap-4 xl:grid-cols-[360px_1fr]">
        <div className="space-y-4">
          <Card>
            <CardHeader title="1. Products" sub="From the client's Shopify" icon={<ShoppingBag size={16} />} right={<Badge tone="success">{brand.products.length} synced</Badge>} />
            <div className="space-y-2 p-4">
              {brand.products.map((p, i) => (
                <div key={p.name + i} onClick={() => toggle(products, i, setProducts)} className={cx('flex w-full items-center gap-3 rounded-lg border p-2 text-left transition-colors cursor-pointer', products.includes(i) ? 'border-accent bg-accent/5' : 'border-line hover:border-line-strong')}>
                  <div className="h-11 w-11 shrink-0 rounded-md p-1" style={{ background: brand.colors.bg }}>
                    <CreativeThumb brand={brand} i={i} />
                  </div>
                  <div className="min-w-0 flex-1 text-sm">{p.name}<div className="text-xs text-faint">AED {p.price.toLocaleString()}{p.photo ? ' · own photo' : ''}</div></div>
                  <label onClick={(e) => e.stopPropagation()} className="rounded-md px-2 py-1 text-[11px] text-muted hover:bg-surface-3 hover:text-fg cursor-pointer" title="Upload a product photo (PNG with transparent background works best)">
                    <ImagePlus size={14} />
                    <input type="file" accept="image/*" className="hidden" onChange={(e) => uploadPhoto(i, e.target.files?.[0])} />
                  </label>
                  {products.includes(i) && <Check size={16} className="text-accent" />}
                </div>
              ))}
              <button onClick={() => setAddOpen(true)} className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-dashed border-line-strong py-2 text-[12px] text-muted hover:text-fg cursor-pointer"><Plus size={13} /> Add product with photo</button>
            </div>
          </Card>

          <Card>
            <CardHeader title="2. Headlines" sub="Client-approved library" icon={<Languages size={16} />} right={<Button size="sm" variant="ghost" onClick={() => setAiOpen(!aiOpen)}>Suggest</Button>} />
            <div className="space-y-2 p-4">
              {brand.headlines.map((h, i) => (
                <button key={h.en} onClick={() => toggle(heads, i, setHeads)} className={cx('flex w-full items-start gap-3 rounded-lg border p-2.5 text-left transition cursor-pointer', heads.includes(i) ? 'border-accent bg-accent/5' : 'border-line hover:border-line-strong')}>
                  <div className="flex-1">
                    <div className="text-sm">{h.en}</div>
                    <div className="font-arabic mt-0.5 text-xs text-muted" dir="rtl">{h.ar}</div>
                  </div>
                  {heads.includes(i) && <Check size={16} className="mt-0.5 text-accent" />}
                </button>
              ))}
              {aiOpen && (
                <div className="rounded-lg border border-dashed border-line-strong p-3">
                  <div className="mb-2 text-xs text-muted">Suggestions based on winning ads</div>
                  {suggestions.length === 0 && <div className="py-1 text-[13px] text-muted">No new suggestions for {brand.name}</div>}
                  {suggestions.map((t) => (
                    <div key={t} className="flex items-center justify-between py-1 text-[13px] text-muted">
                      {t}
                      <button className="text-xs text-accent cursor-pointer" onClick={() => { updateClient(brand.id, { headlines: [...brand.headlines, { en: t, ar: '' }] }); setHeads([...heads, brand.headlines.length]); toast('Added to the library and selected') }}>+ Add</button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </Card>

          <Card>
            <CardHeader title="3. Output" />
            <div className="space-y-4 p-4 text-sm">
              <div>
                <div className="mb-2 text-xs text-muted">Formats</div>
                <div className="flex gap-2">{(['1:1', '4:5', '9:16'] as Format[]).map((f) => <Chip key={f} active={formats.includes(f)} onClick={() => toggle(formats, f, setFormats)}>{f}</Chip>)}</div>
              </div>
              <div>
                <div className="mb-2 text-xs text-muted">Languages</div>
                <div className="flex gap-2">
                  <Chip active={langs.includes('en')} onClick={() => toggle(langs, 'en', setLangs)}>English</Chip>
                  <Chip active={langs.includes('ar')} onClick={() => toggle(langs, 'ar', setLangs)}><span className="font-arabic">العربية</span> (RTL)</Chip>
                </div>
              </div>
              <div>
                <div className="mb-2 text-xs text-muted">Number of variants</div>
                <div className="flex gap-2">{([24, 120, 'all'] as const).map((c) => <Chip key={c} active={count === c} onClick={() => setCount(c)}>{c === 'all' ? `All (${combos})` : c}</Chip>)}</div>
              </div>
              <div className="flex flex-col gap-2.5 border-t border-line pt-4">
                <Toggle on={pairwise} onChange={setPairwise} label="Pairwise testing (every combination covered, no waste)" />
                <Toggle on={showPrice} onChange={setShowPrice} label="Show price from catalogue" />
              </div>
            </div>
          </Card>
        </div>

        <Card className="min-h-[600px]">
          {phase === 'setup' && (
            <div>
              <CardHeader title="Preview" sub="How the first creatives will look with the brand kit" />
              <div className="grid grid-cols-2 gap-4 p-6 md:grid-cols-3">
                <CreativeTile brand={brand} productIdx={products[0]} headlineIdx={heads[0]} format="4:5" showPrice={showPrice} />
                <CreativeTile brand={brand} productIdx={products[0]} headlineIdx={heads[1] ?? heads[0]} format="4:5" lang="ar" variant={1} showPrice={showPrice} />
                <CreativeTile brand={brand} productIdx={products[0]} headlineIdx={heads[0]} format="4:5" variant={2} showPrice={showPrice} />
              </div>
              <div className="mx-6 mb-6 grid gap-3 rounded-xl border border-line bg-surface-2 p-4 text-xs text-muted sm:grid-cols-3">
                <div className="flex gap-2"><ShieldCheck size={15} className="shrink-0 text-success" /> Brand kit loaded: colours, fonts, logo rules</div>
                <div className="flex gap-2"><ShoppingBag size={15} className="shrink-0 text-success" /> Prices pulled live from the shop</div>
                <div className="flex gap-2"><Languages size={15} className="shrink-0 text-success" /> Arabic layouts flip right-to-left</div>
              </div>
            </div>
          )}

          {phase === 'generating' && (
            <div className="flex h-full min-h-[600px] flex-col items-center justify-center gap-6 p-10">
                            <div className="text-center">
                <div className="text-lg font-medium">Rendering {output} creatives…</div>
                <div className="mt-1 text-sm text-muted">{progress < 30 ? 'Loading brand kit and product packshots' : progress < 65 ? `Rendering ${output} creatives in ${formats.length} formats` : progress < 90 ? 'Brand QA: checking logo, colours, copy length, claims' : 'Building contact sheet'}</div>
              </div>
              <div className="w-full max-w-md"><Progress value={progress} /></div>
              <div className="grid w-full max-w-2xl grid-cols-6 gap-2">
                {Array.from({ length: 12 }).map((_, i) => <div key={i} className="aspect-[4/5] rounded-md bg-surface-3 transition-opacity duration-300" style={{ opacity: progress / 100 > i / 12 ? 1 : 0.3 }} />)}
              </div>
            </div>
          )}

          {phase === 'done' && (
            <div>
              <CardHeader
                title={<span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-success" /> {output} creatives ready</span>}
                sub={`Showing first ${creatives.length}. ${creatives.filter((c) => c.qa === 'review').length} flagged by Brand QA.`}
                right={<Tabs value={filter} onChange={setFilter} tabs={[{ id: 'all', label: 'All' }, { id: 'pass', label: 'Passed' }, { id: 'review', label: 'Check' }]} />}
              />
              <div ref={grid} className="grid grid-cols-2 items-start gap-4 p-5 md:grid-cols-3 2xl:grid-cols-4">
                {shown.map((c, i) => (
                  <motion.div key={i + filter} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.04 }} className="group">
                    <div data-export><CreativeTile brand={brand} productIdx={c.p} headlineIdx={c.h} format={c.f} lang={c.l} variant={c.v} showPrice={showPrice} /></div>
                    <div className="mt-2 flex items-center gap-1.5 text-[11px]">
                      <span className="rounded bg-surface-3 px-1.5 py-0.5 text-[10px] text-muted">{c.f}</span>
                      <span className="rounded bg-surface-3 px-1.5 py-0.5 text-[10px] text-muted">{c.l.toUpperCase()}</span>
                      {c.qa === 'pass' ? <><CheckCircle2 size={12} className="text-success" /><span className="text-muted">QA passed</span></> : <><AlertTriangle size={12} className="text-warning" /><span className="text-warning">{c.reason}</span></>}
                      <button className="ml-auto text-faint opacity-0 transition group-hover:opacity-100 cursor-pointer" onClick={() => toast('Re-rendering with fix applied')}><RefreshCw size={12} /></button>
                    </div>
                  </motion.div>
                ))}
              </div>
              <div className="sticky bottom-0 flex flex-wrap items-center gap-2 border-t border-line bg-surface/95 p-4 backdrop-blur">
                <Button variant="primary" disabled={sent} onClick={() => {
                  addBatch({ client: brandId, count: output, kind: 'Statics', formats, langs: langs.map((l) => l.toUpperCase()), from: 'Creative Engine', createdBy: me!.name })
                  setSent(true)
                  if (can('launch')) { toast('Batch sent to Launch Center'); navigate('/launch') } else toast('Batch sent to the media buyer in Launch Center')
                }}><Check size={15} /> {sent ? 'Sent to Launch Center' : 'Approve & send to Launch'}</Button>
                <Button onClick={downloadZip} disabled={exporting !== null}><Download size={15} /> {exporting !== null ? `Rendering ${exporting}/${shown.length}…` : `Download ${shown.length} PNGs`}</Button>
                <Button onClick={() => { const d = connFor(brand.id).drive; toast(d.status === 'connected' ? `Saved to Drive: ${d.folder} / Creatives / ${new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}` : `Connect ${brand.name}'s Drive first (Clients, Accounts)`) }}><FolderUp size={15} /> Deliver to Drive</Button>
                <Button variant="ghost" disabled={shared} onClick={() => { addPortalItem({ client: brand.id, kind: 'batch', title: `${output} statics · ${formats.join(', ')} · ${langs.map((l) => l.toUpperCase()).join(' + ')}`, status: 'waiting' }); setShared(true); toast(`Shared in ${brand.name}'s portal for approval`) }}><Image size={15} /> {shared ? 'Shared with client' : 'Share with client'}</Button>
              </div>
            </div>
          )}
        </Card>
      </div>
      <Modal open={addOpen} onClose={() => setAddOpen(false)} title={`Add product to ${brand.name}`} footer={<><Button variant="ghost" onClick={() => setAddOpen(false)}>Cancel</Button><Button variant="primary" onClick={addProduct}>Add product</Button></>}>
        <div className="space-y-3">
          <Field label="Product name"><input className={inputCls} value={np.name} onChange={(e) => setNp({ ...np, name: e.target.value })} placeholder="e.g. Royal Oud Gift Set" /></Field>
          <Field label="Price (AED)"><input className={inputCls} type="number" value={np.price} onChange={(e) => setNp({ ...np, price: e.target.value })} placeholder="390" /></Field>
          <Field label="Product photo" hint="A PNG with a transparent background looks best">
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

function CreativeThumb({ brand, i }: { brand: ReturnType<typeof brandById>; i: number }) {
  const p = brand.products[i]
  return <ProductShape shape={p.shape} photo={p.photo} color={brand.colors.fg} accent={brand.colors.accent} />
}
