import { Check, Palette, Plug } from 'lucide-react'
import { useApp, type Theme } from '../components/AppState'
import { Badge, Button, Card, CardHeader, PageHeader, cx } from '../components/ui'

const themes: { id: Theme; name: string; colors: string[] }[] = [
  { id: 'midnight', name: 'Midnight', colors: ['#08090c', '#151821', '#7c9cff', '#b48cff'] },
  { id: 'light', name: 'Daylight', colors: ['#f6f7fb', '#ffffff', '#4161ff', '#8a4dff'] },
  { id: 'desert', name: 'Desert', colors: ['#f4efe7', '#fbf8f3', '#c2562f', '#2f6f6a'] },
  { id: 'emerald', name: 'Emerald', colors: ['#060b09', '#111b17', '#4ce0a3', '#d8f36a'] },
]

const integrations = [
  ['Meta Ads', 'Ad launching + insights', true], ['TikTok Ads', 'Ad launching + insights', true], ['Snapchat Ads', 'Ad launching + insights', false],
  ['Shopify', 'Product catalogue + prices', true], ['Google Drive', 'Footage in, deliverables out', true], ['Slack', 'Alerts + approvals', true],
  ['WhatsApp Business', 'Alerts + creator briefs', false], ['GoHighLevel', 'Client CRM + onboarding', false], ['n8n', 'Custom automations', true],
] as const

export default function Settings() {
  const { theme, setTheme, toast } = useApp()
  return (
    <div>
      <PageHeader title="Settings" sub="Theme and connections. The whole look of VIKST OS can be swapped from one file of design tokens." />
      <Card className="mb-4">
        <CardHeader title="Theme" sub="Preview different looks live" icon={<Palette size={16} />} />
        <div className="grid gap-4 p-5 sm:grid-cols-2 xl:grid-cols-4">
          {themes.map((t) => (
            <button key={t.id} onClick={() => setTheme(t.id)} className={cx('rounded-xl border p-3 text-left cursor-pointer', theme === t.id ? 'border-accent ring-1 ring-accent' : 'border-line hover:border-line-strong')}>
              <div className="flex h-20 overflow-hidden rounded-lg" style={{ background: t.colors[0] }}>
                <div className="m-2 w-1/3 rounded" style={{ background: t.colors[1] }} />
                <div className="m-2 ml-0 flex flex-1 flex-col gap-1.5 rounded p-2" style={{ background: t.colors[1] }}>
                  <div className="h-2 w-2/3 rounded" style={{ background: t.colors[2] }} />
                  <div className="h-2 w-1/2 rounded" style={{ background: t.colors[3] }} />
                </div>
              </div>
              <div className="mt-2 flex items-center justify-between text-sm">{t.name}{theme === t.id && <Check size={15} className="text-accent" />}</div>
            </button>
          ))}
        </div>
      </Card>
      <Card>
        <CardHeader title="Connections" sub="In the prototype these are visual only" icon={<Plug size={16} />} />
        <div className="grid gap-px bg-line sm:grid-cols-2 xl:grid-cols-3">
          {integrations.map(([name, desc, on]) => (
            <div key={name} className="flex items-center gap-3 bg-surface p-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-surface-3 text-xs font-semibold">{name.slice(0, 2)}</div>
              <div className="flex-1"><div className="text-sm">{name}</div><div className="text-[11px] text-faint">{desc}</div></div>
              {on ? <Badge tone="success">Connected</Badge> : <Button size="sm" onClick={() => toast(`${name} connect flow (demo)`)}>Connect</Button>}
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
