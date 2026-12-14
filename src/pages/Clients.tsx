import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight, Plus } from 'lucide-react'
import { useApp } from '../components/AppState'
import { Avatar, Badge, BrandMark, Button, Card, Field, Modal, PageHeader, inputCls } from '../components/ui'

export default function Clients() {
  const { myClients, users, competitors, isOwner, addClient, toast, connFor } = useApp()
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('')
  const [cat, setCat] = useState('')

  return (
    <div>
      <PageHeader
        title="Clients"
        sub={isOwner ? 'All VIKST clients with their team, results and competitors.' : 'The clients you are assigned to.'}
        right={isOwner && <Button variant="primary" onClick={() => setOpen(true)}><Plus size={14} /> Add client</Button>}
      />
      <div className="grid gap-6 md:grid-cols-2">
        {myClients.map((c) => {
          const team = users.filter((u) => u.role !== 'owner' && u.clients.includes(c.id))
          const comps = competitors.filter((x) => x.client === c.id)
          return (
            <Link key={c.id} to={`/clients/${c.id}`}>
              <Card className="p-5 transition-colors hover:border-line-strong">
                <div className="flex items-center gap-3">
                  <BrandMark brand={c} size={40} />
                  <div className="min-w-0 flex-1">
                    <div className="font-medium">{c.name}</div>
                    <div className="text-xs text-faint">{c.category} · {c.city}</div>
                    <div className="mt-0.5 font-mono text-[11px] text-faint">{connFor(c.id).ads.filter((a) => a.status === 'verified').length} of {connFor(c.id).ads.length} ad accounts verified</div>
                  </div>
                  <Badge tone={c.status === 'Needs attention' ? 'danger' : c.status === 'Scaling' ? 'success' : 'neutral'}>{c.status}</Badge>
                  <ChevronRight size={16} className="text-faint" />
                </div>
                <div className="mt-5 grid grid-cols-4 gap-3 text-xs">
                  <div><div className="text-faint">ROAS</div><div className="tnum mt-0.5 text-sm font-medium">{c.roas}x</div></div>
                  <div><div className="text-faint">Spend / mo</div><div className="tnum mt-0.5 text-sm font-medium">{Math.round(c.spend / 1000)}k</div></div>
                  <div><div className="text-faint">Revenue / mo</div><div className="tnum mt-0.5 text-sm font-medium">{Math.round(c.revenue / 1000)}k</div></div>
                  <div><div className="text-faint">Competitors</div><div className="tnum mt-0.5 text-sm font-medium">{comps.length}</div></div>
                </div>
                <div className="mt-6 flex items-center gap-2 border-t border-line pt-3">
                  <div className="flex -space-x-1.5">{team.slice(0, 6).map((u) => <div key={u.id} className="rounded-full ring-2 ring-surface"><Avatar name={u.name} size={22} /></div>)}</div>
                  <span className="text-[11px] text-faint">{team.length} people on this account</span>
                </div>
              </Card>
            </Link>
          )
        })}
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Add client" footer={<><Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button><Button variant="primary" onClick={() => { if (!name.trim()) return; addClient(name.trim(), cat || 'D2C brand'); setOpen(false); setName(''); setCat(''); toast('Client added. Onboarding tasks created.') }}>Add client</Button></>}>
        <Field label="Brand name"><input autoFocus value={name} onChange={(e) => setName(e.target.value)} className={inputCls} placeholder="e.g. Marina Lashes" /></Field>
        <Field label="Category"><input value={cat} onChange={(e) => setCat(e.target.value)} className={inputCls} placeholder="e.g. Beauty" /></Field>
        <Field label="Shopify store URL" hint="Used to sync products and prices into the Creative Engine."><input className={inputCls} placeholder="brand.myshopify.com" /></Field>
        <Field label="Ad accounts"><div className="flex gap-2 text-xs">{['Meta', 'TikTok', 'Snapchat'].map((p) => <span key={p} className="rounded-md border border-line px-2 py-1 text-muted">Connect {p}</span>)}</div></Field>
      </Modal>
    </div>
  )
}
