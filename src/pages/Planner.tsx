import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Plus, Video } from 'lucide-react'
import { brandById } from '../data/mock'
import { useApp } from '../components/AppState'
import { ToolIcon } from '../components/ToolIcon'
import { BrandMark, Button, Card, Field, Modal, PageHeader, Tabs, cx, inputCls } from '../components/ui'

type Ev = { id: string; day: number; start: number; end: number; title: string; client?: string; source: 'google' | 'vikst'; kind: 'call' | 'shoot' | 'launch' | 'internal' | 'deadline'; where?: string }

// The demo week always follows the real calendar: this Monday to Friday (next week on weekends).
const now = new Date()
const dow = now.getDay()
const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate() + (dow === 0 ? 1 : dow === 6 ? 2 : 1 - dow))
const dates = Array.from({ length: 5 }, (_, i) => new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + i))
const days = dates.map((d) => d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric' }))
const daysLong = dates.map((d) => d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }))
const todayIdx = dates.findIndex((d) => d.toDateString() === now.toDateString())
const weekLabel = `${dates[0].getDate()} ${dates[0].getMonth() !== dates[4].getMonth() ? dates[0].toLocaleDateString('en-GB', { month: 'long' }) + ' ' : ''}to ${dates[4].toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}`
const H0 = 8, H1 = 19, ROW = 56

const seed: Ev[] = [
  { id: 'e1', day: 0, start: 9, end: 9.5, title: 'Team stand-up', source: 'google', kind: 'internal', where: 'Office' },
  { id: 'e2', day: 0, start: 11, end: 12, title: 'Weekly call', client: 'oud-amber', source: 'google', kind: 'call', where: 'Google Meet' },
  { id: 'e3', day: 0, start: 14, end: 14.5, title: 'Royal Oud batch due', client: 'oud-amber', source: 'vikst', kind: 'deadline' },
  { id: 'e4', day: 1, start: 9, end: 9.5, title: 'Team stand-up', source: 'google', kind: 'internal', where: 'Office' },
  { id: 'e5', day: 1, start: 10, end: 13, title: 'UGC shoot, desert run', client: 'dune-active', source: 'google', kind: 'shoot', where: 'Al Qudra' },
  { id: 'e6', day: 1, start: 15, end: 15.75, title: 'Launch Eid set (paused)', client: 'noor-atelier', source: 'vikst', kind: 'launch' },
  { id: 'e7', day: 2, start: 9, end: 9.5, title: 'Team stand-up', source: 'google', kind: 'internal', where: 'Office' },
  { id: 'e8', day: 2, start: 10, end: 10.5, title: 'Intro with Dina', source: 'google', kind: 'internal', where: 'Office' },
  { id: 'e9', day: 2, start: 13, end: 14, title: 'Ramadan planning', client: 'qahwa-house', source: 'google', kind: 'call', where: 'Google Meet' },
  { id: 'e10', day: 2, start: 16, end: 16.5, title: 'Report review', client: 'marsa-swim', source: 'vikst', kind: 'deadline' },
  { id: 'e11', day: 3, start: 9, end: 9.5, title: 'Team stand-up', source: 'google', kind: 'internal', where: 'Office' },
  { id: 'e12', day: 3, start: 11, end: 12, title: 'Kickoff', client: 'zafran-pantry', source: 'google', kind: 'call', where: 'Office' },
  { id: 'e13', day: 3, start: 14, end: 15.5, title: 'Creative review, all clients', source: 'google', kind: 'internal', where: 'Office' },
  { id: 'e14', day: 4, start: 9, end: 9.5, title: 'Team stand-up', source: 'google', kind: 'internal', where: 'Office' },
  { id: 'e15', day: 4, start: 12, end: 13, title: 'Monthly review', client: 'sahra-skin', source: 'google', kind: 'call', where: 'Google Meet' },
  { id: 'e16', day: 4, start: 16, end: 16.5, title: 'Friday report', source: 'vikst', kind: 'deadline' },
]

const tone: Record<Ev['kind'], string> = {
  call: 'border-l-accent bg-accent/10',
  shoot: 'border-l-warning bg-warning/10',
  launch: 'border-l-success bg-success/10',
  internal: 'border-l-line-strong bg-surface-2',
  deadline: 'border-l-danger bg-danger/10',
}
const fmt = (h: number) => `${Math.floor(h)}:${h % 1 ? String(Math.round((h % 1) * 60)).padStart(2, '0') : '00'}`

export default function Planner() {
  const { myTools, toggleMyTool, toast, myClients } = useApp()
  const connected = myTools.includes('google_calendar')
  const [events, setEvents] = useState<Ev[]>(seed)
  const [view, setView] = useState<'week' | 'list'>('week')
  const [sel, setSel] = useState<Ev | null>(null)
  const [add, setAdd] = useState(false)
  const [form, setForm] = useState({ title: '', day: 0, start: 10, client: '' })
  const shown = events.filter((e) => connected || e.source === 'vikst')
  const hourNow = now.getHours() + now.getMinutes() / 60
  const nowLine = (Math.min(Math.max(hourNow, H0), H1) - H0) * ROW

  const create = () => {
    if (!form.title) return
    setEvents((e) => [...e, { id: 'n' + Date.now(), day: form.day, start: form.start, end: form.start + 1, title: form.title, client: form.client || undefined, source: connected ? 'google' : 'vikst', kind: form.client ? 'call' : 'internal' }])
    setAdd(false); setForm({ title: '', day: 0, start: 10, client: '' })
    toast(connected ? 'Event added and synced to Google Calendar' : 'Event added')
  }

  return (
    <div>
      <PageHeader title="Planner" sub="Your week: client calls, shoots, launches and deadlines in one view. Google Calendar syncs both ways."
        right={<Button variant="primary" onClick={() => setAdd(true)}><Plus size={14} /> New event</Button>} />

      {!connected && (
        <div className="mb-6 flex flex-wrap items-center gap-4 rounded-[var(--radius)] border border-line bg-surface px-6 py-4">
          <ToolIcon name="calendar" size={20} />
          <div className="flex-1 text-[13.5px]"><div className="font-medium">Connect Google Calendar</div><div className="text-muted">See your meetings next to VIKST deadlines and launches.</div></div>
          <Button onClick={() => { toggleMyTool('google_calendar'); toast('Google Calendar connected (demo)') }}>Connect</Button>
        </div>
      )}

      <div className="mb-6 flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-1">
          <button className="cursor-pointer rounded-md p-1.5 text-muted hover:bg-surface-2 hover:text-fg"><ChevronLeft size={16} /></button>
          <button className="cursor-pointer rounded-md p-1.5 text-muted hover:bg-surface-2 hover:text-fg"><ChevronRight size={16} /></button>
        </div>
        <div className="text-[15px] font-medium">{weekLabel}</div>
        <div className="ml-auto flex items-center gap-4">
          {connected && <span className="hidden items-center gap-1.5 text-[12px] text-faint sm:flex"><ToolIcon name="calendar" size={13} /> Synced with Google Calendar · <Link to="/settings" className="hover:text-fg">manage</Link></span>}
          <Tabs value={view} onChange={setView} tabs={[{ id: 'week', label: 'Week' }, { id: 'list', label: 'List' }]} />
        </div>
      </div>

      {view === 'week' ? (
        <Card className="overflow-x-auto">
          <div className="min-w-[760px]">
            <div className="grid grid-cols-[56px_repeat(5,1fr)] border-b border-line">
              <div />
              {days.map((d, i) => <div key={d} className={cx('px-3 py-3 text-[13px]', i === todayIdx ? 'font-medium' : 'text-muted')}>{d}{i === todayIdx && <span className="ml-2 text-[11px] text-accent">Today</span>}</div>)}
            </div>
            <div className="relative grid grid-cols-[56px_repeat(5,1fr)]" style={{ height: (H1 - H0) * ROW }}>
              <div>{Array.from({ length: H1 - H0 }, (_, i) => <div key={i} className="pr-2 text-right text-[11px] text-faint" style={{ height: ROW }}>{H0 + i}:00</div>)}</div>
              {days.map((d, di) => (
                <div key={d} className="relative border-l border-line">
                  {Array.from({ length: H1 - H0 }, (_, i) => <div key={i} className="border-b border-line/60" style={{ height: ROW }} />)}
                  {di === todayIdx && <div className="absolute inset-x-0 z-10 h-px bg-danger" style={{ top: nowLine }}><span className="absolute -left-1 -top-[3px] h-[7px] w-[7px] rounded-full bg-danger" /></div>}
                  {shown.filter((e) => e.day === di).map((e) => {
                    const b = e.client ? brandById(e.client) : null
                    return (
                      <button key={e.id} onClick={() => setSel(e)} className={cx('pop-in absolute inset-x-1.5 cursor-pointer overflow-hidden rounded-md border-l-2 px-2 py-1 text-left transition-[filter] hover:brightness-110', tone[e.kind])}
                        style={{ top: (e.start - H0) * ROW + 2, height: Math.max(24, (e.end - e.start) * ROW - 4) }}>
                        <div className="truncate text-[12px] font-medium">{e.title}</div>
                        <div className="truncate text-[11px] text-muted">{b ? b.name : fmt(e.start)}</div>
                      </button>
                    )
                  })}
                </div>
              ))}
            </div>
          </div>
        </Card>
      ) : (
        <Card>
          <div className="divide-y divide-line">
            {days.map((d, di) => (
              <div key={d} className="grid gap-2 px-6 py-5 md:grid-cols-[100px_1fr]">
                <div className="text-[13px] font-medium">{daysLong[di]}</div>
                <div className="space-y-2">
                  {shown.filter((e) => e.day === di).sort((a, b) => a.start - b.start).map((e) => (
                    <button key={e.id} onClick={() => setSel(e)} className="flex w-full cursor-pointer items-center gap-3 text-left text-[13px]">
                      <span className="tnum w-12 shrink-0 text-faint">{fmt(e.start)}</span>
                      <span className={cx('h-2 w-2 shrink-0 rounded-full', e.kind === 'call' ? 'bg-accent' : e.kind === 'shoot' ? 'bg-warning' : e.kind === 'launch' ? 'bg-success' : e.kind === 'deadline' ? 'bg-danger' : 'bg-faint')} />
                      <span className="flex-1">{e.title}</span>
                      {e.client && <span className="text-faint">{brandById(e.client).name}</span>}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      <div className="mt-4 flex flex-wrap gap-5 text-[12px] text-faint">
        {[['bg-accent', 'Client call'], ['bg-warning', 'Shoot'], ['bg-success', 'Launch'], ['bg-danger', 'Deadline from VIKST OS'], ['bg-faint', 'Internal']].map(([c, l]) => <span key={l} className="flex items-center gap-1.5"><span className={cx('h-2 w-2 rounded-full', c)} />{l}</span>)}
      </div>

      <Modal open={!!sel} onClose={() => setSel(null)} title={sel?.title}>
        {sel && (
          <div className="space-y-4 text-[13.5px]">
            <div className="text-muted">{daysLong[sel.day]} · {fmt(sel.start)} to {fmt(sel.end)}</div>
            {sel.client && <div className="flex items-center gap-2"><BrandMark brand={brandById(sel.client)} size={22} /> {brandById(sel.client).name}</div>}
            {sel.where && <div className="flex items-center gap-2 text-muted">{sel.where === 'Google Meet' ? <Video size={14} /> : null}{sel.where}</div>}
            <div className="flex items-center gap-2 text-[12px] text-faint">{sel.source === 'google' ? <><ToolIcon name="calendar" size={13} /> From Google Calendar</> : <><img src="/favicon.png" alt="" className="h-3.5 w-3.5 rounded-[3px]" /> From VIKST OS</>}</div>
          </div>
        )}
      </Modal>

      <Modal open={add} onClose={() => setAdd(false)} title="New event" footer={<><Button variant="ghost" onClick={() => setAdd(false)}>Cancel</Button><Button variant="primary" onClick={create}>Add event</Button></>}>
        <Field label="Title"><input autoFocus value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className={inputCls} placeholder="e.g. Shoot planning" /></Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Day"><select value={form.day} onChange={(e) => setForm({ ...form, day: Number(e.target.value) })} className={inputCls}>{days.map((d, i) => <option key={d} value={i}>{daysLong[i]}</option>)}</select></Field>
          <Field label="Start"><select value={form.start} onChange={(e) => setForm({ ...form, start: Number(e.target.value) })} className={inputCls}>{Array.from({ length: H1 - H0 - 1 }, (_, i) => H0 + i).map((h) => <option key={h} value={h}>{h}:00</option>)}</select></Field>
        </div>
        <Field label="Client (optional)"><select value={form.client} onChange={(e) => setForm({ ...form, client: e.target.value })} className={inputCls}><option value="">None</option>{myClients.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></Field>
      </Modal>
    </div>
  )
}
