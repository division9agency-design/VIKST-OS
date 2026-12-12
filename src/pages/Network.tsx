import { useEffect, useMemo, useRef, useState } from 'react'
import { forceCenter, forceCollide, forceLink, forceManyBody, forceSimulation, forceX, forceY, type SimulationLinkDatum, type SimulationNodeDatum } from 'd3-force'
import { Link } from 'react-router-dom'
import { agents, layers, roleLabel } from '../data/mock'
import { useApp } from '../components/AppState'
import { Card, PageHeader, cx } from '../components/ui'

type Kind = 'client' | 'person' | 'agent' | 'layer' | 'competitor'
type N = SimulationNodeDatum & { id: string; label: string; kind: Kind; sub: string; href?: string }
type L = SimulationLinkDatum<N> & { source: string | N; target: string | N }

const kinds: { id: Kind; label: string; color: string; r: number }[] = [
  { id: 'client', label: 'Clients', color: 'var(--accent)', r: 11 },
  { id: 'person', label: 'Team', color: 'var(--success)', r: 7 },
  { id: 'agent', label: 'Agents', color: 'var(--warning)', r: 7 },
  { id: 'layer', label: 'Layers', color: 'var(--muted)', r: 9 },
  { id: 'competitor', label: 'Competitors', color: 'var(--danger)', r: 5 },
]
const kindOf = (k: Kind) => kinds.find((x) => x.id === k)!
const idOf = (x: string | N) => (typeof x === 'string' ? x : x.id)

export default function Network() {
  const { clients, users, competitors } = useApp()
  const [show, setShow] = useState<Record<Kind, boolean>>({ client: true, person: true, agent: true, layer: true, competitor: false })
  const [hover, setHover] = useState<string | null>(null)
  const [sel, setSel] = useState<string | null>(null)
  const [, setTick] = useState(0)
  const [view, setView] = useState({ x: 0, y: 0, k: 1 })
  const svgRef = useRef<SVGSVGElement>(null)
  const drag = useRef<{ node?: N; pan?: { x: number; y: number; vx: number; vy: number } } | null>(null)
  const W = 1100, H = 680

  const { nodes, links } = useMemo(() => {
    const nodes: N[] = []
    const links: L[] = []
    if (show.client) clients.forEach((c) => nodes.push({ id: 'c:' + c.id, label: c.name, kind: 'client', sub: c.category, href: `/clients/${c.id}` }))
    if (show.person) users.filter((u) => u.status !== 'disabled').forEach((u) => nodes.push({ id: 'p:' + u.id, label: u.name, kind: 'person', sub: roleLabel(u.role) }))
    if (show.agent) agents.forEach((a) => nodes.push({ id: 'a:' + a.id, label: a.name, kind: 'agent', sub: a.module }))
    if (show.layer) layers.forEach((l) => nodes.push({ id: 'l:' + l.id, label: l.label, kind: 'layer', sub: 'Layer' }))
    if (show.competitor) competitors.forEach((x) => nodes.push({ id: 'x:' + x.id, label: x.name, kind: 'competitor', sub: 'Competitor' }))
    const has = new Set(nodes.map((n) => n.id))
    const add = (a: string, b: string) => { if (has.has(a) && has.has(b)) links.push({ source: a, target: b }) }
    users.forEach((u) => { if (u.role !== 'owner') u.clients.forEach((c) => add('p:' + u.id, 'c:' + c)) })
    agents.forEach((a) => {
      a.layers.forEach((l) => add('a:' + a.id, 'l:' + l))
      users.filter((u) => u.role === a.supervisor).forEach((u) => add('p:' + u.id, 'a:' + a.id))
    })
    const owner = users.find((u) => u.role === 'owner')
    if (owner) clients.forEach((c) => add('p:' + owner.id, 'c:' + c.id))
    competitors.forEach((x) => add('x:' + x.id, 'c:' + x.client))
    return { nodes, links }
  }, [show, clients, users, competitors])

  useEffect(() => {
    const sim = forceSimulation<N>(nodes)
      .force('link', forceLink<N, L>(links).id((d) => d.id).distance((l) => (idOf(l.source).startsWith('a:') && idOf(l.target).startsWith('l:') ? 70 : 120)).strength(0.3))
      .force('charge', forceManyBody().strength(-420))
      .force('center', forceCenter(W / 2, H / 2))
      .force('x', forceX(W / 2).strength(0.06))
      .force('y', forceY(H / 2).strength(0.09))
      .force('collide', forceCollide<N>().radius((d) => (d.kind === 'client' ? 42 : kindOf(d.kind).r + 16)))
      .on('tick', () => setTick((t) => t + 1))
    ;(window as unknown as { __sim?: typeof sim }).__sim = sim
    return () => { sim.stop() }
  }, [nodes, links])

  const neighbors = useMemo(() => {
    const m = new Map<string, Set<string>>()
    links.forEach((l) => {
      const a = idOf(l.source), b = idOf(l.target)
      if (!m.has(a)) m.set(a, new Set()); if (!m.has(b)) m.set(b, new Set())
      m.get(a)!.add(b); m.get(b)!.add(a)
    })
    return m
  }, [links])

  const focus = hover ?? sel
  const isLit = (id: string) => !focus || id === focus || neighbors.get(focus)?.has(id)

  const toGraph = (e: React.PointerEvent | React.WheelEvent) => {
    const r = svgRef.current!.getBoundingClientRect()
    const sx = ((e.clientX - r.left) / r.width) * W, sy = ((e.clientY - r.top) / r.height) * H
    return { x: (sx - view.x) / view.k, y: (sy - view.y) / view.k, sx, sy }
  }
  const sim = () => (window as unknown as { __sim?: ReturnType<typeof forceSimulation> }).__sim

  const onDown = (e: React.PointerEvent, n?: N) => {
    e.stopPropagation()
    ;(e.target as Element).setPointerCapture(e.pointerId)
    if (n) { drag.current = { node: n }; n.fx = n.x; n.fy = n.y; sim()?.alphaTarget(0.3).restart() }
    else { const p = toGraph(e); drag.current = { pan: { x: p.sx, y: p.sy, vx: view.x, vy: view.y } } }
  }
  const onMove = (e: React.PointerEvent) => {
    if (!drag.current) return
    const p = toGraph(e)
    if (drag.current.node) { drag.current.node.fx = p.x; drag.current.node.fy = p.y }
    else if (drag.current.pan) { const s = drag.current.pan; setView((v) => ({ ...v, x: s.vx + (p.sx - s.x), y: s.vy + (p.sy - s.y) })) }
  }
  const onUp = () => {
    if (drag.current?.node) { drag.current.node.fx = null; drag.current.node.fy = null; sim()?.alphaTarget(0) }
    drag.current = null
  }
  const onWheel = (e: React.WheelEvent) => {
    const p = toGraph(e)
    const k = Math.min(2.5, Math.max(0.4, view.k * (e.deltaY > 0 ? 0.9 : 1.1)))
    setView({ k, x: p.sx - p.x * k, y: p.sy - p.y * k })
  }

  const selNode = nodes.find((n) => n.id === sel)
  const selLinks = sel ? [...(neighbors.get(sel) ?? [])].map((id) => nodes.find((n) => n.id === id)!).filter(Boolean) : []

  return (
    <div>
      <PageHeader title="Network" sub="How clients, people, agents and layers connect. Hover to see what is linked, click to pin, drag to move, scroll to zoom." />
      <div className="mb-3 flex flex-wrap gap-2">
        {kinds.map((k) => (
          <button key={k.id} onClick={() => setShow((s) => ({ ...s, [k.id]: !s[k.id] }))} className={cx('flex items-center gap-2 rounded-md border px-3 py-1.5 text-xs cursor-pointer', show[k.id] ? 'border-line-strong text-fg' : 'border-line text-faint')}>
            <span className="h-2 w-2 rounded-full" style={{ background: show[k.id] ? k.color : 'var(--border-strong)' }} /> {k.label}
          </button>
        ))}
      </div>
      <div className="grid gap-4 xl:grid-cols-[1fr_300px]">
        <Card className="overflow-hidden">
          <svg ref={svgRef} viewBox={`0 0 ${W} ${H}`} className="h-[640px] w-full cursor-grab touch-none select-none bg-bg active:cursor-grabbing"
            onPointerDown={(e) => { onDown(e); setSel(null) }} onPointerMove={onMove} onPointerUp={onUp} onWheel={onWheel}>
            <g transform={`translate(${view.x},${view.y}) scale(${view.k})`}>
              {links.map((l, i) => {
                const s = l.source as N, t = l.target as N
                if (s.x == null || t.x == null) return null
                const lit = focus && (s.id === focus || t.id === focus)
                return <line key={i} x1={s.x} y1={s.y} x2={t.x} y2={t.y} stroke={lit ? 'var(--fg, var(--text))' : 'var(--border-strong)'} strokeOpacity={focus ? (lit ? 0.8 : 0.12) : 0.6} strokeWidth={lit ? 1.4 : 0.8} />
              })}
              {nodes.map((n) => {
                if (n.x == null) return null
                const k = kindOf(n.kind)
                const lit = isLit(n.id)
                return (
                  <g key={n.id} transform={`translate(${n.x},${n.y})`} opacity={lit ? 1 : 0.15} className="cursor-pointer"
                    onPointerDown={(e) => { onDown(e, n); setSel(n.id) }} onPointerEnter={() => setHover(n.id)} onPointerLeave={() => setHover(null)}>
                    <circle r={k.r + (n.id === focus ? 3 : 0)} fill={k.color} fillOpacity={n.kind === 'layer' ? 0.25 : 0.9} stroke={k.color} strokeWidth={n.kind === 'layer' ? 1.5 : 0} />
                    {(n.kind !== 'competitor' || lit) && <text y={k.r + 12} textAnchor="middle" fontSize={n.kind === 'client' ? 13 : 11} fill="var(--text)" fillOpacity={lit ? 0.9 : 0.5} style={{ fontWeight: n.kind === 'client' ? 600 : 400 }}>{n.label}</text>}
                  </g>
                )
              })}
            </g>
          </svg>
        </Card>
        <Card className="p-5">
          {selNode ? (
            <>
              <div className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full" style={{ background: kindOf(selNode.kind).color }} /><span className="text-xs text-faint">{kindOf(selNode.kind).label.replace(/s$/, '')}</span></div>
              <div className="mt-1 text-lg font-semibold">{selNode.label}</div>
              <div className="text-sm text-muted">{selNode.sub}</div>
              {selNode.href && <Link to={selNode.href} className="mt-2 inline-block text-xs text-accent">Open →</Link>}
              <div className="mt-5 text-xs text-faint">Connected to ({selLinks.length})</div>
              <div className="mt-2 space-y-1">
                {selLinks.map((n) => (
                  <button key={n.id} onClick={() => setSel(n.id)} className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-[13px] hover:bg-surface-2 cursor-pointer">
                    <span className="h-2 w-2 rounded-full" style={{ background: kindOf(n.kind).color }} />{n.label}<span className="ml-auto text-[11px] text-faint">{n.sub}</span>
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div className="text-sm text-muted">
              <div className="font-medium text-fg">Click any node</div>
              <p className="mt-2">See who works on which client, which agents support them, and which layer each agent belongs to.</p>
              <div className="mt-5 space-y-2 text-xs">
                {kinds.map((k) => <div key={k.id} className="flex items-center gap-2"><span className="h-2 w-2 rounded-full" style={{ background: k.color }} />{k.label}<span className="ml-auto tnum text-faint">{k.id === 'client' ? clients.length : k.id === 'person' ? users.length : k.id === 'agent' ? agents.length : k.id === 'layer' ? layers.length : competitors.length}</span></div>)}
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}
