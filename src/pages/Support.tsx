import { useState } from 'react'
import { AlertTriangle, CheckCircle2, Frown, Languages, Meh, MessagesSquare, Send, Smile, UserRound } from 'lucide-react'
import { brandById, tickets } from '../data/mock'
import { useApp } from '../components/AppState'
import { Badge, BrandMark, Button, Card, CardHeader, PageHeader, Stat, Tabs, cx, useTypewriter } from '../components/ui'

export default function Support() {
  const { toast, addHours, myClients } = useApp()
  const [items, setItems] = useState(() => tickets.filter((x) => myClients.some((c) => c.id === x.brand)))
  const [edits, setEdits] = useState<Record<string, string>>({})
  const [editing, setEditing] = useState(false)
  const [sel, setSel] = useState('t2')
  const [tab, setTab] = useState<'all' | 'approval' | 'escalated'>('all')
  const t = items.find((x) => x.id === sel) ?? items[0]
  const b = brandById(t.brand)
  const draft = edits[t.id] ?? (t.lang === 'ar' && t.replyAr ? t.replyAr : t.reply)
  const typed = useTypewriter(draft, 10, true)

  const list = items.filter((x) => tab === 'all' || (tab === 'approval' ? x.status === 'Needs approval' : x.status === 'Escalated'))
  const send = () => {
    setItems((xs) => xs.map((x) => (x.id === t.id ? { ...x, status: 'Sent' } : x)))
    addHours(0.25)
    setEditing(false)
    toast(`Reply sent to ${t.customer} on ${t.channel}`)
  }
  const SentIcon = t.sentiment === 'positive' ? Smile : t.sentiment === 'negative' ? Frown : Meh

  return (
    <div>
      <PageHeader
        title="Customer Support"
        sub="Every comment and DM on your clients' ads in one inbox. The Comment Agent answers simple questions in English and Arabic, and routes complaints to a human."
      />

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <Stat label="Messages today" value="412" hint="comments + DMs" icon={<MessagesSquare size={15} />} />
        <Stat label="Answered by AI" value="78%" delta="+9%" hint="auto-sent" />
        <Stat label="Avg. response time" value="2 min" delta="-96%" hint="was ~1 h" icon={<CheckCircle2 size={15} />} />
        <Stat label="Purchase-intent leads" value="37" hint="sent to client" icon={<UserRound size={15} />} />
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-[380px_1fr]">
        <Card>
          <CardHeader title="Inbox" right={<Tabs value={tab} onChange={setTab} tabs={[{ id: 'all', label: 'All' }, { id: 'approval', label: 'Approve' }, { id: 'escalated', label: 'Escalated' }]} />} />
          <div className="divide-y divide-line">
            {list.map((x) => (
              <button key={x.id} onClick={() => { setSel(x.id); setEditing(false) }} className={cx('flex w-full gap-3 px-4 py-3 text-left cursor-pointer', sel === x.id ? 'bg-surface-2' : 'hover:bg-surface-2/60')}>
                <BrandMark brand={brandById(x.brand)} size={28} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-[13px]"><b>{x.customer}</b><span className="text-[11px] text-faint">{x.channel}</span></div>
                  <div className={cx('mt-0.5 truncate text-[13px] text-muted', x.lang === 'ar' && 'font-arabic')} dir={x.lang === 'ar' ? 'rtl' : 'ltr'}>{x.text}</div>
                </div>
                <Badge tone={x.status === 'Escalated' ? 'danger' : x.status === 'Needs approval' ? 'warning' : 'success'}>{x.status}</Badge>
              </button>
            ))}
          </div>
        </Card>

        <Card className="flex flex-col">
          <CardHeader title={<span className="flex items-center gap-2"><BrandMark brand={b} size={22} /> {t.customer} · {b.name}</span>} sub={t.channel} right={<Badge tone={t.sentiment === 'negative' ? 'danger' : t.sentiment === 'positive' ? 'success' : 'neutral'}><SentIcon size={12} /> {t.sentiment}</Badge>} />
          <div className="flex-1 space-y-4 p-5">
            <div className="max-w-md rounded-2xl rounded-tl-sm bg-surface-2 p-4">
              <div className={cx('text-sm', t.lang === 'ar' && 'font-arabic')} dir={t.lang === 'ar' ? 'rtl' : 'ltr'}>{t.text}</div>
              {t.translation && <div className="mt-2 flex items-center gap-1.5 border-t border-line pt-2 text-xs text-muted"><Languages size={12} /> {t.translation}</div>}
            </div>
            {t.status === 'Escalated' && (
              <div className="flex items-start gap-2 rounded-lg border border-danger/30 bg-danger/10 p-3 text-[13px] text-danger">
                <AlertTriangle size={15} className="mt-0.5 shrink-0" /> Negative sentiment + order issue detected. Escalated to the client's support team with order context. AI sent a holding reply.
              </div>
            )}
            <div className="ml-auto max-w-md rounded-2xl rounded-tr-sm border border-accent/30 bg-accent/10 p-4">
              <div className="mb-1.5 flex items-center gap-1.5 text-[11px] text-accent">Draft in brand voice</div>
              {editing
                ? <textarea autoFocus value={draft} onChange={(e) => setEdits({ ...edits, [t.id]: e.target.value })} dir={t.lang === 'ar' && t.replyAr ? 'rtl' : 'ltr'} className={cx('h-28 w-full resize-none rounded-md border border-line bg-surface p-2 text-sm outline-none focus:border-line-strong', t.lang === 'ar' && t.replyAr && 'font-arabic')} />
                : <div className={cx('text-sm', t.lang === 'ar' && t.replyAr && 'font-arabic')} dir={t.lang === 'ar' && t.replyAr ? 'rtl' : 'ltr'}>{edits[t.id] ?? typed}</div>}
              {t.lang === 'ar' && t.replyAr && <div className="mt-2 border-t border-accent/20 pt-2 text-xs text-muted">{t.reply}</div>}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 border-t border-line p-4">
            <Button variant="primary" onClick={send} disabled={t.status === 'Sent' || t.status === 'Auto-sent'}><Send size={14} /> {t.status === 'Auto-sent' || t.status === 'Sent' ? 'Sent' : 'Approve & send'}</Button>
            <Button variant="ghost" disabled={t.status === 'Sent' || t.status === 'Auto-sent'} onClick={() => setEditing(!editing)}>{editing ? 'Done editing' : 'Edit reply'}</Button>
            <span className="ml-auto text-[11px] text-faint">Knowledge: product catalogue, shipping policy, FAQ per brand</span>
          </div>
        </Card>
      </div>
    </div>
  )
}
