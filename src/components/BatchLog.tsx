import { useMemo, useState } from 'react'
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis } from 'recharts'
import { ArrowRight, ExternalLink, FlaskConical, Layers, Link2, Repeat, Search, Trophy, X } from 'lucide-react'
import { allBrands, brandById } from '../data/mock'
import { adMetrics, mergeDays, sumDays } from '../data/campaigns'
import { batchResult, clientAds, seedBatchesFor, statusOf, techniques, type Batch, type BatchStatus, type Technique } from '../data/batches'
import { useApp } from './AppState'
import { Avatar, Badge, Button, Card, Chip, cx } from './ui'
import { CreativeTile } from './CreativeTile'
import { ToolIcon } from './ToolIcon'

const tone: Record<BatchStatus, 'success' | 'accent' | 'neutral' | 'warning'> = { Winner: 'success', Live: 'accent', Testing: 'neutral', 'In production': 'neutral', Stopped: 'warning' }
const weekOf = (ts: number) => Math.floor((Date.now() - ts) / (7 * 86400000))
const k = (n: number) => (n >= 1000 ? `${(n / 1000).toFixed(n >= 100000 ? 0 : 1)}k` : String(Math.round(n)))

export function BatchLog({ engineBatches, onIterate }: { engineBatches: Batch[]; onIterate: (adIds: string[]) => void }) {
  const { brandId, campaigns, users, toast } = useApp()
  const b = brandById(brandId)
  const [tech, setTech] = useState<Technique | 'All'>('All')
  const [st, setSt] = useState<BatchStatus | 'All'>('All')
  const [q, setQ] = useState('')
  const [open, setOpen] = useState<string | null>(null)
  const who = (id: string) => users.find((u) => u.id === id)

  const accountRoas = useMemo(() => sumDays(mergeDays(clientAds(campaigns, b.id).map((x) => x.a), 30)).roas, [campaigns, b.id])
  const batches = useMemo(() => {
    const list = [...engineBatches.filter((x) => x.client === b.id), ...seedBatchesFor(b, campaigns)]
    return list.map((x) => { const res = batchResult(x, campaigns); return { ...x, res, st: statusOf(x, res, accountRoas) } })
  }, [b, campaigns, engineBatches, accountRoas])
  const agencyThisWeek = useMemo(() => allBrands().reduce((s, br) => s + seedBatchesFor(br, campaigns).filter((x) => weekOf(x.ts) === 0).length, 0) + engineBatches.filter((x) => weekOf(x.ts) === 0).length, [campaigns, engineBatches])

  const thisWeek = batches.filter((x) => weekOf(x.ts) === 0)
  const last30 = batches.filter((x) => weekOf(x.ts) < 5 && x.res.ads.length)
  const winners = batches.filter((x) => x.st === 'Winner')
  const weeks = [4, 3, 2, 1, 0].map((w) => ({ week: w === 0 ? 'This week' : w === 1 ? 'Last week' : `${w} weeks ago`, batches: batches.filter((x) => weekOf(x.ts) === w).length, creatives: batches.filter((x) => weekOf(x.ts) === w).reduce((s, x) => s + x.count, 0) }))
  const shown = batches.filter((x) => (tech === 'All' || x.technique === tech) && (st === 'All' || x.st === st) && (!q || (x.title + x.why + x.code).toLowerCase().includes(q.toLowerCase())))

  // Trace: best ads of the last 30 days and the batch they came from
  const trace = useMemo(() => clientAds(campaigns, b.id)
    .map((x) => ({ ...x, m: adMetrics(x.a, 30), batch: batches.find((bt) => bt.adIds.includes(x.a.id)) }))
    .filter((x) => x.batch && x.m.spend > 300)
    .sort((x, y) => y.m.revenue - x.m.revenue).slice(0, 5), [campaigns, b.id, batches])

  const cur = batches.find((x) => x.id === open)

  return (
    <div className="space-y-8">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ['Batches this week', String(thisWeek.length), `${agencyThisWeek} across all clients`],
          ['Creatives this week', thisWeek.reduce((s, x) => s + x.count, 0).toLocaleString(), 'Target: 100+ per client'],
          ['Winning batches, 30 days', String(winners.length), `${last30.length ? Math.round((winners.length / last30.length) * 100) : 0}% of launched batches`],
          ['Return of winning batches', winners.length ? `${(winners.reduce((s, x) => s + x.res.revenue, 0) / Math.max(1, winners.reduce((s, x) => s + x.res.spend, 0))).toFixed(1)}x` : '–', `Account average ${accountRoas.toFixed(1)}x`],
        ].map(([l, v, s]) => (
          <Card key={l} className="p-6"><div className="text-[13px] text-muted">{l}</div><div className="tnum mt-2 text-[28px] font-semibold tracking-tight">{v}</div><div className="mt-1 text-[12px] text-faint">{s}</div></Card>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-[1fr_1.4fr]">
        <Card className="p-6">
          <div className="font-semibold">Volume per week</div>
          <div className="text-[13px] text-muted">Batches shipped for {b.name}. More batches means more chances to find a winner.</div>
          <div className="mt-5 h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeks} margin={{ left: 0, right: 0, top: 18, bottom: 0 }}>
                <XAxis dataKey="week" tick={{ fontSize: 11, fill: 'var(--faint)' }} axisLine={false} tickLine={false} />
                <Tooltip cursor={{ fill: 'var(--surface-2)' }} contentStyle={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, fontSize: 12 }} formatter={(v, n) => [v, n === 'batches' ? 'Batches' : 'Creatives']} />
                <Bar dataKey="batches" fill="var(--accent)" radius={[8, 8, 0, 0]} isAnimationActive={false} label={{ position: 'top', fontSize: 11, fill: 'var(--muted)' }} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card>
          <div className="border-b border-line px-6 py-5"><div className="flex items-center gap-2 font-semibold"><Trophy size={16} className="text-muted" /> Where the best ads came from</div><div className="text-[13px] text-muted">Top ads of the last 30 days, traced back to their batch.</div></div>
          <div className="divide-y divide-line">
            {trace.map((x) => (
              <button key={x.a.id} onClick={() => setOpen(x.batch!.id)} className="flex w-full items-center gap-4 px-6 py-3 text-left hover:bg-surface-2/60 cursor-pointer">
                <div className="w-9 shrink-0"><CreativeTile brand={b} productIdx={x.a.creative.productIdx} headlineIdx={x.a.creative.headlineIdx} format="4:5" lang={x.a.creative.lang} variant={x.a.creative.variant} /></div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5 truncate font-mono text-[11px] text-muted"><ToolIcon name={x.platform.toLowerCase()} size={11} />{x.a.name}</div>
                  <div className="mt-0.5 truncate text-[13px]"><span className="font-medium">{x.batch!.code}</span> · {x.batch!.title}</div>
                </div>
                <div className="text-right"><div className="tnum text-sm font-semibold">{x.m.roas.toFixed(1)}x</div><div className="tnum text-[11px] text-faint">AED {k(x.m.revenue)}</div></div>
                <ArrowRight size={14} className="text-faint" />
              </button>
            ))}
          </div>
        </Card>
      </div>

      <Card>
        <div className="flex flex-wrap items-center gap-3 border-b border-line px-6 py-4">
          <div className="font-semibold">All batches</div><span className="text-[13px] text-faint">{shown.length}</span>
          <div className="ml-auto flex h-9 items-center gap-2 rounded-full border border-line bg-surface-2 px-3.5"><Search size={13} className="text-faint" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search batches or why" className="w-48 bg-transparent text-[13px] outline-none placeholder:text-faint" /></div>
        </div>
        <div className="flex flex-wrap gap-2 border-b border-line px-6 py-3">
          {(['All', ...techniques] as const).map((t) => <Chip key={t} active={tech === t} onClick={() => setTech(t)}>{t}</Chip>)}
          <span className="mx-1 w-px bg-line" />
          {(['All', 'Winner', 'Live', 'Testing', 'Stopped'] as const).map((t) => <Chip key={t} active={st === t} onClick={() => setSt(t)}>{t === 'All' ? 'Any status' : t}</Chip>)}
        </div>
        <div className="hidden grid-cols-[90px_1fr_150px_80px_110px_90px_90px] gap-4 px-6 py-3 text-[11px] font-medium text-faint lg:grid"><span>Batch</span><span>What and why</span><span>Research</span><span>Creatives</span><span>Status</span><span className="text-right">Spend</span><span className="text-right">Return</span></div>
        <div className="divide-y divide-line">
          {shown.slice(0, 40).map((x) => {
            const o = who(x.owner)
            return (
              <button key={x.id} onClick={() => setOpen(x.id)} className="grid w-full grid-cols-[1fr_auto] items-center gap-4 px-6 py-4 text-left hover:bg-surface-2/60 cursor-pointer lg:grid-cols-[90px_1fr_150px_80px_110px_90px_90px]">
                <div className="hidden lg:block"><div className="font-mono text-[12px] font-medium">{x.code}</div><div className="text-[11px] text-faint">{x.date}</div></div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2"><span className="truncate text-[14px] font-medium">{x.title}</span>{x.fromEngine && <Badge tone="accent">From engine</Badge>}</div>
                  <div className="mt-0.5 flex items-center gap-2 text-[12px] text-muted">{o && <Avatar name={o.name} size={16} />}<span className="truncate">{x.why}</span></div>
                </div>
                <div className="hidden text-[12px] text-muted lg:block">{x.technique}</div>
                <div className="tnum hidden text-[13px] lg:block">{x.count}</div>
                <div><Badge tone={tone[x.st]}>{x.st}</Badge></div>
                <div className="tnum hidden text-right text-[13px] text-muted lg:block">{x.res.spend ? `AED ${k(x.res.spend)}` : '–'}</div>
                <div className={cx('tnum hidden text-right text-[13px] font-medium lg:block', x.st === 'Winner' && 'text-success')}>{x.res.spend ? `${x.res.roas.toFixed(1)}x` : '–'}</div>
              </button>
            )
          })}
        </div>
      </Card>

      {cur && (
        <div className="fade-in fixed inset-0 z-[80] flex justify-end bg-black/40" onClick={() => setOpen(null)}>
          <div className="slide-in h-full w-full max-w-[640px] overflow-y-auto bg-surface shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="sticky top-0 z-10 flex items-start gap-3 border-b border-line bg-surface/95 px-7 py-5 backdrop-blur">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 text-[12px] text-faint"><span className="font-mono font-medium text-fg">{cur.code}</span> · {cur.date} · {cur.count} creatives</div>
                <div className="mt-1 text-xl font-semibold tracking-tight">{cur.title}</div>
              </div>
              <Badge tone={tone[cur.st]}>{cur.st}</Badge>
              <button onClick={() => setOpen(null)} className="rounded-full p-1.5 text-muted hover:bg-surface-2 cursor-pointer"><X size={16} /></button>
            </div>
            <div className="space-y-7 px-7 py-6">
              <div>
                <div className="text-[12px] font-medium text-faint">Why we made this batch</div>
                <div className="mt-2 rounded-2xl border-l-[3px] border-accent bg-surface-2 px-5 py-4 text-[14px] leading-relaxed">{cur.why}</div>
                {who(cur.owner) && <div className="mt-2.5 flex items-center gap-2 text-[12px] text-muted"><Avatar name={who(cur.owner)!.name} size={20} /> Written by {who(cur.owner)!.name}</div>}
              </div>
              <div>
                <div className="flex items-center gap-2 text-[12px] font-medium text-faint"><FlaskConical size={13} /> Research: {cur.technique}</div>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  {cur.examples.map((e) => <div key={e.source + e.hook} className="rounded-2xl border border-line px-4 py-3"><div className="text-[11px] text-faint">{e.source}</div><div className="mt-0.5 text-[13.5px] font-medium">"{e.hook}"</div><div className="mt-0.5 text-[12px] text-muted">{e.note}</div></div>)}
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between"><div className="flex items-center gap-2 text-[12px] font-medium text-faint"><Layers size={13} /> The creatives</div><button onClick={() => toast(`Opened ${cur.code} in Google Drive (demo)`)} className="flex items-center gap-1 text-[12px] font-medium text-accent cursor-pointer"><ToolIcon name="drive" size={12} /> Open all {cur.count} in Drive <ExternalLink size={11} /></button></div>
                <div className="mt-3 grid grid-cols-4 gap-2.5">
                  {Array.from({ length: 8 }).map((_, i) => { const n = cur.code.charCodeAt(cur.code.length - 1) + i; return <CreativeTile key={i} brand={b} productIdx={n % b.products.length} headlineIdx={(n + 1) % b.headlines.length} format="4:5" lang={i % 3 === 2 ? 'ar' : 'en'} variant={n} /> })}
                </div>
              </div>
              <div>
                <div className="text-[12px] font-medium text-faint">Results, last 30 days</div>
                {cur.res.ads.length ? (
                  <>
                    <div className="mt-2 grid grid-cols-4 gap-2">
                      {[['Spend', `AED ${k(cur.res.spend)}`], ['Sales', `AED ${k(cur.res.revenue)}`], ['Return', `${cur.res.roas.toFixed(1)}x`], ['CTR', `${cur.res.ctr.toFixed(1)}%`]].map(([l, v]) => <div key={l} className="rounded-2xl bg-surface-2 px-3 py-2.5"><div className="text-[11px] text-faint">{l}</div><div className="tnum text-[15px] font-semibold">{v}</div></div>)}
                    </div>
                    <div className="mt-3 space-y-1.5">
                      {cur.res.ads.map((x) => { const m = adMetrics(x.a, 30); return <div key={x.a.id} className="flex items-center gap-2 rounded-xl border border-line px-3 py-2 text-[12px]"><ToolIcon name={x.platform.toLowerCase()} size={12} /><span className="min-w-0 flex-1 truncate font-mono text-muted">{x.a.name}</span><span className="hidden truncate text-faint sm:inline">{x.campaign}</span><span className="tnum font-medium">{m.roas.toFixed(1)}x</span></div> })}
                    </div>
                  </>
                ) : <div className="mt-2 rounded-2xl bg-surface-2 px-4 py-3 text-[13px] text-muted">{cur.st === 'Stopped' ? 'Tested and stopped: no ad beat the account average. Kept here so nobody repeats it.' : 'Not enough spend yet. Results show here once the ads have run a few days.'}</div>}
              </div>
              <div className="flex flex-wrap gap-2 border-t border-line pt-5">
                <Button variant="primary" onClick={() => { onIterate(cur.res.ads.filter((x) => x.a.kind === 'Static').map((x) => x.a.id)); setOpen(null) }}><Repeat size={14} /> Iterate on this batch</Button>
                <Button variant="ghost" onClick={() => toast('Batch link copied')}><Link2 size={14} /> Copy link</Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
