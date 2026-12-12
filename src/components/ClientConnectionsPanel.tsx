import { useState } from 'react'
import { CheckCircle2, Circle, FolderOpen, Loader2, MessageCircle, RefreshCw, ShieldCheck, ShoppingBag, TriangleAlert } from 'lucide-react'
import { useApp } from './AppState'
import { Badge, Button, Card, CardHeader, Field, Modal, inputCls } from './ui'
import type { AdAccount, ClientConnections } from '../data/connections'

export const accountChecks = (a: AdAccount, clientName: string) => [
  { label: `Account belongs to ${clientName}`, ok: !!a.accountId },
  { label: `Currency is ${a.currency}`, ok: !!a.accountId },
  { label: 'VIKST has advertiser access via partner link', ok: !!a.accountId },
  { label: 'Pixel matches the client store', ok: !!a.pixel },
  { label: `Ads run as ${a.identity || 'client page'}`, ok: !!a.identity },
  { label: a.payment === 'ok' ? 'Payment method active' : 'Payment method failed, client must update it', ok: a.payment === 'ok' },
]

const statusBadge = (s: AdAccount['status']) =>
  s === 'verified' ? <Badge tone="success">Verified</Badge> : s === 'needs_attention' ? <Badge tone="warning">Needs attention</Badge> : <Badge>Not connected</Badge>

export function ClientConnectionsPanel({ clientId, clientName }: { clientId: string; clientName: string }) {
  const { connFor, setClientConn, toast, isOwner, me } = useApp()
  const conn = connFor(clientId)
  const canEdit = isOwner || me?.role === 'account_manager' || me?.role === 'media_buyer'
  const [verifying, setVerifying] = useState<number | null>(null)
  const [step, setStep] = useState(0)
  const [connectIdx, setConnectIdx] = useState<number | null>(null)
  const [accId, setAccId] = useState('')

  const save = (c: ClientConnections) => setClientConn(clientId, c)

  const verify = (i: number) => {
    setVerifying(i); setStep(0)
    let n = 0
    const t = setInterval(() => {
      n++; setStep(n)
      if (n >= 6) {
        clearInterval(t)
        setTimeout(() => {
          setVerifying(null)
          const a = conn.ads[i]
          save({ ...conn, ads: conn.ads.map((x, j) => (j === i ? { ...x, lastCheck: 'Just now' } : x)) })
          toast(a.payment === 'ok' ? `${a.platform} account verified` : `${a.platform}: payment method needs the client's action`)
        }, 400)
      }
    }, 280)
  }

  const finishConnect = () => {
    if (connectIdx === null) return
    const a = conn.ads[connectIdx]
    const id = accId.trim() || (a.platform === 'Meta' ? 'act_5520 1184 9031' : '7310 2284 6619')
    save({ ...conn, ads: conn.ads.map((x, j) => (j === connectIdx ? { ...x, accountId: id, accountName: `${clientName} | UAE | AED`, identity: `${clientName} · @${clientName.toLowerCase().replace(/[^a-z]/g, '')}`, pixel: `${clientName} Pixel`, status: 'verified', payment: 'ok', lastCheck: 'Just now' } : x)) })
    toast(`${a.platform} account connected for ${clientName}`)
    setConnectIdx(null); setAccId('')
  }

  const other = [
    { icon: ShoppingBag, label: 'Shopify store', value: conn.shopify.store, on: conn.shopify.status === 'connected', note: 'Products and prices for the Creative Engine', key: 'shopify' as const },
    { icon: FolderOpen, label: 'Client Google Drive', value: conn.drive.folder, on: conn.drive.status === 'connected', note: 'Raw footage in, finished work out', key: 'drive' as const },
    { icon: MessageCircle, label: 'WhatsApp group', value: conn.whatsapp.group, on: conn.whatsapp.status === 'connected', note: 'Client messages become tasks', key: 'whatsapp' as const },
  ]

  return (
    <div className="space-y-4">
      <div className="flex items-start gap-3 rounded-[var(--radius)] border border-line bg-surface-2 px-4 py-3 text-[13px] text-muted">
        <ShieldCheck size={16} className="mt-0.5 shrink-0 text-success" />
        <div>Ads are only ever launched into the accounts below. Every launch re-checks the account ID, currency, pixel, page and payment first. Access goes through the client's own partner link, so the client stays owner and can revoke it any time.</div>
      </div>

      <Card>
        <CardHeader title="Ad accounts" sub="The only places VIKST OS is allowed to launch ads for this client" />
        <div className="divide-y divide-line">
          {conn.ads.map((a, i) => (
            <div key={a.platform + i} className="px-5 py-4">
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-surface-3 text-[11px] font-semibold">{a.platform.slice(0, 2)}</div>
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-medium">{a.platform} {a.accountName && <span className="font-normal text-muted">· {a.accountName}</span>}</div>
                  <div className="font-mono text-[11px] text-faint">{a.accountId || 'No account linked yet'}</div>
                </div>
                {statusBadge(a.status)}
                {a.status === 'not_connected'
                  ? canEdit && <Button size="sm" variant="primary" onClick={() => setConnectIdx(i)}>Connect</Button>
                  : <Button size="sm" onClick={() => verify(i)} disabled={verifying !== null}><RefreshCw size={12} /> Check now</Button>}
              </div>
              {a.status !== 'not_connected' && (
                <div className="mt-3 grid gap-x-6 gap-y-1.5 pl-12 text-[12px] sm:grid-cols-2 xl:grid-cols-3">
                  {accountChecks(a, clientName).map((c, j) => {
                    const running = verifying === i
                    const icon = running && j >= step ? (j === step ? <Loader2 size={13} className="animate-spin text-accent" /> : <Circle size={13} className="text-faint" />)
                      : c.ok ? <CheckCircle2 size={13} className="text-success" /> : <TriangleAlert size={13} className="text-warning" />
                    return <div key={c.label} className="flex items-center gap-2 text-muted">{icon}<span className={!c.ok && !running ? 'text-warning' : ''}>{c.label}</span></div>
                  })}
                  <div className="text-[11px] text-faint sm:col-span-2 xl:col-span-3">Access: {a.access} · Last check: {a.lastCheck}</div>
                </div>
              )}
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <CardHeader title="Store, files and chat" />
        <div className="divide-y divide-line">
          {other.map((o) => (
            <div key={o.key} className="flex items-center gap-3 px-5 py-3.5">
              <o.icon size={16} className="text-faint" />
              <div className="flex-1"><div className="text-[13px]">{o.label} {o.value && <span className="text-muted">· {o.value}</span>}</div><div className="text-[11px] text-faint">{o.note}</div></div>
              {o.on ? <Badge tone="success">Connected</Badge> : canEdit && <Button size="sm" onClick={() => { save({ ...conn, [o.key]: { ...(conn[o.key] as object), status: 'connected', ...(o.key === 'drive' ? { folder: `Clients / ${clientName}` } : o.key === 'whatsapp' ? { group: `VIKST x ${clientName}` } : { store: `${clientName.toLowerCase().replace(/[^a-z]/g, '')}.myshopify.com` }) } } as ClientConnections); toast(`${o.label} connected`) }}>Connect</Button>}
            </div>
          ))}
        </div>
      </Card>

      <Modal open={connectIdx !== null} onClose={() => setConnectIdx(null)} title={`Connect ${connectIdx !== null ? conn.ads[connectIdx].platform : ''} ad account for ${clientName}`}
        footer={<><Button variant="ghost" onClick={() => setConnectIdx(null)}>Cancel</Button><Button variant="primary" onClick={finishConnect}>Link and verify</Button></>}>
        <ol className="mb-4 space-y-2 text-[13px] text-muted">
          <li>1. We send the client a partner request from the VIKST Business Manager.</li>
          <li>2. The client approves it in their own Business Manager (they stay owner).</li>
          <li>3. VIKST OS checks the account and locks it to this client.</li>
        </ol>
        <Field label="Ad account ID (from the client)"><input className={inputCls} value={accId} onChange={(e) => setAccId(e.target.value)} placeholder="act_…" /></Field>
      </Modal>
    </div>
  )
}
