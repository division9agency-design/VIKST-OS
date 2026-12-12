import { Check, KeyRound, Monitor, Moon, Plug, RotateCcw, ShieldCheck, Sun } from 'lucide-react'
import { roleLabel } from '../data/mock'
import { useApp } from '../components/AppState'
import { Badge, Button, Card, CardHeader, PageHeader, cx } from '../components/ui'

const integrations = [
  ['Meta Ads', 'Ad launching + insights', true], ['TikTok Ads', 'Ad launching + insights', true], ['Snapchat Ads', 'Ad launching + insights', false],
  ['Shopify', 'Product catalogue + prices', true], ['Google Drive', 'Footage in, deliverables out', true], ['Slack', 'Alerts + approvals', true],
  ['WhatsApp Business', 'Alerts + creator briefs', false], ['GoHighLevel', 'Client CRM + onboarding', false], ['n8n', 'Automations run by D9', true],
] as const

export default function Settings() {
  const { theme, setTheme, toast, me, isOwner, resetDemo } = useApp()
  return (
    <div>
      <PageHeader title="Settings" sub={`${me!.name} · ${roleLabel(me!.role)}`} />
      <div className="grid gap-4 xl:grid-cols-2">
        <Card>
          <CardHeader title="Appearance" />
          <div className="grid grid-cols-2 gap-3 p-5">
            {([['dark', 'Dark', Moon, ['#0b0b0c', '#17171a', '#ededef']], ['light', 'Light', Sun, ['#f7f7f8', '#ffffff', '#111113']]] as const).map(([id, label, Icon, c]) => (
              <button key={id} onClick={() => setTheme(id)} className={cx('rounded-lg border p-3 text-left cursor-pointer', theme === id ? 'border-fg/50' : 'border-line hover:border-line-strong')}>
                <div className="flex h-20 overflow-hidden rounded-md border border-line" style={{ background: c[0] }}>
                  <div className="m-2 w-1/3 rounded" style={{ background: c[1] }} />
                  <div className="m-2 ml-0 flex flex-1 flex-col gap-1.5 rounded p-2" style={{ background: c[1] }}>
                    <div className="h-2 w-2/3 rounded" style={{ background: c[2], opacity: 0.8 }} />
                    <div className="h-2 w-1/2 rounded" style={{ background: c[2], opacity: 0.3 }} />
                  </div>
                </div>
                <div className="mt-2 flex items-center gap-2 text-sm"><Icon size={14} /> {label}{theme === id && <Check size={14} className="ml-auto" />}</div>
              </button>
            ))}
          </div>
        </Card>
        <Card>
          <CardHeader title="Account security" icon={<ShieldCheck size={15} />} />
          <div className="divide-y divide-line text-[13px]">
            <div className="flex items-center gap-3 px-5 py-3.5"><KeyRound size={14} className="text-faint" /><div className="flex-1">Password<div className="text-[11px] text-faint">Last changed 34 days ago</div></div><Button size="sm" onClick={() => toast('Password change link sent to your email')}>Change</Button></div>
            <div className="flex items-center gap-3 px-5 py-3.5"><ShieldCheck size={14} className="text-faint" /><div className="flex-1">Two-factor authentication<div className="text-[11px] text-faint">Authenticator app</div></div><Badge tone="success">On</Badge></div>
            <div className="flex items-center gap-3 px-5 py-3.5"><Monitor size={14} className="text-faint" /><div className="flex-1">Active sessions<div className="text-[11px] text-faint">This browser · Dubai, UAE</div></div><Button size="sm" variant="ghost" onClick={() => toast('Other sessions signed out')}>Sign out others</Button></div>
          </div>
        </Card>
        {isOwner && (
          <Card className="xl:col-span-2">
            <CardHeader title="Connections" sub="Set up and maintained by D9. Visual only in this prototype." icon={<Plug size={15} />} />
            <div className="grid gap-px bg-line sm:grid-cols-2 xl:grid-cols-3">
              {integrations.map(([name, desc, on]) => (
                <div key={name} className="flex items-center gap-3 bg-surface p-4">
                  <div className="flex h-9 w-9 items-center justify-center rounded-md bg-surface-3 text-xs font-semibold">{name.slice(0, 2)}</div>
                  <div className="flex-1"><div className="text-sm">{name}</div><div className="text-[11px] text-faint">{desc}</div></div>
                  {on ? <Badge tone="success">Connected</Badge> : <Button size="sm" onClick={() => toast(`${name}: D9 will connect this for you`)}>Request</Button>}
                </div>
              ))}
            </div>
          </Card>
        )}
        {isOwner && <div className="xl:col-span-2"><Button variant="ghost" size="sm" onClick={resetDemo}><RotateCcw size={13} /> Reset demo data</Button></div>}
      </div>
    </div>
  )
}
