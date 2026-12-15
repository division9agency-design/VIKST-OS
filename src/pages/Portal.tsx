import { useNavigate } from 'react-router-dom'
import { ArrowRight, KeyRound, MessageSquare, ShieldCheck } from 'lucide-react'
import { mergeDays, sumDays } from '../data/campaigns'
import { contactFor } from '../data/portal'
import { DEMO_PASSWORD } from './Login'
import { useApp } from '../components/AppState'
import { BrandMark, Button, Card, PageHeader } from '../components/ui'

// Internal side: every client's portal, with a button to see it exactly as the client does.
export default function Portal() {
  const { myClients, portal, campaigns, setBrandId } = useApp()
  const navigate = useNavigate()
  return (
    <div>
      <PageHeader
        title="Client Portal"
        sub="Each client has their own portal: results, live ads, approvals, messages with the team and files. Open one to see exactly what the client sees."
      />
      <div className="mb-8 grid gap-4 rounded-[var(--radius)] border border-line bg-surface p-6 text-[13px] text-muted md:grid-cols-3">
        <div className="flex gap-3"><ShieldCheck size={18} className="shrink-0 text-success" /> Clients only see their own brand. No internal notes, margins or other clients.</div>
        <div className="flex gap-3"><MessageSquare size={18} className="shrink-0 text-accent" /> Client messages land as tasks with the right person: account manager, media buyer or creative lead.</div>
        <div className="flex gap-3"><KeyRound size={18} className="shrink-0 text-muted" /> Demo login for clients on the sign-in page: their email and password <code className="text-fg">{DEMO_PASSWORD}</code>.</div>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        {myClients.map((c) => {
          const ads = campaigns.filter((x) => x.client === c.id).flatMap((x) => x.adsets.flatMap((s) => s.ads))
          const m = sumDays(mergeDays(ads, 30))
          const waiting = portal.filter((p) => p.client === c.id && p.kind === 'batch' && p.status === 'waiting').length
          const contact = contactFor(c.id, c.name)
          return (
            <Card key={c.id} className="lift p-6">
              <div className="flex items-center gap-4">
                <BrandMark brand={c} size={48} />
                <div className="min-w-0 flex-1">
                  <div className="font-semibold">{c.name}</div>
                  <div className="text-[12px] text-faint">{contact.name}, {contact.title} · {contact.email}</div>
                </div>
              </div>
              <div className="mt-5 grid grid-cols-3 gap-3 text-[12px]">
                <div><div className="text-faint">Sales, 30 days</div><div className="tnum mt-0.5 text-sm font-medium">AED {Math.round(m.revenue / 1000)}k</div></div>
                <div><div className="text-faint">ROAS</div><div className="tnum mt-0.5 text-sm font-medium">{m.roas.toFixed(1)}x</div></div>
                <div><div className="text-faint">Waiting for client</div><div className={`tnum mt-0.5 text-sm font-medium ${waiting ? 'text-accent' : ''}`}>{waiting}</div></div>
              </div>
              <Button variant="primary" className="mt-5 w-full" onClick={() => { setBrandId(c.id); navigate(`/portal/${c.id}`) }}>Open {c.name}'s portal <ArrowRight size={14} /></Button>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
