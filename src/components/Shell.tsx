import { useEffect, useMemo, useState } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, Image, Film, Lightbulb, Rocket, TrendingUp, MessagesSquare, FileBarChart, Calculator, Bot,
  Settings, Search, Bell, ChevronDown, Store, Command, ArrowRight, Users,
} from 'lucide-react'
import { brands, brandById, totalHoursSaved, approvals } from '../data/mock'
import { useApp } from './AppState'
import { BrandMark, cx, LiveDot, Avatar } from './ui'

export const nav = [
  { group: 'Overview', items: [
    { to: '/', label: 'Command Center', icon: LayoutDashboard },
    { to: '/agents', label: 'AI Workforce', icon: Bot },
    { to: '/team', label: 'Team & Capacity', icon: Users },
  ] },
  { group: 'Create', items: [
    { to: '/strategy', label: 'Strategy & Briefs', icon: Lightbulb },
    { to: '/creative', label: 'Creative Studio', icon: Image },
    { to: '/video', label: 'Video Studio', icon: Film },
  ] },
  { group: 'Perform', items: [
    { to: '/launch', label: 'Launch Center', icon: Rocket },
    { to: '/optimize', label: 'Media Buying', icon: TrendingUp },
    { to: '/support', label: 'Customer Support', icon: MessagesSquare },
  ] },
  { group: 'Clients', items: [
    { to: '/reports', label: 'Client Reports', icon: FileBarChart },
    { to: '/portal', label: 'Client Portal', icon: Store },
    { to: '/capacity', label: 'ROI Calculator', icon: Calculator },
  ] },
]

const allItems = nav.flatMap((g) => g.items)

function Logo() {
  return (
    <div className="flex items-center gap-2.5 px-2">
      <div className="ai-gradient flex h-8 w-8 items-center justify-center rounded-lg">
        <svg width="16" height="16" viewBox="0 0 24 24"><path d="M5 6l7 13 7-13" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </div>
      <div className="leading-tight">
        <div className="text-sm font-semibold tracking-tight">VIKST OS</div>
        <div className="text-[10px] text-faint">powered by D9</div>
      </div>
    </div>
  )
}

function Sidebar() {
  const { hoursBonus } = useApp()
  return (
    <aside className="hidden w-60 shrink-0 flex-col border-r border-line bg-surface lg:flex">
      <div className="py-5"><Logo /></div>
      <nav className="flex-1 space-y-5 overflow-y-auto px-3 pb-4">
        {nav.map((g) => (
          <div key={g.group}>
            <div className="mb-1.5 px-2 text-[10px] font-semibold uppercase tracking-wider text-faint">{g.group}</div>
            {g.items.map((it) => (
              <NavLink
                key={it.to}
                to={it.to}
                end={it.to === '/'}
                className={({ isActive }) =>
                  cx('group flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-[13px] transition', isActive ? 'bg-surface-3 text-fg' : 'text-muted hover:bg-surface-2 hover:text-fg')
                }
              >
                {({ isActive }) => (
                  <>
                    <it.icon size={16} className={isActive ? 'text-accent' : ''} />
                    {it.label}
                    {it.to === '/' && <span className="ml-auto rounded bg-accent/15 px-1.5 text-[10px] text-accent">{approvals.length}</span>}
                  </>
                )}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>
      <div className="m-3 rounded-xl border border-line bg-surface-2 p-3">
        <div className="flex items-center gap-2 text-xs text-muted"><LiveDot /> 14 agents running 24/7</div>
        <div className="mt-2 text-lg font-semibold">{totalHoursSaved + hoursBonus} h</div>
        <div className="text-[11px] text-faint">saved this month (demo data)</div>
      </div>
      <NavLink to="/settings" className="mx-3 mb-4 flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-[13px] text-muted hover:bg-surface-2 hover:text-fg">
        <Settings size={16} /> Settings & theme
      </NavLink>
    </aside>
  )
}

function BrandSwitcher() {
  const { brandId, setBrandId } = useApp()
  const [open, setOpen] = useState(false)
  const b = brandById(brandId)
  return (
    <div className="relative">
      <button onClick={() => setOpen(!open)} className="flex items-center gap-2 rounded-lg border border-line bg-surface-2 px-2 py-1.5 text-sm hover:border-line-strong cursor-pointer">
        <BrandMark brand={b} size={22} />
        <span className="hidden sm:inline">{b.name}</span>
        <ChevronDown size={14} className="text-muted" />
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute left-0 top-11 z-50 w-64 rounded-xl border border-line-strong bg-surface-2 p-1.5 shadow-2xl">
            <div className="px-2 py-1.5 text-[10px] uppercase tracking-wider text-faint">Client</div>
            {brands.map((x) => (
              <button key={x.id} onClick={() => { setBrandId(x.id); setOpen(false) }} className={cx('flex w-full items-center gap-2.5 rounded-lg px-2 py-2 text-left text-sm hover:bg-surface-3 cursor-pointer', x.id === brandId && 'bg-surface-3')}>
                <BrandMark brand={x} size={26} />
                <div>
                  <div>{x.name}</div>
                  <div className="text-[11px] text-faint">{x.category}</div>
                </div>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState('')
  const navigate = useNavigate()
  const { setBrandId } = useApp()
  const actions = useMemo(() => [
    ...allItems.map((i) => ({ label: `Go to ${i.label}`, run: () => navigate(i.to), icon: i.icon })),
    ...brands.map((b) => ({ label: `Switch client: ${b.name}`, run: () => setBrandId(b.id), icon: Store })),
    { label: 'Generate 24 statics for current client', run: () => navigate('/creative'), icon: Image },
    { label: 'Write a new creative brief', run: () => navigate('/strategy'), icon: Lightbulb },
    { label: 'Review AI recommendations', run: () => navigate('/optimize'), icon: TrendingUp },
  ], [navigate, setBrandId])
  const list = actions.filter((a) => a.label.toLowerCase().includes(q.toLowerCase())).slice(0, 9)
  useEffect(() => { if (open) setQ('') }, [open])
  if (!open) return null
  return (
    <div className="fixed inset-0 z-[90] flex items-start justify-center bg-black/50 pt-[15vh] backdrop-blur-sm" onClick={onClose}>
      <div className="w-full max-w-xl overflow-hidden rounded-2xl border border-line-strong bg-surface shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-3 border-b border-line px-4">
          <Search size={16} className="text-muted" />
          <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ask VIKST OS or jump anywhere…" className="h-12 flex-1 bg-transparent text-sm outline-none placeholder:text-faint" />
          <kbd className="rounded border border-line px-1.5 text-[10px] text-faint">ESC</kbd>
        </div>
        <div className="max-h-80 overflow-y-auto p-1.5">
          {list.map((a) => (
            <button key={a.label} onClick={() => { a.run(); onClose() }} className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm text-muted hover:bg-surface-2 hover:text-fg cursor-pointer">
              <a.icon size={15} /> {a.label} <ArrowRight size={13} className="ml-auto opacity-40" />
            </button>
          ))}
          {list.length === 0 && <div className="px-3 py-6 text-center text-sm text-faint">No results</div>}
        </div>
      </div>
    </div>
  )
}

export function Shell() {
  const [cmd, setCmd] = useState(false)
  const [mobileNav, setMobileNav] = useState(false)
  const loc = useLocation()
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setCmd((x) => !x) }
      if (e.key === 'Escape') setCmd(false)
    }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [])
  useEffect(() => { setMobileNav(false); document.getElementById('main')?.scrollTo(0, 0) }, [loc.pathname])
  const current = allItems.find((i) => (i.to === '/' ? loc.pathname === '/' : loc.pathname.startsWith(i.to)))

  return (
    <div className="flex h-full">
      <Sidebar />
      {mobileNav && (
        <div className="fixed inset-0 z-50 bg-black/60 lg:hidden" onClick={() => setMobileNav(false)}>
          <div className="h-full w-64 overflow-y-auto bg-surface p-3" onClick={(e) => e.stopPropagation()}>
            <div className="py-3"><Logo /></div>
            {allItems.map((it) => (
              <NavLink key={it.to} to={it.to} end={it.to === '/'} className="flex items-center gap-2.5 rounded-lg px-2 py-2 text-sm text-muted hover:bg-surface-2">
                <it.icon size={16} /> {it.label}
              </NavLink>
            ))}
            <NavLink to="/settings" className="flex items-center gap-2.5 rounded-lg px-2 py-2 text-sm text-muted hover:bg-surface-2"><Settings size={16} /> Settings</NavLink>
          </div>
        </div>
      )}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 shrink-0 items-center gap-3 border-b border-line bg-surface/80 px-4 backdrop-blur lg:px-6">
          <button className="rounded-lg p-1.5 text-muted hover:bg-surface-2 lg:hidden" onClick={() => setMobileNav(true)}>
            <LayoutDashboard size={18} />
          </button>
          <BrandSwitcher />
          <div className="hidden text-sm text-faint md:block">/ <span className="text-muted">{current?.label ?? 'Settings'}</span></div>
          <button onClick={() => setCmd(true)} className="ml-auto flex h-9 w-full max-w-xs items-center gap-2 rounded-lg border border-line bg-surface-2 px-3 text-sm text-faint hover:border-line-strong cursor-pointer">
            <Search size={14} /> <span className="hidden sm:inline">Search or ask AI…</span>
            <span className="ml-auto hidden items-center gap-0.5 rounded border border-line px-1.5 text-[10px] sm:flex"><Command size={10} />K</span>
          </button>
          <button className="relative rounded-lg p-2 text-muted hover:bg-surface-2 hover:text-fg cursor-pointer">
            <Bell size={17} />
            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-accent" />
          </button>
          <div className="flex items-center gap-2">
            <Avatar name="Viktor Moller" size={30} />
            <div className="hidden leading-tight xl:block">
              <div className="text-xs font-medium">Viktor Moller</div>
              <div className="text-[10px] text-faint">Founder, VIKST</div>
            </div>
          </div>
        </header>
        <main id="main" className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-[1400px] p-4 lg:p-8">
            <Outlet />
          </div>
        </main>
      </div>
      <CommandPalette open={cmd} onClose={() => setCmd(false)} />
    </div>
  )
}
