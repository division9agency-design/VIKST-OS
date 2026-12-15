import { useEffect, useMemo, useState } from 'react'
import { motion } from 'motion/react'
import { Check, CheckCircle2, Download, ExternalLink, Film, Palette, Pause, Play, Rocket, Scissors, Trophy, Upload } from 'lucide-react'
import { brandById } from '../data/mock'
import { useApp } from '../components/AppState'
import { Badge, Button, Card, CardHeader, Chip, PageHeader, Progress, Toggle, cx } from '../components/ui'
import { adMetrics } from '../data/campaigns'
import { modelPhoto } from '../components/CreativeTile'
import { BrandLogo } from '../components/BrandLogo'
import { ToolIcon } from '../components/ToolIcon'
import { ProductShape } from '../components/CreativeTile'

const clips = [
  { id: 'c1', name: 'creator_sara_unboxing.mov', dur: '2:14', creator: 'Sara (UGC)' },
  { id: 'c2', name: 'creator_ali_review.mov', dur: '1:48', creator: 'Ali (UGC)' },
  { id: 'c3', name: 'studio_product_broll.mp4', dur: '0:52', creator: 'Studio' },
]



const variants = [
  { hook: 'Problem', line: 'Nothing lasts in this heat…', lineAr: 'لا شيء يدوم في هذا الحر…' },
  { hook: 'Testimonial', line: 'It is 11pm and I can still smell it', lineAr: 'الساعة ١١ مساءً وما زلت أشم رائحته' },
  { hook: 'Offer', line: 'Same-day delivery in Dubai', lineAr: 'توصيل في نفس اليوم في دبي' },
  { hook: 'Curiosity', line: 'I need to show you what I found', lineAr: 'لازم أوريكم شو لقيت' },
  { hook: 'Before/after', line: '8am vs 11pm', lineAr: '٨ صباحاً مقابل ١١ مساءً' },
  { hook: 'Social proof', line: '2,000+ five-star reviews', lineAr: 'أكثر من ٢٠٠٠ تقييم بخمس نجوم' },
]


function VideoFrame({ brandId, line, ar, playing, aspect = '9 / 16', hook, src, start = 0, poster }: { brandId: string; line: string; ar?: boolean; playing?: boolean; aspect?: string; hook?: string; src?: string; start?: number; poster?: string }) {
  const b = brandById(brandId)
  return (
    <div className="relative overflow-hidden rounded-lg" style={{ aspectRatio: aspect, background: `linear-gradient(160deg, ${b.colors.bg}, #000)`, containerType: 'inline-size' }}>
      {!src && poster ? <img src={poster} alt="" className="absolute inset-0 h-full w-full object-cover" /> : src ? (
        <video src={src} muted loop playsInline autoPlay={playing} className="absolute inset-0 h-full w-full object-cover" onLoadedMetadata={(e) => { const v = e.currentTarget; v.currentTime = (v.duration || 0) * start; if (!playing) v.pause() }} />
      ) : (
        <div className="absolute inset-[18%]">
          <ProductShape shape={b.products[0].shape} photo={b.products[0].photo} color={b.colors.fg} accent={b.colors.accent} />
        </div>
      )}
      <div className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-black/50 to-transparent" />
      {hook && <div className="absolute left-[5cqw] top-[5cqw] rounded-full bg-black/60 px-[3cqw] py-[1cqw] text-[5cqw] text-white">Hook: {hook}</div>}
      <div className="absolute right-[5cqw] top-[5cqw]"><BrandLogo brand={b} size={22} round /></div>
      {line && <div dir={ar ? 'rtl' : 'ltr'} className={cx('absolute inset-x-[6cqw] bottom-[14cqw] text-center text-[6.5cqw] font-bold leading-tight', ar && 'font-arabic')}>
        <span className="box-decoration-clone rounded-[1.5cqw] px-[2cqw] py-[0.5cqw]" style={{ background: b.colors.accent, color: b.colors.bg }}>{line}</span>
      </div>}
      {playing && <div className="absolute bottom-0 left-0 h-[1.5cqw] w-full bg-white/20"><motion.div className="h-full" style={{ background: b.colors.accent }} animate={{ width: ['0%', '100%'] }} transition={{ duration: 6, repeat: Infinity, ease: 'linear' }} /></div>}
    </div>
  )
}

const editSteps = (len: string, cut: string) => [
  `Watched the raw footage and transcribed it in English and Arabic`,
  `Picked the strongest line ("It is 11pm and I can still smell it") and moved it into the first 2 seconds`,
  `Cut the clip down to ${len}, with a cut every ${cut}, like the live winners`,
  `Graded the colours warm to match the moodboard`,
  `Burned in subtitles in the brand font with the accent colour`,
  `Added the Canva end card with logo and offer`,
  `Placed text inside the safe zones for Reels, Stories and TikTok`,
  `Wrote 6 hook versions and exported every format`,
]

const editPlan = [
  { label: 'Hook', from: '0:56', len: 2, color: 'var(--accent)' },
  { label: 'Problem', from: '0:18', len: 4, color: 'var(--warning)' },
  { label: 'Product demo', from: '0:34', len: 7, color: '#7d8aa3' },
  { label: 'Proof', from: '0:58', len: 5, color: 'var(--success)' },
  { label: 'End card', from: 'Canva', len: 4, color: 'var(--primary)' },
]

const presetAsks = ['Keep it under 20 seconds', 'Start with the product close-up', 'Christmas offer on the end card', 'Make it feel like a real review, not an ad']

export default function VideoStudio() {
  const { brandId, toast, addHours, addBatch, me, campaigns, myTools } = useApp()
  const b = brandById(brandId)
  const [clip, setClip] = useState('c1')
  const [uploads, setUploads] = useState<{ id: string; name: string; dur: string; creator: string; src: string }[]>([])
  const allClips = [...uploads, ...clips.map((c) => ({ ...c, src: '' }))]
  const cur = allClips.find((c) => c.id === clip)
  const poster = modelPhoto(b)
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
  const [phase, setPhase] = useState<'idle' | 'editing' | 'done'>('idle')
  const [p, setP] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [subLang, setSubLang] = useState<'en' | 'ar'>('en')
  const [fmt, setFmt] = useState<'9:16' | '4:5' | '1:1'>('9:16')
  const [approved, setApproved] = useState<number[]>([])
  const [ask, setAsk] = useState('')
  const [canva, setCanva] = useState<Record<string, boolean>>({ end: true, intro: false, sticker: true })
  const canvaOn = myTools.includes('canva')

  useEffect(() => { setPhase('idle'); setApproved([]) }, [brandId])

  const winners = useMemo(() => campaigns
    .filter((c) => c.client === brandId)
    .flatMap((c) => c.adsets.flatMap((s) => s.ads.map((a) => ({ a, platform: c.platform }))))
    .filter((x) => x.a.kind === 'Video')
    .map((x) => ({ ...x, m: adMetrics(x.a, 30) }))
    .filter((x) => x.m.spend > 300)
    .sort((x, y) => y.m.roas - x.m.roas)
    .slice(0, 3), [campaigns, brandId])

  const len = /under 20/i.test(ask) ? '18 seconds' : '22 seconds'
  const steps = editSteps(len, '1.8 seconds')
  const shownSteps = phase === 'done' ? steps.length : Math.floor((p / 100) * steps.length)

  const edit = () => {
    setPhase('editing'); setP(0); setApproved([])
    let x = 0
    const id = setInterval(() => {
      x += 3 + Math.random() * 4; setP(Math.min(100, x))
      if (x >= 100) { clearInterval(id); setTimeout(() => { setPhase('done'); addHours(6) }, 300) }
    }, 140)
  }

  const aspect = fmt === '9:16' ? '9 / 16' : fmt === '4:5' ? '4 / 5' : '1 / 1'
  const total = editPlan.reduce((x, s) => x + s.len, 0)
  const step = (n: number, title: string, sub: string) => (
    <div className="mb-5 mt-14 flex items-end gap-4 first:mt-0">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-fg">{n}</div>
      <div><h2 className="text-lg font-semibold tracking-tight">{title}</h2><p className="mt-0.5 text-sm text-muted">{sub}</p></div>
    </div>
  )

  return (
    <div>
      <PageHeader
        title="Video Studio"
        sub="Upload raw footage and get finished video ads back. The Video Editor agent edits in the client's own style and follows what already works in their live video ads."
        right={<div className="flex items-center gap-2.5 rounded-full border border-line bg-surface py-1 pl-1 pr-4 text-[13px] font-medium"><BrandLogo brand={b} size={28} round />{b.name}</div>}
      />

      {step(1, 'Raw footage', 'From creators, shoots or Drive. Long and unedited is fine.')}
      <Card>
        <div className="grid gap-6 p-6 md:grid-cols-[200px_1fr]">
          <div className="relative">
            <VideoFrame key={clip + String(playing)} brandId={brandId} line="" playing={playing} src={cur?.src || undefined} poster={poster} />
            <button onClick={() => setPlaying(!playing)} className="absolute bottom-2 right-2 rounded-full bg-black/60 p-2 text-white cursor-pointer">{playing ? <Pause size={14} /> : <Play size={14} />}</button>
          </div>
          <div className="space-y-2">
            {allClips.map((c) => (
              <button key={c.id} onClick={() => { setClip(c.id); setPhase('idle') }} className={cx('flex w-full items-center gap-3 rounded-2xl border px-4 py-3 text-left cursor-pointer', clip === c.id ? 'border-accent bg-accent/5' : 'border-line hover:border-line-strong')}>
                <Film size={16} className="text-muted" />
                <div className="min-w-0 flex-1"><div className="truncate text-[13px] font-medium">{c.name}</div><div className="text-[11px] text-faint">{c.creator} · {c.dur} raw</div></div>
                {clip === c.id && <Check size={16} className="text-accent" />}
              </button>
            ))}
            <label className="flex w-full items-center justify-center gap-2 rounded-2xl border border-dashed border-line-strong py-4 text-xs text-muted hover:text-fg cursor-pointer">
              <Upload size={14} /> Upload a raw video from your computer
              <input type="file" accept="video/*" className="hidden" onChange={(e) => onFile(e.target.files?.[0])} />
            </label>
          </div>
        </div>
      </Card>

      {step(2, 'The style the editor follows', `${b.name}'s moodboard, their best live video ads and the team's Canva designs.`)}
      <div className="grid gap-5 lg:grid-cols-3">
        <Card>
          <CardHeader title="Moodboard" sub="Brand kit and shoot style" icon={<Palette size={16} />} />
          <div className="p-5">
            <div className="grid grid-cols-3 gap-2">
              {poster && <img src={poster} alt="" className="col-span-2 row-span-2 h-full w-full rounded-xl object-cover" />}
              <div className="flex aspect-square items-center justify-center rounded-xl" style={{ background: b.colors.bg }}><BrandLogo brand={b} size={36} /></div>
              <div className="aspect-square rounded-xl" style={{ background: b.colors.accent }} />
            </div>
            <div className="mt-4 space-y-1.5 text-[13px] text-muted">
              <div>Subtitles: bold, <span className="rounded px-1.5 py-0.5 text-[12px] font-bold" style={{ background: b.colors.accent, color: b.colors.bg }}>accent highlight</span></div>
              <div>Grade: warm, soft contrast</div>
              <div>Music: calm, no trending sounds</div>
            </div>
          </div>
        </Card>
        <Card>
          <CardHeader title="What works in their live video ads" sub="Last 30 days, all platforms" icon={<Trophy size={16} />} />
          <div className="divide-y divide-line">
            {winners.map(({ a, m, platform }) => (
              <div key={a.id} className="flex items-center gap-3 px-5 py-3">
                <ToolIcon name={platform.toLowerCase()} size={16} />
                <div className="min-w-0 flex-1"><div className="truncate font-mono text-[11px] text-muted" title={a.name}>{a.name}</div></div>
                <div className="tnum text-sm font-semibold">{m.roas.toFixed(1)}x</div>
              </div>
            ))}
            {winners.length === 0 && <div className="px-5 py-4 text-[13px] text-muted">No live video ads yet. The editor uses VIKST's best practice instead.</div>}
          </div>
          <div className="flex flex-wrap gap-1.5 border-t border-line px-5 py-4">
            {['Hook in the first 1.5s', 'Face on camera', 'Cut every ~1.8s', '18 to 25 seconds', 'Arabic subtitles', 'Offer on the end card'].map((t) => <span key={t} className="rounded-full bg-surface-2 px-2.5 py-1 text-[11px] text-muted">{t}</span>)}
          </div>
        </Card>
        <Card>
          <CardHeader title="From Canva" sub={canvaOn ? 'Designs from the team\'s Canva' : 'Connect Canva in Settings'} icon={<ToolIcon name="canva" size={16} />} />
          <div className="space-y-2 p-5">
            {[{ id: 'end', label: 'End card with logo and offer' }, { id: 'intro', label: 'Intro sting, 1 second' }, { id: 'sticker', label: 'Price sticker' }].map((d) => (
              <div key={d.id} className="flex items-center gap-3 rounded-2xl border border-line px-3 py-2.5">
                <div className="flex h-10 w-8 shrink-0 items-center justify-center rounded-md" style={{ background: b.colors.bg }}><BrandLogo brand={b} size={18} /></div>
                <div className="flex-1 text-[13px]">{d.label}</div>
                <Toggle on={canva[d.id]} onChange={(v) => setCanva({ ...canva, [d.id]: v })} />
              </div>
            ))}
            <Button size="sm" variant="ghost" className="w-full" onClick={() => toast(canvaOn ? 'Canva opened: pick designs to import' : 'Connect Canva first: Settings, My connections')}><ExternalLink size={13} /> Import more from Canva</Button>
          </div>
        </Card>
      </div>

      {step(3, 'Anything specific?', 'Optional. Tell the editor what you want, like you would brief a freelancer.')}
      <Card className="p-6">
        <textarea value={ask} onChange={(e) => setAsk(e.target.value)} rows={3} placeholder="e.g. Keep it under 20 seconds and end with the Christmas offer" className="w-full resize-none rounded-2xl border border-line bg-surface-2 px-4 py-3 text-sm outline-none focus:border-fg/40" />
        <div className="mt-3 flex flex-wrap items-center gap-2">
          {presetAsks.map((t) => <Chip key={t} active={ask === t} onClick={() => setAsk(t)}>{t}</Chip>)}
          <Button variant="primary" className="ml-auto" onClick={edit} disabled={phase === 'editing'}><Scissors size={15} /> {phase === 'done' ? 'Edit again' : 'Edit this video'}</Button>
        </div>
      </Card>

      {phase !== 'idle' && step(4, phase === 'editing' ? 'Editing…' : 'Your edited ads', 'Edited by the Video Editor agent: Claude with VIKST\'s video editing skill.')}
      {phase !== 'idle' && (
        <div className="grid items-start gap-5 lg:grid-cols-[1fr_1.4fr]">
          <Card>
            <CardHeader title="What the editor did" icon={<ToolIcon name="claude" size={16} />} right={phase === 'done' ? <Badge tone="success"><CheckCircle2 size={12} /> Done</Badge> : null} />
            <div className="p-5">
              {phase === 'editing' && <div className="mb-4"><Progress value={p} /></div>}
              <ol className="space-y-2.5">
                {steps.map((s, i) => (
                  <li key={s} className={cx('flex gap-2.5 text-[13px] transition-opacity', i < shownSteps ? 'opacity-100' : 'opacity-30')}>
                    {i < shownSteps ? <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-success" /> : <span className="mt-1 h-3 w-3 shrink-0 rounded-full border border-line-strong" />}
                    <span className={i < shownSteps ? '' : 'text-muted'}>{s}</span>
                  </li>
                ))}
              </ol>
            </div>
          </Card>
          <Card>
            <CardHeader title="Edit plan" sub={`${cur?.dur ?? ''} raw becomes ${total} seconds`} />
            <div className="p-5">
              <div className="flex h-14 overflow-hidden rounded-2xl">
                {editPlan.map((s, i) => (
                  <motion.div key={s.label} initial={{ opacity: 0 }} animate={{ opacity: phase === 'done' || p > (i + 1) * 18 ? 1 : 0.2 }} className="flex flex-col justify-center border-r-2 border-surface px-2 text-[11px] font-medium text-white" style={{ width: `${(s.len / total) * 100}%`, background: s.color }}>
                    <span className="truncate">{s.label}</span><span className="truncate opacity-75">{s.from}</span>
                  </motion.div>
                ))}
              </div>
              <div className="mt-2 flex justify-between font-mono text-[10px] text-faint"><span>0s</span><span>{total}s</span></div>
              <div className="mt-5 grid grid-cols-2 gap-3 text-[13px] sm:grid-cols-4">
                {[['Cuts', '12'], ['Subtitles', 'EN + AR'], ['Formats', '9:16, 4:5, 1:1'], ['Hooks', '6']].map(([k, v]) => <div key={k} className="rounded-2xl bg-surface-2 px-3 py-2.5"><div className="text-[11px] text-faint">{k}</div><div className="font-medium">{v}</div></div>)}
              </div>
            </div>
          </Card>
        </div>
      )}

      {phase === 'done' && (
        <Card className="mt-5">
          <CardHeader
            title="6 hook versions"
            sub="Same edit, different first 2 seconds. Approve the ones to test."
            right={<div className="flex flex-wrap gap-2"><Chip active={subLang === 'en'} onClick={() => setSubLang('en')}>EN subs</Chip><Chip active={subLang === 'ar'} onClick={() => setSubLang('ar')}><span className="font-arabic">AR</span> subs</Chip>{(['9:16', '4:5', '1:1'] as const).map((f) => <Chip key={f} active={fmt === f} onClick={() => setFmt(f)}>{f}</Chip>)}</div>}
          />
          <div className="grid grid-cols-2 gap-6 p-6 md:grid-cols-3 xl:grid-cols-6">
            {variants.map((v, i) => (
              <motion.div key={v.hook} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
                <VideoFrame brandId={brandId} line={subLang === 'ar' ? v.lineAr : v.line} ar={subLang === 'ar'} hook={v.hook} aspect={aspect} playing={i === 0} src={cur?.src || undefined} start={i / 6} poster={poster} />
                <Button size="sm" variant={approved.includes(i) ? 'primary' : 'secondary'} className="mt-2 w-full" onClick={() => setApproved((a) => (a.includes(i) ? a.filter((x) => x !== i) : [...a, i]))}>
                  {approved.includes(i) ? <><Check size={13} /> Approved</> : 'Approve'}
                </Button>
              </motion.div>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2 border-t border-line p-4">
            <Button variant="ai" disabled={!approved.length} onClick={() => { addBatch({ client: brandId, count: approved.length, kind: 'Videos', formats: [fmt], langs: ['EN', 'AR'], from: 'Video Studio', createdBy: me!.name }); toast(`${approved.length} videos sent to Launch Center`); setApproved([]) }}><Rocket size={15} /> Launch {approved.length || ''} videos</Button>
            <Button onClick={() => toast('MP4 files are ready in the export folder (demo)')}><Download size={15} /> Download MP4</Button>
            <Button variant="ghost" onClick={() => toast(canvaOn ? 'Opened in Canva for manual tweaks' : 'Connect Canva first: Settings, My connections')}><ToolIcon name="canva" size={14} /> Open in Canva</Button>
            <span className="ml-auto text-xs text-faint">Arabic subtitles are checked by a native speaker before going live.</span>
          </div>
        </Card>
      )}
    </div>
  )
}
