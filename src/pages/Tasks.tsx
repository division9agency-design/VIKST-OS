import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Bot, Plus, User as UserIcon, Building2 } from 'lucide-react'
import { agents, type ModuleId, type TaskStatus } from '../data/mock'
import { useApp } from '../components/AppState'
import { Avatar, Badge, Button, Field, Modal, PageHeader, Tabs, cx, inputCls } from '../components/ui'
import { moduleRoute } from './Dashboard'

const cols: { id: TaskStatus; label: string }[] = [
  { id: 'todo', label: 'To do' },
  { id: 'doing', label: 'In progress' },
  { id: 'review', label: 'Review' },
  { id: 'done', label: 'Done' },
]
const moduleLabels: Partial<Record<ModuleId, string>> = { creative: 'Creative', video: 'Video', strategy: 'Strategy', launch: 'Launch', optimize: 'Media buying', support: 'Support', reports: 'Reports', portal: 'Client', access: 'Admin' }

export default function Tasks() {
  const { me, isOwner, users, tasks, addTask, updateTask, myClients, can, toast } = useApp()
  const lead = isOwner || me!.role === 'creative_lead'
  const [scope, setScope] = useState<'mine' | 'all'>(lead ? 'all' : 'mine')
  const [client, setClient] = useState('all')
  const [open, setOpen] = useState(false)
  const [drag, setDrag] = useState<string | null>(null)
  const [form, setForm] = useState({ title: '', client: myClients[0]?.id ?? '', assignee: me!.id, module: 'creative' as ModuleId, due: 'Today' })

  const visible = tasks.filter((t) => (scope === 'mine' ? t.assignee === me!.id : lead ? true : myClients.some((c) => c.id === t.client)) && (client === 'all' || t.client === client))
  const assignable = lead ? users.filter((u) => u.status !== 'disabled') : users.filter((u) => u.id === me!.id)

  const create = () => {
    if (!form.title.trim()) return
    addTask({ ...form, status: 'todo', source: 'Manual' })
    setOpen(false); setForm({ ...form, title: '' })
    toast('Task created')
  }

  return (
    <div>
      <PageHeader
        title="Tasks"
        sub="Everything the team works on. Agents create tasks automatically when something needs a human, so nothing falls through the cracks."
        right={<Button variant="primary" onClick={() => setOpen(true)}><Plus size={14} /> New task</Button>}
      />
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <Tabs value={scope} onChange={setScope} tabs={[{ id: 'mine', label: 'My tasks' }, { id: 'all', label: lead ? 'Everyone' : 'My clients' }]} />
        <select value={client} onChange={(e) => setClient(e.target.value)} className="h-8 rounded-md border border-line bg-surface px-2 text-xs">
          <option value="all">All clients</option>
          {myClients.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <span className="text-xs text-faint">Drag cards between columns</span>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {cols.map((col) => {
          const items = visible.filter((t) => t.status === col.id)
          return (
            <div key={col.id} onDragOver={(e) => e.preventDefault()} onDrop={() => { if (drag) { updateTask(drag, { status: col.id }); setDrag(null) } }}
              className={cx('min-h-[300px] rounded-[var(--radius)] border border-line bg-surface-2/50 p-2', drag && 'border-dashed border-line-strong')}>
              <div className="mb-2 flex items-center justify-between px-2 pt-1 text-xs font-medium text-muted">{col.label}<span className="tnum text-faint">{items.length}</span></div>
              <div className="space-y-2">
                {items.map((t) => {
                  const who = users.find((u) => u.id === t.assignee)
                  const c = myClients.find((x) => x.id === t.client)
                  const ag = agents.find((a) => a.id === t.agent)
                  return (
                    <div key={t.id} draggable onDragStart={() => setDrag(t.id)} onDragEnd={() => setDrag(null)} className="cursor-grab rounded-lg border border-line bg-surface p-3 hover:border-line-strong active:cursor-grabbing">
                      <div className={cx('text-[13px] leading-snug', t.status === 'done' && 'text-faint line-through')}>{t.title}</div>
                      <div className="mt-2 flex flex-wrap items-center gap-1.5">
                        {moduleLabels[t.module] && <Badge>{moduleLabels[t.module]}</Badge>}
                        {c && <span className="flex items-center gap-1 text-[11px] text-faint"><Building2 size={11} />{c.name}</span>}
                      </div>
                      <div className="mt-2.5 flex items-center gap-2 border-t border-line pt-2 text-[11px] text-faint">
                        {who && <Avatar name={who.name} size={18} />}
                        <span>{who?.name.split(' ')[0]}</span>
                        <span className="ml-auto flex items-center gap-1">{t.source === 'Agent' ? <><Bot size={11} /> {ag?.name}</> : t.source === 'Client' ? <><Building2 size={11} /> Client</> : <><UserIcon size={11} /> Manual</>}</span>
                      </div>
                      <div className="mt-1.5 flex items-center justify-between text-[11px]">
                        <span className={t.due === 'Today' && t.status !== 'done' ? 'text-warning' : 'text-faint'}>Due {t.due}</span>
                        {can(t.module) && <Link to={moduleRoute[t.module]} className="text-muted hover:text-fg">Open →</Link>}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="New task" footer={<><Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button><Button variant="primary" onClick={create}>Create task</Button></>}>
        <Field label="Title"><input autoFocus value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className={inputCls} placeholder="e.g. Prepare Eid creatives" /></Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Client"><select value={form.client} onChange={(e) => setForm({ ...form, client: e.target.value })} className={inputCls}>{myClients.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></Field>
          <Field label="Assign to"><select value={form.assignee} onChange={(e) => setForm({ ...form, assignee: e.target.value })} className={inputCls}>{assignable.map((u) => <option key={u.id} value={u.id}>{u.name}</option>)}</select></Field>
          <Field label="Area"><select value={form.module} onChange={(e) => setForm({ ...form, module: e.target.value as ModuleId })} className={inputCls}>{Object.entries(moduleLabels).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></Field>
          <Field label="Due"><select value={form.due} onChange={(e) => setForm({ ...form, due: e.target.value })} className={inputCls}>{['Today', 'Tomorrow', 'This week', 'Next week'].map((d) => <option key={d}>{d}</option>)}</select></Field>
        </div>
      </Modal>
    </div>
  )
}
