import { useState } from 'react'
import { CalendarDays, Check, Eye, FileText, FolderOpen, MessageSquare, Send } from 'lucide-react'
import { brandById } from '../data/mock'
import { mergeDays, sumDays } from '../data/campaigns'
import { useApp } from '../components/AppState'
import { Badge, BrandMark, Button, Card, CardHeader, Empty, cx } from '../components/ui'
import { CreativeTile, type Format } from '../components/CreativeTile'

const formats: Format[] = ['4:5', '1:1', '9:16', '4:5', '1:1', '4:5']

export default function Portal() {
  const { brandId, toast, portal, updatePortalItem, addBatch, addTask, users, campaigns } = useApp()
  const b = brandById(brandId)
  const [req, setReq] = useState('')
  const [noteFor, setNoteFor] = useState<string | null>(null)
  const [note, setNote] = useState('')
  const mine = portal.filter((p) => p.client === b.id)
  const waiting = mine.filter((p) => p.kind === 'batch' && p.status === 'waiting')
  const files = mine.filter((p) => p.kind === 'report' || p.status === 'approved')
  const ads = campaigns.filter((c) => c.client === b.id).flatMap((c) => c.adsets.flatMap((s) => s.ads))
  const m = sumDays(mergeDays(ads, 30))
  const live = ads.filter((a) => a.status !== 'Paused').length
  const am = users.find((u) => u.role === 'account_manager' && u.clients.includes(b.id))
  const lead = users.find((u) => u.role === 'creative_lead')

  const approve = (id: string, title: string) => {
    updatePortalItem(id, { status: 'approved' })
    const count = parseInt(title) || 12
    addBatch({ client: b.id, count, kind: 'Statics', formats: ['4:5', '1:1', '9:16'], langs: ['EN', 'AR'], from: 'Client approval', createdBy: b.name })
    toast('Approved. The batch is now ready in the Launch Center.')
  }
  const changes = (id: string) => {
    updatePortalItem(id, { status: 'changes', note })
    if (lead) addTask({ title: `Client feedback: ${note || 'changes requested'}`, client: b.id, assignee: lead.id, module: 'creative', status: 'todo', due: 'Tomorrow', source: 'Client' })
    setNoteFor(null); setNote('')
    toast('Feedback sent. A task was created for the creative team.')
  }

  return (
    <div>
      <div className="no-print mb-4 flex items-center gap-2 rounded-lg border border-line bg-surface-2 px-4 py-2.5 text-[13px] text-muted">
        <Eye size={15} /> This is the portal {b.name} sees. Switch client at the top to see another one.
      </div>

      <div className="overflow-hidden rounded-[var(--radius)] border border-line">
        <div className="p-8" style={{ background: b.colors.bg, color: b.colors.fg }}>
          <div className="flex items-center gap-4">
            <BrandMark brand={b} size={52} />
            <div>
              <div className="text-xs opacity-70">Client portal · with VIKST</div>
              <div className="text-2xl font-medium">{b.name}</div>
            </div>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
            {[['Revenue from ads, 30 days', `AED ${Math.round(m.revenue).toLocaleString()}`], ['ROAS, 30 days', `${m.roas.toFixed(1)}x`], ['Ads live', String(live)], ['Waiting for your approval', String(waiting.length)]].map(([k, v]) => (
              <div key={k} className="rounded-xl p-4" style={{ background: `${b.colors.fg}14` }}>
                <div className="text-xs opacity-70">{k}</div>
                <div className="tnum mt-1 text-xl font-medium" style={{ color: k.startsWith('Waiting') && waiting.length ? b.colors.accent : undefined }}>{v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-[1.6fr_1fr]">
        <div className="space-y-4">
          {waiting.length === 0 && <Card><Empty icon={<Check size={18} />} title="Nothing waiting for approval" sub="New creatives shared from the Creative Engine appear here" /></Card>}
          {waiting.map((p, pi) => (
            <Card key={p.id}>
              <CardHeader title={p.title} sub={`Shared ${p.date} · approve or ask for changes`} right={<Button size="sm" variant="primary" onClick={() => approve(p.id, p.title)}><Check size={13} /> Approve all</Button>} />
              <div className="grid grid-cols-3 gap-3 p-5 md:grid-cols-6">
                {formats.map((f, i) => <CreativeTile key={i} brand={b} productIdx={i + pi} headlineIdx={i} format={f} variant={i + pi} lang={i % 3 === 2 ? 'ar' : 'en'} />)}
              </div>
              <div className="border-t border-line px-5 py-3">
                {noteFor === p.id ? (
                  <div className="flex gap-2">
                    <input autoFocus value={note} onChange={(e) => setNote(e.target.value)} placeholder="What should change? e.g. use the gold bottle, bigger price" className="flex-1 rounded-lg border border-line bg-surface-2 px-3 py-2 text-[13px] outline-none focus:border-line-strong" />
                    <Button size="sm" variant="primary" onClick={() => changes(p.id)}><Send size={12} /> Send</Button>
                  </div>
                ) : <Button size="sm" variant="ghost" onClick={() => setNoteFor(p.id)}><MessageSquare size={12} /> Ask for changes</Button>}
              </div>
            </Card>
          ))}
          {mine.filter((p) => p.status === 'changes').map((p) => (
            <div key={p.id} className="rounded-[var(--radius)] border border-line bg-surface-2 px-4 py-3 text-[13px] text-muted">Changes requested on <b className="font-medium text-fg">{p.title}</b>{p.note ? `: "${p.note}"` : ''}. The creative team is on it.</div>
          ))}
        </div>

        <div className="space-y-4">
          <Card>
            <CardHeader title="Ask VIKST something" sub={am ? `Goes to ${am.name}, your account manager` : 'Goes to your account manager'} />
            <div className="p-4">
              <textarea value={req} onChange={(e) => setReq(e.target.value)} placeholder="e.g. We launch a new Eid gift set on 1 March, can we prepare a campaign?" className="h-24 w-full resize-none rounded-lg border border-line bg-surface-2 p-3 text-sm outline-none placeholder:text-faint focus:border-line-strong" />
              <Button variant="primary" className="mt-2 w-full" disabled={!req.trim()} onClick={() => { if (am) addTask({ title: `Client request: ${req.trim()}`, client: b.id, assignee: am.id, module: 'portal', status: 'todo', due: 'Tomorrow', source: 'Client' }); setReq(''); toast('Request sent. It is now a task for the account manager.') }}><Send size={14} /> Send request</Button>
            </div>
          </Card>
          <Card>
            <CardHeader title="Coming up" icon={<CalendarDays size={16} />} />
            <div className="space-y-2 p-4 text-[13px]">
              {[['16 Dec', 'New creative batch goes live', 'Scheduled'], ['18 Dec', 'Arabic creative test', 'In production'], ['22 Dec', 'Monthly strategy call', 'Booked']].map(([d, t, st]) => (
                <div key={t} className="flex items-center gap-3"><span className="w-12 text-xs text-faint">{d}</span><span className="flex-1">{t}</span><Badge>{st}</Badge></div>
              ))}
            </div>
          </Card>
          <Card>
            <CardHeader title="Files & reports" icon={<FolderOpen size={16} />} />
            <div className="space-y-1 p-3 text-[13px]">
              {files.length === 0 && <div className="px-2 py-2 text-muted">No files yet</div>}
              {files.map((f) => (
                <div key={f.id} className={cx('flex items-center gap-2 rounded-lg px-2 py-2 text-muted')}>
                  <FileText size={14} className="text-faint" /><span className="flex-1">{f.title}</span><span className="text-[11px] text-faint">{f.status === 'approved' ? 'Approved' : 'Sent'} {f.date}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
