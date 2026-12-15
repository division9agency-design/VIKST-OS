import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { ArrowLeft, Bot, Eye, Plus, Radar } from 'lucide-react'
import { agents, angles, roleLabel } from '../data/mock'
import { adMetrics } from '../data/campaigns'
import { useApp } from '../components/AppState'
import { Avatar, Badge, BrandMark, Button, Card, CardHeader, Field, LiveDot, Modal, Sparkline, Stat, Tabs, cx, inputCls } from '../components/ui'
import { CreativeTile } from '../components/CreativeTile'
import { ClientConnectionsPanel } from '../components/ClientConnectionsPanel'

type Tab = 'overview' | 'team' | 'connections' | 'competitors' | 'ads'

export default function ClientDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { myClients, users, competitors, addCompetitor, tasks, setBrandId, can, toast, connFor, campaigns } = useApp()
  const c = myClients.find((x) => x.id === id)
  const [tab, setTab] = useState<Tab>('overview')
  const [open, setOpen] = useState(false)
  const [compName, setCompName] = useState('')
  const [compUrl, setCompUrl] = useState('')
  if (!c) return <div className="py-20 text-center text-sm text-muted">You don't have access to this client. <Link to="/clients" className="text-fg underline">Back to clients</Link></div>

  const comps = competitors.filter((x) => x.client === c.id)
  const metaAcc = connFor(c.id).ads.find((a) => a.status !== 'not_connected')
  const team = users.filter((u) => u.role !== 'owner' && u.clients.includes(c.id))
  const clientAds = campaigns.filter((x) => x.client === c.id).flatMap((x) => x.adsets.flatMap((s) => s.ads.map((a) => ({ ...a, platform: x.platform, m: adMetrics(a, 7), trend: Array.from({ length: 7 }, (_, i) => { const d = a.daily[a.daily.length - 7 + i]; return d.spend ? d.revenue / d.spend : 0 }) })))).sort((x, y) => y.m.spend - x.m.spend)
  const clientTasks = tasks.filter((t) => t.client === c.id && t.status !== 'done')
  const ownSov = Math.max(8, 100 - comps.reduce((s, x) => s + x.sov, 0) - 20)
  const sovData = [{ name: c.name, sov: ownSov, own: 1 }, ...comps.map((x) => ({ name: x.name, sov: x.sov, own: 0 }))]

  return (
    <div>
      <button onClick={() => navigate('/clients')} className="mb-4 flex items-center gap-1.5 text-xs text-muted hover:text-fg cursor-pointer"><ArrowLeft size={13} /> Clients</button>
      <div className="mb-6 flex flex-wrap items-center gap-4">
        <BrandMark brand={c} size={48} />
        <div>
          <h1 className="text-[22px] font-medium tracking-tight">{c.name}</h1>
          <div className="text-sm text-muted">{c.category} · {c.city}</div>
          {metaAcc && <div className="mt-1 font-mono text-[11px] text-faint">{metaAcc.platform} {metaAcc.accountId}</div>}
        </div>
        <Badge className="ml-2" tone={c.status === 'Needs attention' ? 'danger' : c.status === 'Scaling' ? 'success' : 'neutral'}>{c.status}</Badge>
        {can('portal') && <Button size="sm" variant="ghost" onClick={() => navigate(`/portal/${c.id}`)}>View client portal</Button>}
        <div className="ml-auto"><Tabs value={tab} onChange={setTab} tabs={[{ id: 'overview', label: 'Overview' }, { id: 'team', label: 'Team' }, { id: 'connections', label: 'Accounts' }, { id: 'competitors', label: `Competitors (${comps.length})` }, { id: 'ads', label: 'Ads' }]} /></div>
      </div>

      {tab === 'overview' && (
        <>
          <div className="grid grid-cols-2 gap-5 xl:grid-cols-4">
            <Stat label="Revenue / mo" value={`AED ${Math.round(c.revenue / 1000)}k`} delta="+18%" />
            <Stat label="Ad spend / mo" value={`AED ${Math.round(c.spend / 1000)}k`} delta="+6%" />
            <Stat label="ROAS" value={`${c.roas}x`} delta={c.status === 'Needs attention' ? '-0.6' : '+0.4'} />
            <Stat label="Open tasks" value={String(clientTasks.length)} />
          </div>
          <div className="mt-6 grid gap-6 xl:grid-cols-[1.3fr_1fr]">
            <Card>
              <CardHeader title="Best performing creatives" sub="Last 14 days" />
              <div className="grid grid-cols-3 gap-6 p-5">
                {[0, 1, 2].map((i) => (
                  <div key={i}>
                    <CreativeTile brand={c} productIdx={i} headlineIdx={i} format="4:5" variant={i} lang={i === 1 ? 'ar' : 'en'} />
                    <div className="mt-1.5 text-[11px] text-muted">ROAS <b className="text-success">{(c.roas + 1.2 - i * 0.5).toFixed(1)}x</b></div>
                  </div>
                ))}
              </div>
            </Card>
            <Card>
              <CardHeader title="Open work" right={can('tasks') && <Link to="/tasks" className="text-xs text-muted hover:text-fg">Board →</Link>} />
              <div className="divide-y divide-line">
                {clientTasks.map((t) => {
                  const who = users.find((u) => u.id === t.assignee)
                  return (
                    <div key={t.id} className="flex items-center gap-3 px-5 py-2.5 text-[13px]">
                      {who && <Avatar name={who.name} size={20} />}
                      <span className="flex-1 truncate">{t.title}</span>
                      <Badge>{t.status === 'doing' ? 'In progress' : t.status === 'review' ? 'Review' : 'To do'}</Badge>
                    </div>
                  )
                })}
                {clientTasks.length === 0 && <div className="px-5 py-8 text-center text-sm text-muted">No open work.</div>}
              </div>
            </Card>
          </div>
        </>
      )}

      {tab === 'competitors' && (
        <>
          <div className="grid gap-6 xl:grid-cols-[1fr_1.4fr]">
            <Card>
              <CardHeader title="Share of voice" sub="Estimated share of active ads in the category, UAE" icon={<Radar size={15} />} />
              <div className="h-64 p-4">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={sovData} layout="vertical" margin={{ left: 10 }}>
                    <CartesianGrid stroke="var(--border)" horizontal={false} />
                    <XAxis type="number" unit="%" stroke="var(--faint)" fontSize={11} tickLine={false} axisLine={false} />
                    <YAxis type="category" dataKey="name" stroke="var(--faint)" fontSize={11} tickLine={false} axisLine={false} width={110} />
                    <Tooltip cursor={{ fill: 'var(--surface-2)' }} contentStyle={{ background: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 12 }} />
                    <Bar dataKey="sov" name="Share of voice %" radius={[0, 4, 4, 0]} fill="var(--faint)" shape={(p: unknown) => {
                      const { x, y, width, height, payload } = p as { x: number; y: number; width: number; height: number; payload: { own: number } }
                      return <rect x={x} y={y} width={width} height={height} rx={3} fill={payload.own ? 'var(--accent)' : 'var(--border-strong)'} />
                    }} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Card>
            <Card>
              <CardHeader title="Tracked competitors" sub="Updated every 6 hours by Competitor Radar" right={<Button size="sm" onClick={() => setOpen(true)}><Plus size={13} /> Add competitor</Button>} />
              <div className="overflow-x-auto">
                <table className="w-full text-[13px]">
                  <thead><tr className="border-b border-line text-left text-xs text-faint">{['Competitor', 'Active ads', 'New (7d)', 'Top angle', 'Formats', '8-week trend'].map((h) => <th key={h} className="px-4 py-2.5 font-medium">{h}</th>)}</tr></thead>
                  <tbody>
                    {comps.map((x) => (
                      <tr key={x.id} className="border-b border-line last:border-0">
                        <td className="px-4 py-3 font-medium">{x.name}</td>
                        <td className="tnum px-4 py-3">{x.activeAds}</td>
                        <td className={cx('tnum px-4 py-3', x.newAds7d >= 10 && 'text-warning')}>+{x.newAds7d}</td>
                        <td className="px-4 py-3"><Badge>{x.topAngle}</Badge></td>
                        <td className="px-4 py-3 text-muted">{x.formats}</td>
                        <td className="px-4 py-3"><Sparkline data={x.trend} w={70} h={22} color={x.trend[7] > x.trend[0] ? 'var(--warning)' : 'var(--faint)'} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
          <Card className="mt-4">
            <CardHeader title="Latest competitor ads" sub="Long-running ads are proven angles" icon={<Eye size={15} />} />
            <div className="grid gap-px bg-line md:grid-cols-2 xl:grid-cols-3">
              {comps.flatMap((x) => x.latest.map((ad) => ({ ...ad, comp: x.name }))).map((ad, i) => (
                <div key={i} className="bg-surface p-4">
                  <div className="flex items-center justify-between text-[11px] text-faint"><span>{ad.comp}</span><span className={ad.days > 30 ? 'text-success' : ''}>running {ad.days} days</span></div>
                  <div className="mt-2 text-[13px] font-medium">{ad.hook}</div>
                  <div className="mt-2 flex gap-1.5"><Badge>{ad.angle}</Badge><Badge>{ad.format}</Badge></div>
                  {can('strategy') && <button onClick={() => { setBrandId(c.id); navigate('/strategy') }} className="mt-3 text-xs text-muted hover:text-fg cursor-pointer">Counter this angle →</button>}
                </div>
              ))}
            </div>
          </Card>
          {angles[c.id] && (
            <Card className="mt-4">
              <CardHeader title="Gaps you can use" sub="Angles competitors don't own yet" />
              <div className="grid gap-px bg-line md:grid-cols-3">
                {angles[c.id].map((a) => <div key={a.title} className="bg-surface p-4"><div className="text-[13px] font-medium">{a.title}</div><div className="mt-1 text-xs text-muted">{a.reason}</div></div>)}
              </div>
            </Card>
          )}
          <Modal open={open} onClose={() => setOpen(false)} title={`Track a competitor for ${c.name}`} footer={<><Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button><Button variant="primary" onClick={() => {
            if (!compName.trim()) return
            addCompetitor({ client: c.id, name: compName.trim(), activeAds: 0, newAds7d: 0, topAngle: 'Scanning…', formats: '—', sov: 5, trend: [0, 0, 0, 0, 0, 0, 0, 1], latest: [] })
            setOpen(false); setCompName(''); setCompUrl(''); toast('Competitor Radar will scan this brand within 6 hours')
          }}>Start tracking</Button></>}>
            <Field label="Brand name"><input autoFocus value={compName} onChange={(e) => setCompName(e.target.value)} className={inputCls} /></Field>
            <Field label="Website or Facebook page" hint="Used to find their ads in the Meta Ad Library and TikTok Creative Center."><input value={compUrl} onChange={(e) => setCompUrl(e.target.value)} className={inputCls} placeholder="https://" /></Field>
          </Modal>
        </>
      )}

      {tab === 'ads' && (
        <Card>
          <CardHeader title={`Ads (${clientAds.length})`} sub="Last 7 days, all platforms" />
          <div className="overflow-x-auto">
            <table className="w-full text-[13px]">
              <thead><tr className="border-b border-line text-left text-xs text-faint">{['Ad', 'Platform', 'Status', 'Spend', 'ROAS', 'CPA', 'Freq.', 'Trend'].map((h) => <th key={h} className="px-4 py-2.5 font-medium">{h}</th>)}</tr></thead>
              <tbody>
                {clientAds.map((a) => (
                  <tr key={a.id} className="border-b border-line last:border-0">
                    <td className="px-4 py-3 font-mono text-[12px]">{a.name}</td>
                    <td className="px-4 py-3 text-muted">{a.platform}</td>
                    <td className="px-4 py-3"><Badge tone={a.status === 'Active' ? 'success' : a.status === 'Learning' ? 'accent' : 'neutral'}>{a.status}</Badge></td>
                    <td className="tnum px-4 py-3">AED {Math.round(a.m.spend).toLocaleString()}</td>
                    <td className={cx('tnum px-4 py-3', a.m.roas >= 3 ? 'text-success' : a.m.roas < 2 ? 'text-danger' : '')}>{a.m.roas.toFixed(2)}x</td>
                    <td className="tnum px-4 py-3">{a.m.purchases ? `AED ${Math.round(a.m.cpa)}` : '-'}</td>
                    <td className="tnum px-4 py-3">{a.m.freq.toFixed(2)}</td>
                    <td className="px-4 py-3"><Sparkline data={a.trend} color={a.m.roas >= 3 ? 'var(--success)' : 'var(--danger)'} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {tab === 'connections' && <ClientConnectionsPanel clientId={c.id} clientName={c.name} />}

      {tab === 'team' && (
        <div className="grid gap-6 xl:grid-cols-2">
          <Card>
            <CardHeader title="People on this account" />
            <div className="divide-y divide-line">
              {team.map((u) => <div key={u.id} className="flex items-center gap-3 px-5 py-3 text-[13px]"><Avatar name={u.name} /><div className="flex-1">{u.name}<div className="text-[11px] text-faint">{roleLabel(u.role)}</div></div></div>)}
            </div>
          </Card>
          <Card>
            <CardHeader title="Agents working for this client" />
            <div className="divide-y divide-line">
              {agents.filter((a) => a.status === 'running' || a.status === 'waiting').map((a) => <div key={a.id} className="flex items-center gap-3 px-5 py-3 text-[13px]"><Bot size={14} className="text-faint" /><span className="flex-1">{a.name}</span><LiveDot tone={a.status === 'running' ? 'success' : 'warning'} /></div>)}
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}
