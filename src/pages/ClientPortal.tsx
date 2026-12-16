import { useEffect, useMemo, useRef, useState } from 'react'
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis } from 'recharts'
import {
  ArrowLeft, ArrowRight, Bell, CalendarDays, Check, CheckCircle2, Download, Eye, FileText, FolderOpen, Image as ImageIcon,
  LogOut, MessageSquare, Play, Send, ShieldCheck, TrendingDown, TrendingUp,
} from 'lucide-react'
import { brandById } from '../data/mock'
import { adMetrics, mergeDays, sumDays, type AdRow } from '../data/campaigns'
import { contactFor, upcoming, useChat, weekActivity } from '../data/portal'
import { useApp } from '../components/AppState'
import { BrandLogo } from '../components/BrandLogo'
import { Avatar, Button, Card, cx } from '../components/ui'
import { CreativeTile, ProductShape, modelPhoto, type Format } from '../components/CreativeTile'
import { ToolIcon } from '../components/ToolIcon'
import { roleLabel } from '../data/mock'

type Tab = 'overview' | 'ads' | 'approvals' | 'results' | 'messages' | 'files'
const tabs: { id: Tab; label: string }[] = [
  { id: 'overview', label: 'Overview' }, { id: 'ads', label: 'Live ads' }, { id: 'approvals', label: 'Approvals' },
  { id: 'results', label: 'Results' }, { id: 'messages', label: 'Messages' }, { id: 'files', label: 'Files' },
]
const aed = (n: number) => `AED ${Math.round(n).toLocaleString()}`
const pct = (a: number, b: number) => (b ? ((a - b) / b) * 100 : 0)
const approvalFormats: Format[] = ['4:5', '1:1', '9:16', '4:5', '1:1', '4:5']

export default function ClientPortal({ brandId, mode, onExit }: { brandId: string; mode: 'client' | 'preview'; onExit: () => void }) {
  const { users, campaigns, portal, updatePortalItem, addBatch, addTask, toast } = useApp()
  const b = brandById(brandId)
  const contact = contactFor(b.id, b.name)
  const first = contact.name.split(' ')[0]
  const [tab, setTab] = useState<Tab>('overview')
  useEffect(() => { window.scrollTo(0, 0) }, [tab])

  const team = users.filter((u) => u.status !== 'disabled' && u.role !== 'owner' && u.clients.includes(b.id))
  const am = team.find((u) => u.role === 'account_manager')
  const lead = team.find((u) => u.role === 'creative_lead')
  const buyer = team.find((u) => u.role === 'media_buyer')
  const owner = users.find((u) => u.role === 'owner')
  const contacts = [am, buyer, lead].filter(Boolean) as typeof users
  const { msgs, add } = useChat(b.id, { am: am?.id, lead: lead?.id, buyer: buyer?.id }, b.products[0].name)

  const camps = campaigns.filter((c) => c.client === b.id)
  const ads = camps.flatMap((c) => c.adsets.flatMap((s) => s.ads.map((a) => ({ a, platform: c.platform }))))
  const all = ads.map((x) => x.a)
  const days = mergeDays(all, 60)
  const now = sumDays(days.slice(-30)), prev = sumDays(days.slice(0, 30))
  const chart = days.slice(-30).map((d) => ({ date: d.date, revenue: d.revenue }))
  const live = ads.filter((x) => x.a.status !== 'Paused')
  const mine = portal.filter((p) => p.client === b.id)
  const waiting = mine.filter((p) => p.kind === 'batch' && p.status === 'waiting')
  const unread = 1

  const go = (t: Tab) => setTab(t)
  const sendMsg = (to: string | undefined, text: string) => {
    if (!text.trim()) return
    add({ from: 'client', text: text.trim() })
    const who = users.find((u) => u.id === to) ?? am
    if (who) {
      addTask({ title: `Client message (${b.name}): ${text.trim().slice(0, 70)}`, client: b.id, assignee: who.id, module: 'portal', status: 'todo', due: 'Today', source: 'Client' })
      setTimeout(() => add({ from: who.id, text: `Thanks ${first}, got it. I will come back to you today with an update.` }), 1600)
    }
  }

  return (
    <div className="min-h-full bg-bg">
      {mode === 'preview' && (
        <div className="sticky top-0 z-50 flex items-center gap-3 bg-[#1c1d1f] px-5 py-2.5 text-[13px] text-white/85">
          <Eye size={15} /> <span>Preview: this is exactly what <b className="font-medium text-white">{contact.name}</b> from {b.name} sees.</span>
          <button onClick={onExit} className="ml-auto flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-[12px] font-medium text-white hover:bg-white/20 cursor-pointer"><ArrowLeft size={13} /> Back to VIKST OS</button>
        </div>
      )}

      <header className={cx('sticky z-40 border-b border-line/70 bg-surface/80 backdrop-blur-md', mode === 'preview' ? 'top-[44px]' : 'top-0')}>
        <div className="mx-auto flex max-w-[1240px] items-center gap-6 px-6 py-3.5">
          <div className="flex items-center gap-3">
            <BrandLogo brand={b} size={36} />
            <div className="leading-tight">
              <div className="text-[15px] font-semibold">{b.name}</div>
              <div className="flex items-center gap-1.5 text-[11px] text-faint">Client portal by <img src="/vikst-logo.png" alt="VIKST" className="logo-img h-[9px] w-auto" /></div>
            </div>
          </div>
          <nav className="hidden flex-1 justify-center md:flex">
            <div className="flex rounded-full border border-line bg-surface-2 p-1">
              {tabs.map((t) => (
                <button key={t.id} onClick={() => go(t.id)} className={cx('relative rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors cursor-pointer', tab === t.id ? 'bg-surface text-fg shadow-[0_1px_2px_rgba(0,0,0,0.08)]' : 'text-muted hover:text-fg')}>
                  {t.label}
                  {t.id === 'approvals' && waiting.length > 0 && <span className="ml-1.5 rounded-full bg-accent px-1.5 text-[10px] text-accent-fg">{waiting.length}</span>}
                  {t.id === 'messages' && unread > 0 && tab !== 'messages' && <span className="absolute right-2 top-1.5 h-1.5 w-1.5 rounded-full bg-accent" />}
                </button>
              ))}
            </div>
          </nav>
          <div className="ml-auto flex items-center gap-2 md:ml-0">
            <button className="relative rounded-full p-2 text-muted hover:bg-surface-2 hover:text-fg cursor-pointer" onClick={() => go('approvals')}><Bell size={17} />{waiting.length > 0 && <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-accent" />}</button>
            <div className="flex items-center gap-2 rounded-full border border-line py-1 pl-1 pr-3">
              <Avatar name={contact.name} size={28} />
              <span className="hidden text-[13px] font-medium sm:inline">{first}</span>
            </div>
            {mode === 'client' && <button title="Sign out" onClick={onExit} className="rounded-full p-2 text-muted hover:bg-surface-2 hover:text-fg cursor-pointer"><LogOut size={16} /></button>}
          </div>
        </div>
        <div className="flex gap-1 overflow-x-auto px-4 pb-2 md:hidden">
          {tabs.map((t) => <button key={t.id} onClick={() => go(t.id)} className={cx('shrink-0 rounded-full px-3 py-1 text-[12px]', tab === t.id ? 'bg-primary text-primary-fg' : 'text-muted')}>{t.label}</button>)}
        </div>
      </header>

      <main className="mx-auto max-w-[1240px] px-6 py-10">
        <div key={tab} className="page-in">
          {tab === 'overview' && (
            <Overview b={b} first={first} now={now} prev={prev} chart={chart} liveCount={live.length} waiting={waiting.length} go={go} contacts={contacts} owner={owner} />
          )}
          {tab === 'ads' && <LiveAds b={b} ads={live} accountRoas={now.roas} />}
          {tab === 'approvals' && <Approvals b={b} items={mine} lead={lead} onApprove={(id, title) => {
            updatePortalItem(id, { status: 'approved' })
            addBatch({ client: b.id, count: parseInt(title) || 12, kind: 'Statics', formats: ['4:5', '1:1', '9:16'], langs: ['EN', 'AR'], from: 'Client approval', createdBy: contact.name })
            toast('Approved. VIKST schedules them to go live.')
          }} onChanges={(id, note) => {
            updatePortalItem(id, { status: 'changes', note })
            if (lead) addTask({ title: `Client feedback: ${note || 'changes requested'}`, client: b.id, assignee: lead.id, module: 'creative', status: 'todo', due: 'Tomorrow', source: 'Client' })
            toast(`Sent to ${lead?.name ?? 'the creative team'}`)
          }} />}
          {tab === 'results' && <Results b={b} now={now} prev={prev} reports={mine.filter((p) => p.kind === 'report')} toast={toast} />}
          {tab === 'messages' && <Messages b={b} msgs={msgs} contacts={contacts} contactName={contact.name} users={users} onSend={sendMsg} />}
          {tab === 'files' && <Files b={b} items={mine} toast={toast} />}
        </div>
      </main>

      <footer className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-3 px-6 pb-10 text-[12px] text-faint">
        <ShieldCheck size={13} /> Your data is private to {b.name} and your VIKST team. Ads always run in your own ad accounts.
        <span className="ml-auto">Prototype · fictional data</span>
      </footer>
    </div>
  )
}

type M = ReturnType<typeof sumDays>
type U = ReturnType<typeof useApp>['users'][number]

function Delta({ v, invert }: { v: number; invert?: boolean }) {
  if (Math.abs(v) < 3) return <span className="inline-flex items-center gap-1 whitespace-nowrap text-[12px] font-medium text-muted">About the same</span>
  const good = invert ? v < 0 : v > 0
  const Icon = v >= 0 ? TrendingUp : TrendingDown
  return <span className={cx('inline-flex items-center gap-1 text-[12px] font-medium', good ? 'text-success' : 'text-warning')}><Icon size={13} />{v >= 0 ? '+' : ''}{v.toFixed(0)}%</span>
}

function Overview({ b, first, now, prev, chart, liveCount, waiting, go, contacts, owner }: { b: ReturnType<typeof brandById>; first: string; now: M; prev: M; chart: { date: string; revenue: number }[]; liveCount: number; waiting: number; go: (t: Tab) => void; contacts: U[]; owner?: U }) {
  const model = modelPhoto(b)
  const change = pct(now.revenue, prev.revenue)
  const up = change >= 3
  const steady = !up && change > -15
  const hour = 9
  return (
    <div className="space-y-8">
      <div className="relative overflow-hidden rounded-[28px] p-8 md:p-10" style={{ background: b.colors.bg, color: b.colors.fg }}>
        {model && <img src={model} alt="" className="absolute inset-y-0 right-0 hidden h-full w-[42%] object-cover md:block" style={{ maskImage: 'linear-gradient(to right, transparent, #000 45%)', WebkitMaskImage: 'linear-gradient(to right, transparent, #000 45%)' }} />}
        <div className="relative max-w-xl">
          <div className="text-[13px] opacity-70">{hour < 12 ? 'Good morning' : 'Good afternoon'}, {first}</div>
          <h1 className="mt-2 text-[30px] font-semibold leading-tight tracking-tight">{up ? 'Your ads are doing well this month.' : steady ? 'A steady month. The holiday push starts this week.' : 'A slower month. Here is what we are doing about it.'}</h1>
          <p className="mt-3 text-[15px] leading-relaxed opacity-80">Your ads brought in <b className="font-semibold">{aed(now.revenue)}</b> in the last 30 days{Math.abs(change) < 3 ? ', about the same as the month before' : `, ${Math.abs(change).toFixed(0)}% ${change > 0 ? 'more' : 'less'} than the month before`}. {waiting > 0 ? `${waiting} ${waiting === 1 ? 'batch is' : 'batches are'} waiting for your approval.` : 'Nothing is waiting for you.'}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {waiting > 0 && <button onClick={() => go('approvals')} className="flex items-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-semibold cursor-pointer" style={{ background: b.colors.accent, color: b.colors.bg }}>Review creatives <ArrowRight size={14} /></button>}
            <button onClick={() => go('messages')} className="flex items-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-medium cursor-pointer" style={{ background: `${b.colors.fg}1a` }}><MessageSquare size={14} /> Message your team</button>
          </div>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ['Sales from ads', aed(now.revenue), pct(now.revenue, prev.revenue), false],
          ['Return on ad spend', `${now.roas.toFixed(1)}x`, pct(now.roas, prev.roas), false],
          ['Orders from ads', now.purchases.toLocaleString(), pct(now.purchases, prev.purchases), false],
          ['Ad spend', aed(now.spend), pct(now.spend, prev.spend), false],
        ].map(([k, v, d]) => (
          <Card key={k as string} className="p-6">
            <div className="text-[13px] text-muted">{k as string}</div>
            <div className="tnum mt-2 text-[26px] font-semibold tracking-tight">{v as string}</div>
            <div className="mt-1 flex items-center gap-2"><Delta v={d as number} /><span className="text-[12px] text-faint">vs previous 30 days</span></div>
          </Card>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <Card className="p-6">
          <div className="flex items-baseline justify-between"><div className="font-semibold">Sales from ads, last 30 days</div><button onClick={() => go('results')} className="text-[13px] font-medium text-accent cursor-pointer">Full results</button></div>
          <div className="mt-5 h-56">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chart} margin={{ left: 14, right: 14, top: 5, bottom: 0 }}>
                <defs><linearGradient id="rev" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="var(--accent)" stopOpacity={0.25} /><stop offset="1" stopColor="var(--accent)" stopOpacity={0} /></linearGradient></defs>
                <XAxis dataKey="date" tick={{ fontSize: 11, fill: 'var(--faint)' }} axisLine={false} tickLine={false} interval={6} />
                <Tooltip formatter={(v) => aed(Number(v))} contentStyle={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, fontSize: 12 }} />
                <Area type="monotone" dataKey="revenue" stroke="var(--accent)" strokeWidth={2} fill="url(#rev)" isAnimationActive={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card className="p-6">
          <div className="font-semibold">What we did this week</div>
          <ol className="mt-4 space-y-3.5">
            {weekActivity(b.products[0].name).map((x) => (
              <li key={x.text} className="flex gap-3 text-[13.5px]"><span className="w-16 shrink-0 text-faint">{x.day}</span><span>{x.text}</span></li>
            ))}
          </ol>
        </Card>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <Card className="p-6">
          <div className="flex items-center justify-between"><div className="font-semibold">Running now</div><button onClick={() => go('ads')} className="text-[13px] font-medium text-accent cursor-pointer">See ads</button></div>
          <div className="tnum mt-3 text-[40px] font-semibold tracking-tight">{liveCount}</div>
          <div className="text-[13px] text-muted">ads live on Meta, TikTok and Snapchat, all in your own ad accounts</div>
        </Card>
        <Card className="p-6">
          <div className="flex items-center gap-2 font-semibold"><CalendarDays size={16} className="text-muted" /> Coming up</div>
          <div className="mt-4 space-y-3">
            {upcoming.map((u) => <div key={u.title} className="flex gap-3 text-[13.5px]"><span className="w-14 shrink-0 font-medium">{u.date}</span><div><div>{u.title}</div><div className="text-[12px] text-faint">{u.note}</div></div></div>)}
          </div>
        </Card>
        <Card className="p-6">
          <div className="font-semibold">Your VIKST team</div>
          <div className="mt-4 space-y-3">
            {[...contacts, ...(owner ? [owner] : [])].map((u) => (
              <div key={u.id} className="flex items-center gap-3">
                <Avatar name={u.name} size={36} />
                <div className="min-w-0 flex-1"><div className="text-[13.5px] font-medium">{u.name}</div><div className="text-[12px] text-faint">{u.role === 'owner' ? 'Founder, VIKST' : roleLabel(u.role)}</div></div>
                <button onClick={() => go('messages')} className="rounded-full border border-line p-2 text-muted hover:text-fg cursor-pointer" title={`Message ${u.name}`}><MessageSquare size={14} /></button>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}

function LiveAds({ b, ads, accountRoas }: { b: ReturnType<typeof brandById>; ads: { a: AdRow; platform: string }[]; accountRoas: number }) {
  const [plat, setPlat] = useState('All')
  const rows = ads.map((x) => ({ ...x, m: adMetrics(x.a, 30) })).filter((x) => plat === 'All' || x.platform === plat).sort((x, y) => y.m.revenue - x.m.revenue)
  const platforms = ['All', ...Array.from(new Set(ads.map((x) => x.platform)))]
  const verdict = (a: AdRow, roas: number) => a.status === 'Learning' ? ['Just started', 'text-muted'] : roas >= accountRoas * 1.15 ? ['Doing great', 'text-success'] : roas >= accountRoas * 0.7 ? ['Doing fine', 'text-fg'] : ['Being replaced', 'text-warning']
  return (
    <div>
      <div className="mb-8 flex flex-wrap items-end gap-4">
        <div><h1 className="text-[28px] font-semibold tracking-tight">Live ads</h1><p className="mt-1 text-[15px] text-muted">Everything running for {b.name} right now, best sellers first.</p></div>
        <div className="ml-auto flex gap-2">{platforms.map((p) => <button key={p} onClick={() => setPlat(p)} className={cx('flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[13px] font-medium cursor-pointer', plat === p ? 'border-primary bg-primary text-primary-fg' : 'border-line bg-surface text-muted hover:text-fg')}>{p !== 'All' && <ToolIcon name={p.toLowerCase()} size={13} mono={plat === p} />}{p}</button>)}</div>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {rows.slice(0, 16).map(({ a, platform, m }, i) => {
          const [v, c] = verdict(a, m.roas)
          return (
            <Card key={a.id} className="lift overflow-hidden">
              <div className="relative bg-surface-2 p-4">
                <div className="mx-auto max-w-[180px]"><CreativeTile brand={b} productIdx={a.creative.productIdx} headlineIdx={a.creative.headlineIdx} format="4:5" lang={a.creative.lang} variant={a.creative.variant} /></div>
                {a.kind === 'Video' && <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white"><Play size={16} /></div>}
                <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-surface/95 px-2.5 py-1 text-[11px] font-medium shadow-sm"><ToolIcon name={platform.toLowerCase()} size={12} />{platform}</div>
                {i === 0 && plat === 'All' && <div className="absolute right-3 top-3 rounded-full bg-accent px-2.5 py-1 text-[11px] font-medium text-accent-fg">Best seller</div>}
              </div>
              <div className="p-4">
                <div className={cx('text-[13px] font-semibold', c)}>{v}</div>
                <div className="mt-0.5 text-[12px] text-faint">{a.kind === 'Video' ? 'Video' : 'Image'} · {a.creative.lang === 'ar' ? 'Arabic' : 'English'} · {b.products[a.creative.productIdx]?.name}</div>
                <div className="mt-3 grid grid-cols-3 gap-2 border-t border-line pt-3 text-[12px]">
                  <div><div className="text-faint">Sales</div><div className="tnum font-medium">{Math.round(m.revenue / 1000)}k</div></div>
                  <div><div className="text-faint">Orders</div><div className="tnum font-medium">{m.purchases}</div></div>
                  <div><div className="text-faint">Return</div><div className="tnum font-medium">{m.roas.toFixed(1)}x</div></div>
                </div>
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}

function Approvals({ b, items, lead, onApprove, onChanges }: { b: ReturnType<typeof brandById>; items: ReturnType<typeof useApp>['portal']; lead?: U; onApprove: (id: string, title: string) => void; onChanges: (id: string, note: string) => void }) {
  const [noteFor, setNoteFor] = useState<string | null>(null)
  const [note, setNote] = useState('')
  const waiting = items.filter((p) => p.kind === 'batch' && p.status === 'waiting')
  const done = items.filter((p) => p.kind === 'batch' && p.status !== 'waiting')
  return (
    <div>
      <h1 className="text-[28px] font-semibold tracking-tight">Approvals</h1>
      <p className="mt-1 text-[15px] text-muted">New creatives from your team. Approve them, or tell us what to change. Nothing goes live without your OK.</p>
      <div className="mt-8 space-y-6">
        {waiting.length === 0 && <Card className="flex items-center gap-4 p-8"><CheckCircle2 size={22} className="text-success" /><div><div className="font-semibold">You are all caught up</div><div className="text-[13px] text-muted">New creatives appear here as soon as the team shares them.</div></div></Card>}
        {waiting.map((p, pi) => (
          <Card key={p.id} className="overflow-hidden">
            <div className="flex flex-wrap items-center gap-4 px-6 py-5">
              <div><div className="text-[17px] font-semibold">{p.title}</div><div className="text-[13px] text-muted">Shared {p.date}{lead ? ` by ${lead.name}` : ''}</div></div>
              <div className="ml-auto flex gap-2">
                <Button variant="ghost" onClick={() => setNoteFor(noteFor === p.id ? null : p.id)}><MessageSquare size={14} /> Ask for changes</Button>
                <Button variant="ai" onClick={() => onApprove(p.id, p.title)}><Check size={14} /> Approve all</Button>
              </div>
            </div>
            <div className="grid grid-cols-3 items-center gap-4 bg-surface-2 p-6 md:grid-cols-6">
              {approvalFormats.map((f, i) => <CreativeTile key={i} brand={b} productIdx={i + pi} headlineIdx={i} format={f} variant={i + pi + 3} lang={i % 3 === 2 ? 'ar' : 'en'} />)}
            </div>
            {noteFor === p.id && (
              <div className="flex gap-2 border-t border-line p-4">
                <input autoFocus value={note} onChange={(e) => setNote(e.target.value)} placeholder="What should change? e.g. use the gold bottle, bigger price" className="h-10 flex-1 rounded-full border border-line bg-surface-2 px-4 text-[13px] outline-none focus:border-fg/40" />
                <Button variant="primary" onClick={() => { onChanges(p.id, note); setNoteFor(null); setNote('') }}><Send size={13} /> Send</Button>
              </div>
            )}
          </Card>
        ))}
        {done.length > 0 && (
          <Card>
            <div className="border-b border-line px-6 py-4 font-semibold">Earlier</div>
            <div className="divide-y divide-line">{done.map((p) => <div key={p.id} className="flex items-center gap-3 px-6 py-3.5 text-[13.5px]"><ImageIcon size={15} className="text-faint" /><span className="flex-1">{p.title}</span><span className={cx('text-[12px] font-medium', p.status === 'approved' ? 'text-success' : 'text-warning')}>{p.status === 'approved' ? 'Approved' : 'Changes asked'}</span><span className="text-[12px] text-faint">{p.date}</span></div>)}</div>
          </Card>
        )}
      </div>
    </div>
  )
}

function Results({ b, now, prev, reports, toast }: { b: ReturnType<typeof brandById>; now: M; prev: M; reports: ReturnType<typeof useApp>['portal']; toast: (s: string) => void }) {
  const rows: [string, string, string, number, boolean?][] = [
    ['Sales from ads', aed(now.revenue), aed(prev.revenue), pct(now.revenue, prev.revenue)],
    ['Orders', now.purchases.toLocaleString(), prev.purchases.toLocaleString(), pct(now.purchases, prev.purchases)],
    ['Return on ad spend', `${now.roas.toFixed(2)}x`, `${prev.roas.toFixed(2)}x`, pct(now.roas, prev.roas)],
    ['Cost per order', aed(now.cpa), aed(prev.cpa), pct(now.cpa, prev.cpa), true],
    ['People reached', Math.round(now.reach).toLocaleString(), Math.round(prev.reach).toLocaleString(), pct(now.reach, prev.reach)],
    ['Ad spend', aed(now.spend), aed(prev.spend), pct(now.spend, prev.spend), true],
  ]
  const list = [...reports.map((r) => ({ t: r.title, d: r.date })), { t: 'Monthly report · November', d: '2 Dec' }, { t: 'Weekly report · 24–30 Nov', d: '1 Dec' }, { t: 'Monthly report · October', d: '3 Nov' }]
  return (
    <div>
      <h1 className="text-[28px] font-semibold tracking-tight">Results</h1>
      <p className="mt-1 text-[15px] text-muted">The last 30 days next to the 30 days before. In plain numbers.</p>
      <div className="mt-8 grid items-start gap-5 lg:grid-cols-[1.5fr_1fr]">
        <Card>
          <div className="grid grid-cols-[1.4fr_1fr_1fr_120px] gap-4 border-b border-line px-6 py-3 text-[12px] font-medium text-faint"><span /><span>Last 30 days</span><span>30 days before</span><span className="text-right">Change</span></div>
          <div className="divide-y divide-line">
            {rows.map(([k, a, p2, d, inv]) => <div key={k} className="grid grid-cols-[1.4fr_1fr_1fr_120px] items-center gap-4 px-6 py-4 text-[14px]"><span className="font-medium">{k}</span><span className="tnum">{a}</span><span className="tnum text-muted">{p2}</span><span className="text-right"><Delta v={d} invert={inv} /></span></div>)}
          </div>
        </Card>
        <Card className="p-6">
          <div className="font-semibold">In short</div>
          <p className="mt-3 text-[14px] leading-relaxed text-muted">Your ads brought in {aed(now.revenue)} from {now.purchases.toLocaleString()} orders. Every dirham in ads returned {now.roas.toFixed(1)} dirhams in sales. The Arabic versions of your best ads keep winning, so we are making more of them for the holidays.</p>
          <div className="mt-5 flex items-center gap-2 border-t border-line pt-4 text-[12px] text-faint"><BrandLogo brand={b} size={18} round /> Checked by your account manager</div>
        </Card>
      </div>
      <Card className="mt-5">
        <div className="border-b border-line px-6 py-4 font-semibold">Reports</div>
        <div className="divide-y divide-line">
          {list.map((r) => <div key={r.t} className="flex items-center gap-3 px-6 py-3.5 text-[13.5px]"><FileText size={15} className="text-faint" /><span className="flex-1">{r.t}</span><span className="text-[12px] text-faint">{r.d}</span><button onClick={() => toast('PDF downloaded (demo)')} className="flex items-center gap-1.5 rounded-full border border-line px-3 py-1 text-[12px] font-medium hover:border-line-strong cursor-pointer"><Download size={12} /> PDF</button></div>)}
        </div>
      </Card>
    </div>
  )
}

function Messages({ b, msgs, contacts, contactName, users, onSend }: { b: ReturnType<typeof brandById>; msgs: { id: string; from: string; text: string; time: string }[]; contacts: U[]; contactName: string; users: U[]; onSend: (to: string | undefined, text: string) => void }) {
  const [to, setTo] = useState(contacts[0]?.id)
  const [text, setText] = useState('')
  const end = useRef<HTMLDivElement>(null)
  useEffect(() => { end.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }) }, [msgs.length])
  const who = useMemo(() => Object.fromEntries(users.map((u) => [u.id, u])), [users])
  const target = contacts.find((c) => c.id === to)
  return (
    <div>
      <h1 className="text-[28px] font-semibold tracking-tight">Messages</h1>
      <p className="mt-1 text-[15px] text-muted">One conversation with your whole team. Pick who it is for and the right person picks it up.</p>
      <div className="mt-8 grid gap-5 lg:grid-cols-[280px_1fr]">
        <Card className="p-3">
          <div className="px-3 pb-2 pt-1 text-[12px] font-medium text-faint">Send to</div>
          {contacts.map((c) => (
            <button key={c.id} onClick={() => setTo(c.id)} className={cx('flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left cursor-pointer', to === c.id ? 'bg-surface-2' : 'hover:bg-surface-2/60')}>
              <div className="relative"><Avatar name={c.name} size={36} /><span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-surface bg-success" /></div>
              <div className="min-w-0"><div className="text-[13.5px] font-medium">{c.name}</div><div className="text-[12px] text-faint">{roleLabel(c.role)}</div></div>
            </button>
          ))}
          <div className="mt-2 border-t border-line px-3 pt-3 text-[12px] text-faint">Replies within 2 working hours, Sunday to Thursday.</div>
        </Card>
        <Card className="flex h-[560px] flex-col">
          <div className="flex-1 space-y-4 overflow-y-auto p-6">
            {msgs.map((m) => {
              const mine = m.from === 'client'
              const u = who[m.from]
              return (
                <div key={m.id} className={cx('flex gap-3', mine && 'flex-row-reverse')}>
                  {mine ? <Avatar name={contactName} size={32} /> : <Avatar name={u?.name ?? 'VIKST'} size={32} />}
                  <div className={cx('max-w-[70%]', mine && 'text-right')}>
                    <div className="mb-1 text-[11px] text-faint">{mine ? 'You' : `${u?.name ?? 'VIKST'} · ${u ? roleLabel(u.role) : ''}`} · {m.time}</div>
                    <div className={cx('inline-block rounded-2xl px-4 py-2.5 text-left text-[14px] leading-relaxed', mine ? 'bg-primary text-primary-fg' : 'bg-surface-2')}>{m.text}</div>
                  </div>
                </div>
              )
            })}
            <div ref={end} />
          </div>
          <form onSubmit={(e) => { e.preventDefault(); onSend(to, text); setText('') }} className="flex items-center gap-2 border-t border-line p-4">
            <input value={text} onChange={(e) => setText(e.target.value)} placeholder={`Message ${target?.name.split(' ')[0] ?? 'your team'}…`} className="h-11 flex-1 rounded-full border border-line bg-surface-2 px-5 text-[14px] outline-none focus:border-fg/40" />
            <button disabled={!text.trim()} className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-fg disabled:opacity-40 cursor-pointer"><Send size={16} /></button>
          </form>
        </Card>
      </div>
      <div className="sr-only">{b.name}</div>
    </div>
  )
}

function Files({ b, items, toast }: { b: ReturnType<typeof brandById>; items: ReturnType<typeof useApp>['portal']; toast: (s: string) => void }) {
  const model = modelPhoto(b)
  const groups: { title: string; files: { name: string; meta: string }[] }[] = [
    { title: 'Approved creatives', files: [...items.filter((p) => p.status === 'approved').map((p) => ({ name: p.title, meta: `Approved ${p.date} · ZIP` })), { name: 'November statics · 48 files', meta: '28 Nov · ZIP' }] },
    { title: 'Brand kit', files: [{ name: `${b.name} logo pack`, meta: 'SVG + PNG' }, { name: 'Brand guidelines', meta: 'PDF · 12 pages' }, { name: 'Approved headlines EN + AR', meta: 'Sheet' }] },
    { title: 'Agreements', files: [{ name: 'Retainer agreement 2026', meta: 'PDF · signed' }, { name: 'Ad account access confirmation', meta: 'PDF' }] },
  ]
  return (
    <div>
      <h1 className="text-[28px] font-semibold tracking-tight">Files</h1>
      <p className="mt-1 text-[15px] text-muted">Everything we made for you, in one place. Also synced to your Google Drive folder.</p>
      <div className="mt-8 grid gap-5 lg:grid-cols-[1fr_340px]">
        <div className="space-y-5">
          {groups.map((g) => (
            <Card key={g.title}>
              <div className="border-b border-line px-6 py-4 font-semibold">{g.title}</div>
              <div className="divide-y divide-line">{g.files.map((f) => <div key={f.name} className="flex items-center gap-3 px-6 py-3.5 text-[13.5px]"><FolderOpen size={15} className="text-faint" /><span className="flex-1">{f.name}</span><span className="text-[12px] text-faint">{f.meta}</span><button onClick={() => toast('Download started (demo)')} className="rounded-full p-1.5 text-muted hover:bg-surface-2 hover:text-fg cursor-pointer"><Download size={14} /></button></div>)}</div>
            </Card>
          ))}
        </div>
        <Card className="h-fit p-6">
          <div className="font-semibold">Your photos</div>
          <div className="mt-4 grid grid-cols-2 gap-2">
            {model && <img src={model} alt="" className="col-span-2 aspect-[4/3] w-full rounded-xl object-cover" />}
            {b.products.slice(0, 2).map((p) => <div key={p.name} className="aspect-square rounded-xl p-4" style={{ background: b.colors.bg }}><ProductShape shape={p.shape} photo={p.photo} color={b.colors.fg} accent={b.colors.accent} /></div>)}
          </div>
          <button onClick={() => toast('Upload opened (demo)')} className="mt-4 w-full rounded-full border border-dashed border-line-strong py-2.5 text-[13px] text-muted hover:text-fg cursor-pointer">Upload new product photos</button>
        </Card>
      </div>
    </div>
  )
}
