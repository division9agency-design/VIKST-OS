import { useState } from 'react'
import { Check, Clock, Plug, Send, ShieldCheck, X, Zap } from 'lucide-react'
import { agents, departments, roleLabel, type Agent, type DeptId } from '../data/mock'
import { previews, type Preview } from '../data/agentPreviews'
import { useApp } from '../components/AppState'
import { ToolIcon } from '../components/ToolIcon'
import { Badge, Button, Card, CardHeader, Field, LiveDot, Modal, PageHeader, cx, inputCls } from '../components/ui'

const deptLabel = (id: DeptId) => departments.find((d) => d.id === id)!.label

const decisions = [
  { id: 'd1', agent: 'a9', title: 'Scale the Royal Oud UGC ad by 20%', sub: 'Oud & Amber · ROAS 7.2x over 7 days · AED 590 to 710 a day' },
  { id: 'd2', agent: 'a7', title: 'Approve the brief "Royal Oud evening"', sub: 'Oud & Amber · 3 statics and 2 UGC videos, EN + AR' },
  { id: 'd3', agent: 'a12', title: 'Send the weekly report to Marsa Swim', sub: 'ROAS down 8% · the report explains why and what changes' },
]

function PreviewCard({ a, p }: { a: Agent; p: Preview }) {
  return (
    <div className="pop-in overflow-hidden rounded-[var(--radius)] border border-line-strong bg-surface shadow-[0_16px_48px_-12px_rgba(0,0,0,0.35)]">
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <ToolIcon name={a.icon} size={15} />
        <span className="text-[13px] font-medium">{deptLabel(a.dept)}</span>
        <span className="text-[13px] text-muted">{a.name}</span>
        <span className="ml-auto font-mono text-[11px] text-faint">{p.when}</span>
      </div>
      <div className="px-4 py-3">
        <div className="mb-2 text-[11px] text-faint">{p.title}</div>
        {p.rows && (
          <div className="space-y-2.5">
            {p.rows.map(([main, sub, val], i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[13px] font-medium" dir="auto">{main}</div>
                  {sub && <div className="truncate text-[11px] text-faint">{sub}</div>}
                </div>
                {val && <span className="shrink-0 rounded-md bg-accent/10 px-2 py-0.5 font-mono text-[11px] text-accent">{val}</span>}
              </div>
            ))}
          </div>
        )}
        {p.lines && <div className="space-y-1.5">{p.lines.map((l, i) => <p key={i} className="text-[13px] leading-relaxed text-muted">{l}</p>)}</div>}
        {p.foot && <div className="mt-3 text-[11px] text-faint">{p.foot}</div>}
      </div>
    </div>
  )
}

export default function Agents() {
  const { toast, isOwner } = useApp()
  const [hover, setHover] = useState<string | null>(null)
  const [selected, setSelected] = useState<string | null>(null)
  const [req, setReq] = useState(false)
  const [switchedOn, setSwitchedOn] = useState<string[]>([])
  const [answered, setAnswered] = useState<Record<string, 'yes' | 'no'>>({})

  const statusOf = (a: Agent) => (switchedOn.includes(a.id) ? 'requested' : a.status)
  const hovered = agents.find((a) => a.id === hover)
  const live = agents.filter((a) => a.status !== 'off')
  const pick = ['m1', 's3', 'c3', 's1', 'g1', 'm3']
  const ideas = agents.filter((a) => a.suggested).sort((a, b) => (pick.indexOf(a.id) + 1 || 99) - (pick.indexOf(b.id) + 1 || 99))
  const hours = live.reduce((s, a) => s + a.hoursSavedMonth, 0)
  const open = decisions.filter((d) => !answered[d.id]).length
  const sel = agents.find((a) => a.id === selected)

  const switchOn = (a: Agent) => {
    setSwitchedOn((s) => [...s, a.id])
    toast(`${a.name}: request sent to D9. We test it on one client first.`)
  }

  return (
    <div className="space-y-10">
      <PageHeader
        title="AI team"
        sub={`${live.length} agents work next to your team. Each one has a single job and a person who checks its work. D9 builds and maintains them.`}
        right={isOwner && <Button onClick={() => setReq(true)}><Send size={14} /> Request an agent</Button>}
      />

      <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
        {[
          [String(live.filter((a) => a.status === 'running').length), 'agents running now'],
          [`${hours} h`, 'saved this month'],
          [String(open), 'decisions for you today'],
          [String(ideas.length - switchedOn.length), 'new agents ready to add'],
        ].map(([v, l]) => (
          <div key={l} className="rounded-[var(--radius)] border border-line bg-surface px-6 py-5">
            <div className="tnum text-[26px] font-medium tracking-tight">{v}</div>
            <div className="mt-1 text-[13px] text-muted">{l}</div>
          </div>
        ))}
      </div>

      <Card className="px-6 pb-10 pt-10 lg:px-10">
        <div className="flex flex-col items-center">
          <div className="flex items-center gap-3">
            <span className="rounded-full bg-primary px-4 py-1.5 text-[13px] font-medium text-primary-fg">VIKST team</span>
            <span className="font-mono text-[11px] text-faint">people decide</span>
          </div>
          <div className="h-6 w-px bg-line-strong" />
          <div className="flex items-center gap-3">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-line-strong bg-surface-2"><img src="/favicon.png" alt="" className="h-7 w-7 rounded-md" /></div>
            <span className="font-mono text-[11px] text-faint">VIKST OS · run by D9</span>
          </div>
          <div className="h-6 w-px bg-line-strong" />
        </div>
        <div className="relative mx-auto hidden h-6 md:block" style={{ width: '66.6%' }}>
          <div className="absolute inset-x-0 top-0 h-px bg-line-strong" />
          <div className="absolute left-0 top-0 h-6 w-px bg-line-strong" />
          <div className="absolute left-1/2 top-0 h-6 w-px bg-line-strong" />
          <div className="absolute right-0 top-0 h-6 w-px bg-line-strong" />
        </div>

        <div className="grid gap-x-6 gap-y-10 md:grid-cols-3" onMouseLeave={() => setHover(null)}>
          {departments.map((d, i) => {
            const list = agents.filter((a) => a.dept === d.id)
            const mine = hovered?.dept === d.id
            return (
              <div key={d.id} className={cx('relative transition-opacity duration-200', hovered && !mine && 'opacity-40')}>
                {i >= 3 && <span className="absolute -top-10 left-1/2 hidden h-10 w-px bg-line-strong md:block" />}
                {mine && previews[hovered.id] && (
                  <div className={cx('pointer-events-none absolute inset-x-0 z-30 md:-inset-x-6', i < 3 ? 'top-[calc(100%+12px)]' : 'bottom-[calc(100%+12px)]')}>
                    <PreviewCard a={hovered} p={previews[hovered.id]} />
                  </div>
                )}
                <div className={cx('rounded-[var(--radius)] border bg-surface p-5 transition-colors', mine ? 'border-line-strong' : 'border-line')}>
                  <div className="flex items-baseline justify-between">
                    <div className="text-[15px] font-medium">{d.label}</div>
                    <div className="font-mono text-[11px] text-faint">{list.length} agents</div>
                  </div>
                  <div className="mt-0.5 text-[12px] text-faint">{d.desc}</div>
                  <div className="mt-4 space-y-0.5">
                    {list.map((a) => {
                      const st = statusOf(a)
                      return (
                        <button key={a.id} onMouseEnter={() => setHover(a.id)} onFocus={() => setHover(a.id)} onClick={() => setSelected(a.id)}
                          className={cx('flex h-8 w-full cursor-pointer items-center gap-2.5 rounded-md px-2 text-left text-[13px] transition-colors', hover === a.id ? 'bg-accent/10 text-fg' : 'text-muted hover:text-fg')}>
                          <ToolIcon name={a.icon} size={14} />
                          <span className={cx('flex-1 truncate', st === 'off' && 'text-faint')}>{a.name}</span>
                          {st === 'off' ? <span className="rounded border border-line px-1.5 text-[10px] text-faint">new</span>
                            : st === 'requested' ? <span className="text-[10px] text-accent">requested</span>
                            : <LiveDot tone={st === 'running' ? 'success' : st === 'waiting' ? 'warning' : 'muted'} />}
                        </button>
                      )
                    })}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
        <div className="mt-10 flex items-center justify-center gap-2 text-[12px] text-faint"><ShieldCheck size={13} /> Agents prepare the work. Budgets, launches and client messages always wait for a yes from your team.</div>
      </Card>

      <div className="grid items-start gap-6 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <CardHeader title={open ? `${open} decisions for you today` : 'All done for today'} sub="Everything else is handled. These need a yes from you." />
          <div className="divide-y divide-line">
            {decisions.map((d) => {
              const a = agents.find((x) => x.id === d.agent)!
              const ans = answered[d.id]
              return (
                <div key={d.id} className="flex flex-wrap items-center gap-4 px-6 py-5">
                  <ToolIcon name={a.icon} size={16} />
                  <div className="min-w-0 flex-1">
                    <div className="text-[14px] font-medium">{d.title}</div>
                    <div className="mt-0.5 text-[12px] text-muted">{d.sub}</div>
                    <div className="mt-1 text-[11px] text-faint">from {a.name}</div>
                  </div>
                  {ans ? <Badge tone={ans === 'yes' ? 'success' : 'neutral'}>{ans === 'yes' ? 'Approved' : 'Declined'}</Badge> : (
                    <div className="flex gap-2">
                      <Button size="sm" variant="primary" onClick={() => { setAnswered((s) => ({ ...s, [d.id]: 'yes' })); toast(`Approved: ${d.title}`) }}><Check size={13} /> Approve</Button>
                      <Button size="sm" variant="ghost" onClick={() => setAnswered((s) => ({ ...s, [d.id]: 'no' }))}>Decline</Button>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader title="New agents D9 can add" sub="Ideas for VIKST that are ready to build. Hover one in the chart to see what it would do." />
          <div className="divide-y divide-line">
            {ideas.slice(0, 6).map((a) => (
              <div key={a.id} className="flex items-center gap-3 px-6 py-4">
                <ToolIcon name={a.icon} size={15} />
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-medium">{a.name}</div>
                  <div className="truncate text-[12px] text-muted">{a.role}</div>
                </div>
                {switchedOn.includes(a.id) ? <span className="text-[12px] text-accent">Requested</span>
                  : isOwner && <Button size="sm" onClick={() => switchOn(a)}>Add</Button>}
              </div>
            ))}
          </div>
          {ideas.length > 6 && <div className="border-t border-line px-6 py-3 text-[12px] text-faint">{ideas.length - 6} more in the chart above, marked "new"</div>}
        </Card>
      </div>

      {sel && (
        <div className="fade-in fixed inset-0 z-[70] flex justify-end bg-black/40" onClick={() => setSelected(null)}>
          <div className="slide-in h-full w-full max-w-md overflow-y-auto border-l border-line-strong bg-surface p-7" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface-2"><ToolIcon name={sel.icon} size={18} /></div>
                <div><div className="font-medium">{sel.name}</div><div className="text-xs text-faint">{deptLabel(sel.dept)} · built by D9</div></div>
              </div>
              <button onClick={() => setSelected(null)} className="cursor-pointer text-faint hover:text-fg"><X size={18} /></button>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-muted">{sel.role}</p>
            {statusOf(sel) === 'off' || statusOf(sel) === 'requested' ? (
              <div className="mt-6 rounded-lg border border-line bg-surface-2 p-4 text-[13px] text-muted">Not running yet. This is an idea D9 can build for VIKST. Below is an example of what it would deliver.</div>
            ) : (
              <div className="mt-6 grid grid-cols-3 gap-2 text-center">
                <div className="rounded-lg bg-surface-2 p-3"><div className="tnum text-lg font-medium">{sel.runsToday}</div><div className="text-[11px] text-faint">runs today</div></div>
                <div className="rounded-lg bg-surface-2 p-3"><div className="tnum text-lg font-medium">{sel.hoursSavedMonth}h</div><div className="text-[11px] text-faint">saved / mo</div></div>
                <div className="rounded-lg bg-surface-2 p-3"><div className="text-lg font-medium capitalize">{sel.status}</div><div className="text-[11px] text-faint">status</div></div>
              </div>
            )}
            {previews[sel.id] && <div className="mt-6"><div className="mb-2 text-xs text-faint">Latest work</div><PreviewCard a={sel} p={previews[sel.id]} /></div>}
            <div className="mt-7 space-y-5 text-[13px]">
              <div><div className="mb-1 flex items-center gap-1.5 text-xs text-faint"><Zap size={12} /> Runs</div>{sel.trigger}</div>
              <div><div className="mb-1.5 flex items-center gap-1.5 text-xs text-faint"><Plug size={12} /> Works in</div><div className="flex flex-wrap gap-1.5">{sel.tools.map((t) => <Badge key={t}>{t}</Badge>)}</div></div>
              <div><div className="mb-1 text-xs text-faint">Checked by</div>{roleLabel(sel.supervisor)}</div>
              {sel.status !== 'off' && <div><div className="mb-1 flex items-center gap-1.5 text-xs text-faint"><Clock size={12} /> Recent runs</div>
                {['2 min ago · completed', '14 min ago · completed', '31 min ago · sent to a person to check', '1 h ago · completed'].map((r) => <div key={r} className="border-b border-line py-2 text-muted last:border-0">{r}</div>)}
              </div>}
            </div>
            {isOwner && (sel.status === 'off'
              ? switchedOn.includes(sel.id) ? <div className="mt-7 text-center text-[13px] text-accent">Requested from D9</div> : <Button variant="primary" className="mt-7 w-full" onClick={() => switchOn(sel)}>Ask D9 to add this agent</Button>
              : <Button className="mt-7 w-full" onClick={() => { toast('Change request sent to D9'); setSelected(null) }}>Request a change</Button>)}
          </div>
        </div>
      )}

      <Modal open={req} onClose={() => setReq(false)} title="Request a new agent from D9" footer={<><Button variant="ghost" onClick={() => setReq(false)}>Cancel</Button><Button variant="primary" onClick={() => { setReq(false); toast('Request sent to D9. We plan it in the next monthly session.') }}>Send to D9</Button></>}>
        <Field label="What should it take off your team's plate?"><textarea className={inputCls + ' h-24 py-2'} placeholder="e.g. Find UAE creators for new products and send them our brief" /></Field>
        <Field label="Which department?"><select className={inputCls}>{departments.map((d) => <option key={d.id}>{d.label}</option>)}</select></Field>
        <Field label="Who should check its work?" hint="D9 builds and tests the agent; your team approves its output."><input className={inputCls} placeholder="e.g. Aisha (strategist)" /></Field>
      </Modal>
    </div>
  )
}
