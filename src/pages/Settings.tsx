import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, CalendarDays, Check, GraduationCap, KeyRound, Lock, Monitor, Moon, RotateCcw, ShieldCheck, Sun } from 'lucide-react'
import { personalTools } from '../data/connections'
import { roleLabel } from '../data/mock'
import { lessons, useOnboarding } from '../data/onboarding'
import { useApp } from '../components/AppState'
import { ToolIcon } from '../components/ToolIcon'
import { Avatar, Badge, Button, Card, CardHeader, PageHeader, Progress, Tabs, cx } from '../components/ui'

type AgencyTool = { name: string; desc: string; icon: string; on: boolean }
const agencyGroups: { title: string; sub: string; tools: AgencyTool[] }[] = [
  { title: 'Ad platforms', sub: 'Partner access, so ads always run in the client\'s own account', tools: [
    { name: 'Meta Business Manager', desc: 'Facebook and Instagram ads', icon: 'meta', on: true },
    { name: 'TikTok Business Center', desc: 'TikTok ads and Spark Ads', icon: 'tiktok', on: true },
    { name: 'Snapchat Business', desc: 'Snap ads for Gulf audiences', icon: 'snapchat', on: true },
    { name: 'Pinterest Business', desc: 'Optional for home and fashion clients', icon: 'pinterest', on: false },
  ] },
  { title: 'Store and data', sub: 'Sales, attribution and tracking from the client\'s shop', tools: [
    { name: 'Shopify Partner', desc: 'Collaborator access to client stores', icon: 'shopify', on: true },
    { name: 'Triple Whale', desc: 'Blended ROAS and attribution per client', icon: 'triplewhale', on: true },
    { name: 'Klaviyo', desc: 'Email and SMS flows next to paid ads', icon: 'klaviyo', on: false },
    { name: 'Google Analytics 4', desc: 'Site traffic and conversion paths', icon: 'analytics', on: true },
    { name: 'Google Tag Manager', desc: 'Pixel and Conversions API setup', icon: 'gtm', on: true },
    { name: 'Hotjar', desc: 'Heatmaps on landing pages', icon: 'hotjar', on: false },
  ] },
  { title: 'Design and editing', sub: 'Where the creative team designs today, connected to the Creative Engine and Video Studio', tools: [
    { name: 'Canva', desc: 'Team brand kits, end cards and templates, imported into the engines', icon: 'canva', on: true },
    { name: 'Figma', desc: 'Brand files and ad templates', icon: 'figma', on: false },
    { name: 'Claude', desc: 'The model behind the Video Editor and Creative agents, run by D9', icon: 'claude', on: true },
  ] },
  { title: 'Team and workflow', sub: 'Where the team talks, plans and gets notified', tools: [
    { name: 'Slack', desc: 'Alerts, approvals and daily summaries', icon: 'slack', on: true },
    { name: 'Google Workspace', desc: 'Calendar, Drive and Gmail for the whole team', icon: 'calendar', on: true },
    { name: 'Loom', desc: 'SOP videos for onboarding', icon: 'loom', on: true },
    { name: 'Notion', desc: 'Wiki and meeting notes', icon: 'notion', on: false },
    { name: 'n8n', desc: 'The automations D9 runs for VIKST', icon: 'n8n', on: true },
    { name: 'GoHighLevel', desc: 'Leads, CRM and client onboarding', icon: 'ghl', on: false },
  ] },
  { title: 'Finance', sub: 'Invoices and payments', tools: [
    { name: 'Xero', desc: 'Retainer and performance invoices', icon: 'xero', on: true },
    { name: 'Stripe', desc: 'Card payments from clients', icon: 'stripe', on: false },
  ] },
]

type Tab = 'account' | 'connections' | 'agency'

export default function Settings() {
  const { theme, setTheme, toast, me, isOwner, resetDemo, myTools, toggleMyTool } = useApp()
  const [tab, setTab] = useState<Tab>('account')
  const [requested, setRequested] = useState<string[]>([])
  const { done } = useOnboarding(me!.id)
  const pct = Math.round((done.length / lessons.length) * 100)

  return (
    <div>
      <PageHeader title="Settings" sub={`${me!.name} · ${roleLabel(me!.role)}`} />

      <Link to="/onboarding" className="lift mb-10 flex items-center gap-5 rounded-[var(--radius)] border border-line bg-surface px-6 py-5 hover:border-line-strong">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-surface-2"><GraduationCap size={20} className="text-muted" /></div>
        <div className="min-w-0 flex-1">
          <div className="text-[15px] font-medium">Your onboarding</div>
          <div className="mt-0.5 text-[13px] text-muted">Viktor's videos on how VIKST works: every department, tool and SOP. Rewatch anything, any time.</div>
          <div className="mt-3 flex max-w-sm items-center gap-3"><Progress value={pct} /><span className="tnum shrink-0 text-[12px] text-faint">{done.length} of {lessons.length}</span></div>
        </div>
        <ArrowRight size={18} className="text-faint" />
      </Link>

      <div className="mb-6">
        <Tabs value={tab} onChange={setTab} tabs={[{ id: 'account', label: 'Account' }, { id: 'connections', label: 'My connections' }, ...(isOwner ? [{ id: 'agency' as Tab, label: 'Agency connections' }] : [])]} />
      </div>

      {tab === 'account' && (
        <div className="grid items-start gap-6 xl:grid-cols-2">
          <Card>
            <CardHeader title="Profile" />
            <div className="flex items-center gap-4 p-6">
              <Avatar name={me!.name} size={56} />
              <div><div className="font-medium">{me!.name}</div><div className="text-[13px] text-muted">{me!.email}</div><div className="mt-0.5 text-[12px] text-faint">{roleLabel(me!.role)}</div></div>
            </div>
          </Card>
          <Card>
            <CardHeader title="Appearance" />
            <div className="grid grid-cols-2 gap-3 p-6">
              {([['dark', 'Dark', Moon, ['#131417', '#1b1c20', '#e7e7ea']], ['light', 'Light', Sun, ['#f5f5f6', '#ffffff', '#1c1d21']]] as const).map(([id, label, Icon, c]) => (
                <button key={id} onClick={() => setTheme(id)} className={cx('cursor-pointer rounded-lg border p-3 text-left transition-colors', theme === id ? 'border-fg/50' : 'border-line hover:border-line-strong')}>
                  <div className="flex h-16 overflow-hidden rounded-md border border-line" style={{ background: c[0] }}>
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
          <Card className="xl:col-span-2">
            <CardHeader title="Account security" icon={<ShieldCheck size={15} />} />
            <div className="divide-y divide-line text-[13px]">
              <div className="flex items-center gap-3 px-6 py-4"><KeyRound size={14} className="text-faint" /><div className="flex-1">Password<div className="text-[12px] text-faint">Last changed 34 days ago</div></div><Button size="sm" onClick={() => toast('Password change link sent to your email')}>Change</Button></div>
              <div className="flex items-center gap-3 px-6 py-4"><ShieldCheck size={14} className="text-faint" /><div className="flex-1">Two-factor authentication<div className="text-[12px] text-faint">Authenticator app</div></div><Badge tone="success">On</Badge></div>
              <div className="flex items-center gap-3 px-6 py-4"><Monitor size={14} className="text-faint" /><div className="flex-1">Active sessions<div className="text-[12px] text-faint">This browser · Dubai, UAE</div></div><Button size="sm" variant="ghost" onClick={() => toast('Other sessions signed out')}>Sign out others</Button></div>
            </div>
          </Card>
          {isOwner && <div className="xl:col-span-2"><Button variant="ghost" size="sm" onClick={resetDemo}><RotateCcw size={13} /> Reset demo data</Button></div>}
        </div>
      )}

      {tab === 'connections' && (
        <Card>
          <CardHeader title="My connections" sub="Your own workspace. You only ever see files and chats of your own clients." />
          <div className="divide-y divide-line">
            {personalTools.map((t) => {
              const on = myTools.includes(t.id)
              return (
                <div key={t.id} className="flex items-center gap-4 px-6 py-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface-2"><ToolIcon name={t.icon} size={18} /></div>
                  <div className="min-w-0 flex-1"><div className="text-[13.5px] font-medium">{t.label}</div><div className="text-[12px] text-muted">{t.desc}</div></div>
                  <div className="hidden text-right text-[11px] text-faint md:block"><Lock size={10} className="mr-1 inline" />{t.scope}</div>
                  {t.id === 'google_calendar' && on && <Link to="/planner" className="hidden items-center gap-1 text-[12px] text-muted hover:text-fg sm:flex"><CalendarDays size={13} /> Planner</Link>}
                  {on
                    ? <Button size="sm" variant="ghost" onClick={() => { toggleMyTool(t.id); toast(`${t.label} disconnected`) }}><Check size={13} className="text-success" /> Connected</Button>
                    : <Button size="sm" onClick={() => { toggleMyTool(t.id); toast(`${t.label} connected (demo; in the real build you sign in with ${t.label.split(' ')[0]})`) }}>Connect</Button>}
                </div>
              )
            })}
          </div>
          <div className="border-t border-line px-6 py-3.5 text-[12px] text-faint">Client ad accounts, Shopify and client Drive folders are connected per client, under Clients, Accounts.</div>
        </Card>
      )}

      {tab === 'agency' && isOwner && (
        <div className="space-y-10">
          {agencyGroups.map((g) => (
            <div key={g.title}>
              <div className="mb-4"><div className="text-[15px] font-medium">{g.title}</div><div className="text-[13px] text-muted">{g.sub}</div></div>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {g.tools.map((t) => (
                  <div key={t.name} className="flex items-center gap-4 rounded-[var(--radius)] border border-line bg-surface p-5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line bg-surface-2"><ToolIcon name={t.icon} size={18} /></div>
                    <div className="min-w-0 flex-1"><div className="truncate text-[13.5px] font-medium">{t.name}</div><div className="truncate text-[12px] text-muted">{t.desc}</div></div>
                    {t.on ? <span className="flex items-center gap-1.5 text-[12px] text-muted"><span className="h-1.5 w-1.5 rounded-full bg-success" />On</span>
                      : requested.includes(t.name) ? <span className="text-[12px] text-accent">Requested</span>
                      : <Button size="sm" onClick={() => { setRequested((r) => [...r, t.name]); toast(`${t.name}: D9 will connect this for you`) }}>Connect</Button>}
                  </div>
                ))}
              </div>
            </div>
          ))}
          <div className="text-[12px] text-faint">Agency connections are set up once by D9 and shared by the whole team. Access per client is still limited to the people on that account.</div>
        </div>
      )}
    </div>
  )
}
