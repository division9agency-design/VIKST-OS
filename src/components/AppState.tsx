import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { CheckCircle2 } from 'lucide-react'
import {
  brands as seedBrands, defaultPermissions, setBrandRegistry, seedCompetitors, seedTasks, seedUsers,
  type Brand, type Competitor, type ModuleId, type RoleId, type Task, type User,
} from '../data/mock'
import { seedCampaigns, type AdStatus, type Campaign } from '../data/campaigns'
import { emptyClientConnections, seedClientConnections, seedUserConnections, type ClientConnections, type PersonalTool } from '../data/connections'

export type Theme = 'dark' | 'light'

export type PortalItem = { id: string; client: string; kind: 'batch' | 'report'; title: string; status: 'waiting' | 'approved' | 'changes' | 'sent'; batchId?: string; date: string; note?: string }
export type Brief = { client: string; angle: string; headlines: { en: string; ar: string }[] }
export type Rule = { id: number; text: string; on: boolean }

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
  launched: Campaign[]
  overrides: Record<string, { status?: AdStatus; budget?: number }>
  portal: PortalItem[]
  rules: Rule[]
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
  campaigns: Campaign[]
  setStatus: (id: string, status: AdStatus) => void
  setBudget: (adsetId: string, budget: number) => void
  launchCampaign: (c: Campaign) => void
  updateClient: (id: string, patch: Partial<Brand>) => void
  addPortalItem: (i: Omit<PortalItem, 'id' | 'date'>) => void
  updatePortalItem: (id: string, patch: Partial<PortalItem>) => void
  brief: Brief | null
  setBrief: (b: Brief | null) => void
  setRules: (r: Rule[]) => void
  audit: { at: string; who: string; what: string }[]
  resetDemo: () => void
}

const AppCtx = createContext<Ctx>(null as unknown as Ctx)
export const useApp = () => useContext(AppCtx)

const KEY = 'vikst-os-v6'
const seed = (): Persisted => ({ users: seedUsers, permissions: defaultPermissions, tasks: seedTasks, competitors: seedCompetitors, clients: seedBrands, batches: [], clientConn: seedClientConnections, userConn: seedUserConnections, launched: [], overrides: {},
  portal: [
    { id: 'p1', client: 'oud-amber', kind: 'report', title: 'Weekly report · 1–7 Dec', status: 'sent', date: '8 Dec' },
    { id: 'p2', client: 'sahra-skin', kind: 'report', title: 'Weekly report · 1–7 Dec', status: 'sent', date: '8 Dec' },
    { id: 'p3', client: 'oud-amber', kind: 'batch', title: '12 statics · Eid gift set · EN + AR', status: 'waiting', date: '13 Dec' },
    { id: 'p4', client: 'noor-atelier', kind: 'batch', title: '18 statics · Crescent Pendant · EN + AR', status: 'waiting', date: '13 Dec' },
    { id: 'p5', client: 'zafran-pantry', kind: 'batch', title: '9 statics · Ramadan hamper', status: 'waiting', date: '12 Dec' },
    { id: 'p6', client: 'bayt-living', kind: 'report', title: 'Weekly report · 1–7 Dec', status: 'sent', date: '8 Dec' },
  ],
  rules: [
    { id: 1, text: 'If CPA > 2x target after AED 500 spend, pause the ad', on: true },
    { id: 2, text: 'If ROAS > 4 for 3 days and frequency < 2.5, raise ad set budget 20%', on: true },
    { id: 3, text: 'If frequency > 3.5, ask Creative Engine for new variants', on: true },
    { id: 4, text: 'If daily spend > 110% of plan, alert the media buyer on WhatsApp', on: false },
  ],
})
// Wipes every demo key (app data, portal chats, onboarding, menu state) so each flow starts fresh.
export const clearDemoStorage = () => {
  Object.keys(localStorage).filter((k) => k.startsWith('vikst-') && k !== 'vikst-theme-v2').forEach((k) => localStorage.removeItem(k))
  sessionStorage.removeItem('vikst-client')
}
const load = (): Persisted => {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return { ...seed(), ...JSON.parse(raw) }
  } catch { /* ignore */ }
  return seed()
}
const now = () => new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })

export function AppProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => (localStorage.getItem('vikst-theme-v2') as Theme) === 'dark' ? 'dark' : 'light')
  const [data, setData] = useState<Persisted>(load)
  const [meId, setMeId] = useState<string | null>(() => sessionStorage.getItem('vikst-user'))
  const [brandId, setBrandId] = useState('oud-amber')
  const [brief, setBrief] = useState<Brief | null>(null)
  setBrandRegistry(data.clients)
  const [toasts, setToasts] = useState<Toast[]>([])
  const [hoursBonus, setHoursBonus] = useState(0)
  const [audit, setAudit] = useState<Ctx['audit']>([
    { at: '09:12', who: 'Viktor Moller', what: 'Signed in with 2FA' },
    { at: '08:30', who: 'Hamza Bakr', what: 'Exported weekly report, Oud & Amber' },
    { at: 'Yesterday', who: 'Viktor Moller', what: 'Invited dina@vikst.ae as Media buyer' },
  ])

  useEffect(() => { document.documentElement.setAttribute('data-theme', theme); localStorage.setItem('vikst-theme-v2', theme) }, [theme])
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

  const campaigns = useMemo(() => [...data.launched, ...seedCampaigns].map((c) => ({
    ...c,
    status: data.overrides[c.id]?.status ?? c.status,
    adsets: c.adsets.map((s) => ({ ...s, status: data.overrides[s.id]?.status ?? s.status, budget: data.overrides[s.id]?.budget ?? s.budget, ads: s.ads.map((a) => ({ ...a, status: data.overrides[a.id]?.status ?? a.status })) })),
  })), [data.launched, data.overrides])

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
      patch((d) => ({ ...d, clients: [...d.clients, { id, name, category, city: 'Dubai', initials, colors: { bg: '#1f2226', fg: '#f3f1ec', accent: '#c9a46a' }, roas: 0, spend: 0, revenue: 0, status: 'Testing', products: [{ name: 'Hero product', price: 199, shape: 'box' }], headlines: [{ en: `Meet ${name}`, ar: `تعرّف على ${name}` }], lead: me?.name ?? '' }] }))
      log(`Added client ${name}`)
    },
    addBatch: (b) => patch((d) => ({ ...d, batches: [{ ...b, id: 'b' + Date.now(), status: 'ready' }, ...d.batches] })),
    updateBatch: (id, p) => patch((d) => ({ ...d, batches: d.batches.map((b) => (b.id === id ? { ...b, ...p } : b)) })),
    campaigns,
    setStatus: (id, status) => { patch((d) => ({ ...d, overrides: { ...d.overrides, [id]: { ...d.overrides[id], status } } })); log(`${status === 'Paused' ? 'Paused' : 'Activated'} ${id}`) },
    setBudget: (id, budget) => { patch((d) => ({ ...d, overrides: { ...d.overrides, [id]: { ...d.overrides[id], budget } } })); log(`Changed budget to AED ${budget}/day`) },
    launchCampaign: (c) => patch((d) => ({ ...d, launched: [c, ...d.launched] })),
    updateClient: (id, p) => patch((d) => ({ ...d, clients: d.clients.map((c) => (c.id === id ? { ...c, ...p } : c)) })),
    addPortalItem: (i) => patch((d) => ({ ...d, portal: [{ ...i, id: 'p' + Date.now(), date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) }, ...d.portal] })),
    updatePortalItem: (id, p) => patch((d) => ({ ...d, portal: d.portal.map((x) => (x.id === id ? { ...x, ...p } : x)) })),
    brief, setBrief,
    setRules: (rules) => patch((d) => ({ ...d, rules })),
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
    resetDemo: () => { clearDemoStorage(); window.location.reload() },
  }

  return (
    <AppCtx.Provider value={value}>
      {children}
      <div className="pointer-events-none fixed bottom-5 right-5 z-[100] flex flex-col gap-2">
        {toasts.map((t) => (
          <div key={t.id} className="pop-in pointer-events-auto flex items-center gap-2 rounded-lg border border-line-strong bg-surface-2 px-4 py-3 text-sm shadow-2xl">
            <CheckCircle2 size={16} className="text-success" />
            {t.text}
          </div>
        ))}
      </div>
    </AppCtx.Provider>
  )
}
