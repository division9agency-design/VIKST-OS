import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { ArrowUpRight, Bot, Check, ChevronRight, Circle, CircleCheck } from 'lucide-react'
import { activityTemplates, agents, hoursTrend, roleKpis, roleLabel, roles, totalHoursSaved, type ModuleId } from '../data/mock'
import { useApp } from '../components/AppState'
import { Avatar, Badge, BrandMark, Button, Card, CardHeader, LiveDot, Progress, Sparkline, Stat, cx } from '../components/ui'

export const moduleRoute: Record<ModuleId, string> = {
  home: '/', tasks: '/tasks', clients: '/clients', network: '/network', agents: '/agents', strategy: '/strategy', creative: '/creative', video: '/video',
  launch: '/launch', optimize: '/optimize', support: '/support', reports: '/reports', portal: '/portal', capacity: '/capacity', access: '/access',
}

export const loadFor = (id: string) => 40 + ((id.charCodeAt(id.length - 1) * 37) % 50)

function useLiveFeed(filter?: (t: string) => boolean) {
  const pool = filter ? activityTemplates.filter(filter) : activityTemplates
  const [feed, setFeed] = useState(() => pool.slice(0, 6).map((t, i) => ({ id: i, text: t, ago: `${(i + 1) * 4}m` })))
  useEffect(() => {
    let n = 100
    const id = setInterval(() => {
      const text = pool[Math.floor(Math.random() * pool.length)]
      setFeed((f) => [{ id: n++, text, ago: 'now' }, ...f.slice(0, 6)])
    }, 4000)
    return () => clearInterval(id)
  }, [pool])
  return feed
}

function Greeting({ name, sub }: { name: string; sub: string }) {
  const h = new Date().getHours()
  const part = h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening'
  return (
    <div className="mb-6">
      <div className="text-xs text-faint">{new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}</div>
      <h1 className="mt-1 text-[22px] font-semibold tracking-tight">{part}, {name.split(' ')[0]}</h1>
      <p className="mt-1 text-sm text-muted">{sub}</p>
    </div>
  )
}

function OwnerDashboard() {
  const { clients, users, tasks, hoursBonus, toast } = useApp()
  const feed = useLiveFeed()
  const [decisions, setDecisions] = useState([
    { id: 'd1', title: 'Sahra Skin upsell: +AED 40k/mo spend, proposal ready', who: 'Hamza Bakr', tone: 'success' as const },
    { id: 'd2', title: 'Dune Active at risk: renewal in 21 days, ROAS down 3 days', who: 'Account Pulse', tone: 'danger' as const },
    { id: 'd3', title: 'Give Dina (new media buyer) access to Qahwa House', who: 'Team & Access', tone: 'neutral' as const },
  ])
  const retainers: Record<string, number> = { 'oud-amber': 38000, 'sahra-skin': 24000, 'dune-active': 26000, 'qahwa-house': 16000 }
  const health: Record<string, number> = { 'oud-amber': 91, 'sahra-skin': 84, 'dune-active': 58, 'qahwa-house': 86 }
  const revenue = clients.reduce((s, c) => s + (retainers[c.id] ?? 12000) + c.spend * 0.06, 0)
  const team = users.filter((u) => u.role !== 'owner' && u.status === 'active')
  const openTasks = tasks.filter((t) => t.status !== 'done').length

  return (
    <div>
      <Greeting name="Viktor" sub="How the business is doing. Your team and agents handle the day-to-day; this is where you steer." />

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
        <Stat label="Agency revenue / mo" value={`AED ${Math.round(revenue / 1000)}k`} delta="+14%" hint="retainers + % of spend" />
        <Stat label="Gross margin" value="41%" delta="+9 pts" hint="since agents went live" />
        <Stat label="Revenue per employee" value={`AED ${Math.round(revenue / 13 / 100) / 10}k`} delta="+22%" />
        <Stat label="Team capacity used" value="68%" hint="room for ~3 more clients" />
        <Stat label="Hours done by agents" value={`${totalHoursSaved + hoursBonus} h`} delta="+38%" hint="this month" />
        <Stat label="Avg. client health" value="80" delta="+4" hint="out of 100" />
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader title="Work done per week: team vs. agents" sub="Hours across creative and marketing (demo data)" right={<Link to="/capacity" className="text-xs text-muted hover:text-fg">ROI & Capacity →</Link>} />
          <div className="h-60 px-2 pb-2 pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={hoursTrend}>
                <CartesianGrid stroke="var(--border)" vertical={false} />
                <XAxis dataKey="week" stroke="var(--faint)" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--faint)" fontSize={11} tickLine={false} axisLine={false} width={36} />
                <Tooltip contentStyle={{ background: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 12 }} />
                <Area type="monotone" dataKey="manual" name="Team hours" stroke="var(--muted)" fill="var(--muted)" fillOpacity={0.08} strokeWidth={1.5} />
                <Area type="monotone" dataKey="ai" name="Agent hours" stroke="var(--accent)" fill="var(--accent)" fillOpacity={0.12} strokeWidth={1.5} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card>
          <CardHeader title={`Decisions for you (${decisions.length})`} sub="Only what needs the owner" />
          <div className="divide-y divide-line">
            {decisions.map((d) => (
              <div key={d.id} className="px-5 py-3.5">
                <div className="flex items-start gap-2">
                  <span className={cx('mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full', d.tone === 'danger' ? 'bg-danger' : d.tone === 'success' ? 'bg-success' : 'bg-faint')} />
                  <div className="text-[13px] leading-snug">{d.title}<div className="mt-0.5 text-[11px] text-faint">From {d.who}</div></div>
                </div>
                <div className="mt-2 flex gap-1.5 pl-3.5">
                  <Button size="sm" variant="primary" onClick={() => { setDecisions((x) => x.filter((y) => y.id !== d.id)); toast('Approved, the team has been notified') }}><Check size={12} /> Approve</Button>
                  <Button size="sm" variant="ghost" onClick={() => setDecisions((x) => x.filter((y) => y.id !== d.id))}>Later</Button>
                </div>
              </div>
            ))}
            {decisions.length === 0 && <div className="py-10 text-center text-sm text-muted">Nothing needs you right now.</div>}
          </div>
        </Card>
      </div>

      <Card className="mt-4">
        <CardHeader title="Client portfolio" sub="Health is calculated daily by Account Pulse" right={<Link to="/clients" className="text-xs text-muted hover:text-fg">All clients →</Link>} />
        <div className="overflow-x-auto">
          <table className="w-full text-[13px]">
            <thead><tr className="border-b border-line text-left text-xs text-faint">{['Client', 'Retainer / mo', 'Ad spend / mo', 'ROAS', 'Health', '30-day ROAS', 'Account manager', ''].map((h) => <th key={h} className="px-5 py-2.5 font-medium">{h}</th>)}</tr></thead>
            <tbody>
              {clients.map((c) => {
                const am = users.find((u) => u.role === 'account_manager' && u.clients.includes(c.id))
                const h = health[c.id] ?? 70
                return (
                  <tr key={c.id} className="border-b border-line last:border-0 hover:bg-surface-2">
                    <td className="px-5 py-3"><Link to={`/clients/${c.id}`} className="flex items-center gap-2.5"><BrandMark brand={c} size={24} /><span className="font-medium">{c.name}</span></Link></td>
                    <td className="tnum px-5 py-3">AED {(retainers[c.id] ?? 12000).toLocaleString()}</td>
                    <td className="tnum px-5 py-3">AED {c.spend.toLocaleString()}</td>
                    <td className="tnum px-5 py-3">{c.roas}x</td>
                    <td className="px-5 py-3"><div className="flex items-center gap-2"><Progress value={h} tone={h < 65 ? 'danger' : h < 80 ? 'warning' : 'success'} className="w-16" /><span className="tnum text-xs">{h}</span></div></td>
                    <td className="px-5 py-3"><Sparkline data={[c.roas - 0.6, c.roas - 0.3, c.roas - 0.4, c.roas, c.roas + (h < 65 ? -0.8 : 0.2)]} color={h < 65 ? 'var(--danger)' : 'var(--success)'} w={70} h={22} /></td>
                    <td className="px-5 py-3 text-muted">{am?.name ?? '—'}</td>
                    <td className="px-5 py-3 text-right"><Link to={`/clients/${c.id}`}><ChevronRight size={14} className="text-faint" /></Link></td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <Card>
          <CardHeader title="Team load" sub={`${team.length} people · ${openTasks} open tasks`} right={<Link to="/access" className="text-xs text-muted hover:text-fg">Manage →</Link>} />
          <div className="space-y-2.5 p-5">
            {roles.filter((r) => r.id !== 'owner').map((r) => {
              const people = team.filter((u) => u.role === r.id)
              if (!people.length) return null
              const load = Math.round(people.reduce((s, u) => s + loadFor(u.id), 0) / people.length)
              return (
                <div key={r.id} className="grid grid-cols-[1fr_90px_36px] items-center gap-3 text-[13px]">
                  <span className="text-muted">{r.label} <span className="text-faint">({people.length})</span></span>
                  <Progress value={load} tone={load > 80 ? 'danger' : load > 65 ? 'warning' : 'success'} />
                  <span className="tnum text-right text-xs">{load}%</span>
                </div>
              )
            })}
          </div>
        </Card>
        <Card>
          <CardHeader title="Agents" sub={`${agents.filter((a) => a.status === 'running').length} of ${agents.length} running · managed by D9`} right={<Link to="/agents" className="text-xs text-muted hover:text-fg">View →</Link>} />
          <div className="divide-y divide-line">
            {agents.slice(0, 6).map((a) => (
              <div key={a.id} className="flex items-center gap-3 px-5 py-2.5 text-[13px]">
                <LiveDot tone={a.status === 'running' ? 'success' : a.status === 'waiting' ? 'warning' : 'muted'} />
                <span className="flex-1">{a.name}</span>
                <span className="tnum text-xs text-faint">{a.runsToday} runs</span>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <CardHeader title="Activity" sub="Agents and team, live" right={<LiveDot />} />
          <div className="space-y-0.5 overflow-hidden px-3 py-2">
            {feed.map((f) => (
              <div key={f.id} className="flex gap-2.5 rounded-md px-2 py-1.5 text-[12.5px]">
                <Bot size={13} className="mt-0.5 shrink-0 text-faint" />
                <span className="text-muted">{f.text}</span>
                <span className="ml-auto shrink-0 text-[11px] text-faint">{f.ago}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}

function EmployeeDashboard() {
  const { me, tasks, updateTask, myClients, can, toast } = useApp()
  const kpis = roleKpis[me!.role]
  const mine = tasks.filter((t) => t.assignee === me!.id)
  const open = mine.filter((t) => t.status !== 'done')
  const roleLayers: Record<string, string[]> = { creative_lead: ['photo', 'video'], designer: ['photo'], video_editor: ['video'], media_buyer: ['launch', 'media'], strategist: ['strategy'], account_manager: ['reporting'], community: ['support'] }
  const myAgents = agents.filter((a) => a.supervisor === me!.role || a.layers.some((l) => roleLayers[me!.role]?.includes(l))).slice(0, 6)
  const quick = (['creative', 'video', 'strategy', 'launch', 'optimize', 'support', 'reports'] as ModuleId[]).filter(can)
  const labels: Partial<Record<ModuleId, string>> = { creative: 'Open Creative Engine', video: 'Open Video Studio', strategy: 'Write a brief', launch: 'Launch a campaign', optimize: 'Review recommendations', support: 'Open inbox', reports: 'Prepare reports' }

  return (
    <div>
      <Greeting name={me!.name} sub={`${roleLabel(me!.role)} · ${myClients.length} client${myClients.length === 1 ? '' : 's'} · ${open.length} open task${open.length === 1 ? '' : 's'}`} />
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {kpis.map((k) => <Stat key={k.label} label={k.label} value={k.value} delta={k.delta} hint={k.hint} />)}
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-[1.4fr_1fr]">
        <Card>
          <CardHeader title="My tasks" sub="Created by you, your lead, a client or an agent" right={<Link to="/tasks" className="text-xs text-muted hover:text-fg">Board →</Link>} />
          <div className="divide-y divide-line">
            {mine.sort((a, b) => Number(a.status === 'done') - Number(b.status === 'done')).map((t) => {
              const c = myClients.find((x) => x.id === t.client)
              return (
                <div key={t.id} className="flex items-center gap-3 px-5 py-3 text-[13px]">
                  <button onClick={() => { updateTask(t.id, { status: t.status === 'done' ? 'todo' : 'done' }); if (t.status !== 'done') toast('Task completed') }} className="cursor-pointer text-faint hover:text-fg">
                    {t.status === 'done' ? <CircleCheck size={17} className="text-success" /> : <Circle size={17} />}
                  </button>
                  <div className="min-w-0 flex-1">
                    <div className={cx('truncate', t.status === 'done' && 'text-faint line-through')}>{t.title}</div>
                    <div className="mt-0.5 flex items-center gap-2 text-[11px] text-faint">
                      {c && <span>{c.name}</span>}
                      <span>·</span><span>{t.source === 'Agent' ? `from ${agents.find((a) => a.id === t.agent)?.name}` : t.source === 'Client' ? 'client request' : 'manual'}</span>
                    </div>
                  </div>
                  <Badge tone={t.due === 'Today' && t.status !== 'done' ? 'warning' : 'neutral'}>{t.due}</Badge>
                  {can(t.module) && <Link to={moduleRoute[t.module]}><ArrowUpRight size={14} className="text-faint hover:text-fg" /></Link>}
                </div>
              )
            })}
            {mine.length === 0 && <div className="py-10 text-center text-sm text-muted">No tasks assigned to you.</div>}
          </div>
        </Card>

        <div className="space-y-4">
          <Card>
            <CardHeader title="Your agents" sub="They prepare the work, you check and approve" />
            <div className="divide-y divide-line">
              {myAgents.map((a) => (
                <div key={a.id} className="px-5 py-3">
                  <div className="flex items-center gap-2 text-[13px] font-medium"><LiveDot tone={a.status === 'running' ? 'success' : a.status === 'waiting' ? 'warning' : 'muted'} /> {a.name}<span className="tnum ml-auto text-xs font-normal text-faint">{a.runsToday} today</span></div>
                  <div className="mt-0.5 text-xs text-muted">{a.role}</div>
                </div>
              ))}
              {myAgents.length === 0 && <div className="px-5 py-6 text-sm text-muted">No agents assigned to your role yet.</div>}
            </div>
          </Card>
          {quick.length > 0 && (
            <Card className="p-4">
              <div className="mb-2 text-xs text-faint">Quick actions</div>
              <div className="flex flex-wrap gap-2">{quick.map((m) => <Link key={m} to={moduleRoute[m]}><Button size="sm">{labels[m]}</Button></Link>)}</div>
            </Card>
          )}
          <Card>
            <CardHeader title="My clients" />
            <div className="grid gap-px bg-line sm:grid-cols-2">
              {myClients.map((c) => (
                <Link key={c.id} to={`/clients/${c.id}`} className="flex items-center gap-3 bg-surface p-3.5 hover:bg-surface-2">
                  <BrandMark brand={c} size={28} />
                  <div className="min-w-0"><div className="truncate text-[13px]">{c.name}</div><div className="text-[11px] text-faint">ROAS {c.roas}x</div></div>
                </Link>
              ))}
            </div>
          </Card>
        </div>
      </div>
      <div className="mt-6 flex items-center gap-2 text-[11px] text-faint"><Avatar name={me!.name} size={16} /> You only see the modules and clients your admin gave you access to.</div>
    </div>
  )
}

export default function Dashboard() {
  const { isOwner } = useApp()
  return isOwner ? <OwnerDashboard /> : <EmployeeDashboard />
}
