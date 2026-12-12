import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { Check, CheckCircle2, Circle, Loader2, Rocket, Tag, Users, Wallet } from 'lucide-react'
import { brandById } from '../data/mock'
import { useApp } from '../components/AppState'
import { Badge, Button, Card, CardHeader, Chip, PageHeader, TimeSaved, cx } from '../components/ui'
import { CreativeTile, type Format } from '../components/CreativeTile'

const checks = [
  'Pixel / Conversions API firing on purchase',
  'All landing page links return 200',
  'UTM parameters on every ad',
  'Primary text within platform limits',
  'Correct format per placement (9:16 for Stories/Reels)',
  'Arabic ads target Arabic-language users',
  'Budget within client monthly cap',
  'Naming convention matches VIKST standard',
]

const audiences = [
  { name: 'Broad UAE 24–44', size: '3.1M', split: 50 },
  { name: 'Lookalike 1% purchasers', size: '82k', split: 30 },
  { name: 'Retargeting 30d visitors', size: '41k', split: 20 },
]

export default function Launch() {
  const { brandId, toast, addHours, batches, updateBatch, myClients, setBrandId } = useApp()
  const [batchId, setBatchId] = useState<string | null>(null)
  const ready = batches.filter((b) => b.status === 'ready' && myClients.some((c) => c.id === b.client))
  const brand = brandById(brandId)
  const [step, setStep] = useState(0)
  const [platforms, setPlatforms] = useState(['Meta', 'TikTok'])
  const [budget, setBudget] = useState(2500)
  const [checked, setChecked] = useState(0)
  const [launched, setLaunched] = useState(false)
  const [selected, setSelected] = useState<number[]>([0, 1, 2, 3, 4, 5])

  useEffect(() => { setStep(0); setLaunched(false); setChecked(0) }, [brandId])

  useEffect(() => {
    if (step !== 2) return
    setChecked(0)
    let i = 0
    const id = setInterval(() => { i++; setChecked(i); if (i >= checks.length) clearInterval(id) }, 350)
    return () => clearInterval(id)
  }, [step])

  const code = brand.initials
  const campaignName = `${code}_${platforms[0]?.toUpperCase() ?? 'META'}_PROS_Conv_${new Date().getFullYear()}12_RoyalLaunch`
  const steps = ['Creatives', 'Campaign setup', 'Pre-flight check', 'Launch']
  const formats: Format[] = ['4:5', '9:16', '1:1']

  return (
    <div>
      <PageHeader
        eyebrow="Ad launching"
        title="Launch Center"
        sub="Approved creatives go straight into a campaign that follows your naming, audience and budget rules. A pre-flight check catches mistakes before money is spent."
        right={<TimeSaved manual="2.5 h" ai="3 min" />}
      />

      <div className="mb-4 flex flex-wrap gap-2">
        {steps.map((s, i) => (
          <button key={s} onClick={() => !launched && setStep(i)} className={cx('flex items-center gap-2 rounded-lg border px-3 py-2 text-xs cursor-pointer', step === i ? 'border-accent bg-accent/10 text-accent' : i < step ? 'border-line text-fg' : 'border-line text-faint')}>
            {i < step ? <CheckCircle2 size={14} className="text-success" /> : <span className="flex h-4 w-4 items-center justify-center rounded-full border border-current text-[9px]">{i + 1}</span>}
            {s}
          </button>
        ))}
      </div>

      {step === 0 && (
        <Card className="mb-4">
          <CardHeader title={`Incoming batches (${ready.length})`} sub="Approved in Creative Engine or Video Studio, waiting to be launched" />
          {ready.length === 0 ? <div className="px-5 py-6 text-[13px] text-muted">No new batches. Approve creatives in the Creative Engine and they land here automatically.</div> : (
            <div className="divide-y divide-line">
              {ready.map((b) => {
                const c = myClients.find((x) => x.id === b.client)
                return (
                  <div key={b.id} className={cx('flex items-center gap-3 px-5 py-3 text-[13px]', batchId === b.id && 'bg-surface-2')}>
                    <Rocket size={14} className="text-faint" />
                    <div className="flex-1"><b className="font-medium">{b.count} {b.kind.toLowerCase()}</b> for {c?.name}<div className="text-[11px] text-faint">{b.from} · {b.formats.join(', ')} · {b.langs.join(' + ')} · by {b.createdBy}</div></div>
                    <Button size="sm" variant={batchId === b.id ? 'primary' : 'secondary'} onClick={() => { setBatchId(b.id); setBrandId(b.client); setStep(1) }}>Use this batch</Button>
                  </div>
                )
              })}
            </div>
          )}
        </Card>
      )}
      {step === 0 && (
        <Card>
          <CardHeader title="Approved creatives" sub={`${selected.length} selected from Creative Engine and Video Studio`} right={<Button variant="primary" onClick={() => setStep(1)}>Continue</Button>} />
          <div className="grid grid-cols-3 gap-4 p-5 md:grid-cols-4 xl:grid-cols-8">
            {Array.from({ length: 8 }).map((_, i) => (
              <button key={i} onClick={() => setSelected((s) => (s.includes(i) ? s.filter((x) => x !== i) : [...s, i]))} className={cx('relative rounded-lg p-0.5 transition cursor-pointer', selected.includes(i) ? 'ring-2 ring-accent' : 'opacity-50')}>
                <CreativeTile brand={brand} productIdx={i % 3} headlineIdx={i % 3} format={formats[i % 3]} variant={i} lang={i % 4 === 3 ? 'ar' : 'en'} />
                {selected.includes(i) && <span className="absolute right-2 top-2 rounded-full bg-accent p-0.5 text-accent-fg"><Check size={11} /></span>}
              </button>
            ))}
          </div>
        </Card>
      )}

      {step === 1 && (
        <div className="grid gap-4 xl:grid-cols-3">
          <Card className="xl:col-span-2">
            <CardHeader title="Campaign setup" sub="Pre-filled by Launch Agent from the brief and your playbook" right={<Button variant="primary" onClick={() => setStep(2)}>Run pre-flight</Button>} />
            <div className="space-y-5 p-5">
              <div>
                <div className="mb-2 text-xs text-muted">Platforms</div>
                <div className="flex gap-2">{['Meta', 'TikTok', 'Snapchat'].map((p) => <Chip key={p} active={platforms.includes(p)} onClick={() => setPlatforms((x) => (x.includes(p) ? x.filter((y) => y !== p) : [...x, p]))}>{p}</Chip>)}</div>
              </div>
              <div>
                <div className="mb-2 flex items-center gap-1.5 text-xs text-muted"><Tag size={12} /> Auto naming</div>
                <div className="rounded-lg border border-line bg-surface-2 px-3 py-2.5 font-mono text-[12px]">{campaignName}</div>
                <div className="mt-1.5 font-mono text-[11px] text-faint">Ad set: {code}_BroadUAE_24-44 · Ad: {code}_Static_RoyalOud_Lasts_4x5_EN</div>
              </div>
              <div>
                <div className="mb-2 flex items-center gap-1.5 text-xs text-muted"><Users size={12} /> Audiences</div>
                <div className="space-y-2">
                  {audiences.map((a) => (
                    <div key={a.name} className="flex items-center gap-3 rounded-lg border border-line px-3 py-2 text-sm">
                      <span className="flex-1">{a.name}</span>
                      <span className="text-xs text-faint">{a.size}</span>
                      <Badge tone="accent">{a.split}%</Badge>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <div className="mb-2 flex items-center gap-1.5 text-xs text-muted"><Wallet size={12} /> Daily budget: <b className="text-fg">AED {budget.toLocaleString()}</b></div>
                <input type="range" min={500} max={10000} step={100} value={budget} onChange={(e) => setBudget(+e.target.value)} className="w-full accent-[var(--accent)]" />
              </div>
            </div>
          </Card>
          <Card className="p-5">
            <div className="text-sm font-semibold">Summary</div>
            <div className="mt-4 space-y-3 text-sm">
              {[['Client', brand.name], ['Creatives', `${selected.length} ads`], ['Platforms', platforms.join(', ')], ['Objective', 'Purchases'], ['Daily budget', `AED ${budget.toLocaleString()}`], ['Est. monthly', `AED ${(budget * 30).toLocaleString()}`], ['UTMs', 'utm_source={platform}&utm_campaign={name}']].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4"><span className="text-muted">{k}</span><span className="text-right">{v}</span></div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {step === 2 && (
        <Card className="mx-auto max-w-2xl">
          <CardHeader title="Pre-flight check" sub="Nothing goes live until everything is green" right={checked >= checks.length && <Button variant="ai" onClick={() => setStep(3)}><Rocket size={15} /> Ready to launch</Button>} />
          <div className="space-y-1 p-4">
            {checks.map((c, i) => (
              <div key={c} className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm">
                {i < checked ? <CheckCircle2 size={17} className="text-success" /> : i === checked ? <Loader2 size={17} className="animate-spin text-accent" /> : <Circle size={17} className="text-faint" />}
                <span className={i < checked ? '' : 'text-muted'}>{c}</span>
              </div>
            ))}
          </div>
        </Card>
      )}

      {step === 3 && (
        <Card className="mx-auto max-w-2xl p-10 text-center">
          {!launched ? (
            <>
              <div className="bg-primary mx-auto flex h-16 w-16 items-center justify-center rounded-2xl"><Rocket className="text-primary-fg" /></div>
              <div className="mt-5 text-lg font-semibold">Launch {selected.length} ads on {platforms.join(' + ')}?</div>
              <div className="mt-1 text-sm text-muted">AED {budget.toLocaleString()} / day · The Optimization Copilot starts watching immediately.</div>
              <Button variant="ai" className="mt-6" onClick={() => { setLaunched(true); addHours(2.5); if (batchId) updateBatch(batchId, { status: 'launched' }); toast('Campaign live (demo, no real ads launched)') }}><Rocket size={15} /> Launch campaign</Button>
            </>
          ) : (
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
              <motion.div initial={{ y: 0 }} animate={{ y: -20 }} transition={{ duration: 0.6 }} className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success/15"><CheckCircle2 size={34} className="text-success" /></motion.div>
              <div className="text-lg font-semibold">Campaign is live</div>
              <div className="mt-1 font-mono text-xs text-muted">{campaignName}</div>
              <div className="mt-6 grid grid-cols-3 gap-3 text-sm">
                <div className="rounded-lg bg-surface-2 p-3"><div className="text-faint text-xs">Ads</div><div className="font-semibold">{selected.length * platforms.length}</div></div>
                <div className="rounded-lg bg-surface-2 p-3"><div className="text-faint text-xs">Time to launch</div><div className="font-semibold">3 min</div></div>
                <div className="rounded-lg bg-surface-2 p-3"><div className="text-faint text-xs">Errors</div><div className="font-semibold text-success">0</div></div>
              </div>
              <Button className="mt-6" onClick={() => { setStep(0); setLaunched(false) }}>Set up another campaign</Button>
            </motion.div>
          )}
        </Card>
      )}
    </div>
  )
}
