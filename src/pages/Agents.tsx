import { useLayoutEffect, useRef, useState } from 'react'
import { Bot, Clock, Plug, Send, ShieldCheck, X, Zap } from 'lucide-react'
import { agents, layers, roleLabel, type LayerId } from '../data/mock'
import { useApp } from '../components/AppState'
import { Badge, Button, Field, LiveDot, Modal, PageHeader, cx, inputCls } from '../components/ui'

type Line = { d: string; key: string }

export default function Agents() {
  const { toast, isOwner } = useApp()
  const [hoverLayer, setHoverLayer] = useState<LayerId | null>(null)
  const [hoverAgent, setHoverAgent] = useState<string | null>(null)
  const [selected, setSelected] = useState<string | null>(null)
  const [req, setReq] = useState(false)
  const [lines, setLines] = useState<Line[]>([])
  const wrap = useRef<HTMLDivElement>(null)
  const layerRefs = useRef<Record<string, HTMLDivElement | null>>({})
  const agentRefs = useRef<Record<string, HTMLDivElement | null>>({})

  const activeLayers: LayerId[] = hoverLayer ? [hoverLayer] : hoverAgent ? agents.find((a) => a.id === hoverAgent)!.layers : []
  const activeAgents = hoverLayer ? agents.filter((a) => a.layers.includes(hoverLayer)).map((a) => a.id) : hoverAgent ? [hoverAgent] : []
  const focus = activeLayers.length > 0

  useLayoutEffect(() => {
    const calc = () => {
      if (!wrap.current || !focus) { setLines([]); return }
      const base = wrap.current.getBoundingClientRect()
      const out: Line[] = []
      for (const l of activeLayers) for (const a of activeAgents) {
        const agent = agents.find((x) => x.id === a)!
        if (!agent.layers.includes(l)) continue
        const le = layerRefs.current[l]?.getBoundingClientRect()
        const ae = agentRefs.current[a]?.getBoundingClientRect()
        if (!le || !ae) continue
        const x1 = le.left + le.width / 2 - base.left, y1 = le.bottom - base.top
        const x2 = ae.left + ae.width / 2 - base.left, y2 = ae.top - base.top
        const my = (y1 + y2) / 2
        out.push({ key: l + a, d: `M${x1},${y1} C${x1},${my} ${x2},${my} ${x2},${y2}` })
      }
      setLines(out)
    }
    calc()
    window.addEventListener('resize', calc)
    return () => window.removeEventListener('resize', calc)
  }, [hoverLayer, hoverAgent]) // eslint-disable-line react-hooks/exhaustive-deps

  const sel = agents.find((a) => a.id === selected)

  return (
    <div>
      <PageHeader
        title="AI Agents"
        sub="Every agent is built, tested and maintained by D9 and has one clear job. Your team supervises them. Hover a layer to see which agents work in it."
        right={<><Badge tone="success"><LiveDot /> {agents.filter((a) => a.status === 'running').length} running</Badge>{isOwner && <Button onClick={() => setReq(true)}><Send size={14} /> Request an agent from D9</Button>}</>}
      />

      <div ref={wrap} className="relative rounded-[var(--radius)] border border-line bg-surface p-5" onMouseLeave={() => { setHoverLayer(null); setHoverAgent(null) }}>
        <div className="mb-2 text-[10px] font-medium uppercase tracking-wider text-faint">Layers</div>
        <div className="grid grid-cols-2 gap-2 md:grid-cols-4 xl:grid-cols-8">
          {layers.map((l) => {
            const count = agents.filter((a) => a.layers.includes(l.id)).length
            const on = activeLayers.includes(l.id)
            return (
              <div key={l.id} ref={(el) => { layerRefs.current[l.id] = el }} onMouseEnter={() => { setHoverAgent(null); setHoverLayer(l.id) }}
                className={cx('relative z-10 cursor-default rounded-lg border px-3 py-3 transition-all duration-200', on ? 'border-accent bg-accent/10' : 'border-line bg-surface-2', focus && !on && 'opacity-35')}>
                <div className="flex items-center justify-between text-[13px] font-medium">{l.label}<span className="tnum text-[11px] font-normal text-faint">{count}</span></div>
                <div className="mt-0.5 text-[11px] leading-snug text-faint">{l.desc}</div>
              </div>
            )
          })}
        </div>

        <div className="h-16" />

        <div className="mb-2 text-[10px] font-medium uppercase tracking-wider text-faint">Agents</div>
        <div className="grid grid-cols-2 gap-2 md:grid-cols-3 xl:grid-cols-5">
          {agents.map((a) => {
            const on = activeAgents.includes(a.id)
            return (
              <div key={a.id} ref={(el) => { agentRefs.current[a.id] = el }} onMouseEnter={() => { setHoverLayer(null); setHoverAgent(a.id) }} onClick={() => setSelected(a.id)}
                className={cx('relative z-10 cursor-pointer rounded-lg border p-3 transition-all duration-200', on ? 'border-accent bg-accent/10' : 'border-line bg-surface-2 hover:border-line-strong', focus && !on && 'opacity-25')}>
                <div className="flex items-center gap-2 text-[13px] font-medium"><LiveDot tone={a.status === 'running' ? 'success' : a.status === 'waiting' ? 'warning' : 'muted'} /> {a.name}</div>
                <div className="mt-1 line-clamp-2 text-[11px] leading-snug text-muted">{a.role}</div>
                <div className="tnum mt-2 flex gap-3 text-[11px] text-faint"><span>{a.runsToday} runs</span><span>{a.hoursSavedMonth}h/mo</span></div>
              </div>
            )
          })}
        </div>

        <svg className="pointer-events-none absolute inset-0 z-0 h-full w-full overflow-visible">
          {lines.map((l) => <path key={l.key} d={l.d} fill="none" stroke="var(--accent)" strokeOpacity="0.55" strokeWidth="1.25" />)}
        </svg>
      </div>

      <div className="mt-3 flex items-center gap-2 text-[11px] text-faint"><ShieldCheck size={12} /> Agents can only act within the permissions D9 configured. Big changes (budgets, launches, client messages) always need a human approval.</div>

      {sel && (
        <div className="fixed inset-0 z-[70] flex justify-end bg-black/40" onClick={() => setSelected(null)}>
          <div className="h-full w-full max-w-md overflow-y-auto border-l border-line-strong bg-surface p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface-3"><Bot size={18} /></div>
                <div><div className="font-semibold">{sel.name}</div><div className="text-xs text-faint">{sel.module} · built by D9</div></div>
              </div>
              <button onClick={() => setSelected(null)} className="text-faint hover:text-fg cursor-pointer"><X size={18} /></button>
            </div>
            <p className="mt-4 text-sm text-muted">{sel.role}</p>
            <div className="mt-5 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-lg bg-surface-2 p-3"><div className="tnum text-lg font-semibold">{sel.runsToday}</div><div className="text-[11px] text-faint">runs today</div></div>
              <div className="rounded-lg bg-surface-2 p-3"><div className="tnum text-lg font-semibold">{sel.hoursSavedMonth}h</div><div className="text-[11px] text-faint">saved / mo</div></div>
              <div className="rounded-lg bg-surface-2 p-3"><div className="text-lg font-semibold capitalize">{sel.status}</div><div className="text-[11px] text-faint">status</div></div>
            </div>
            <div className="mt-6 space-y-4 text-[13px]">
              <div><div className="mb-1 flex items-center gap-1.5 text-xs text-faint"><Zap size={12} /> Trigger</div>{sel.trigger}</div>
              <div><div className="mb-1 flex items-center gap-1.5 text-xs text-faint"><Plug size={12} /> Connected to</div><div className="flex flex-wrap gap-1.5">{sel.tools.map((t) => <Badge key={t}>{t}</Badge>)}</div></div>
              <div><div className="mb-1 text-xs text-faint">Layers</div><div className="flex flex-wrap gap-1.5">{sel.layers.map((l) => <Badge key={l} tone="accent">{layers.find((x) => x.id === l)?.label}</Badge>)}</div></div>
              <div><div className="mb-1 text-xs text-faint">Supervised by</div>{roleLabel(sel.supervisor)}</div>
              <div><div className="mb-1 flex items-center gap-1.5 text-xs text-faint"><Clock size={12} /> Recent runs</div>
                {['2 min ago · completed', '14 min ago · completed', '31 min ago · sent to human review', '1 h ago · completed'].map((r) => <div key={r} className="border-b border-line py-1.5 text-muted last:border-0">{r}</div>)}
              </div>
            </div>
            <div className="mt-6 rounded-lg border border-line bg-surface-2 p-3 text-xs text-muted">Want this agent to work differently? Changes are made by D9, so they are tested before they touch client accounts.</div>
            {isOwner && <Button className="mt-3 w-full" onClick={() => { toast('Change request sent to D9'); setSelected(null) }}>Request a change</Button>}
          </div>
        </div>
      )}

      <Modal open={req} onClose={() => setReq(false)} title="Request a new agent from D9" footer={<><Button variant="ghost" onClick={() => setReq(false)}>Cancel</Button><Button variant="primary" onClick={() => { setReq(false); toast('Request sent to D9. We will plan it in the next monthly session.') }}>Send to D9</Button></>}>
        <Field label="What should it take off your team's plate?"><textarea className={inputCls + ' h-24 py-2'} placeholder="e.g. Find UAE creators for new products and send them our brief" /></Field>
        <Field label="Which layer?"><select className={inputCls}>{layers.map((l) => <option key={l.id}>{l.label}</option>)}</select></Field>
        <Field label="Who should supervise it?" hint="D9 builds and tests the agent; your team approves its output."><input className={inputCls} placeholder="e.g. Aisha (strategist)" /></Field>
      </Modal>
    </div>
  )
}
