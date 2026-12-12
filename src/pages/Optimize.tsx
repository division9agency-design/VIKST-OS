import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { AlertTriangle, Bell, Check, Gauge, Plus, Sparkles, TrendingUp, X, Zap } from 'lucide-react'
import { ads, brandById, recommendations } from '../data/mock'
import { useApp } from '../components/AppState'
import { Badge, BrandMark, Button, Card, CardHeader, PageHeader, Sparkline, Stat, Tabs, TimeSaved, Toggle, cx } from '../components/ui'

const rulesInit = [
  { id: 1, text: 'If CPA > 2x target after AED 500 spend → pause ad', on: true },
  { id: 2, text: 'If ROAS > 4 for 3 days and frequency < 2.5 → raise budget 20%', on: true },
  { id: 3, text: 'If frequency > 3.5 → request new creative from Creative Studio', on: true },
  { id: 4, text: 'If daily spend > 110% of plan → alert media buyer on WhatsApp', on: false },
]

export default function Optimize() {
  const { toast, addHours } = useApp()
  const [recs, setRecs] = useState(recommendations)
  const [mode, setMode] = useState<'advise' | 'approve' | 'auto'>('approve')
  const [rules, setRules] = useState(rulesInit)
  const [scope, setScope] = useState<'all' | string>('all')

  const decide = (id: string, ok: boolean) => {
    setRecs((r) => r.filter((x) => x.id !== id))
    if (ok) addHours(1)
    toast(ok ? 'Done. Change applied in ad account (demo)' : 'Dismissed. Copilot will learn from this')
  }

  const list = ads.filter((a) => scope === 'all' || a.brand === scope)

  return (
    <div>
      <PageHeader
        eyebrow="Media buying copilot, 24/7"
        title="Media Buying & Optimization"
        sub="The Optimization Copilot watches every ad around the clock and explains in plain English what to do. Your media buyers approve, it executes."
        right={<TimeSaved manual="2 h / client / day" ai="10 min" />}
      />

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <Stat label="Ads monitored" value="1,284" hint="across 4 clients" icon={<Gauge size={15} />} />
        <Stat label="Actions this week" value="96" delta="+31" hint="83% approved" icon={<Zap size={15} />} />
        <Stat label="Wasted spend prevented" value="AED 18.4k" delta="+12%" hint="this month (demo)" icon={<AlertTriangle size={15} />} />
        <Stat label="Avg. reaction time" value="14 min" delta="-94%" hint="was ~4 h" icon={<TrendingUp size={15} />} />
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-[1.3fr_1fr]">
        <Card glow>
          <CardHeader
            title={<span className="flex items-center gap-2"><Sparkles size={15} className="text-accent" /> Copilot recommendations ({recs.length})</span>}
            sub="Plain-English reasoning, one click to execute"
            right={<Tabs value={mode} onChange={setMode} tabs={[{ id: 'advise', label: 'Advise' }, { id: 'approve', label: 'Approve' }, { id: 'auto', label: 'Autopilot' }]} />}
          />
          {mode === 'auto' && <div className="mx-4 mt-4 rounded-lg border border-warning/30 bg-warning/10 px-3 py-2 text-xs text-warning">Autopilot executes low-risk actions automatically (pause losers, budget ±20%). Big changes still need a human.</div>}
          <div className="space-y-3 p-4">
            <AnimatePresence>
              {recs.map((r) => {
                const b = brandById(r.brand)
                return (
                  <motion.div key={r.id} layout exit={{ opacity: 0, x: 60 }} className="rounded-xl border border-line bg-surface-2 p-4">
                    <div className="flex items-start gap-3">
                      <BrandMark brand={b} size={30} />
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-medium">{r.title}</span>
                          <Badge tone={r.severity === 'high' ? 'danger' : r.severity === 'medium' ? 'warning' : 'success'}>{r.severity === 'opportunity' ? 'Opportunity' : r.severity === 'high' ? 'Urgent' : 'Medium'}</Badge>
                        </div>
                        <div className="mt-1.5 text-[13px] text-muted"><b className="text-fg">Why:</b> {r.why}</div>
                        <div className="mt-1 text-[13px] text-muted"><b className="text-fg">Action:</b> {r.action}</div>
                        <div className="mt-2 text-xs text-success">{r.impact}</div>
                      </div>
                    </div>
                    <div className="mt-3 flex gap-2 pl-[42px]">
                      <Button size="sm" variant="primary" onClick={() => decide(r.id, true)}><Check size={13} /> Approve</Button>
                      <Button size="sm" variant="ghost" onClick={() => decide(r.id, false)}><X size={13} /> Reject</Button>
                    </div>
                  </motion.div>
                )
              })}
            </AnimatePresence>
            {recs.length === 0 && <div className="py-10 text-center text-sm text-muted">All caught up. Copilot keeps watching 24/7.</div>}
          </div>
        </Card>

        <div className="space-y-4">
          <Card>
            <CardHeader title="Automation rules" sub="Your playbook, enforced around the clock" right={<Button size="sm" variant="ghost" onClick={() => toast('Rule builder (demo)')}><Plus size={13} /> Rule</Button>} />
            <div className="space-y-1 p-3">
              {rules.map((r) => (
                <div key={r.id} className="flex items-center gap-3 rounded-lg px-2 py-2.5 text-[13px]">
                  <span className={cx('flex-1', !r.on && 'text-faint')}>{r.text}</span>
                  <Toggle on={r.on} onChange={(v) => setRules((x) => x.map((y) => (y.id === r.id ? { ...y, on: v } : y)))} />
                </div>
              ))}
            </div>
          </Card>
          <Card>
            <CardHeader title="Alerts" sub="Where your team gets notified" icon={<Bell size={16} />} />
            <div className="space-y-2 p-4">
              <div className="rounded-xl bg-[#075e54]/15 p-3 text-[13px]">
                <div className="mb-1 text-[11px] font-semibold text-success">WhatsApp · VIKST Media Buyers</div>
                🔴 Dune Active: DA_UGC_Hook3 ROAS 1.2 (target 2.5). Copilot suggests pause + shift AED 1,500/day. Reply <b>YES</b> to approve.
              </div>
              <div className="rounded-xl bg-accent/10 p-3 text-[13px]">
                <div className="mb-1 text-[11px] font-semibold text-accent">Slack · #sahra-skin</div>
                🟢 Winner found: SS_Static_Heat_20off at 5.3 ROAS. Budget +20% is ready for approval.
              </div>
            </div>
          </Card>
        </div>
      </div>

      <Card className="mt-4">
        <CardHeader title="All ads" sub="Live performance, last 7 days (demo data)" right={<select value={scope} onChange={(e) => setScope(e.target.value)} className="rounded-lg border border-line bg-surface-2 px-2 py-1.5 text-xs"><option value="all">All clients</option>{['oud-amber', 'sahra-skin', 'dune-active', 'qahwa-house'].map((id) => <option key={id} value={id}>{brandById(id).name}</option>)}</select>} />
        <div className="overflow-x-auto">
          <table className="w-full text-[13px]">
            <thead>
              <tr className="border-b border-line text-left text-xs text-faint">
                {['Ad', 'Platform', 'Status', 'Spend', 'ROAS', 'CPA', 'CTR', 'Freq.', '7-day ROAS'].map((h) => <th key={h} className="px-4 py-2.5 font-medium">{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {list.map((a) => {
                const good = a.roas >= 3
                return (
                  <tr key={a.id} className="border-b border-line last:border-0 hover:bg-surface-2">
                    <td className="px-4 py-3"><div className="flex items-center gap-2"><BrandMark brand={brandById(a.brand)} size={22} /><span className="font-mono text-[12px]">{a.name}</span></div></td>
                    <td className="px-4 py-3 text-muted">{a.platform}</td>
                    <td className="px-4 py-3"><Badge tone={a.status === 'Active' ? 'success' : a.status === 'Learning' ? 'accent' : 'neutral'}>{a.status}</Badge></td>
                    <td className="px-4 py-3">AED {a.spend.toLocaleString()}</td>
                    <td className={cx('px-4 py-3 font-semibold', good ? 'text-success' : a.roas < 2 ? 'text-danger' : '')}>{a.roas}x</td>
                    <td className="px-4 py-3">AED {a.cpa}</td>
                    <td className="px-4 py-3">{a.ctr}%</td>
                    <td className={cx('px-4 py-3', a.freq > 3.5 && 'text-warning')}>{a.freq}</td>
                    <td className="px-4 py-3"><Sparkline data={a.trend} color={good ? 'var(--success)' : 'var(--danger)'} /></td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
