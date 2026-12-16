import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, CalendarCheck, Check, CirclePlay, Pause, Play, Plus } from 'lucide-react'
import { lessons, introMeetings, sections, teamProgress, useOnboarding, type Lesson } from '../data/onboarding'
import { roleLabel } from '../data/mock'
import { useApp } from '../components/AppState'
import { ToolIcon } from '../components/ToolIcon'
import { Avatar, Button, Card, CardHeader, Field, Modal, PageHeader, Progress, cx, inputCls } from '../components/ui'

// Intro slots: the next three working days, so the demo never shows a date in the past.
const slots = (() => {
  const out: string[] = []
  const times = ['10:00 · office', '14:30 · Google Meet', '11:00 · office']
  const d = new Date()
  while (out.length < 3) {
    d.setDate(d.getDate() + 1)
    if (d.getDay() === 0 || d.getDay() === 6) continue
    out.push(`${d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })}, ${times[out.length]}`)
  }
  return out
})()

function LessonView({ l, done, onDone, onBack, onNext }: { l: Lesson; done: boolean; onDone: () => void; onBack: () => void; onNext?: () => void }) {
  const [playing, setPlaying] = useState(false)
  const [t, setT] = useState(done ? 100 : 0)
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const [checked, setChecked] = useState(done)
  useEffect(() => {
    if (!playing) return
    const id = setInterval(() => setT((x) => { if (x >= 100) { setPlaying(false); return 100 } return x + 2 }), 80)
    return () => clearInterval(id)
  }, [playing])
  const allRight = l.quiz.every((q, i) => answers[i] === q.a)
  const secs = Math.round((t / 100) * l.mins * 60)

  return (
    <div className="page-in">
      <button onClick={onBack} className="mb-6 flex cursor-pointer items-center gap-1.5 text-[13px] text-muted hover:text-fg"><ArrowLeft size={14} /> All videos</button>
      <div className="grid items-start gap-8 xl:grid-cols-[1.6fr_1fr]">
        <div>
          <div className="text-[12px] text-faint">{l.section} · {l.mins} min</div>
          <h2 className="mt-1 text-[22px] font-medium tracking-tight">{l.title}</h2>
          <p className="mt-2 text-[15px] text-muted">{l.summary}</p>

          <div className="relative mt-6 aspect-video overflow-hidden rounded-[var(--radius)] border border-line bg-[#16171b]">
            <div className="absolute inset-0 flex flex-col justify-between p-6 text-white">
              <div className="flex items-center gap-2 text-[12px] text-white/60"><ToolIcon name="loom" size={14} /> Loom · Viktor Moller</div>
              <div className="text-center">
                <div className="mx-auto max-w-md text-[22px] font-medium leading-snug">{l.title}</div>
                <button onClick={() => { if (t >= 100) setT(0); setPlaying(!playing) }} className="mx-auto mt-5 flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-white text-[#16171b] transition-transform hover:scale-105">{playing ? <Pause size={20} /> : <Play size={20} className="ml-0.5" />}</button>
              </div>
              <div className="flex items-end justify-between">
                <img src="/team/viktor.webp" alt="" className="h-16 w-16 rounded-full border-2 border-white/80 object-cover" />
                <span className="tnum text-[12px] text-white/60">{Math.floor(secs / 60)}:{String(secs % 60).padStart(2, '0')} / {l.mins}:00</span>
              </div>
            </div>
            <div className="absolute inset-x-0 bottom-0 h-1 bg-white/10"><div className="h-full bg-white/80 transition-[width] duration-100" style={{ width: `${t}%` }} /></div>
          </div>
          <div className="mt-2 text-[12px] text-faint">Demo player. In the real build, Viktor's Loom plays here.</div>

          <div className="mt-8">
            <div className="mb-3 text-[15px] font-medium">Key points</div>
            <ul className="space-y-2.5">{l.points.map((p) => <li key={p} className="flex gap-3 text-[14px] leading-relaxed text-muted"><span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-faint" />{p}</li>)}</ul>
          </div>
        </div>

        <Card className="xl:sticky xl:top-0">
          <CardHeader title="Check your understanding" sub={`${l.quiz.length} short ${l.quiz.length === 1 ? 'question' : 'questions'}`} />
          <div className="space-y-6 p-6">
            {l.quiz.map((q, i) => (
              <div key={q.q}>
                <div className="mb-2.5 text-[14px] font-medium">{q.q}</div>
                <div className="space-y-2">
                  {q.options.map((o, j) => {
                    const picked = answers[i] === j
                    const showRight = checked && j === q.a
                    const showWrong = checked && picked && j !== q.a
                    return (
                      <button key={o} disabled={done} onClick={() => { setAnswers({ ...answers, [i]: j }); setChecked(false) }}
                        className={cx('flex w-full cursor-pointer items-center gap-3 rounded-lg border px-3.5 py-2.5 text-left text-[13px] transition-colors disabled:cursor-default',
                          showRight ? 'border-success/50 bg-success/10' : showWrong ? 'border-danger/50 bg-danger/10' : picked ? 'border-line-strong bg-surface-2' : 'border-line hover:border-line-strong')}>
                        <span className={cx('flex h-4 w-4 shrink-0 items-center justify-center rounded-full border', picked || (done && j === q.a) ? 'border-fg bg-fg' : 'border-line-strong')}>{(picked || (done && j === q.a)) && <span className="h-1.5 w-1.5 rounded-full bg-surface" />}</span>
                        {o}
                      </button>
                    )
                  })}
                </div>
              </div>
            ))}
            {done ? (
              <div className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2 text-[13px] text-success"><Check size={15} /> Completed</span>
                {onNext && <Button variant="primary" onClick={onNext}>Next video <ArrowRight size={14} /></Button>}
              </div>
            ) : (
              <div>
                {checked && !allRight && <div className="mb-3 text-[13px] text-muted">Not quite. The key points on the left have the answer.</div>}
                <Button variant="primary" className="w-full" disabled={Object.keys(answers).length < l.quiz.length} onClick={() => { setChecked(true); if (allRight) onDone() }}>Check answers</Button>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  )
}

export default function Onboarding() {
  const { me, isOwner, users, toast } = useApp()
  const { done, meeting, complete, book } = useOnboarding(me!.id)
  const [open, setOpen] = useState<string | null>(null)
  const [add, setAdd] = useState(false)
  const next = lessons.find((l) => !done.includes(l.id))
  const pct = Math.round((done.length / lessons.length) * 100)
  const lesson = lessons.find((l) => l.id === open)

  if (lesson) {
    const idx = lessons.indexOf(lesson)
    return <LessonView key={lesson.id} l={lesson} done={done.includes(lesson.id)} onDone={() => { complete(lesson.id); toast(`"${lesson.title}" completed`) }} onBack={() => setOpen(null)} onNext={lessons[idx + 1] ? () => setOpen(lessons[idx + 1].id) : undefined} />
  }

  const team = users.filter((u) => u.id !== me!.id && u.role !== 'owner')

  return (
    <div className="space-y-10">
      <PageHeader title="Your onboarding" sub="Viktor recorded how VIKST works: every department, tool and SOP. Watch at your own pace. A short check after each video makes sure it landed. You can always come back."
        right={isOwner && <Button onClick={() => setAdd(true)}><Plus size={14} /> Add a video</Button>} />

      <div className="grid items-stretch gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Card className="p-7">
          <div className="text-[13px] text-muted">Your progress</div>
          <div className="mt-1 flex items-baseline gap-3"><span className="tnum text-[34px] font-medium tracking-tight">{pct}%</span><span className="text-[13px] text-faint">{done.length} of {lessons.length} videos · about {lessons.reduce((s, l) => s + l.mins, 0)} min in total</span></div>
          <Progress value={pct} className="mt-4" />
          {next ? <Button variant="primary" className="mt-6" onClick={() => setOpen(next.id)}><CirclePlay size={15} /> {done.length ? 'Continue' : 'Start'}: {next.title}</Button>
            : <div className="mt-6 flex items-center gap-2 text-[14px] text-success"><Check size={16} /> All videos completed</div>}
        </Card>
        <Card className="p-7">
          <div className="flex items-center gap-4">
            <Avatar name="Viktor Moller" size={48} />
            <div><div className="text-[15px] font-medium">Meet Viktor</div><div className="text-[13px] text-muted">After the videos, plan 30 minutes to get to know each other and go through your questions.</div></div>
          </div>
          {meeting ? (
            <div className="mt-6 flex items-center gap-2 rounded-lg border border-line bg-surface-2 px-4 py-3 text-[13px]"><CalendarCheck size={15} className="text-success" /> Booked: {meeting}<button onClick={() => book('')} className="ml-auto cursor-pointer text-[12px] text-faint hover:text-fg">Change</button></div>
          ) : (
            <div className="mt-6 space-y-2">
              {slots.map((s) => <button key={s} onClick={() => { book(s); toast(`Booked with Viktor: ${s}. Invite sent to your calendar.`) }} className="flex w-full cursor-pointer items-center justify-between rounded-lg border border-line px-4 py-2.5 text-left text-[13px] transition-colors hover:border-line-strong">{s}<span className="text-faint">Book</span></button>)}
            </div>
          )}
        </Card>
      </div>

      {isOwner && (
        <Card>
          <CardHeader title="Team progress" sub="Who has finished onboarding, and who still needs an intro with you" />
          <div className="divide-y divide-line">
            {team.map((u) => {
              const n = teamProgress[u.id] ?? lessons.length
              return (
                <div key={u.id} className="grid grid-cols-[1fr_auto] items-center gap-4 px-6 py-3.5 md:grid-cols-[1.2fr_1.4fr_140px]">
                  <div className="flex items-center gap-3"><Avatar name={u.name} size={30} /><div><div className="text-[13.5px]">{u.name}</div><div className="text-[12px] text-faint">{roleLabel(u.role)}</div></div></div>
                  <div className="hidden items-center gap-3 md:flex"><Progress value={(n / lessons.length) * 100} tone={n === lessons.length ? 'success' : 'accent'} /><span className="tnum w-12 shrink-0 text-right text-[12px] text-faint">{n}/{lessons.length}</span></div>
                  <div className={cx('text-right text-[12px]', introMeetings[u.id] === 'Not booked' ? 'text-warning' : 'text-muted')}>{introMeetings[u.id] ?? 'Intro done'}</div>
                </div>
              )
            })}
          </div>
        </Card>
      )}

      {sections.map((s) => {
        const list = lessons.filter((l) => l.section === s)
        return (
          <div key={s}>
            <div className="mb-4 flex items-baseline justify-between"><div className="text-[17px] font-medium">{s}</div><div className="text-[12px] text-faint">{list.filter((l) => done.includes(l.id)).length} of {list.length} done</div></div>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {list.map((l) => {
                const d = done.includes(l.id)
                return (
                  <button key={l.id} onClick={() => setOpen(l.id)} className="lift group cursor-pointer rounded-[var(--radius)] border border-line bg-surface p-5 text-left hover:border-line-strong">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-[12px] text-faint"><ToolIcon name="loom" size={12} /> {l.mins} min</span>
                      {d ? <span className="flex items-center gap-1 text-[12px] text-success"><Check size={13} /> Done</span> : next?.id === l.id ? <span className="text-[12px] text-accent">Up next</span> : null}
                    </div>
                    <div className="mt-3 text-[15px] font-medium">{l.title}</div>
                    <div className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-muted">{l.summary}</div>
                    <div className="mt-4 text-[12px] text-faint">{l.quiz.length} {l.quiz.length === 1 ? 'question' : 'questions'} after the video</div>
                  </button>
                )
              })}
            </div>
          </div>
        )
      })}

      <Modal open={add} onClose={() => setAdd(false)} title="Add a video to onboarding" footer={<><Button variant="ghost" onClick={() => setAdd(false)}>Cancel</Button><Button variant="primary" onClick={() => { setAdd(false); toast('Video added. D9 writes the key points and questions from the transcript for you to check.') }}>Add video</Button></>}>
        <Field label="Loom link"><input className={inputCls} placeholder="https://www.loom.com/share/..." /></Field>
        <Field label="Title"><input className={inputCls} placeholder="e.g. How we brief UGC creators" /></Field>
        <Field label="Section"><select className={inputCls}>{sections.map((x) => <option key={x}>{x}</option>)}</select></Field>
        <div className="text-[12px] text-faint">Key points and check questions are drafted from the video transcript. You approve them before the team sees them.</div>
      </Modal>
    </div>
  )
}
