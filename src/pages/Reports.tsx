import { useMemo, useState } from 'react'
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { Check, Download, Send } from 'lucide-react'
import { brandById } from '../data/mock'
import { adMetrics, mergeDays, sumDays } from '../data/campaigns'
import { useApp } from '../components/AppState'
import { Badge, BrandMark, Button, Card, PageHeader, cx, useTypewriter } from '../components/ui'
import { CreativeTile } from '../components/CreativeTile'

const aed = (n: number) => 'AED ' + Math.round(n).toLocaleString('en-US')
const ch = (a: number, b: number) => (b ? `${a >= b ? '+' : ''}${(((a - b) / b) * 100).toFixed(0)}%` : '')

export default function Reports() {
  const { brandId, setBrandId, toast, addHours, myClients, campaigns, addPortalItem, portal } = useApp()
  const b = brandById(brandId)
  const [sentNow, setSentNow] = useState<string[]>([])
  const ads = useMemo(() => campaigns.filter((c) => c.client === b.id).flatMap((c) => c.adsets.flatMap((s) => s.ads)), [campaigns, b.id])
  const week = sumDays(mergeDays(ads, 7))
  const prev = sumDays(mergeDays(ads, 14).slice(0, 7))
  const daily = mergeDays(ads, 7).map((d) => ({ day: d.date, Revenue: d.revenue, Spend: d.spend }))
  const ranked = ads.map((a) => ({ a, m: adMetrics(a, 7) })).filter((x) => x.m.spend > 300).sort((x, y) => y.m.roas - x.m.roas)
  const top = ranked.slice(0, 3)
  const worst = ranked.slice(-2)
  const arShare = ads.filter((a) => a.creative.lang === 'ar').length / (ads.length || 1)
  const summary = `${b.name} made ${aed(week.revenue)} from ${aed(week.spend)} ad spend this week, a ${week.roas.toFixed(2)}x ROAS (${ch(week.roas, prev.roas) || 'flat'} vs last week). ${week.purchases} purchases at ${aed(week.cpa)} each. ${top[0] ? `The best ad was ${top[0].a.name} at ${top[0].m.roas.toFixed(1)}x.` : ''} ${Math.round(arShare * 100)}% of live ads are in Arabic. Next week we scale the top two ads, replace ${worst.length} weaker ads with new variants and keep testing new hooks.`
  const typed = useTypewriter(summary, 6)
  const sent = sentNow.includes(b.id)
  const lastSent = portal.find((p) => p.client === b.id && p.kind === 'report')

  return (
    <div>
      <PageHeader title="Client Reports" sub="A weekly report per client, built from the live ad data. The account manager checks it and sends it to the client portal." />

      <div className="no-print mb-4 flex flex-wrap gap-2">
        {myClients.map((x) => (
          <button key={x.id} onClick={() => setBrandId(x.id)} className={cx('flex items-center gap-2 rounded-lg border px-3 py-2 text-sm transition-colors cursor-pointer', x.id === brandId ? 'border-line-strong bg-surface-3' : 'border-line hover:border-line-strong')}>
            <BrandMark brand={x} size={22} /> {x.name}
          </button>
        ))}
      </div>

      <Card>
        <div className="flex flex-wrap items-center gap-4 border-b border-line p-6">
          <BrandMark brand={b} size={48} />
          <div>
            <div className="text-xs text-faint">Weekly performance report · {daily[0]?.day} to {daily[6]?.day} 2026</div>
            <div className="text-xl font-medium">{b.name}</div>
          </div>
          <div className="no-print ml-auto flex gap-2">
            <Button onClick={() => window.print()}><Download size={14} /> Export PDF</Button>
            <Button variant="primary" disabled={sent} onClick={() => { addHours(2); addPortalItem({ client: b.id, kind: 'report', title: `Weekly report · ${daily[0]?.day}–${daily[6]?.day}`, status: 'sent' }); setSentNow([...sentNow, b.id]); toast(`Report sent to ${b.name}'s portal`) }}>{sent ? <><Check size={14} /> Sent</> : <><Send size={14} /> Send to client</>}</Button>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-px bg-line md:grid-cols-4">
          {[['Revenue from ads', aed(week.revenue), ch(week.revenue, prev.revenue)], ['Ad spend', aed(week.spend), ch(week.spend, prev.spend)], ['ROAS', `${week.roas.toFixed(2)}x`, ch(week.roas, prev.roas)], ['Purchases', week.purchases.toLocaleString(), ch(week.purchases, prev.purchases)]].map(([k, v, d]) => (
            <div key={k} className="bg-surface p-5">
              <div className="text-xs text-faint">{k}</div>
              <div className="tnum mt-1 text-xl font-medium">{v}</div>
              <div className={cx('text-xs', d.startsWith('-') ? 'text-danger' : 'text-success')}>{d} <span className="text-faint">vs last week</span></div>
            </div>
          ))}
        </div>
        <div className="grid gap-6 p-6 xl:grid-cols-[1.4fr_1fr]">
          <div>
            <div className="mb-3 text-sm font-medium">Summary</div>
            <p className="text-[14px] leading-relaxed text-muted">{typed}</p>
            <div className="mt-6 h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={daily}>
                  <CartesianGrid stroke="var(--border)" vertical={false} />
                  <XAxis dataKey="day" stroke="var(--faint)" fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis stroke="var(--faint)" fontSize={11} tickLine={false} axisLine={false} width={44} tickFormatter={(v) => `${Math.round(v / 1000)}k`} />
                  <Tooltip formatter={(v) => aed(Number(v))} cursor={{ fill: 'var(--surface-2)' }} contentStyle={{ background: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: 10, fontSize: 12 }} />
                  <Bar dataKey="Revenue" fill="var(--accent)" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="Spend" fill="var(--faint)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="space-y-8">
            <div>
              <div className="mb-3 text-sm font-medium">Top ads this week</div>
              <div className="grid grid-cols-3 gap-3">
                {top.map(({ a, m }) => (
                  <div key={a.id}>
                    <CreativeTile brand={b} productIdx={a.creative.productIdx} headlineIdx={a.creative.headlineIdx} format="4:5" variant={a.creative.variant} lang={a.creative.lang} />
                    <div className="mt-1.5 text-[11px] text-muted">ROAS <b className="font-medium text-success">{m.roas.toFixed(1)}x</b> · {aed(m.spend)}</div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div className="mb-2 text-sm font-medium">Next week</div>
              {[`Scale ${top[0]?.a.name ?? 'the best ad'} by 20%`, `Replace ${worst.map((w) => w.a.name).join(' and ') || 'weaker ads'}`, 'Launch new hook variants from Video Studio', 'Test an Arabic-first creative set'].map((x) => (
                <div key={x} className="flex items-start gap-2 py-1 text-[13px] text-muted"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-faint" /> <span className="break-all">{x}</span></div>
              ))}
            </div>
            <Badge tone={sent ? 'success' : 'warning'}>{sent ? 'Sent to client portal' : lastSent ? `Last sent ${lastSent.date} · this one is a draft` : 'Draft · check before sending'}</Badge>
          </div>
        </div>
      </Card>
    </div>
  )
}
