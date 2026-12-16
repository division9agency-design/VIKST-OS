import { useMemo, useState } from 'react'
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { Check, ChevronRight, Plus, X } from 'lucide-react'
import { brandById } from '../data/mock'
import { adMetrics, mergeDays, sumDays, type AdRow, type AdSet, type Campaign, type Metrics } from '../data/campaigns'
import { useApp } from '../components/AppState'
import { Badge, BrandMark, Button, Card, CardHeader, Field, Modal, PageHeader, Stat, Tabs, Toggle, cx, inputCls } from '../components/ui'
import { CreativeTile } from '../components/CreativeTile'

type Level = 'campaigns' | 'adsets' | 'ads'
type Period = '7' | '14' | '30'
type Rec = { id: string; tone: 'high' | 'opportunity'; client: string; title: string; why: string; action: string; impact: string; apply: () => void }

const aed = (n: number) => 'AED ' + Math.round(n).toLocaleString('en-US')
const aedK = (n: number) => (n >= 10000 ? `AED ${(n / 1000).toFixed(n >= 100000 ? 0 : 1)}k` : aed(n))
const pct = (a: number, b: number) => (b ? `${a >= b ? '+' : ''}${(((a - b) / b) * 100).toFixed(0)}%` : undefined)

const Head = ({ cols }: { cols: string[] }) => (
  <thead><tr className="border-b border-line text-left text-[12px] text-faint">{cols.map((h, i) => <th key={h + i} className={cx('px-3 py-2.5 font-normal', i > 2 && 'text-right')}>{h}</th>)}</tr></thead>
)

const Nums = ({ m }: { m: Metrics }) => (
  <>
    <td className="tnum px-3 py-2.5 text-right">{aed(m.spend)}</td>
    <td className="tnum px-3 py-2.5 text-right text-muted">{m.impressions.toLocaleString()}</td>
    <td className="tnum px-3 py-2.5 text-right text-muted">{m.ctr.toFixed(2)}%</td>
    <td className="tnum px-3 py-2.5 text-right">{m.purchases}</td>
    <td className="tnum px-3 py-2.5 text-right text-muted">{m.purchases ? aed(m.cpa) : '-'}</td>
    <td className={cx('tnum px-3 py-2.5 text-right', m.roas >= 3 ? 'text-success' : m.roas < 2 && m.spend > 0 ? 'text-danger' : '')}>{m.roas.toFixed(2)}x</td>
    <td className={cx('tnum px-3 py-2.5 text-right', m.freq > 3.5 ? 'text-warning' : 'text-muted')}>{m.freq.toFixed(2)}</td>
  </>
)

const delivery = (st: string, parentOff?: boolean) => parentOff ? <span className="text-faint">Off (parent)</span> : st === 'Paused' ? <span className="text-faint">Off</span> : st === 'Learning' ? <span className="text-accent">Learning</span> : <span className="text-success">Active</span>


function AdSetRow({ s, c, m, onOpen }: { s: AdSet; c: Campaign; m: Metrics; onOpen: () => void }) {
  const { setStatus, setBudget, toast } = useApp()
  const [edit, setEdit] = useState(false)
  const [val, setVal] = useState(String(s.budget))
  return (
    <tr className="border-b border-line last:border-0 hover:bg-surface-2">
      <td className="px-3 py-2.5"><Toggle on={s.status !== 'Paused'} onChange={(v) => { setStatus(s.id, v ? 'Active' : 'Paused'); toast(`Ad set turned ${v ? 'on' : 'off'}`) }} /></td>
      <td className="px-3 py-2.5"><button className="text-left hover:underline cursor-pointer" onClick={onOpen}>{s.name}</button><div className="text-[11px] text-faint">{s.audience} · <span className="font-mono">{c.name}</span></div></td>
      <td className="px-3 py-2.5">{delivery(s.status, c.status === 'Paused')}</td>
      <td className="px-3 py-2.5 text-right">
        {edit ? (
          <form onSubmit={(e) => { e.preventDefault(); setBudget(s.id, Math.max(10, +val || s.budget)); setEdit(false); toast(`Budget set to AED ${val} / day`) }} className="flex justify-end gap-1">
            <input autoFocus value={val} onChange={(e) => setVal(e.target.value)} className="tnum w-20 rounded-md border border-line bg-surface-2 px-2 py-1 text-right text-[12px]" />
            <Button size="sm" variant="primary" type="submit"><Check size={12} /></Button>
          </form>
        ) : <button className="tnum text-muted hover:text-fg hover:underline cursor-pointer" onClick={() => setEdit(true)}>{aed(s.budget)}/d</button>}
      </td>
      <Nums m={m} />
    </tr>
  )
}

export default function Optimize() {
  const { myClients, campaigns, setStatus, setBudget, toast, addHours, rules, setRules } = useApp()
  const [client, setClient] = useState<string>('all')
  const [platform, setPlatform] = useState<'all' | Campaign['platform']>('all')
  const [period, setPeriod] = useState<Period>('7')
  const [level, setLevel] = useState<Level>('campaigns')
  const [focusCampaign, setFocusCampaign] = useState<string | null>(null)
  const [focusSet, setFocusSet] = useState<string | null>(null)
  const [preview, setPreview] = useState<{ ad: AdRow; client: string } | null>(null)
  const [dismissed, setDismissed] = useState<string[]>([])
  const [ruleOpen, setRuleOpen] = useState(false)
  const [rule, setRule] = useState({ metric: 'ROAS', op: '<', value: '2', window: '3 days', action: 'Pause the ad' })
  const n = +period

  const mine = myClients.map((c) => c.id)
  const scope = campaigns.filter((c) => mine.includes(c.client) && (client === 'all' || c.client === client) && (platform === 'all' || c.platform === platform))
  const allAds = scope.flatMap((c) => c.adsets.flatMap((s) => s.ads))
  const cur = sumDays(mergeDays(allAds, n))
  const prev = sumDays(mergeDays(allAds, n * 2).slice(0, n))
  const chart = mergeDays(allAds, n).map((d) => ({ date: d.date, Spend: d.spend, Revenue: d.revenue }))

  const metricsOf = (ads: AdRow[]): Metrics => sumDays(mergeDays(ads, n))

  // Recommendations come from the same numbers you see in the table.
  const recs = useMemo<Rec[]>(() => {
    const out: Rec[] = []
    for (const c of scope) {
      const target = brandById(c.client).roas
      for (const s of c.adsets) for (const a of s.ads) {
        if (a.status !== 'Active') continue
        const m7 = adMetrics(a, 7), m14 = sumDays(a.daily.slice(-14, -7))
        if (m7.spend > 800 && m7.roas < target * 0.6 && m7.freq > 2.6) {
          out.push({ id: 'p-' + a.id, tone: 'high', client: c.client, title: `Creative fatigue on ${a.name}`, why: `Frequency ${m7.freq.toFixed(1)}, ROAS ${m7.roas.toFixed(1)}x vs ${target}x target, CTR ${m7.ctr.toFixed(2)}% (was ${m14.ctr.toFixed(2)}%).`, action: 'Pause the ad and request 2 new hook variants', impact: `Saves about ${aed(m7.spend / 7)} a day`, apply: () => setStatus(a.id, 'Paused') })
        } else if (m7.spend > 800 && m7.roas > target * 1.35 && m7.freq < 2.4 && s.status === 'Active') {
          const nb = Math.round((s.budget * 1.2) / 10) * 10
          out.push({ id: 's-' + s.id + a.id, tone: 'opportunity', client: c.client, title: `Scale winner ${a.name}`, why: `ROAS ${m7.roas.toFixed(1)}x over 7 days with frequency ${m7.freq.toFixed(1)}.`, action: `Raise "${s.name}" budget 20% (AED ${s.budget} → ${nb} / day)`, impact: `About +${aed((m7.revenue / 7) * 0.15)} revenue a day`, apply: () => setBudget(s.id, nb) })
        }
      }
    }
    return out.filter((r) => !dismissed.includes(r.id)).slice(0, 6)
  }, [scope, dismissed, setStatus, setBudget])

  const decide = (r: Rec, ok: boolean) => {
    if (ok) { r.apply(); addHours(0.5); toast('Change applied. You can see it in the table below.') }
    setDismissed((d) => [...d, r.id])
  }

  const camps = scope
  const sets = scope.filter((c) => !focusCampaign || c.id === focusCampaign).flatMap((c) => c.adsets.map((s) => ({ s, c })))
  const adsList = sets.filter(({ s }) => !focusSet || s.id === focusSet).flatMap(({ s, c }) => s.ads.map((a) => ({ a, s, c })))

  const cols = ['', 'Name', 'Delivery', 'Budget', 'Amount spent', 'Impressions', 'CTR', 'Purchases', 'Cost / purchase', 'ROAS', 'Frequency']

  return (
    <div>
      <PageHeader
        title="Media Buying"
        sub="All client ad accounts in one view, structured like Ads Manager. Recommendations explain what to change and you decide."
        right={<Tabs value={period} onChange={setPeriod} tabs={[{ id: '7', label: '7 days' }, { id: '14', label: '14 days' }, { id: '30', label: '30 days' }]} />}
      />

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <select value={client} onChange={(e) => { setClient(e.target.value); setFocusCampaign(null); setFocusSet(null) }} className="rounded-lg border border-line bg-surface px-3 py-2 text-[13px]">
          <option value="all">All clients ({myClients.length})</option>
          {myClients.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <Tabs value={platform} onChange={(v) => { setPlatform(v); setFocusCampaign(null); setFocusSet(null) }} tabs={[{ id: 'all', label: 'All platforms' }, { id: 'Meta', label: 'Meta' }, { id: 'TikTok', label: 'TikTok' }, { id: 'Snapchat', label: 'Snapchat' }]} />
        <span className="ml-auto text-[12px] text-faint">{scope.length} campaigns · {allAds.length} ads · demo data</span>
      </div>

      <div className="grid grid-cols-2 gap-5 md:grid-cols-3 xl:grid-cols-6">
        <Stat label="Amount spent" value={aedK(cur.spend)} delta={pct(cur.spend, prev.spend)} vs={`vs prev. ${n}d`} goodWhenDown={false} />
        <Stat label="Purchase value" value={aedK(cur.revenue)} delta={pct(cur.revenue, prev.revenue)} vs={`vs prev. ${n}d`} />
        <Stat label="ROAS" value={`${cur.roas.toFixed(2)}x`} delta={pct(cur.roas, prev.roas)} vs={`vs prev. ${n}d`} />
        <Stat label="Purchases" value={cur.purchases.toLocaleString()} delta={pct(cur.purchases, prev.purchases)} vs={`vs prev. ${n}d`} />
        <Stat label="Cost per purchase" value={aed(cur.cpa)} delta={pct(cur.cpa, prev.cpa)} vs={`vs prev. ${n}d`} goodWhenDown />
        <Stat label="CTR (link)" value={`${cur.ctr.toFixed(2)}%`} delta={pct(cur.ctr, prev.ctr)} vs={`vs prev. ${n}d`} />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <Card>
          <CardHeader title="Spend and purchase value per day" sub={client === 'all' ? 'All your clients' : brandById(client).name} />
          <div className="h-64 px-2 pb-3 pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chart}>
                <CartesianGrid stroke="var(--border)" vertical={false} />
                <XAxis dataKey="date" stroke="var(--faint)" fontSize={11} tickLine={false} axisLine={false} minTickGap={24} />
                <YAxis stroke="var(--faint)" fontSize={11} tickLine={false} axisLine={false} width={52} tickFormatter={(v) => `${Math.round(v / 1000)}k`} />
                <Tooltip formatter={(v) => aed(Number(v))} contentStyle={{ background: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: 10, fontSize: 12 }} />
                <Line isAnimationActive={false} type="monotone" dataKey="Revenue" stroke="var(--accent)" strokeWidth={2} dot={false} />
                <Line isAnimationActive={false} type="monotone" dataKey="Spend" stroke="var(--faint)" strokeWidth={1.5} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <CardHeader title={`Recommendations (${recs.length})`} sub="Based on the last 7 days" />
          <div className="max-h-[300px] divide-y divide-line overflow-y-auto">
            {recs.length === 0 && <div className="py-10 text-center text-sm text-muted">Nothing to change right now</div>}
            {recs.map((r) => (
              <div key={r.id} className="px-5 py-3.5">
                <div className="flex items-start gap-2.5">
                  <BrandMark brand={brandById(r.client)} size={24} />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-[13px]"><span className="font-medium">{r.title}</span><Badge tone={r.tone === 'high' ? 'danger' : 'success'}>{r.tone === 'high' ? 'Urgent' : 'Opportunity'}</Badge></div>
                    <div className="mt-1 text-[12px] text-muted">{r.why}</div>
                    <div className="mt-0.5 text-[12px] text-muted">{r.action} · <span className="text-success">{r.impact}</span></div>
                    <div className="mt-2 flex gap-1.5">
                      <Button size="sm" variant="primary" onClick={() => decide(r, true)}><Check size={12} /> Apply</Button>
                      <Button size="sm" variant="ghost" onClick={() => decide(r, false)}><X size={12} /> Dismiss</Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card className="mt-4">
        <div className="flex flex-wrap items-center gap-3 border-b border-line px-5 py-3">
          <Tabs value={level} onChange={setLevel} tabs={[{ id: 'campaigns', label: `Campaigns (${camps.length})` }, { id: 'adsets', label: `Ad sets (${sets.length})` }, { id: 'ads', label: `Ads (${adsList.length})` }]} />
          {(focusCampaign || focusSet) && (
            <div className="flex items-center gap-1.5 text-[12px] text-muted">
              <button className="hover:text-fg cursor-pointer" onClick={() => { setFocusCampaign(null); setFocusSet(null) }}>All</button>
              {focusCampaign && <><ChevronRight size={12} /><span className="font-mono text-fg">{scope.find((c) => c.id === focusCampaign)?.name}</span></>}
              {focusSet && <><ChevronRight size={12} /><span className="text-fg">{sets.find(({ s }) => s.id === focusSet)?.s.name}</span></>}
            </div>
          )}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full whitespace-nowrap text-[13px]">
            <Head cols={cols} />
            <tbody>
              {level === 'campaigns' && camps.map((c) => {
                const ads = c.adsets.flatMap((s) => s.ads)
                return (
                  <tr key={c.id} className="border-b border-line last:border-0 hover:bg-surface-2">
                    <td className="px-3 py-2.5"><Toggle on={c.status !== 'Paused'} onChange={(v) => { setStatus(c.id, v ? 'Active' : 'Paused'); toast(`${c.name} turned ${v ? 'on' : 'off'}`) }} /></td>
                    <td className="px-3 py-2.5"><button className="flex items-center gap-2 text-left hover:underline cursor-pointer" onClick={() => { setFocusCampaign(c.id); setLevel('adsets') }}><BrandMark brand={brandById(c.client)} size={20} /><span className="font-mono text-[12px]">{c.name}</span></button><div className="pl-7 text-[11px] text-faint">{c.platform} · {c.objective}</div></td>
                    <td className="px-3 py-2.5">{delivery(c.status)}</td>
                    <td className="tnum px-3 py-2.5 text-right text-muted">{aed(c.adsets.reduce((x, s) => x + s.budget, 0))}/d</td>
                    <Nums m={metricsOf(ads)} />
                  </tr>
                )
              })}
              {level === 'adsets' && sets.map(({ s, c }) => <AdSetRow key={s.id} s={s} c={c} m={metricsOf(s.ads)} onOpen={() => { setFocusCampaign(c.id); setFocusSet(s.id); setLevel('ads') }} />)}
              {level === 'ads' && adsList.map(({ a, s, c }) => (
                <tr key={a.id} className="border-b border-line last:border-0 hover:bg-surface-2">
                  <td className="px-3 py-2.5"><Toggle on={a.status !== 'Paused'} onChange={(v) => { setStatus(a.id, v ? 'Active' : 'Paused'); toast(`Ad turned ${v ? 'on' : 'off'}`) }} /></td>
                  <td className="px-3 py-2.5">
                    <button className="flex items-center gap-2.5 text-left cursor-pointer" onClick={() => setPreview({ ad: a, client: c.client })}>
                      <div className="w-8 shrink-0"><CreativeTile brand={brandById(c.client)} productIdx={a.creative.productIdx} headlineIdx={a.creative.headlineIdx} format="1:1" lang={a.creative.lang} variant={a.creative.variant} /></div>
                      <span><span className="font-mono text-[12px] hover:underline">{a.name}</span><span className="block text-[11px] text-faint">{c.platform} · {s.name} · {a.kind}</span></span>
                    </button>
                  </td>
                  <td className="px-3 py-2.5">{delivery(a.status, c.status === 'Paused' || s.status === 'Paused')}</td>
                  <td className="px-3 py-2.5 text-right text-faint">Ad set</td>
                  <Nums m={metricsOf([a])} />
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Card>
          <CardHeader title="Automation rules" sub="Checked every 30 minutes on all accounts" right={<Button size="sm" variant="ghost" onClick={() => setRuleOpen(true)}><Plus size={13} /> Rule</Button>} />
          <div className="space-y-1 p-3">
            {rules.map((r) => (
              <div key={r.id} className="flex items-center gap-3 rounded-lg px-2 py-2 text-[13px]">
                <span className={cx('flex-1', !r.on && 'text-faint')}>{r.text}</span>
                <Toggle on={r.on} onChange={(v) => setRules(rules.map((y) => (y.id === r.id ? { ...y, on: v } : y)))} />
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <CardHeader title="Alerts" sub="Where the team gets notified" />
          <div className="space-y-2 p-4 text-[13px]">
            <div className="rounded-lg border border-line bg-surface-2 p-3">
              <div className="mb-1 text-[11px] text-muted">WhatsApp · VIKST media buyers</div>
              Dune Active: one Meta ad dropped below 1.5x ROAS with frequency above 3. Reply YES to pause it and request new hooks.
            </div>
            <div className="rounded-lg border border-line bg-surface-2 p-3">
              <div className="mb-1 text-[11px] text-muted">Slack · #sahra-skin</div>
              Winner found in PROS_Broad. A 20% budget increase is ready for approval in VIKST OS.
            </div>
          </div>
        </Card>
      </div>

      <Modal open={!!preview} onClose={() => setPreview(null)} title={preview?.ad.name ?? ''} width={720}>
        {preview && (() => {
          const m = adMetrics(preview.ad, n)
          return (
            <div className="grid gap-5 sm:grid-cols-[220px_1fr]">
              <CreativeTile brand={brandById(preview.client)} productIdx={preview.ad.creative.productIdx} headlineIdx={preview.ad.creative.headlineIdx} format={preview.ad.creative.format} lang={preview.ad.creative.lang} variant={preview.ad.creative.variant} />
              <div className="grid grid-cols-2 content-start gap-3 text-[13px]">
                {[['Amount spent', aed(m.spend)], ['Purchase value', aed(m.revenue)], ['ROAS', `${m.roas.toFixed(2)}x`], ['Purchases', m.purchases], ['Cost per purchase', m.purchases ? aed(m.cpa) : '-'], ['CTR', `${m.ctr.toFixed(2)}%`], ['CPC', aed(m.cpc)], ['CPM', aed(m.cpm)], ['Frequency', m.freq.toFixed(2)], ['Reach', m.reach.toLocaleString()]].map(([k, v]) => (
                  <div key={k as string} className="rounded-lg bg-surface-2 p-3"><div className="text-[11px] text-faint">{k}</div><div className="tnum mt-0.5">{v}</div></div>
                ))}
                <div className="col-span-2 text-[11px] text-faint">Last {n} days · {preview.ad.kind} · {preview.ad.creative.format} · {preview.ad.creative.lang.toUpperCase()}</div>
              </div>
            </div>
          )
        })()}
      </Modal>

      <Modal open={ruleOpen} onClose={() => setRuleOpen(false)} title="New automation rule" footer={<><Button variant="ghost" onClick={() => setRuleOpen(false)}>Cancel</Button><Button variant="primary" onClick={() => { setRules([...rules, { id: Date.now(), on: true, text: `If ${rule.metric} ${rule.op} ${rule.value} for ${rule.window}, ${rule.action.toLowerCase()}` }]); setRuleOpen(false); toast('Rule added') }}>Add rule</Button></>}>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Metric"><select className={inputCls} value={rule.metric} onChange={(e) => setRule({ ...rule, metric: e.target.value })}>{['ROAS', 'CPA (AED)', 'CTR (%)', 'Frequency', 'Daily spend (AED)'].map((x) => <option key={x}>{x}</option>)}</select></Field>
          <Field label="Condition"><select className={inputCls} value={rule.op} onChange={(e) => setRule({ ...rule, op: e.target.value })}>{['<', '>'].map((x) => <option key={x}>{x}</option>)}</select></Field>
          <Field label="Value"><input className={inputCls} value={rule.value} onChange={(e) => setRule({ ...rule, value: e.target.value })} /></Field>
          <Field label="Time window"><select className={inputCls} value={rule.window} onChange={(e) => setRule({ ...rule, window: e.target.value })}>{['1 day', '3 days', '7 days'].map((x) => <option key={x}>{x}</option>)}</select></Field>
        </div>
        <Field label="Then"><select className={inputCls} value={rule.action} onChange={(e) => setRule({ ...rule, action: e.target.value })}>{['Pause the ad', 'Raise ad set budget 20%', 'Lower ad set budget 20%', 'Alert the media buyer on WhatsApp', 'Ask Creative Engine for new variants'].map((x) => <option key={x}>{x}</option>)}</select></Field>
      </Modal>
    </div>
  )
}
