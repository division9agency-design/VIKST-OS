import { useState } from 'react'
import { Check, KeyRound, Lock, Mail, Plus, ShieldCheck, UserX } from 'lucide-react'
import { roles, roleLabel, type ModuleId, type RoleId } from '../data/mock'
import { useApp } from '../components/AppState'
import { Avatar, BrandMark, Button, Card, CardHeader, Field, Modal, PageHeader, Tabs, Toggle, cx, inputCls } from '../components/ui'

const modules: { id: ModuleId; label: string }[] = [
  { id: 'home', label: 'Dashboard' }, { id: 'tasks', label: 'Tasks' }, { id: 'clients', label: 'Clients' }, { id: 'strategy', label: 'Strategy' },
  { id: 'creative', label: 'Creative Engine' }, { id: 'video', label: 'Video' }, { id: 'launch', label: 'Launch' }, { id: 'optimize', label: 'Media buying' },
  { id: 'support', label: 'Support' }, { id: 'reports', label: 'Reports' }, { id: 'portal', label: 'Client portal' }, { id: 'agents', label: 'Agents' },
  { id: 'capacity', label: 'Capacity' }, { id: 'access', label: 'Team & Access' },
]

const tempPassword = () => Array.from({ length: 14 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$%'[Math.floor(Math.random() * 60)]).join('')

export default function Access() {
  const { users, clients, permissions, addUser, updateUser, setRolePermission, audit, toast } = useApp()
  const [tab, setTab] = useState<'people' | 'roles' | 'security'>('people')
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', role: 'designer' as RoleId, clients: [] as string[] })
  const [pw, setPw] = useState(tempPassword)

  const invite = () => {
    if (!form.name.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) return toast('Enter a name and a valid email')
    addUser({ ...form, twoFA: false })
    setOpen(false); setForm({ name: '', email: '', role: 'designer', clients: [] }); setPw(tempPassword())
    toast(`Invite sent to ${form.email}`)
  }

  return (
    <div>
      <PageHeader
        title="Team & Access"
        sub="Add employees, decide what each role can see, and keep the workspace secure. Only you (Owner) can see this page."
        right={<>
          <Tabs value={tab} onChange={setTab} tabs={[{ id: 'people', label: `People (${users.length})` }, { id: 'roles', label: 'Roles & permissions' }, { id: 'security', label: 'Security' }]} />
          <Button variant="primary" onClick={() => setOpen(true)}><Plus size={14} /> Add employee</Button>
        </>}
      />

      {tab === 'people' && (
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full text-[13px]">
              <thead><tr className="border-b border-line text-left text-xs text-faint">{['Name', 'Role', 'Clients', '2FA', 'Status', 'Last sign-in', ''].map((h) => <th key={h} className="whitespace-nowrap px-5 py-3 font-medium">{h}</th>)}</tr></thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id} className={cx('border-b border-line last:border-0', u.status === 'disabled' && 'opacity-50')}>
                    <td className="px-5 py-4"><div className="flex items-center gap-3"><Avatar name={u.name} size={34} /><div><div className="whitespace-nowrap font-medium">{u.name}</div><div className="text-[11px] text-faint">{u.email}</div></div></div></td>
                    <td className="px-5 py-3">
                      {u.role === 'owner' ? <span className="text-muted">Owner / Admin</span> : (
                        <select value={u.role} onChange={(e) => { updateUser(u.id, { role: e.target.value as RoleId }); toast(`${u.name} is now ${roleLabel(e.target.value as RoleId)}`) }} className="h-8 rounded-md border border-line bg-surface-2 px-2 text-xs">
                          {roles.filter((r) => r.id !== 'owner').map((r) => <option key={r.id} value={r.id}>{r.label}</option>)}
                        </select>
                      )}
                    </td>
                    <td className="px-5 py-4">{u.role === 'owner' || u.clients.length === clients.length ? <span className="text-muted">All clients</span> : (
                      <div className="flex items-center gap-2" title={u.clients.map((c) => clients.find((x) => x.id === c)?.name ?? c).join(', ')}>
                        <div className="flex gap-1">{u.clients.slice(0, 4).map((c) => { const b = clients.find((x) => x.id === c); return b ? <BrandMark key={c} brand={b} size={22} /> : null })}</div>
                        <span className="text-muted">{u.clients.length}</span>
                      </div>)}</td>
                    <td className="px-5 py-4">{u.twoFA ? <span className="inline-flex items-center gap-1 text-muted"><ShieldCheck size={13} className="text-success" /> On</span> : <span className="text-warning">Pending</span>}</td>
                    <td className="px-5 py-4"><span className={cx('inline-flex items-center gap-1.5 capitalize', u.status === 'active' ? 'text-muted' : 'text-accent')}><span className={cx('h-1.5 w-1.5 rounded-full', u.status === 'active' ? 'bg-success' : u.status === 'invited' ? 'bg-accent' : 'bg-faint')} />{u.status}</span></td>
                    <td className="whitespace-nowrap px-5 py-4 text-muted">{u.lastLogin}</td>
                    <td className="px-5 py-3 text-right">
                      {u.role !== 'owner' && (
                        <div className="flex justify-end gap-1">
                          {u.status === 'invited' && <Button size="sm" variant="ghost" onClick={() => toast(`Invite re-sent to ${u.email}`)}><Mail size={13} /></Button>}
                          <Button size="sm" variant="ghost" title="Reset password" onClick={() => toast(`Password reset link sent to ${u.email}`)}><KeyRound size={13} /></Button>
                          <Button size="sm" variant="ghost" title={u.status === 'disabled' ? 'Enable' : 'Disable'} onClick={() => { updateUser(u.id, { status: u.status === 'disabled' ? 'active' : 'disabled' }); toast(u.status === 'disabled' ? 'Account enabled' : 'Account disabled, all sessions signed out') }}><UserX size={13} /></Button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {tab === 'roles' && (
        <Card>
          <CardHeader title="What each role can see" sub="Changes apply immediately. Employees only see their assigned clients inside these modules." />
          <div className="overflow-x-auto">
            <table className="w-full text-[12px]">
              <thead>
                <tr className="border-b border-line text-xs text-faint">
                  <th className="sticky left-0 bg-surface px-4 py-2.5 text-left font-medium">Role</th>
                  {modules.map((m) => <th key={m.id} className="px-2 py-2.5 font-medium whitespace-nowrap">{m.label}</th>)}
                </tr>
              </thead>
              <tbody>
                {roles.map((r) => (
                  <tr key={r.id} className="border-b border-line last:border-0">
                    <td className="sticky left-0 bg-surface px-4 py-2.5 whitespace-nowrap">{r.label}<div className="text-[10px] text-faint">{r.team}</div></td>
                    {modules.map((m) => {
                      const on = permissions[r.id].includes(m.id)
                      const locked = r.id === 'owner' || m.id === 'home'
                      return (
                        <td key={m.id} className="px-2 py-2.5 text-center">
                          <button disabled={locked} onClick={() => setRolePermission(r.id, m.id, !on)}
                            className={cx('inline-flex h-5 w-5 items-center justify-center rounded border transition', on ? 'border-primary bg-primary text-primary-fg' : 'border-line-strong', locked ? 'opacity-40' : 'cursor-pointer hover:border-fg/50')}>
                            {on && <Check size={12} />}
                          </button>
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {tab === 'security' && (
        <div className="grid gap-6 xl:grid-cols-2">
          <Card>
            <CardHeader title="Security policy" icon={<ShieldCheck size={15} />} />
            <div className="divide-y divide-line text-[13px]">
              {[
                ['Two-factor authentication required', 'Every account must use an authenticator app', true],
                ['Strong passwords', 'Minimum 12 characters, checked against known leaks', true],
                ['Auto sign-out', 'After 8 hours of inactivity', true],
                ['New device alert', 'Email the owner when someone signs in from a new device', true],
                ['Restrict to UAE + EU sign-ins', 'Block sign-ins from other countries', false],
                ['Single sign-on (Google Workspace)', 'Available in the production build', false],
              ].map(([t, d, on]) => (
                <div key={t as string} className="flex items-center gap-4 px-5 py-3.5">
                  <div className="flex-1"><div>{t as string}</div><div className="text-[11px] text-faint">{d as string}</div></div>
                  <Toggle on={on as boolean} onChange={() => toast('Security policy updated')} />
                </div>
              ))}
            </div>
          </Card>
          <Card>
            <CardHeader title="Audit log" sub="Every sign-in and admin change is recorded" icon={<Lock size={15} />} />
            <div className="divide-y divide-line">
              {audit.map((a, i) => <div key={i} className="flex gap-3 px-5 py-2.5 text-[13px]"><span className="w-16 shrink-0 text-[11px] text-faint">{a.at}</span><span className="text-muted"><b className="font-medium text-fg">{a.who}</b> {a.what}</span></div>)}
            </div>
          </Card>
          <div className="text-[11px] text-faint xl:col-span-2">Prototype note: in this demo, sign-in and permissions run in the browser. The production build uses a secure auth backend with hashed passwords, enforced 2FA and server-side permission checks.</div>
        </div>
      )}

      <Modal open={open} onClose={() => setOpen(false)} title="Add employee" width={520} footer={<><Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button><Button variant="primary" onClick={invite}><Mail size={14} /> Send invite</Button></>}>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Full name"><input autoFocus value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputCls} /></Field>
          <Field label="Work email"><input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={inputCls} placeholder="name@vikst.ae" /></Field>
        </div>
        <Field label="Role" hint="The role decides which modules they see. You can fine-tune roles under Roles & permissions.">
          <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value as RoleId })} className={inputCls}>{roles.filter((r) => r.id !== 'owner').map((r) => <option key={r.id} value={r.id}>{r.label}</option>)}</select>
        </Field>
        <Field label="Clients they work on">
          <div className="flex flex-wrap gap-2">
            {clients.map((c) => {
              const on = form.clients.includes(c.id)
              return <button key={c.id} type="button" onClick={() => setForm({ ...form, clients: on ? form.clients.filter((x) => x !== c.id) : [...form.clients, c.id] })} className={cx('rounded-md border px-2.5 py-1.5 text-xs cursor-pointer', on ? 'border-primary bg-primary text-primary-fg' : 'border-line text-muted')}>{c.name}</button>
            })}
          </div>
        </Field>
        <Field label="Temporary password" hint="Shown once. They must change it and set up 2FA on first sign-in.">
          <div className="flex gap-2"><input readOnly value={pw} className={inputCls + ' font-mono'} /><Button size="sm" onClick={() => setPw(tempPassword())}>New</Button></div>
        </Field>
        <div className="flex items-center gap-2 rounded-md border border-line bg-surface-2 px-3 py-2 text-xs text-muted"><ShieldCheck size={13} /> Two-factor authentication is mandatory for every account.</div>
      </Modal>
    </div>
  )
}
