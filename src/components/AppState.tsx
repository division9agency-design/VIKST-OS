import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { CheckCircle2 } from 'lucide-react'
import {
  brands as seedBrands, defaultPermissions, seedCompetitors, seedTasks, seedUsers,
  type Brand, type Competitor, type ModuleId, type RoleId, type Task, type User,
} from '../data/mock'
import { emptyClientConnections, seedClientConnections, seedUserConnections, type ClientConnections, type PersonalTool } from '../data/connections'

export type Theme = 'dark' | 'light'

export type LaunchBatch = { id: string; client: string; count: number; kind: 'Statics' | 'Videos'; formats: string[]; langs: string[]; from: string; createdBy: string; status: 'ready' | 'launched' }

type Toast = { id: number; text: string }

type Persisted = {
  users: User[]
  permissions: Record<RoleId, ModuleId[]>
  tasks: Task[]
  competitors: Competitor[]
  clients: Brand[]
  batches: LaunchBatch[]
  clientConn: Record<string, ClientConnections>
  userConn: Record<string, PersonalTool[]>
}

type Ctx = Persisted & {
  theme: Theme
  setTheme: (t: Theme) => void
  me: User | null
  login: (userId: string) => void
  logout: () => void
  can: (m: ModuleId) => boolean
  isOwner: boolean
  myClients: Brand[]
  brandId: string
  setBrandId: (id: string) => void
  toast: (text: string) => void
  hoursBonus: number
  addHours: (h: number) => void
  addUser: (u: Omit<User, 'id' | 'lastLogin' | 'status'>) => void
  updateUser: (id: string, patch: Partial<User>) => void
  setRolePermission: (r: RoleId, m: ModuleId, on: boolean) => void
  addTask: (t: Omit<Task, 'id'>) => void
  updateTask: (id: string, patch: Partial<Task>) => void
  addCompetitor: (c: Omit<Competitor, 'id'>) => void
  addClient: (name: string, category: string) => void
  addBatch: (b: Omit<LaunchBatch, 'id' | 'status'>) => void
  updateBatch: (id: string, patch: Partial<LaunchBatch>) => void
  connFor: (clientId: string) => ClientConnections
  setClientConn: (clientId: string, c: ClientConnections) => void
  toggleMyTool: (t: PersonalTool) => void
  myTools: PersonalTool[]
  audit: { at: string; who: string; what: string }[]
  resetDemo: () => void
}

const AppCtx = createContext<Ctx>(null as unknown as Ctx)
export const useApp = () => useContext(AppCtx)

const KEY = 'vikst-os-v3'
const seed = (): Persisted => ({ users: seedUsers, permissions: defaultPermissions, tasks: seedTasks, competitors: seedCompetitors, clients: seedBrands, batches: [], clientConn: seedClientConnections, userConn: seedUserConnections })
const load = (): Persisted => {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return { ...seed(), ...JSON.parse(raw) }
  } catch { /* ignore */ }
  return seed()
}
const now = () => new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })

export function AppProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => (localStorage.getItem('vikst-theme') as Theme) === 'light' ? 'light' : 'dark')
  const [data, setData] = useState<Persisted>(load)
  const [meId, setMeId] = useState<string | null>(() => sessionStorage.getItem('vikst-user'))
  const [brandId, setBrandId] = useState('oud-amber')
  const [toasts, setToasts] = useState<Toast[]>([])
  const [hoursBonus, setHoursBonus] = useState(0)
  const [audit, setAudit] = useState<Ctx['audit']>([
    { at: '09:12', who: 'Viktor Moller', what: 'Signed in with 2FA' },
    { at: '08:30', who: 'Hamza Bakr', what: 'Exported weekly report, Oud & Amber' },
    { at: 'Yesterday', who: 'Viktor Moller', what: 'Invited dina@vikst.ae as Media buyer' },
  ])

  useEffect(() => { document.documentElement.setAttribute('data-theme', theme); localStorage.setItem('vikst-theme', theme) }, [theme])
  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(data)) }, [data])

  const me = data.users.find((u) => u.id === meId) ?? null
  const isOwner = me?.role === 'owner'
  const myClients = useMemo(() => (me ? data.clients.filter((c) => isOwner || me.clients.includes(c.id)) : []), [me, data.clients, isOwner])

  useEffect(() => { if (myClients.length && !myClients.some((c) => c.id === brandId)) setBrandId(myClients[0].id) }, [myClients, brandId])

  const log = useCallback((what: string) => setAudit((a) => [{ at: now(), who: me?.name ?? 'System', what }, ...a].slice(0, 30)), [me])

  const toast = useCallback((text: string) => {
    const id = Date.now() + Math.random()
    setToasts((t) => [...t, { id, text }])
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3200)
  }, [])

  const patch = (fn: (d: Persisted) => Persisted) => setData((d) => fn(d))

  const value: Ctx = {
    ...data,
    theme, setTheme,
    me,
    login: (id) => { sessionStorage.setItem('vikst-user', id); setMeId(id); setData((d) => ({ ...d, users: d.users.map((u) => (u.id === id ? { ...u, lastLogin: 'Just now', status: u.status === 'invited' ? 'active' : u.status } : u)) })) },
    logout: () => { sessionStorage.removeItem('vikst-user'); setMeId(null) },
    can: (m) => !!me && data.permissions[me.role].includes(m),
    isOwner,
    myClients,
    brandId, setBrandId,
    toast,
    hoursBonus, addHours: (h) => setHoursBonus((x) => x + h),
    addUser: (u) => { patch((d) => ({ ...d, users: [...d.users, { ...u, id: 'u' + Date.now(), status: 'invited', lastLogin: 'Never' }] })); log(`Invited ${u.email}`) },
    updateUser: (id, p) => { patch((d) => ({ ...d, users: d.users.map((u) => (u.id === id ? { ...u, ...p } : u)) })); log(`Updated user ${data.users.find((u) => u.id === id)?.email}`) },
    setRolePermission: (r, m, on) => { patch((d) => ({ ...d, permissions: { ...d.permissions, [r]: on ? [...new Set([...d.permissions[r], m])] : d.permissions[r].filter((x) => x !== m) } })); log(`${on ? 'Granted' : 'Removed'} ${m} for role ${r}`) },
    addTask: (t) => patch((d) => ({ ...d, tasks: [{ ...t, id: 'k' + Date.now() }, ...d.tasks] })),
    updateTask: (id, p) => patch((d) => ({ ...d, tasks: d.tasks.map((t) => (t.id === id ? { ...t, ...p } : t)) })),
    addCompetitor: (c) => patch((d) => ({ ...d, competitors: [...d.competitors, { ...c, id: 'cp' + Date.now() }] })),
    addClient: (name, category) => {
      const id = name.toLowerCase().replace(/[^a-z0-9]+/g, '-')
      const initials = name.split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase()
      patch((d) => ({ ...d, clients: [...d.clients, { id, name, category, city: 'Dubai', initials, colors: { bg: '#1b1d22', fg: '#f1f2f4', accent: '#8aa2ff' }, roas: 0, spend: 0, revenue: 0, status: 'Testing', products: seedBrands[0].products, headlines: seedBrands[0].headlines, lead: me?.name ?? '' }] }))
      log(`Added client ${name}`)
    },
    addBatch: (b) => patch((d) => ({ ...d, batches: [{ ...b, id: 'b' + Date.now(), status: 'ready' }, ...d.batches] })),
    updateBatch: (id, p) => patch((d) => ({ ...d, batches: d.batches.map((b) => (b.id === id ? { ...b, ...p } : b)) })),
    connFor: (id) => data.clientConn[id] ?? emptyClientConnections(),
    setClientConn: (id, c) => patch((d) => ({ ...d, clientConn: { ...d.clientConn, [id]: c } })),
    myTools: (me && data.userConn[me.id]) || [],
    toggleMyTool: (t) => {
      if (!me) return
      const cur = data.userConn[me.id] || []
      const on = !cur.includes(t)
      patch((d) => ({ ...d, userConn: { ...d.userConn, [me.id]: on ? [...cur, t] : cur.filter((x) => x !== t) } }))
      log(`${on ? 'Connected' : 'Disconnected'} ${t.replace('_', ' ')}`)
    },
    audit,
    resetDemo: () => { localStorage.removeItem(KEY); setData(seed()); toast('Demo data reset') },
  }

  return (
    <AppCtx.Provider value={value}>
      {children}
      <div className="pointer-events-none fixed bottom-5 right-5 z-[100] flex flex-col gap-2">
        {toasts.map((t) => (
          <div key={t.id} className="pointer-events-auto flex items-center gap-2 rounded-lg border border-line-strong bg-surface-2 px-4 py-3 text-sm shadow-2xl">
            <CheckCircle2 size={16} className="text-success" />
            {t.text}
          </div>
        ))}
      </div>
    </AppCtx.Provider>
  )
}
