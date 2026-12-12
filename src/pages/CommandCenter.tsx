import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Bot, Check, Clock, Image, Layers, Sparkles, TrendingUp, X, Zap } from 'lucide-react'
import { activityTemplates, agents, approvals, brandById, brands, fmtAED, hoursTrend, totalHoursSaved } from '../data/mock'
import { Badge, BrandMark, Button, Card, CardHeader, LiveDot, PageHeader, Stat } from '../components/ui'
import { useApp } from '../components/AppState'

function useLiveFeed() {
  const [feed, setFeed] = useState(() => activityTemplates.slice(0, 6).map((t, i) => ({ id: i, text: t, ago: `${(i + 1) * 3}m` })))
  useEffect(() => {
    let n = 100
    const id = setInterval(() => {
      const text = activityTemplates[Math.floor(Math.random() * activityTemplates.length)]
      setFeed((f) => [{ id: n++, text, ago: 'now' }, ...f.slice(0, 7)])
    }, 3500)
    return () => clearInterval(id)
  }, [])
  return feed
}

export default function CommandCenter() {
  const feed = useLiveFeed()
  const { toast, hoursBonus, addHours } = useApp()
  const [queue, setQueue] = useState(approvals)
  const totalRevenue = brands.reduce((s, b) => s + b.revenue, 0)
  const totalSpend = brands.reduce((s, b) => s + b.spend, 0)

  const decide = (id: string, ok: boolean) => {
    setQueue((q) => q.filter((x) => x.id !== id))
    if (ok) addHours(2)
    toast(ok ? 'Approved. Agents are executing it now.' : 'Rejected. Agent will learn from this.')
  }

  return (
    <div>
      <PageHeader
        eyebrow="Good afternoon, Viktor"
        title="Command Center"
        sub="Your whole agency on one screen: what the AI workforce did, what the team is working on, and what needs your decision."
        right={<><Badge tone="success"><LiveDot /> All systems live</Badge><Link to="/capacity"><Button variant="ai"><Sparkles size={15} /> See capacity impact</Button></Link></>}
      />

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <Stat label="Hours saved this month" value={`${totalHoursSaved + hoursBonus} h`} delta="+38%" hint="vs. last month" icon={<Clock size={15} />} />
        <Stat label="Creatives produced" value="2,846" delta="+212%" hint="≈ 6.1x per designer" icon={<Image size={15} />} />
        <Stat label="Brief → live ad" value="1.8 days" delta="-71%" hint="was 6.2 days" icon={<Zap size={15} />} />
        <Stat label="Blended ROAS" value={(totalRevenue / totalSpend).toFixed(2) + 'x'} delta="+0.4" hint={`${fmtAED(totalSpend)} spend`} icon={<TrendingUp size={15} />} />
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader title="Work done: humans vs. AI workforce" sub="Hours per week across creative + marketing team (demo data)" right={<Badge tone="accent">AI share 60%</Badge>} />
          <div className="h-64 px-2 pb-2 pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={hoursTrend}>
                <defs>
                  <linearGradient id="gAi" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="var(--accent)" stopOpacity={0.5} /><stop offset="100%" stopColor="var(--accent)" stopOpacity={0} /></linearGradient>
                  <linearGradient id="gMan" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="var(--muted)" stopOpacity={0.25} /><stop offset="100%" stopColor="var(--muted)" stopOpacity={0} /></linearGradient>
                </defs>
                <CartesianGrid stroke="var(--border)" vertical={false} />
                <XAxis dataKey="week" stroke="var(--faint)" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--faint)" fontSize={11} tickLine={false} axisLine={false} width={36} />
                <Tooltip contentStyle={{ background: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: 10, fontSize: 12 }} />
                <Area type="monotone" dataKey="manual" name="Manual hours" stroke="var(--muted)" fill="url(#gMan)" strokeWidth={2} />
                <Area type="monotone" dataKey="ai" name="AI hours" stroke="var(--accent)" fill="url(#gAi)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <CardHeader title="Live agent activity" sub="Updates in real time" right={<LiveDot />} icon={<Bot size={16} />} />
          <div className="h-64 space-y-1 overflow-hidden px-3 py-3">
            <AnimatePresence initial={false}>
              {feed.map((f) => (
                <motion.div key={f.id} layout initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex gap-2.5 rounded-lg px-2 py-1.5 text-[13px]">
                  <Sparkles size={13} className="mt-0.5 shrink-0 text-accent" />
                  <span className="text-muted">{f.text}</span>
                  <span className="ml-auto shrink-0 text-[11px] text-faint">{f.ago}</span>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </Card>
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader title="Clients" sub="Status per brand, monitored by Account Pulse agent" right={<Link to="/reports" className="text-xs text-accent">All reports →</Link>} />
          <div className="grid gap-3 p-4 sm:grid-cols-2">
            {brands.map((b) => (
              <div key={b.id} className="rounded-xl border border-line bg-surface-2 p-4">
                <div className="flex items-center gap-3">
                  <BrandMark brand={b} size={36} />
                  <div className="min-w-0">
                    <div className="truncate text-sm font-medium">{b.name}</div>
                    <div className="text-[11px] text-faint">{b.category} · {b.city}</div>
                  </div>
                  <Badge className="ml-auto" tone={b.status === 'Needs attention' ? 'danger' : b.status === 'Scaling' ? 'success' : b.status === 'Testing' ? 'accent' : 'neutral'}>{b.status}</Badge>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2 text-xs">
                  <div><div className="text-faint">ROAS</div><div className="mt-0.5 font-semibold">{b.roas}x</div></div>
                  <div><div className="text-faint">Spend / mo</div><div className="mt-0.5 font-semibold">{(b.spend / 1000).toFixed(0)}k</div></div>
                  <div><div className="text-faint">Lead</div><div className="mt-0.5 font-semibold">{b.lead}</div></div>
                </div>
                {b.status === 'Needs attention' && <div className="mt-3 rounded-lg bg-danger/10 px-3 py-2 text-[12px] text-danger">ROAS down 3 days in a row. Copilot has 2 fixes ready.</div>}
              </div>
            ))}
          </div>
        </Card>

        <Card glow>
          <CardHeader title={<span>Waiting for you <span className="text-accent">({queue.length})</span></span>} sub="Agents prepare, humans decide" icon={<Layers size={16} />} />
          <div className="space-y-2 p-3">
            <AnimatePresence>
              {queue.map((a) => {
                const b = brandById(a.brand)
                return (
                  <motion.div key={a.id} layout exit={{ opacity: 0, x: 40 }} className="rounded-xl border border-line bg-surface-2 p-3">
                    <div className="flex items-start gap-2.5">
                      <BrandMark brand={b} size={26} />
                      <div className="min-w-0 flex-1">
                        <div className="text-[13px] font-medium leading-snug">{a.title}</div>
                        <div className="mt-0.5 text-[11px] text-faint">{a.type} · by {a.by}</div>
                      </div>
                    </div>
                    <div className="mt-2.5 flex gap-1.5">
                      <Button size="sm" variant="primary" onClick={() => decide(a.id, true)}><Check size={13} /> Approve</Button>
                      <Button size="sm" variant="ghost" onClick={() => decide(a.id, false)}><X size={13} /></Button>
                      <Link to={a.to} className="ml-auto"><Button size="sm" variant="ghost">Open <ArrowUpRight size={13} /></Button></Link>
                    </div>
                  </motion.div>
                )
              })}
            </AnimatePresence>
            {queue.length === 0 && <div className="py-10 text-center text-sm text-muted">Inbox zero. Agents keep working. ✨</div>}
          </div>
        </Card>
      </div>

      <Card className="mt-4">
        <CardHeader title="AI workforce at a glance" sub={`${agents.length} agents · ${agents.filter((a) => a.status === 'running').length} running now`} right={<Link to="/agents" className="text-xs text-accent">Manage agents →</Link>} />
        <div className="grid gap-px bg-line sm:grid-cols-2 xl:grid-cols-4">
          {agents.slice(0, 8).map((a) => (
            <div key={a.id} className="bg-surface p-4">
              <div className="flex items-center gap-2 text-sm font-medium"><LiveDot tone={a.status === 'running' ? 'success' : a.status === 'waiting' ? 'warning' : 'muted'} /> {a.name}</div>
              <div className="mt-1 text-xs text-faint">{a.role}</div>
              <div className="mt-3 flex gap-4 text-xs"><span><b>{a.runsToday}</b> <span className="text-faint">runs today</span></span><span><b>{a.hoursSavedMonth}h</b> <span className="text-faint">saved</span></span></div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
