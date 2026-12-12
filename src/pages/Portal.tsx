import { useState } from 'react'
import { CalendarDays, Check, Eye, FolderOpen, MessageSquare, Send, Sparkles } from 'lucide-react'
import { brandById } from '../data/mock'
import { useApp } from '../components/AppState'
import { Badge, BrandMark, Button, Card, CardHeader, cx } from '../components/ui'
import { CreativeTile, type Format } from '../components/CreativeTile'

export default function Portal() {
  const { brandId, toast } = useApp()
  const b = brandById(brandId)
  const [status, setStatus] = useState<Record<number, 'approved' | 'changes' | undefined>>({})
  const [req, setReq] = useState('')
  const formats: Format[] = ['4:5', '4:5', '4:5', '4:5', '4:5', '4:5']

  return (
    <div>
      <div className="mb-4 flex items-center gap-2 rounded-lg border border-accent/30 bg-accent/10 px-4 py-2.5 text-[13px] text-accent">
        <Eye size={15} /> You are previewing the portal your client sees. Each client gets their own login and branded space.
      </div>

      <div className="overflow-hidden rounded-[var(--radius)] border border-line">
        <div className="relative p-8" style={{ background: `linear-gradient(120deg, ${b.colors.bg}, ${b.colors.bg}ee)`, color: b.colors.fg }}>
          <div className="flex items-center gap-4">
            <BrandMark brand={b} size={52} />
            <div>
              <div className="text-xs opacity-70">Client portal · in partnership with VIKST</div>
              <div className="text-2xl font-semibold">Welcome back, {b.name}</div>
            </div>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
            {[['Revenue this month', `AED ${b.revenue.toLocaleString()}`], ['ROAS', `${b.roas}x`], ['Ads live', '38'], ['Waiting for your approval', '6']].map(([k, v]) => (
              <div key={k} className="rounded-xl p-4" style={{ background: `${b.colors.fg}12` }}>
                <div className="text-xs opacity-70">{k}</div>
                <div className="mt-1 text-xl font-semibold" style={{ color: k.startsWith('Waiting') ? b.colors.accent : undefined }}>{v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-[1.6fr_1fr]">
        <Card>
          <CardHeader title="New creatives for your approval" sub="Approve or request changes. Feedback goes straight to the creative team." right={<Button size="sm" variant="primary" onClick={() => { setStatus(Object.fromEntries(formats.map((_, i) => [i, 'approved']))); toast('All 6 approved. Launch is scheduled.') }}><Check size={13} /> Approve all</Button>} />
          <div className="grid grid-cols-2 gap-4 p-5 md:grid-cols-3">
            {formats.map((f, i) => (
              <div key={i}>
                <div className={cx('relative rounded-lg', status[i] === 'approved' && 'ring-2 ring-success', status[i] === 'changes' && 'ring-2 ring-warning')}>
                  <CreativeTile brand={b} productIdx={i} headlineIdx={i} format={f} variant={i} lang={i % 3 === 2 ? 'ar' : 'en'} />
                </div>
                <div className="mt-2 flex gap-1.5">
                  <Button size="sm" variant={status[i] === 'approved' ? 'primary' : 'secondary'} className="flex-1" onClick={() => setStatus((s) => ({ ...s, [i]: 'approved' }))}><Check size={12} /></Button>
                  <Button size="sm" variant={status[i] === 'changes' ? 'danger' : 'secondary'} className="flex-1" onClick={() => { setStatus((s) => ({ ...s, [i]: 'changes' })); toast('Change request sent to creative team') }}><MessageSquare size={12} /></Button>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <div className="space-y-4">
          <Card>
            <CardHeader title="Request something" sub="Our AI turns it into a brief for the team" icon={<Sparkles size={16} />} />
            <div className="p-4">
              <textarea value={req} onChange={(e) => setReq(e.target.value)} placeholder="e.g. We launch a new Eid gift set on 1 March, can we prepare a campaign?" className="h-24 w-full resize-none rounded-lg border border-line bg-surface-2 p-3 text-sm outline-none placeholder:text-faint focus:border-accent" />
              <Button variant="primary" className="mt-2 w-full" onClick={() => { setReq(''); toast('Request received. Brief drafted for the VIKST team.') }}><Send size={14} /> Send request</Button>
            </div>
          </Card>
          <Card>
            <CardHeader title="Coming up" icon={<CalendarDays size={16} />} />
            <div className="space-y-2 p-4 text-[13px]">
              {[['15 Dec', 'New UGC batch goes live', 'Scheduled'], ['18 Dec', 'Arabic creative test', 'In production'], ['22 Dec', 'Monthly strategy call', 'Booked']].map(([d, t, s]) => (
                <div key={t} className="flex items-center gap-3"><span className="w-12 text-xs text-faint">{d}</span><span className="flex-1">{t}</span><Badge>{s}</Badge></div>
              ))}
            </div>
          </Card>
          <Card>
            <CardHeader title="Files & reports" icon={<FolderOpen size={16} />} />
            <div className="space-y-1 p-3 text-[13px]">
              {['Weekly report · 1–7 Dec.pdf', 'Creatives batch #42.zip', 'Brand kit v3.pdf'].map((f) => (
                <button key={f} onClick={() => toast('Download (demo)')} className="block w-full rounded-lg px-2 py-2 text-left text-muted hover:bg-surface-2 hover:text-fg cursor-pointer">{f}</button>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
