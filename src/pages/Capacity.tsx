import { useState } from 'react'
import { Calculator, Info, Sparkles } from 'lucide-react'
import { Card, CardHeader, PageHeader } from '../components/ui'

type Row = { key: string; label: string; team: 'Creative' | 'Marketing'; people: number; hoursWeek: number; automatable: number }

const init: Row[] = [
  { key: 'design', label: 'Graphic design (statics, resizes)', team: 'Creative', people: 3, hoursWeek: 32, automatable: 50 },
  { key: 'video', label: 'Video editing', team: 'Creative', people: 2, hoursWeek: 34, automatable: 40 },
  { key: 'buying', label: 'Media buying & optimization', team: 'Marketing', people: 3, hoursWeek: 30, automatable: 30 },
  { key: 'strategy', label: 'Creative strategy & briefs', team: 'Marketing', people: 1, hoursWeek: 30, automatable: 35 },
  { key: 'am', label: 'Account management & reporting', team: 'Marketing', people: 2, hoursWeek: 28, automatable: 30 },
  { key: 'community', label: 'Community & support', team: 'Marketing', people: 2, hoursWeek: 25, automatable: 50 },
]

function Slider({ label, value, min, max, step = 1, suffix = '', onChange }: { label: string; value: number; min: number; max: number; step?: number; suffix?: string; onChange: (v: number) => void }) {
  return (
    <label className="block">
      <div className="mb-1 flex justify-between text-[11px] text-muted"><span>{label}</span><b className="text-fg">{value}{suffix}</b></div>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(+e.target.value)} className="w-full accent-[var(--accent)]" />
    </label>
  )
}

export default function Capacity() {
  const [rows, setRows] = useState(init)
  const [cost, setCost] = useState(18000)
  const [clients, setClients] = useState(14)
  const set = (k: string, f: Partial<Row>) => setRows((r) => r.map((x) => (x.key === k ? { ...x, ...f } : x)))

  const people = rows.reduce((s, r) => s + r.people, 0)
  const hoursTotal = rows.reduce((s, r) => s + r.people * r.hoursWeek * 4.33, 0)
  const hoursFreed = rows.reduce((s, r) => s + r.people * r.hoursWeek * 4.33 * (r.automatable / 100), 0)
  const fteFreed = hoursFreed / (40 * 4.33)
  const value = fteFreed * cost
  const extraClients = Math.floor(clients * (hoursFreed / (hoursTotal - hoursFreed || 1)))

  return (
    <div>
      <PageHeader
        eyebrow="The business case"
        title="ROI & Capacity Calculator"
        sub="Fill in your own team and hours. See how much capacity the AI workforce frees up: more clients with the same team, or the same clients with lower payroll."
      />
      <div className="mb-4 flex items-start gap-2 rounded-lg border border-warning/30 bg-warning/10 px-4 py-2.5 text-[13px] text-warning">
        <Info size={15} className="mt-0.5 shrink-0" /> All defaults are example assumptions, not promises. Adjust them to your real numbers. Pilot measurements replace these after step 1.
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.4fr_1fr]">
        <Card>
          <CardHeader title="Your team" sub={`${people} people in these roles · VIKST: creative team 5, marketing team 8`} icon={<Calculator size={16} />} />
          <div className="divide-y divide-line">
            {rows.map((r) => (
              <div key={r.key} className="grid gap-4 px-5 py-4 md:grid-cols-[1.2fr_1fr_1fr_1fr] md:items-center">
                <div><div className="text-sm font-medium">{r.label}</div><div className="text-[11px] text-faint">{r.team} team</div></div>
                <Slider label="People" value={r.people} min={0} max={8} onChange={(v) => set(r.key, { people: v })} />
                <Slider label="Hours / week each" value={r.hoursWeek} min={0} max={45} onChange={(v) => set(r.key, { hoursWeek: v })} />
                <Slider label="AI can take over" value={r.automatable} min={0} max={90} step={5} suffix="%" onChange={(v) => set(r.key, { automatable: v })} />
              </div>
            ))}
          </div>
          <div className="grid gap-4 border-t border-line p-5 md:grid-cols-2">
            <Slider label="Avg. monthly cost per FTE (AED, incl. visa & benefits)" value={cost} min={8000} max={40000} step={500} onChange={setCost} />
            <Slider label="Current number of clients" value={clients} min={1} max={40} onChange={setClients} />
          </div>
        </Card>

        <div className="space-y-4">
          <Card glow className="p-6">
            <div className="flex items-center gap-2 text-xs text-accent"><Sparkles size={13} /> Capacity unlocked per month</div>
            <div className="mt-3 text-5xl font-semibold tracking-tight ai-gradient-text">{Math.round(hoursFreed).toLocaleString()} h</div>
            <div className="mt-1 text-sm text-muted">of {Math.round(hoursTotal).toLocaleString()} h total team time ({Math.round((hoursFreed / hoursTotal) * 100 || 0)}%)</div>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-surface-2 p-4"><div className="text-xs text-faint">FTE equivalent</div><div className="mt-1 text-2xl font-semibold">{fteFreed.toFixed(1)}</div></div>
              <div className="rounded-xl bg-surface-2 p-4"><div className="text-xs text-faint">Value / month</div><div className="mt-1 text-2xl font-semibold">AED {Math.round(value / 1000)}k</div></div>
            </div>
          </Card>
          <Card className="p-6">
            <div className="text-sm font-semibold">What you can do with it</div>
            <div className="mt-4 space-y-4">
              <div className="rounded-xl border border-line p-4">
                <div className="text-xs text-faint">Option A · Grow</div>
                <div className="mt-1 text-lg font-semibold">+{extraClients} clients</div>
                <div className="text-xs text-muted">with the same {people}-person team</div>
              </div>
              <div className="rounded-xl border border-line p-4">
                <div className="text-xs text-faint">Option B · Save</div>
                <div className="mt-1 text-lg font-semibold">AED {Math.round((value * 12) / 1000).toLocaleString()}k / year</div>
                <div className="text-xs text-muted">lower payroll at the same output</div>
              </div>
              <div className="rounded-xl border border-accent/40 bg-accent/5 p-4">
                <div className="text-xs text-accent">Option C · Both (recommended)</div>
                <div className="mt-1 text-lg font-semibold">+{Math.ceil(extraClients / 2)} clients & AED {Math.round((value * 6) / 1000).toLocaleString()}k / year</div>
                <div className="text-xs text-muted">and more value delivered per client</div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
