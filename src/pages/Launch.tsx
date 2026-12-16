import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { Check, CheckCircle2, Circle, ExternalLink, Loader2, Lock, Rocket, Tag, TriangleAlert, Users, Wallet } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { campaignFromLaunch } from '../data/campaigns'
import { accountChecks } from '../components/ClientConnectionsPanel'
import { brandById } from '../data/mock'
import { useApp } from '../components/AppState'
import { Badge, Button, Card, CardHeader, Chip, PageHeader, Toggle, cx } from '../components/ui'
import { CreativeTile, type Format } from '../components/CreativeTile'

const baseChecks = [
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
  const { brandId, toast, addHours, batches, updateBatch, myClients, setBrandId, connFor, launchCampaign, me, can } = useApp()
  const navigate = useNavigate()
  const [batchId, setBatchId] = useState<string | null>(null)
  const ready = batches.filter((b) => b.status === 'ready' && myClients.some((c) => c.id === b.client))
  const brand = brandById(brandId)
  const [step, setStep] = useState(0)
  const conn = connFor(brandId)
  const linked = conn.ads.filter((a) => a.status !== 'not_connected')
  const [platforms, setPlatforms] = useState<string[]>([])
  const [paused, setPaused] = useState(true)
  const [budget, setBudget] = useState(2500)
  const [checked, setChecked] = useState(0)
  const [launched, setLaunched] = useState(false)
  const [selected, setSelected] = useState<number[]>([0, 1, 2, 3, 4, 5])
  const batch = batches.find((b) => b.id === batchId)
  const adCount = batch ? batch.count : selected.length

  useEffect(() => { setStep(0); setLaunched(false); setChecked(0); setPlatforms(linked.filter((a) => a.platform !== 'Google').slice(0, 2).map((a) => a.platform)) }, [brandId]) // eslint-disable-line react-hooks/exhaustive-deps

  const targets = linked.filter((a) => platforms.includes(a.platform))
  const checks = [
    ...targets.flatMap((a) => accountChecks(a, brand.name).map((c) => ({ label: `${a.platform}: ${c.label}`, ok: c.ok }))),
    ...baseChecks.map((label) => ({ label, ok: true })),
  ]
  const blocked = checks.filter((c) => !c.ok)

  useEffect(() => {
    if (step !== 2) return
    setChecked(0)
    let i = 0
    const id = setInterval(() => { i++; setChecked(i); if (i >= checks.length) clearInterval(id) }, 160)
    return () => clearInterval(id)
  }, [step, checks.length])

  const code = brand.initials
  const campaignName = `${code}_${platforms[0]?.toUpperCase() ?? 'META'}_PROS_Conv_${new Date().getFullYear()}12_RoyalLaunch`
  const steps = ['Creatives', 'Campaign setup', 'Pre-flight check', 'Launch']
  const formats: Format[] = ['4:5', '9:16', '1:1']

  return (
    <div>
      <PageHeader
        title="Launch Center"
        sub="Approved creatives go into the client's own ad account, with your naming, audience and budget rules. Every launch first checks it is the right account."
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
          <CardHeader title="Approved creatives" sub={`${selected.length} selected from Creative Engine and Video Studio`} right={<Button variant="primary" onClick={() => { setBatchId(null); setStep(1) }}>Continue</Button>} />
          <div className="grid grid-cols-3 gap-6 p-5 md:grid-cols-4 xl:grid-cols-8">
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
        <div className="grid gap-6 xl:grid-cols-3">
          <Card className="xl:col-span-2">
            <CardHeader title="Campaign setup" sub="Pre-filled by Launch Agent from the brief and your playbook" right={<Button variant="primary" disabled={!targets.length} onClick={() => setStep(2)}>Run pre-flight</Button>} />
            <div className="space-y-5 p-5">
              <div>
                <div className="mb-2 text-xs text-muted">Platforms (only {brand.name}'s own linked accounts)</div>
                <div className="flex flex-wrap gap-2">
                  {(['Meta', 'TikTok', 'Snapchat'] as const).map((p) => {
                    const a = linked.find((x) => x.platform === p)
                    return a
                      ? <Chip key={p} active={platforms.includes(p)} onClick={() => setPlatforms((x) => (x.includes(p) ? x.filter((y) => y !== p) : [...x, p]))}>{p}</Chip>
                      : <span key={p} className="rounded-full border border-dashed border-line px-3 py-1 text-xs text-faint">{p} · not linked</span>
                  })}
                </div>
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
          <div className="space-y-6">
          <Card>
            <CardHeader title="Destination" sub="Ads can only go to these accounts" icon={<Lock size={14} />} right={<Link to={`/clients/${brand.id}`} className="text-[11px] text-muted hover:text-fg">Manage</Link>} />
            <div className="divide-y divide-line">
              {targets.length === 0 && <div className="px-5 py-4 text-[13px] text-muted">Pick at least one platform.</div>}
              {targets.map((a) => (
                <div key={a.platform} className="px-5 py-3 text-[13px]">
                  <div className="flex items-center justify-between gap-2"><span className="font-medium">{a.platform}</span>{a.status === 'verified' ? <Badge tone="success">Verified</Badge> : <Badge tone="warning">Needs attention</Badge>}</div>
                  <div className="mt-0.5 text-muted">{a.accountName}</div>
                  <div className="font-mono text-[11px] text-faint">{a.accountId} · {a.currency}</div>
                </div>
              ))}
            </div>
          </Card>
          <Card className="p-5">
            <div className="text-sm font-medium">Summary</div>
            <div className="mt-6 space-y-3 text-sm">
              {[['Client', brand.name], ['Creatives', `${adCount} ads`], ['Platforms', platforms.join(', ') || '-'], ['Objective', 'Purchases'], ['Daily budget', `AED ${budget.toLocaleString()}`], ['Est. monthly', `AED ${(budget * 30).toLocaleString()}`], ['UTMs', 'utm_source={platform}&utm_campaign={name}']].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4"><span className="text-muted">{k}</span><span className="text-right">{v}</span></div>
              ))}
            </div>
          </Card>
          </div>
        </div>
      )}

      {step === 2 && (
        <Card className="mx-auto max-w-2xl">
          <CardHeader title="Pre-flight check" sub="First the client's account, then the ads. Nothing goes live until everything is green." right={checked >= checks.length && blocked.length === 0 && <Button variant="primary" onClick={() => setStep(3)}><Rocket size={15} /> Ready to launch</Button>} />
          <div className="space-y-0.5 p-4">
            {checks.map((c, i) => (
              <div key={c.label} className="flex items-center gap-3 rounded-lg px-3 py-1.5 text-[13px]">
                {i < checked ? (c.ok ? <CheckCircle2 size={16} className="text-success" /> : <TriangleAlert size={16} className="text-warning" />) : i === checked ? <Loader2 size={16} className="animate-spin text-accent" /> : <Circle size={16} className="text-faint" />}
                <span className={i < checked ? (c.ok ? '' : 'text-warning') : 'text-muted'}>{c.label}</span>
              </div>
            ))}
          </div>
          {checked >= checks.length && blocked.length > 0 && (
            <div className="mx-4 mb-4 rounded-lg border border-warning/30 bg-warning/10 px-4 py-3 text-[13px] text-warning">
              Launch blocked: {blocked.map((b) => b.label).join(', ')}. The account manager gets a task to ask the client. You can also launch without that platform.
              <div className="mt-2"><Button size="sm" onClick={() => { setPlatforms(platforms.filter((p) => !blocked.some((b) => b.label.startsWith(p + ':')))); setStep(1) }}>Remove that platform</Button></div>
            </div>
          )}
        </Card>
      )}

      {step === 3 && (
        <Card className="mx-auto max-w-2xl p-10 text-center">
          {!launched ? (
            <>
              <div className="bg-primary mx-auto flex h-16 w-16 items-center justify-center rounded-2xl"><Rocket className="text-primary-fg" /></div>
              <div className="mt-5 text-lg font-medium">Launch {adCount} ads for {brand.name}?</div>
              <div className="mt-1 text-sm text-muted">Into {targets.map((a) => `${a.platform} ${a.accountId}`).join(' and ')} · AED {budget.toLocaleString()} / day</div>
              <div className="mx-auto mt-5 flex w-fit flex-col items-start gap-1 rounded-lg border border-line bg-surface-2 px-4 py-3 text-left">
                <Toggle on={paused} onChange={setPaused} label="Create as paused, I'll switch it on in Ads Manager" />
              </div>
              <Button variant="primary" className="mt-6" onClick={() => { setLaunched(true); addHours(2.5); if (batchId) updateBatch(batchId, { status: 'launched' }); const kind = batches.find((b) => b.id === batchId)?.kind ?? 'Statics'; targets.forEach((a) => { const c = campaignFromLaunch(brand, a.platform as 'Meta' | 'TikTok' | 'Snapchat', adCount, Math.round(budget / targets.length), me!.name, kind); if (paused) c.status = 'Paused'; launchCampaign(c) }); toast(paused ? 'Campaign created as paused (demo)' : 'Campaign live (demo, no real ads launched)') }}><Rocket size={15} /> {paused ? 'Create campaign' : 'Launch campaign'}</Button>
            </>
          ) : (
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
              <motion.div initial={{ y: 0 }} animate={{ y: -20 }} transition={{ duration: 0.6 }} className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success/15"><CheckCircle2 size={34} className="text-success" /></motion.div>
              <div className="text-lg font-medium">{paused ? 'Campaign created, paused' : 'Campaign is live'}</div>
              <div className="mt-1 font-mono text-xs text-muted">{campaignName}</div>
              <div className="mt-5 space-y-2 text-left">
                {targets.map((a, i) => (
                  <div key={a.platform} className="flex items-center gap-3 rounded-lg border border-line px-4 py-2.5 text-[13px]">
                    <CheckCircle2 size={15} className="text-success" />
                    <div className="flex-1">{a.platform} · {a.accountName}<div className="font-mono text-[11px] text-faint">{a.accountId} · campaign id 2385{(7710 + i * 391).toString()}0045</div></div>
                    {can('optimize') && <Button size="sm" variant="ghost" onClick={() => navigate('/optimize')}><ExternalLink size={12} /> View in Media Buying</Button>}
                  </div>
                ))}
              </div>
              <div className="mt-6 grid grid-cols-3 gap-3 text-sm">
                <div className="rounded-lg bg-surface-2 p-3"><div className="text-faint text-xs">Ads</div><div className="font-medium">{adCount * targets.length}</div></div>
                <div className="rounded-lg bg-surface-2 p-3"><div className="text-faint text-xs">Time to launch</div><div className="font-medium">3 min</div></div>
                <div className="rounded-lg bg-surface-2 p-3"><div className="text-faint text-xs">Errors</div><div className="font-medium text-success">0</div></div>
              </div>
              <Button className="mt-6" onClick={() => { setStep(0); setLaunched(false) }}>Set up another campaign</Button>
            </motion.div>
          )}
        </Card>
      )}
    </div>
  )
}
