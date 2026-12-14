import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { Captions, Check, CheckCircle2, Film, Pause, Play, Scissors, Upload, Type, ScanSearch } from 'lucide-react'
import { brandById } from '../data/mock'
import { useApp } from '../components/AppState'
import { Badge, Button, Card, CardHeader, Chip, PageHeader, Progress, cx } from '../components/ui'
import { ProductShape } from '../components/CreativeTile'

const clips = [
  { id: 'c1', name: 'creator_sara_unboxing.mov', dur: '2:14', creator: 'Sara (UGC)' },
  { id: 'c2', name: 'creator_ali_review.mov', dur: '1:48', creator: 'Ali (UGC)' },
  { id: 'c3', name: 'studio_product_broll.mp4', dur: '0:52', creator: 'Studio' },
]

const segments = [
  { start: 4, len: 7, type: 'Hook', color: 'var(--accent)' },
  { start: 18, len: 10, type: 'Problem', color: 'var(--warning)' },
  { start: 34, len: 14, type: 'Product demo', color: 'var(--accent-2)' },
  { start: 56, len: 12, type: 'Testimonial', color: 'var(--success)' },
  { start: 80, len: 8, type: 'CTA', color: 'var(--danger)' },
]

const transcript = [
  { t: '0:04', text: 'Okay, I need to show you what I found…', tag: 'Strong hook' },
  { t: '0:18', text: 'In this heat nothing lasts more than two hours on me.', tag: 'Problem' },
  { t: '0:34', text: 'So I tried this one at 8 in the morning…', tag: 'Demo' },
  { t: '0:56', text: 'It is 11pm and I can still smell it. Honestly shocked.', tag: 'Proof' },
  { t: '1:20', text: 'Link is below, they deliver same day in Dubai.', tag: 'CTA' },
]

const variants = [
  { hook: 'Problem', line: 'Nothing lasts in this heat…', lineAr: 'لا شيء يدوم في هذا الحر…' },
  { hook: 'Testimonial', line: 'It is 11pm and I can still smell it', lineAr: 'الساعة ١١ مساءً وما زلت أشم رائحته' },
  { hook: 'Offer', line: 'Same-day delivery in Dubai', lineAr: 'توصيل في نفس اليوم في دبي' },
  { hook: 'Curiosity', line: 'I need to show you what I found', lineAr: 'لازم أوريكم شو لقيت' },
  { hook: 'Before/after', line: '8am vs 11pm', lineAr: '٨ صباحاً مقابل ١١ مساءً' },
  { hook: 'Social proof', line: '2,000+ five-star reviews', lineAr: 'أكثر من ٢٠٠٠ تقييم بخمس نجوم' },
]

type Phase = 'idle' | 'analyzing' | 'analyzed' | 'rendering' | 'done'

function VideoFrame({ brandId, line, ar, playing, aspect = '9 / 16', hook, src, start = 0 }: { brandId: string; line: string; ar?: boolean; playing?: boolean; aspect?: string; hook?: string; src?: string; start?: number }) {
  const b = brandById(brandId)
  return (
    <div className="relative overflow-hidden rounded-lg" style={{ aspectRatio: aspect, background: `linear-gradient(160deg, ${b.colors.bg}, #000)`, containerType: 'inline-size' }}>
      {src ? (
        <video src={src} muted loop playsInline autoPlay={playing} className="absolute inset-0 h-full w-full object-cover" onLoadedMetadata={(e) => { const v = e.currentTarget; v.currentTime = (v.duration || 0) * start; if (!playing) v.pause() }} />
      ) : (
        <div className="absolute inset-[18%]">
          <ProductShape shape={b.products[0].shape} photo={b.products[0].photo} color={b.colors.fg} accent={b.colors.accent} />
        </div>
      )}
      <div className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-black/50 to-transparent" />
      {hook && <div className="absolute left-[5cqw] top-[5cqw] rounded bg-black/60 px-[3cqw] py-[1cqw] text-[5cqw] text-white">Hook: {hook}</div>}
      <div dir={ar ? 'rtl' : 'ltr'} className={cx('absolute inset-x-[6cqw] bottom-[14cqw] rounded-md bg-black/70 px-[4cqw] py-[2.5cqw] text-center text-[6.5cqw] font-medium leading-tight text-white', ar && 'font-arabic')}>
        {line}
      </div>
      {playing && <div className="absolute bottom-0 left-0 h-[1.5cqw] w-full bg-white/20"><motion.div className="h-full" style={{ background: b.colors.accent }} animate={{ width: ['0%', '100%'] }} transition={{ duration: 6, repeat: Infinity, ease: 'linear' }} /></div>}
    </div>
  )
}

export default function VideoStudio() {
  const { brandId, toast, addHours, addBatch, me } = useApp()
  const [clip, setClip] = useState('c1')
  const [uploads, setUploads] = useState<{ id: string; name: string; dur: string; creator: string; src: string }[]>([])
  const allClips = [...uploads, ...clips.map((c) => ({ ...c, src: '' }))]
  const cur = allClips.find((c) => c.id === clip)
  const onFile = (f?: File) => {
    if (!f) return
    if (!f.type.startsWith('video/')) return toast('Pick a video file (mp4 or mov)')
    const src = URL.createObjectURL(f)
    const v = document.createElement('video')
    v.preload = 'metadata'; v.src = src
    v.onloadedmetadata = () => {
      const d = Math.round(v.duration || 0)
      const id = 'u' + Date.now()
      setUploads((u) => [{ id, name: f.name, dur: `${Math.floor(d / 60)}:${String(d % 60).padStart(2, '0')}`, creator: 'Uploaded by you', src }, ...u])
      setClip(id); setPhase('idle')
      toast('Footage added. It stays in this browser only.')
    }
  }
  const [phase, setPhase] = useState<Phase>('idle')
  const [p, setP] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [subLang, setSubLang] = useState<'en' | 'ar'>('en')
  const [fmt, setFmt] = useState<'9:16' | '4:5' | '1:1'>('9:16')
  const [approved, setApproved] = useState<number[]>([])

  useEffect(() => { setPhase('idle'); setApproved([]) }, [brandId])

  const run = (next: Phase, after: Phase, hours = 0) => {
    setPhase(next); setP(0)
    let x = 0
    const id = setInterval(() => {
      x += 5 + Math.random() * 7; setP(Math.min(100, x))
      if (x >= 100) { clearInterval(id); setPhase(after); if (hours) addHours(hours) }
    }, 130)
  }

  const aspect = fmt === '9:16' ? '9 / 16' : fmt === '4:5' ? '4 / 5' : '1 / 1'

  return (
    <div>
      <PageHeader
        title="Video Studio"
        sub="Drop in raw UGC or product footage. AI finds the best moments, cuts multiple hooks, adds English and Arabic subtitles and exports every format."
      />

      <div className="grid gap-4 xl:grid-cols-[320px_1fr]">
        <div className="space-y-4">
          <Card>
            <CardHeader title="Raw footage" sub="From creators, shoots or Drive" icon={<Film size={16} />} />
            <div className="space-y-2 p-3">
              {allClips.map((c) => (
                <button key={c.id} onClick={() => { setClip(c.id); setPhase('idle') }} className={cx('flex w-full items-center gap-3 rounded-lg border p-2 text-left cursor-pointer', clip === c.id ? 'border-accent bg-accent/5' : 'border-line hover:border-line-strong')}>
                  <div className="w-10"><VideoFrame brandId={brandId} line="" aspect="9 / 16" src={c.src || undefined} start={0.2} /></div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-[13px]">{c.name}</div>
                    <div className="text-[11px] text-faint">{c.creator} · {c.dur}</div>
                  </div>
                </button>
              ))}
              <label className="flex w-full items-center justify-center gap-2 rounded-lg border border-dashed border-line-strong py-4 text-xs text-muted hover:text-fg cursor-pointer">
                <Upload size={14} /> Upload a video from your computer
                <input type="file" accept="video/*" className="hidden" onChange={(e) => onFile(e.target.files?.[0])} />
              </label>
            </div>
          </Card>
          <Card className="p-4">
            <div className="mb-3 text-xs text-muted">What the AI does</div>
            {[['Finds the best moments', Scissors], ['Writes 6 hook variants', Type], ['Subtitles EN + AR', Captions], ['Exports 9:16, 4:5, 1:1', Film]].map(([l, I]) => {
              const Icon = I as typeof Film
              return <div key={l as string} className="flex items-center gap-2 py-1.5 text-[13px]"><Icon size={14} className="text-accent" /> {l as string}</div>
            })}
          </Card>
        </div>

        <div className="space-y-4">
          <Card>
            <CardHeader
              title={cur?.name}
              sub="AI timeline: detected moments are colour-coded"
              right={phase === 'idle' ? <Button variant="ai" onClick={() => run('analyzing', 'analyzed')}><ScanSearch size={15} /> Analyse footage</Button> : phase === 'analyzed' ? <Button variant="ai" onClick={() => run('rendering', 'done', 9)}><Scissors size={15} /> Cut 6 variants</Button> : phase === 'done' ? <Badge tone="success"><CheckCircle2 size={12} /> 6 variants ready</Badge> : null}
            />
            <div className="grid gap-6 p-5 md:grid-cols-[220px_1fr]">
              <div className="relative">
                <VideoFrame key={clip + String(playing)} brandId={brandId} line={phase === 'idle' ? '' : transcript[3].text} playing={playing} src={cur?.src || undefined} />
                <button onClick={() => setPlaying(!playing)} className="absolute right-2 top-2 rounded-full bg-black/60 p-2 text-white cursor-pointer">{playing ? <Pause size={14} /> : <Play size={14} />}</button>
              </div>
              <div className="min-w-0">
                <div className="relative h-16 overflow-hidden rounded-lg border border-line bg-surface-2">
                  {Array.from({ length: 60 }).map((_, i) => <div key={i} className="absolute bottom-0 w-[1.2%] rounded-t bg-faint/40" style={{ left: `${i * 1.66}%`, height: `${20 + Math.abs(Math.sin(i * 1.7)) * 60}%` }} />)}
                  {phase !== 'idle' && phase !== 'analyzing' && segments.map((s) => (
                    <motion.div key={s.type} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-y-0 border-x-2" style={{ left: `${s.start}%`, width: `${s.len}%`, background: `color-mix(in srgb, ${s.color} 25%, transparent)`, borderColor: s.color }}>
                      <span className="absolute left-1 top-1 rounded px-1 text-[9px] font-medium text-white" style={{ background: s.color }}>{s.type}</span>
                    </motion.div>
                  ))}
                  {playing && <div className="playhead absolute inset-y-0 w-0.5 bg-fg" />}
                </div>
                {(phase === 'analyzing' || phase === 'rendering') && (
                  <div className="mt-4">
                    <div className="mb-2 text-sm text-muted">{phase === 'analyzing' ? 'Transcribing, detecting faces, scoring every second for hook strength…' : 'Cutting variants, burning subtitles, exporting formats…'}</div>
                    <Progress value={p} />
                  </div>
                )}
                {(phase === 'analyzed' || phase === 'done') && (
                  <div className="mt-4 space-y-1.5">
                    <div className="text-xs text-muted">Transcript with AI tags</div>
                    {transcript.map((t) => (
                      <div key={t.t} className="flex items-center gap-3 rounded-lg px-2 py-1.5 text-[13px] hover:bg-surface-2">
                        <span className="font-mono text-[11px] text-faint">{t.t}</span>
                        <span className="flex-1">{t.text}</span>
                        <Badge tone="accent">{t.tag}</Badge>
                      </div>
                    ))}
                  </div>
                )}
                {phase === 'idle' && <div className="mt-6 text-sm text-faint">Click “Analyse footage” to let the Video Cut Agent watch this clip.</div>}
              </div>
            </div>
          </Card>

          {phase === 'done' && (
            <Card>
              <CardHeader
                title="Variants"
                sub="Same footage, different first 3 seconds"
                right={<div className="flex gap-2"><Chip active={subLang === 'en'} onClick={() => setSubLang('en')}>EN subs</Chip><Chip active={subLang === 'ar'} onClick={() => setSubLang('ar')}><span className="font-arabic">AR</span> subs</Chip>{(['9:16', '4:5', '1:1'] as const).map((f) => <Chip key={f} active={fmt === f} onClick={() => setFmt(f)}>{f}</Chip>)}</div>}
              />
              <div className="grid grid-cols-2 gap-4 p-5 md:grid-cols-3 xl:grid-cols-6">
                {variants.map((v, i) => (
                  <motion.div key={v.hook} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
                    <VideoFrame brandId={brandId} line={subLang === 'ar' ? v.lineAr : v.line} ar={subLang === 'ar'} hook={v.hook} aspect={aspect} playing={i === 0} src={cur?.src || undefined} start={i / 6} />
                    <Button size="sm" variant={approved.includes(i) ? 'primary' : 'secondary'} className="mt-2 w-full" onClick={() => setApproved((a) => (a.includes(i) ? a.filter((x) => x !== i) : [...a, i]))}>
                      {approved.includes(i) ? <><Check size={13} /> Approved</> : 'Approve'}
                    </Button>
                  </motion.div>
                ))}
              </div>
              <div className="flex items-center gap-2 border-t border-line p-4">
                <Button variant="primary" disabled={!approved.length} onClick={() => { addBatch({ client: brandId, count: approved.length, kind: 'Videos', formats: [fmt], langs: ['EN', 'AR'], from: 'Video Studio', createdBy: me!.name }); toast(`${approved.length} videos sent to Launch Center`); setApproved([]) }}>Send {approved.length || ''} to Launch Center</Button>
                <span className="text-xs text-faint">Arabic subtitles should be checked by a native speaker before going live.</span>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
