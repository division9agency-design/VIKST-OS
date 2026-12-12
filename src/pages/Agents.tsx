import { useState } from 'react'
import { Bot, FileText, Plus, Sparkles, Upload, Workflow } from 'lucide-react'
import { agents as initial } from '../data/mock'
import { useApp } from '../components/AppState'
import { Badge, Button, Card, CardHeader, LiveDot, PageHeader, Progress, Toggle } from '../components/ui'

const sopSteps = ['Reading SOP document', 'Extracting steps, rules and tools', 'Mapping to existing agents and skills', 'Generating agent + test cases', 'Ready for review']

export default function Agents() {
  const { toast } = useApp()
  const [list, setList] = useState(initial)
  const [building, setBuilding] = useState(-1)
  const [filter, setFilter] = useState('All')
  const modules = ['All', ...Array.from(new Set(initial.map((a) => a.module)))]

  const buildFromSop = () => {
    setBuilding(0)
    let i = 0
    const id = setInterval(() => {
      i++
      setBuilding(i)
      if (i >= sopSteps.length - 1) {
        clearInterval(id)
        setList((l) => [{ id: 'new', name: 'Influencer Outreach Agent', role: 'Finds UAE creators and sends briefs from your SOP', module: 'Strategy', status: 'waiting', runsToday: 0, hoursSavedMonth: 0, replaces: 'Creator management' }, ...l])
        toast('New agent created from your SOP')
      }
    }, 900)
  }

  return (
    <div>
      <PageHeader
        eyebrow="Your AI workforce"
        title="AI Workforce"
        sub="Every agent has one job, runs 24/7 and reports what it did. Turn your own SOPs into new agents, so the system grows with the way VIKST works."
        right={<Badge tone="success"><LiveDot /> {list.filter((a) => a.status === 'running').length} running</Badge>}
      />

      <Card glow className="mb-4">
        <CardHeader title="Turn an SOP into an agent" sub="Upload how your team does a task today. We turn it into an agent your team can review and switch on." icon={<Workflow size={16} />} />
        <div className="grid gap-4 p-5 md:grid-cols-[1fr_1.2fr] md:items-center">
          <button onClick={buildFromSop} disabled={building >= 0 && building < sopSteps.length - 1} className="flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-line-strong py-8 text-sm text-muted hover:border-accent hover:text-fg cursor-pointer">
            <Upload size={18} />
            <span>Drop SOP (Google Doc, Notion, PDF)</span>
            <span className="flex items-center gap-1 text-xs text-accent"><FileText size={12} /> or try: “SOP: Influencer outreach.pdf”</span>
          </button>
          <div className="space-y-2">
            {sopSteps.map((s, i) => (
              <div key={s} className="flex items-center gap-3 text-[13px]">
                <span className={`h-2 w-2 rounded-full ${building > i || building === sopSteps.length - 1 ? 'bg-success' : building === i ? 'bg-accent animate-pulse' : 'bg-surface-3'}`} />
                <span className={building >= i ? 'text-fg' : 'text-faint'}>{s}</span>
              </div>
            ))}
            {building >= 0 && <Progress value={(building / (sopSteps.length - 1)) * 100} className="mt-3" />}
          </div>
        </div>
      </Card>

      <div className="mb-4 flex flex-wrap gap-2">
        {modules.map((m) => (
          <button key={m} onClick={() => setFilter(m)} className={`rounded-lg border px-3 py-1.5 text-xs cursor-pointer ${filter === m ? 'border-accent bg-accent/10 text-accent' : 'border-line text-muted hover:text-fg'}`}>{m}</button>
        ))}
        <Button size="sm" variant="ghost" className="ml-auto" onClick={() => toast('Agent builder (demo)')}><Plus size={13} /> New agent</Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {list.filter((a) => filter === 'All' || a.module === filter).map((a) => (
          <Card key={a.id} className="p-5">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">{a.id === 'new' ? <Sparkles size={18} /> : <Bot size={18} />}</div>
              <div className="flex-1">
                <div className="flex items-center gap-2 text-sm font-semibold">{a.name}</div>
                <div className="text-xs text-faint">{a.module}</div>
              </div>
              <Toggle on={a.status !== 'idle'} onChange={(v) => setList((l) => l.map((x) => (x.id === a.id ? { ...x, status: v ? 'running' : 'idle' } : x)))} />
            </div>
            <div className="mt-3 text-[13px] text-muted">{a.role}</div>
            <div className="mt-4 flex items-center gap-4 border-t border-line pt-3 text-xs">
              <span className="flex items-center gap-1.5"><LiveDot tone={a.status === 'running' ? 'success' : a.status === 'waiting' ? 'warning' : 'muted'} />{a.status}</span>
              <span><b>{a.runsToday}</b> <span className="text-faint">runs</span></span>
              <span><b>{a.hoursSavedMonth}h</b> <span className="text-faint">saved/mo</span></span>
              <Badge className="ml-auto">{a.replaces}</Badge>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
