import { Check, KeyRound, Lock, Monitor, Moon, Plug, RotateCcw, ShieldCheck, Sun } from 'lucide-react'
import { personalTools } from '../data/connections'
import { roleLabel } from '../data/mock'
import { useApp } from '../components/AppState'
import { Badge, Button, Card, CardHeader, PageHeader, cx } from '../components/ui'

const agencyTools = [
  ['Meta Business Manager', 'Partner access to client ad accounts', true], ['TikTok Business Center', 'Partner access to client ad accounts', true], ['Snapchat Business', 'Partner access to client ad accounts', true],
  ['GoHighLevel', 'Client CRM + onboarding', false], ['n8n', 'Automations run by D9', true], ['Slack workspace', 'Team notifications', true],
] as const

export default function Settings() {
  const { theme, setTheme, toast, me, isOwner, resetDemo, myTools, toggleMyTool } = useApp()
  return (
    <div>
      <PageHeader title="Settings" sub={`${me!.name} · ${roleLabel(me!.role)}`} />
      <div className="grid gap-4 xl:grid-cols-2">
        <Card>
          <CardHeader title="Appearance" />
          <div className="grid grid-cols-2 gap-3 p-5">
            {([['dark', 'Dark', Moon, ['#131417', '#1b1c20', '#e7e7ea']], ['light', 'Light', Sun, ['#f5f5f6', '#ffffff', '#1c1d21']]] as const).map(([id, label, Icon, c]) => (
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
        <Card className="xl:col-span-2">
          <CardHeader title="My connections" sub="Your own workspace. Connect the tools you work in; you only ever see files and chats of your own clients." icon={<Plug size={15} />} />
          <div className="divide-y divide-line">
            {personalTools.map((t) => {
              const on = myTools.includes(t.id)
              return (
                <div key={t.id} className="flex items-center gap-3 px-5 py-3.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-surface-3 text-[11px] font-semibold">{t.label.split(' ').map((w) => w[0]).join('').slice(0, 2)}</div>
                  <div className="flex-1"><div className="text-[13px]">{t.label}</div><div className="text-[11px] text-faint">{t.desc}</div></div>
                  <div className="hidden text-right text-[11px] text-faint md:block"><Lock size={10} className="mr-1 inline" />{t.scope}</div>
                  {on
                    ? <Button size="sm" variant="ghost" onClick={() => { toggleMyTool(t.id); toast(`${t.label} disconnected`) }}><Check size={13} className="text-success" /> Connected</Button>
                    : <Button size="sm" onClick={() => { toggleMyTool(t.id); toast(`${t.label} connected (demo, in the real build you sign in with ${t.label.split(' ')[0]})`) }}>Connect</Button>}
                </div>
              )
            })}
          </div>
          <div className="border-t border-line px-5 py-3 text-[11px] text-faint">Client ad accounts, Shopify and client Drive folders are connected per client, under Clients → Accounts.</div>
        </Card>
        {isOwner && (
          <Card className="xl:col-span-2">
            <CardHeader title="Agency connections" sub="One-time setup by D9 for the whole agency" />
            <div className="grid gap-px bg-line sm:grid-cols-2 xl:grid-cols-3">
              {agencyTools.map(([name, desc, on]) => (
                <div key={name} className="flex items-center gap-3 bg-surface p-4">
                  <div className="flex-1"><div className="text-[13px]">{name}</div><div className="text-[11px] text-faint">{desc}</div></div>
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
