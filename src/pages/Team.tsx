import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { Users } from 'lucide-react'
import { team } from '../data/mock'
import { Avatar, Badge, Card, CardHeader, PageHeader, Progress, Stat } from '../components/ui'

const outputPerPerson = [
  { role: 'Designer', before: 35, after: 210 },
  { role: 'Video editor', before: 12, after: 54 },
  { role: 'Media buyer', before: 4, after: 9 },
  { role: 'Account mgr', before: 5, after: 11 },
]

export default function Team() {
  const avgLoad = Math.round(team.reduce((s, t) => s + t.load, 0) / team.length)
  return (
    <div>
      <PageHeader
        eyebrow="Your people"
        title="Team & Capacity"
        sub="See who is overloaded, who has room, and how much of each person's work the AI already handles. Use it to plan hiring, or not hiring."
      />
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <Stat label="Team size" value="13" hint="5 creative · 8 marketing" icon={<Users size={15} />} />
        <Stat label="Avg. workload" value={`${avgLoad}%`} delta="-19%" hint="vs. before AI" />
        <Stat label="Clients per media buyer" value="4.7" delta="+2.1" hint="was 2.6" />
        <Stat label="Creatives per designer / week" value="210" delta="+500%" hint="was ~35 (demo)" />
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-[1.4fr_1fr]">
        <Card>
          <CardHeader title="Workload per person" sub="Share of their tasks handled by agents (demo data)" />
          <div className="divide-y divide-line">
            {team.map((t) => (
              <div key={t.name} className="grid grid-cols-[1fr_1.2fr_80px] items-center gap-4 px-5 py-3 text-[13px]">
                <div className="flex items-center gap-3"><Avatar name={t.name} /><div><div className="font-medium">{t.name}</div><div className="text-[11px] text-faint">{t.role}</div></div></div>
                <div>
                  <div className="mb-1 flex justify-between text-[11px] text-faint"><span>Workload</span><span>{t.load}%</span></div>
                  <Progress value={t.load} tone={t.load > 80 ? 'danger' : t.load > 65 ? 'warning' : 'success'} />
                </div>
                <Badge tone="accent">AI {t.aiShare}%</Badge>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <CardHeader title="Output per person per week" sub="Before vs. with VIKST OS (example numbers)" />
          <div className="h-80 p-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={outputPerPerson} layout="vertical" margin={{ left: 20 }}>
                <CartesianGrid stroke="var(--border)" horizontal={false} />
                <XAxis type="number" stroke="var(--faint)" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis type="category" dataKey="role" stroke="var(--faint)" fontSize={11} tickLine={false} axisLine={false} width={80} />
                <Tooltip cursor={{ fill: 'var(--surface-2)' }} contentStyle={{ background: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: 10, fontSize: 12 }} />
                <Bar dataKey="before" name="Before" fill="var(--faint)" radius={[0, 4, 4, 0]} />
                <Bar dataKey="after" name="With AI" fill="var(--accent)" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="border-t border-line px-5 py-3 text-xs text-faint">Designer = creatives, editor = videos, media buyer = clients managed, AM = clients managed.</div>
        </Card>
      </div>
    </div>
  )
}
