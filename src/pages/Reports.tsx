import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { Download, FileBarChart, Send, Sparkles } from 'lucide-react'
import { brandById, brands } from '../data/mock'
import { useApp } from '../components/AppState'
import { Badge, BrandMark, Button, Card, PageHeader, TimeSaved, cx, useTypewriter } from '../components/ui'
import { CreativeTile } from '../components/CreativeTile'

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

export default function Reports() {
  const { brandId, setBrandId, toast, addHours } = useApp()
  const b = brandById(brandId)
  const seed = b.roas
  const daily = days.map((d, i) => ({ day: d, revenue: Math.round((b.revenue / 30) * (0.8 + ((Math.sin(i + seed) + 1) / 2) * 0.45)), spend: Math.round((b.spend / 30) * (0.9 + ((Math.cos(i + seed) + 1) / 2) * 0.2)) }))
  const summary = `${b.name} delivered a ${b.roas}x ROAS this week on AED ${Math.round(b.spend / 4).toLocaleString()} spend. The best performer was the "${b.headlines[0].en}" static in 4:5, which beat the account average by 38%. Arabic versions of the top creatives improved conversion rate among Arabic-speaking users. Next week we will scale the winner by 20%, launch 6 new UGC hook variants and pause two fatigued ads.`
  const typed = useTypewriter(summary, 10)

  return (
    <div>
      <PageHeader
        eyebrow="Client reporting, written by AI"
        title="Client Reports"
        sub="Every Monday the Report Agent writes a clear report per client: results, what worked and what we do next. Account managers review and send."
        right={<TimeSaved manual="2 h / client / week" ai="5 min" />}
      />

      <div className="mb-4 flex flex-wrap gap-2">
        {brands.map((x) => (
          <button key={x.id} onClick={() => setBrandId(x.id)} className={cx('flex items-center gap-2 rounded-lg border px-3 py-2 text-sm cursor-pointer', x.id === brandId ? 'border-accent bg-accent/10' : 'border-line hover:border-line-strong')}>
            <BrandMark brand={x} size={22} /> {x.name}
          </button>
        ))}
      </div>

      <Card>
        <div className="flex flex-wrap items-center gap-4 border-b border-line p-6">
          <BrandMark brand={b} size={48} />
          <div>
            <div className="text-xs text-faint">Weekly performance report · 1–7 Dec 2026</div>
            <div className="text-xl font-semibold">{b.name}</div>
          </div>
          <div className="ml-auto flex gap-2">
            <Button onClick={() => toast('PDF exported (demo)')}><Download size={14} /> Export PDF</Button>
            <Button variant="primary" onClick={() => { addHours(2); toast(`Report sent to ${b.name} (demo)`) }}><Send size={14} /> Send to client</Button>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-px bg-line md:grid-cols-4">
          {[['Revenue', `AED ${Math.round(b.revenue / 4).toLocaleString()}`, '+18%'], ['Ad spend', `AED ${Math.round(b.spend / 4).toLocaleString()}`, '+6%'], ['ROAS', `${b.roas}x`, '+0.4'], ['New customers', Math.round(b.revenue / 4 / 420).toLocaleString(), '+22%']].map(([k, v, d]) => (
            <div key={k} className="bg-surface p-5">
              <div className="text-xs text-faint">{k}</div>
              <div className="mt-1 text-xl font-semibold">{v}</div>
              <div className="text-xs text-success">{d} vs last week</div>
            </div>
          ))}
        </div>
        <div className="grid gap-6 p-6 xl:grid-cols-[1.4fr_1fr]">
          <div>
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold"><Sparkles size={14} className="text-accent" /> Summary</div>
            <p className="text-[14px] leading-relaxed text-muted">{typed}</p>
            <div className="mt-6 h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={daily}>
                  <CartesianGrid stroke="var(--border)" vertical={false} />
                  <XAxis dataKey="day" stroke="var(--faint)" fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis stroke="var(--faint)" fontSize={11} tickLine={false} axisLine={false} width={44} />
                  <Tooltip cursor={{ fill: 'var(--surface-2)' }} contentStyle={{ background: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: 10, fontSize: 12 }} />
                  <Bar dataKey="revenue" name="Revenue (AED)" fill="var(--accent)" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="spend" name="Spend (AED)" fill="var(--faint)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="space-y-5">
            <div>
              <div className="mb-3 text-sm font-semibold">Top creatives</div>
              <div className="grid grid-cols-3 gap-3">
                {[0, 1, 2].map((i) => (
                  <div key={i}>
                    <CreativeTile brand={b} productIdx={i} headlineIdx={i} format="4:5" variant={i} lang={i === 1 ? 'ar' : 'en'} />
                    <div className="mt-1.5 text-[11px] text-muted">ROAS <b className="text-success">{(b.roas + 1.4 - i * 0.6).toFixed(1)}x</b></div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div className="mb-2 text-sm font-semibold">Next week</div>
              {['Scale winning static +20%', 'Launch 6 new UGC hooks from Video Studio', 'Pause 2 fatigued ads', 'Test Arabic-first creative set'].map((x) => (
                <div key={x} className="flex items-center gap-2 py-1 text-[13px] text-muted"><FileBarChart size={13} className="text-accent" /> {x}</div>
              ))}
            </div>
            <Badge tone="warning">Draft · review by account manager before sending</Badge>
          </div>
        </div>
      </Card>
    </div>
  )
}
