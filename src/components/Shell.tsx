import { useEffect, useMemo, useState } from 'react'
import { NavLink, Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, Image, Film, Lightbulb, Rocket, TrendingUp, MessagesSquare, FileBarChart, Bot,
  Settings, Search, Bell, ChevronDown, ChevronRight, Store, Command, ArrowRight, KanbanSquare, Building2, ShieldCheck, Gauge,
  Sun, Moon, LogOut, Menu, CalendarDays, GraduationCap,
} from 'lucide-react'
import { roleLabel, type ModuleId } from '../data/mock'
import { useApp } from './AppState'
import { Avatar, BrandMark, cx } from './ui'

type Item = { to: string; label: string; icon: typeof LayoutDashboard; module: ModuleId }
type Group = { group: string | null; items: Item[] }
export const nav: Group[] = [
  { group: null, items: [
    { to: '/', label: 'Dashboard', icon: LayoutDashboard, module: 'home' },
    { to: '/tasks', label: 'My tasks', icon: KanbanSquare, module: 'tasks' },
    { to: '/planner', label: 'Planner', icon: CalendarDays, module: 'tasks' },
    { to: '/clients', label: 'Clients', icon: Building2, module: 'clients' },
  ] },
  { group: 'Production', items: [
    { to: '/strategy', label: 'Strategy & Briefs', icon: Lightbulb, module: 'strategy' },
    { to: '/creative', label: 'Creative Engine', icon: Image, module: 'creative' },
    { to: '/video', label: 'Video Studio', icon: Film, module: 'video' },
  ] },
  { group: 'Ads', items: [
    { to: '/launch', label: 'Launch Center', icon: Rocket, module: 'launch' },
    { to: '/optimize', label: 'Media Buying', icon: TrendingUp, module: 'optimize' },
  ] },
  { group: 'Client care', items: [
    { to: '/support', label: 'Customer Support', icon: MessagesSquare, module: 'support' },
    { to: '/reports', label: 'Client Reports', icon: FileBarChart, module: 'reports' },
    { to: '/portal', label: 'Client Portal', icon: Store, module: 'portal' },
  ] },
  { group: 'Business', items: [
    { to: '/capacity', label: 'Capacity', icon: Gauge, module: 'capacity' },
    { to: '/access', label: 'Team & Access', icon: ShieldCheck, module: 'access' },
    { to: '/agents', label: 'AI team', icon: Bot, module: 'agents' },
  ] },
]
const allItems = nav.flatMap((g) => g.items)
export const moduleForPath = (path: string) => allItems.find((i) => (i.to === '/' ? path === '/' : path.startsWith(i.to)))

export function Logo({ size = 'md' }: { size?: 'md' | 'lg' }) {
  return (
    <div className="flex items-center px-3">
      <img src="/vikst-logo.png" alt="VIKST" className={cx('logo-img w-auto select-none', size === 'lg' ? 'h-7' : 'h-[18px]')} draggable={false} />
    </div>
  )
}

const OPEN_KEY = 'vikst-nav-open'
function NavList({ onPick }: { onPick?: () => void }) {
  const { can, tasks, me } = useApp()
  const { pathname } = useLocation()
  const myOpen = tasks.filter((t) => t.assignee === me?.id && t.status !== 'done').length
  const activeGroup = nav.find((g) => g.items.some((i) => (i.to === '/' ? pathname === '/' : pathname.startsWith(i.to))))?.group
  const [open, setOpen] = useState<Record<string, boolean>>(() => {
    try { return JSON.parse(localStorage.getItem(OPEN_KEY) || '{}') } catch { return {} }
  })
  useEffect(() => { localStorage.setItem(OPEN_KEY, JSON.stringify(open)) }, [open])
  return (
    <nav className="flex-1 space-y-1 overflow-y-auto px-3 pb-4">
      {nav.map((g, gi) => {
        const items = g.items.filter((i) => can(i.module))
        if (!items.length) return null
        const isOpen = !g.group || open[g.group] || activeGroup === g.group
        return (
          <div key={g.group ?? gi} className={cx(g.group && 'pt-2')}>
            {g.group && (
              <button onClick={() => setOpen({ ...open, [g.group!]: !isOpen })}
                className="flex w-full items-center justify-between rounded-md px-2 py-1 text-[11px] font-medium text-faint hover:text-muted cursor-pointer">
                {g.group}
                <ChevronRight size={12} className={cx('transition-transform', isOpen && 'rotate-90')} />
              </button>
            )}
            {isOpen && items.map((it) => (
              <NavLink key={it.to} to={it.to} end={it.to === '/'} onClick={onPick}
                className={({ isActive }) => cx('flex items-center gap-2.5 rounded-full px-3 py-2 text-[13px] transition-colors', isActive ? 'bg-surface text-fg font-medium shadow-[0_1px_2px_rgba(0,0,0,0.06)] ring-1 ring-line' : 'text-muted hover:bg-surface/70 hover:text-fg')}>
                <it.icon size={15} strokeWidth={1.7} />
                {it.label}
                {it.to === '/tasks' && myOpen > 0 && <span className="tnum ml-auto text-[11px] text-faint">{myOpen}</span>}
              </NavLink>
            ))}
          </div>
        )
      })}
    </nav>
  )
}

function Sidebar() {
  const { me } = useApp()
  return (
    <aside className="hidden w-60 shrink-0 flex-col border-r border-line/70 bg-surface/40 backdrop-blur-sm lg:flex">
      <div className="py-5"><Logo /></div>
      <NavList />
      <div className="border-t border-line p-3">
        <NavLink to="/settings" className="flex items-center gap-2.5 rounded-full px-3 py-2 text-[13px] text-muted transition-colors hover:bg-surface hover:text-fg"><Settings size={15} strokeWidth={1.8} /> Settings</NavLink>
        <div className="mt-2 flex items-center gap-2 px-2 text-[11px] text-faint"><span className="h-1.5 w-1.5 rounded-full bg-success" /> Signed in as {roleLabel(me!.role)}</div>
      </div>
    </aside>
  )
}

function ClientSwitcher() {
  const { brandId, setBrandId, myClients } = useApp()
  const [open, setOpen] = useState(false)
  const b = myClients.find((c) => c.id === brandId) ?? myClients[0]
  if (!b) return null
  return (
    <div className="relative">
      <button onClick={() => setOpen(!open)} className="flex items-center gap-2 rounded-full border border-line bg-surface py-1 pl-1 pr-3 text-[13px] font-medium hover:border-line-strong cursor-pointer">
        <BrandMark brand={b} size={26} round />
        <span className="hidden sm:inline">{b.name}</span>
        <ChevronDown size={13} className="text-muted" />
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute left-0 top-11 z-50 w-72 rounded-2xl border border-line-strong bg-surface p-1 shadow-2xl">
            <div className="px-2 py-1.5 text-[11px] text-faint">Your clients ({myClients.length})</div>
            {myClients.map((x) => (
              <button key={x.id} onClick={() => { setBrandId(x.id); setOpen(false) }} className={cx('flex w-full items-center gap-3 rounded-xl px-2 py-2 text-left text-[13px] hover:bg-surface-2 cursor-pointer', x.id === brandId && 'bg-surface-2')}>
                <BrandMark brand={x} size={32} />
                <div><div>{x.name}</div><div className="text-[11px] text-faint">{x.category}</div></div>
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
  const { setBrandId, can, myClients } = useApp()
  const actions = useMemo(() => [
    ...allItems.filter((i) => can(i.module)).map((i) => ({ label: `Go to ${i.label}`, run: () => navigate(i.to), icon: i.icon })),
    ...myClients.map((b) => ({ label: `Open client: ${b.name}`, run: () => { setBrandId(b.id); navigate(`/clients/${b.id}`) }, icon: Building2 })),
  ], [navigate, setBrandId, can, myClients])
  const list = actions.filter((a) => a.label.toLowerCase().includes(q.toLowerCase())).slice(0, 9)
  useEffect(() => { if (open) setQ('') }, [open])
  if (!open) return null
  return (
    <div className="fixed inset-0 z-[90] flex items-start justify-center bg-black/50 pt-[15vh]" onClick={onClose}>
      <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-line-strong bg-surface shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-3 border-b border-line px-4">
          <Search size={15} className="text-muted" />
          <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Jump to a page or client…" className="h-11 flex-1 bg-transparent text-sm outline-none placeholder:text-faint" />
          <kbd className="rounded border border-line px-1.5 text-[10px] text-faint">ESC</kbd>
        </div>
        <div className="max-h-80 overflow-y-auto p-1">
          {list.map((a) => (
            <button key={a.label} onClick={() => { a.run(); onClose() }} className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-left text-[13px] text-muted hover:bg-surface-2 hover:text-fg cursor-pointer">
              <a.icon size={14} /> {a.label} <ArrowRight size={12} className="ml-auto opacity-40" />
            </button>
          ))}
          {list.length === 0 && <div className="px-3 py-6 text-center text-sm text-faint">No results</div>}
        </div>
      </div>
    </div>
  )
}

function UserMenu() {
  const { me, logout } = useApp()
  const [open, setOpen] = useState(false)
  return (
    <div className="relative">
      <button onClick={() => setOpen(!open)} className="flex items-center gap-2 rounded-md px-1.5 py-1 hover:bg-surface-2 cursor-pointer">
        <Avatar name={me!.name} size={28} />
        <div className="hidden text-left leading-tight xl:block">
          <div className="text-xs font-medium">{me!.name}</div>
          <div className="text-[10px] text-faint">{roleLabel(me!.role)}</div>
        </div>
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-11 z-50 w-56 rounded-2xl border border-line-strong bg-surface p-1 shadow-2xl">
            <div className="px-3 py-2 text-xs text-muted">{me!.email}</div>
            <NavLink to="/settings" onClick={() => setOpen(false)} className="flex items-center gap-2 rounded-md px-3 py-2 text-[13px] hover:bg-surface-2"><Settings size={14} /> Settings</NavLink>
            <NavLink to="/onboarding" onClick={() => setOpen(false)} className="flex items-center gap-2 rounded-md px-3 py-2 text-[13px] hover:bg-surface-2"><GraduationCap size={14} /> Your onboarding</NavLink>
            <button onClick={logout} className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-[13px] text-danger hover:bg-surface-2 cursor-pointer"><LogOut size={14} /> Sign out</button>
          </div>
        </>
      )}
    </div>
  )
}

export function Shell() {
  const { can, theme, setTheme } = useApp()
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
  const current = moduleForPath(loc.pathname)
  if (current && !can(current.module)) return <Navigate to="/" replace />

  return (
    <div className="flex h-full">
      <Sidebar />
      {mobileNav && (
        <div className="fixed inset-0 z-50 bg-black/60 lg:hidden" onClick={() => setMobileNav(false)}>
          <div className="flex h-full w-64 flex-col bg-surface" onClick={(e) => e.stopPropagation()}>
            <div className="py-5"><Logo /></div>
            <NavList onPick={() => setMobileNav(false)} />
          </div>
        </div>
      )}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="relative z-30 flex shrink-0 items-center gap-3 border-b border-line/70 bg-surface/60 px-4 py-2.5 backdrop-blur-sm lg:px-8">
          <button className="rounded-md p-1.5 text-muted hover:bg-surface-2 lg:hidden" onClick={() => setMobileNav(true)}><Menu size={18} /></button>
          <ClientSwitcher />
          <div className="hidden text-[13px] text-faint md:block">/ <span className="text-muted">{current?.label ?? (loc.pathname.startsWith('/settings') ? 'Settings' : loc.pathname.startsWith('/onboarding') ? 'Your onboarding' : '')}</span></div>
          <button onClick={() => setCmd(true)} className="ml-auto flex h-9 w-full max-w-xs items-center gap-2 rounded-full border border-line bg-surface px-4 text-[13px] text-faint hover:border-line-strong cursor-pointer">
            <Search size={13} /> <span className="hidden sm:inline">Search</span>
            <span className="ml-auto hidden items-center gap-0.5 rounded border border-line px-1.5 text-[10px] sm:flex"><Command size={10} />K</span>
          </button>
          <button title="Toggle theme" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} className="rounded-full p-2 text-muted hover:bg-surface hover:text-fg cursor-pointer">
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button className="relative rounded-full p-2 text-muted hover:bg-surface hover:text-fg cursor-pointer">
            <Bell size={16} />
            <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-accent" />
          </button>
          <UserMenu />
        </header>
        <main id="main" className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-[1320px] px-5 py-8 lg:px-12 lg:py-12">
            <div key={loc.pathname} className="page-in"><Outlet /></div>
          </div>
        </main>
      </div>
      <CommandPalette open={cmd} onClose={() => setCmd(false)} />
    </div>
  )
}
