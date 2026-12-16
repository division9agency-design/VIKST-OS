import { useState } from 'react'
import { ChevronDown, Info } from 'lucide-react'
import { Card, CardHeader, PageHeader, Tabs, cx } from '../components/ui'

type Tier = 'scale' | 'growth' | 'starter'
type Role = { key: string; label: string; people: number; hours: Record<Tier, number>; saving: number }

const tiers: { id: Tier; label: string; desc: string; fee: number }[] = [
  { id: 'scale', label: 'Scale', desc: 'AED 300k+ spend / mo', fee: 45000 },
  { id: 'growth', label: 'Growth', desc: 'AED 80–300k spend / mo', fee: 25000 },
  { id: 'starter', label: 'Starter', desc: 'Under AED 80k spend / mo', fee: 12000 },
]

// Hours of work each client creates per month, per role. Example numbers: replace with VIKST's own time tracking.
const initRoles: Role[] = [
  { key: 'design', label: 'Graphic design', people: 3, hours: { scale: 40, growth: 24, starter: 12 }, saving: 45 },
  { key: 'video', label: 'Video editing', people: 2, hours: { scale: 30, growth: 16, starter: 6 }, saving: 35 },
  { key: 'buying', label: 'Media buying', people: 3, hours: { scale: 32, growth: 18, starter: 10 }, saving: 25 },
  { key: 'strategy', label: 'Creative strategy', people: 1, hours: { scale: 12, growth: 7, starter: 4 }, saving: 30 },
  { key: 'am', label: 'Account management', people: 2, hours: { scale: 20, growth: 12, starter: 7 }, saving: 35 },
  { key: 'community', label: 'Community & support', people: 2, hours: { scale: 24, growth: 12, starter: 6 }, saving: 40 },
]

const Num = ({ value, onChange, min = 0, max = 99, w = 'w-14' }: { value: number; onChange: (v: number) => void; min?: number; max?: number; w?: string }) => (
  <input type="number" value={value} min={min} max={max} onChange={(e) => onChange(Math.max(min, Math.min(max, +e.target.value || 0)))}
    className={cx('tnum rounded-md border border-line bg-surface-2 px-2 py-1 text-right text-[13px] outline-none focus:border-line-strong', w)} />
)

function LoadBar({ pct, limit }: { pct: number; limit: number }) {
  const tone = pct > 100 ? 'bg-danger' : pct > limit ? 'bg-warning' : 'bg-success'
  return (
    <div className="relative h-2 w-full rounded-full bg-surface-3">
      <div className={cx('h-2 rounded-full', tone)} style={{ width: `${Math.min(pct, 100)}%`, opacity: 0.85 }} />
      <div className="absolute -top-1 h-4 w-px bg-fg/40" style={{ left: `${limit}%` }} />
    </div>
  )
}

export default function Capacity() {
  const [roles, setRoles] = useState(initRoles)
  const [mix, setMix] = useState<Record<Tier, number>>({ scale: 4, growth: 6, starter: 4 })
  const [hoursPerPerson, setHoursPerPerson] = useState(120)
  const [limit, setLimit] = useState(85)
  const [newTier, setNewTier] = useState<Tier>('growth')
  const [withSystem, setWithSystem] = useState(true)
  const [showAssumptions, setShowAssumptions] = useState(false)
  const setRole = (k: string, p: Partial<Role>) => setRoles((r) => r.map((x) => (x.key === k ? { ...x, ...p } : x)))

  const clients = mix.scale + mix.growth + mix.starter
  const rows = roles.map((r) => {
    const avail = r.people * hoursPerPerson
    const demand = tiers.reduce((s, t) => s + mix[t.id] * r.hours[t.id], 0)
    const factor = withSystem ? 1 - r.saving / 100 : 1
    const after = demand * factor
    const perNew = r.hours[newTier] * factor
    const room = Math.floor((avail * (limit / 100) - after) / (perNew || 1))
    return { ...r, avail, demand, after, pct: (after / (avail || 1)) * 100, pctToday: (demand / (avail || 1)) * 100, room }
  })
  const roomTotal = Math.max(0, Math.min(...rows.map((r) => r.room)))
  const bottleneck = rows.reduce((a, b) => (b.room < a.room ? b : a))
  const overallToday = (rows.reduce((s, r) => s + r.demand, 0) / rows.reduce((s, r) => s + r.avail, 0)) * 100
  const overallNow = (rows.reduce((s, r) => s + r.after, 0) / rows.reduce((s, r) => s + r.avail, 0)) * 100
  const fee = tiers.find((t) => t.id === newTier)!.fee
  const people = roles.reduce((s, r) => s + r.people, 0)

  // hires needed for +N clients, with and without the system
  const [plan, setPlan] = useState(6)
  const hires = (sys: boolean) => roles.reduce((s, r) => {
    const f = sys ? 1 - r.saving / 100 : 1
    const need = (tiers.reduce((x, t) => x + mix[t.id] * r.hours[t.id], 0) + plan * r.hours[newTier]) * f
    const cap = r.people * hoursPerPerson * (limit / 100)
    return s + Math.max(0, Math.ceil((need - cap) / (hoursPerPerson * (limit / 100))))
  }, 0)

  return (
    <div>
      <PageHeader
        title="Capacity"
        sub="How full is the team, which role runs out first, and how many more clients fit before you need to hire."
        right={<Tabs value={withSystem ? 'with' : 'without'} onChange={(v) => setWithSystem(v === 'with')} tabs={[{ id: 'without', label: 'Today' }, { id: 'with', label: 'With VIKST OS' }]} />}
      />

      <div className="grid grid-cols-2 gap-5 xl:grid-cols-4">
        <Card className="p-5"><div className="text-[12px] text-muted">Team load</div><div className="tnum mt-1 text-[26px] font-medium">{Math.round(withSystem ? overallNow : overallToday)}%</div><div className="text-[11px] text-faint">{withSystem ? `was ${Math.round(overallToday)}% today` : `${people} people, ${clients} clients`}</div></Card>
        <Card className="p-5"><div className="text-[12px] text-muted">Runs out first</div><div className="mt-1 text-[20px] font-medium leading-8">{bottleneck.label}</div><div className="text-[11px] text-faint">{Math.round(bottleneck.pct)}% loaded</div></Card>
        <Card className="p-5"><div className="text-[12px] text-muted">Room for new {tiers.find((t) => t.id === newTier)!.label.toLowerCase()} clients</div><div className="tnum mt-1 text-[26px] font-medium">{roomTotal}</div><div className="text-[11px] text-faint">without hiring, at max {limit}% load</div></Card>
        <Card className="p-5"><div className="text-[12px] text-muted">Extra revenue that unlocks</div><div className="tnum mt-1 text-[26px] font-medium">AED {Math.round((roomTotal * fee) / 1000)}k</div><div className="text-[11px] text-faint">per month, at AED {fee / 1000}k fee</div></Card>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <Card>
          <CardHeader title="Load per role" sub={`Line = max ${limit}% load, so there is room for rush work from big clients`}
            right={<div className="flex items-center gap-2 text-[12px] text-muted">New client type <select value={newTier} onChange={(e) => setNewTier(e.target.value as Tier)} className="rounded-md border border-line bg-surface-2 px-2 py-1 text-[12px] text-fg">{tiers.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}</select></div>} />
          <div className="divide-y divide-line">
            {rows.map((r) => (
              <div key={r.key} className="grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 px-5 py-3.5 md:grid-cols-[180px_1fr_90px_90px]">
                <div><div className="text-[13px] font-medium">{r.label}</div><div className="text-[11px] text-faint">{r.people} {r.people === 1 ? 'person' : 'people'} · {r.avail} h / mo</div></div>
                <div className="order-3 col-span-2 md:order-none md:col-span-1"><LoadBar pct={r.pct} limit={limit} /></div>
                <div className={cx('tnum text-right text-[13px]', r.pct > 100 ? 'text-danger' : r.pct > limit ? 'text-warning' : '')}>{Math.round(r.pct)}%</div>
                <div className="tnum hidden text-right text-[12px] text-muted md:block">{r.room > 0 ? `+${r.room} clients` : 'full'}</div>
              </div>
            ))}
          </div>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader title="Plan growth" sub="What does it take to add clients?" />
            <div className="p-5">
              <div className="flex items-center justify-between text-[13px]"><span className="text-muted">Add {tiers.find((t) => t.id === newTier)!.label.toLowerCase()} clients</span><b className="tnum">+{plan}</b></div>
              <input type="range" min={1} max={15} value={plan} onChange={(e) => setPlan(+e.target.value)} className="mt-2 w-full accent-[var(--accent)]" />
              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-lg bg-surface-2 p-4"><div className="text-[11px] text-faint">Hires needed today</div><div className="tnum mt-1 text-[22px] font-medium">{hires(false)}</div></div>
                <div className="rounded-lg border border-accent/30 bg-accent/5 p-4"><div className="text-[11px] text-accent">With VIKST OS</div><div className="tnum mt-1 text-[22px] font-medium">{hires(true)}</div></div>
              </div>
              <div className="mt-3 text-[12px] text-muted">+{plan} clients = AED {Math.round((plan * fee) / 1000)}k extra fees per month.</div>
            </div>
          </Card>
          <div className="flex items-start gap-2 rounded-[var(--radius)] border border-line bg-surface-2 px-4 py-3 text-[12px] text-muted">
            <Info size={14} className="mt-0.5 shrink-0" /> Example numbers. In the real build, hours come from task tracking and time saved is measured per role during the pilot, not estimated.
          </div>
        </div>
      </div>

      <Card className="mt-4">
        <button onClick={() => setShowAssumptions(!showAssumptions)} className="flex w-full items-center justify-between px-5 py-4 text-left cursor-pointer">
          <div><div className="text-sm font-medium">Assumptions</div><div className="text-[12px] text-muted">Team, client mix, hours per client and time saved. Change them to your own numbers.</div></div>
          <ChevronDown size={16} className={cx('text-muted transition-transform', showAssumptions && 'rotate-180')} />
        </button>
        {showAssumptions && (
          <div className="border-t border-line p-5">
            <div className="mb-5 flex flex-wrap gap-6 text-[13px]">
              {tiers.map((t) => <label key={t.id} className="flex items-center gap-2"><span className="text-muted">{t.label} clients</span><Num value={mix[t.id]} onChange={(v) => setMix({ ...mix, [t.id]: v })} /></label>)}
              <label className="flex items-center gap-2"><span className="text-muted">Productive hours / person / mo</span><Num value={hoursPerPerson} onChange={setHoursPerPerson} min={60} max={170} /></label>
              <label className="flex items-center gap-2"><span className="text-muted">Max load %</span><Num value={limit} onChange={setLimit} min={50} max={100} /></label>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-[13px]">
                <thead><tr className="text-left text-[11px] text-faint"><th className="pb-2 font-normal">Role</th><th className="pb-2 font-normal">People</th>{tiers.map((t) => <th key={t.id} className="pb-2 font-normal">h / {t.label} client</th>)}<th className="pb-2 font-normal">Time saved %</th></tr></thead>
                <tbody className="divide-y divide-line">
                  {roles.map((r) => (
                    <tr key={r.key}>
                      <td className="py-2">{r.label}</td>
                      <td className="py-2"><Num value={r.people} onChange={(v) => setRole(r.key, { people: v })} /></td>
                      {tiers.map((t) => <td key={t.id} className="py-2"><Num value={r.hours[t.id]} onChange={(v) => setRole(r.key, { hours: { ...r.hours, [t.id]: v } })} /></td>)}
                      <td className="py-2"><Num value={r.saving} onChange={(v) => setRole(r.key, { saving: v })} max={90} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </Card>
    </div>
  )
}
