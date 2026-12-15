import { useEffect, useState, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { FileText, Lightbulb, Radar, Send, Image, Film, Timer } from 'lucide-react'
import { angles, brandById, competitorAds } from '../data/mock'
import { useApp } from '../components/AppState'
import { Badge, BrandMark, Button, Card, PageHeader, Progress, cx } from '../components/ui'

function buildBrief(angle: string, product: string) {
  return {
    left: [
      { h: 'Objective', t: 'Drive first purchases from cold audiences in the UAE at a CPA under the account target.' },
      { h: 'Audience', t: 'Women and men 24 to 40 in Dubai and Abu Dhabi, mobile-first, browsing in English and Arabic.' },
      { h: 'Key message', t: `"${angle}". Prove the claim in the first 3 seconds, then show ${product} in use.` },
    ],
    hooks: ['Open on the problem in the customer\'s own words', 'Show the proof moment (time stamp, before and after)', 'Price or offer on screen within 2 seconds'],
    deliver: [['24 statics', '1:1, 4:5, 9:16 in EN + AR', 'Creative Engine'], ['3 UGC videos', '6 hook versions each', 'Video Studio'], ['2 creators', '45 to 60s raw footage each', 'Creators']],
    shots: ['Close-up of the product, natural light', 'Creator talking to camera, outdoor UAE setting', 'Proof moment with the phone clock visible'],
  }
}

export default function Strategy() {
  const { brandId, toast, addHours, updateClient, setBrief } = useApp()
  const brand = brandById(brandId)
  const navigate = useNavigate()
  const list = angles[brandId] ?? [{ title: 'Problem and solution', reason: 'A safe first angle while Competitor Radar collects data for this new client.', score: 70 }, { title: 'Founder story', reason: 'Builds trust for a new brand in the UAE.', score: 65 }]
  const [found, setFound] = useState<typeof competitorAds>([])
  const [selected, setSelected] = useState<number | null>(null)
  const [scanning, setScanning] = useState(false)
  const [scanP, setScanP] = useState(100)
  const brief = selected === null ? null : buildBrief(list[selected].title, brand.products[0].name)

  useEffect(() => setSelected(null), [brandId])

  const scan = () => {
    setScanning(true); setScanP(0)
    let x = 0
    const id = setInterval(() => { x += 8; setScanP(x); if (x >= 100) { clearInterval(id); setScanning(false); setFound((f) => [{ id: 'n' + Date.now(), brand: `New in ${brand.category.toLowerCase()}`, angle: 'Seasonal offer', format: 'Static 4:5', days: 1, hook: `"Gift-ready across the UAE this week"`, category: brandId }, { id: 'm' + Date.now(), brand: `New in ${brand.category.toLowerCase()}`, angle: 'Creator review', format: 'UGC 9:16', days: 2, hook: `"I did not expect this from a local brand"`, category: brandId }, ...f]); toast('Radar found 2 new competitor ads') } }, 120)
  }

  const sendBrief = () => {
    if (selected === null) return
    const angle = list[selected].title
    const fresh = [{ en: angle, ar: '' }, { en: `${angle}. Try ${brand.products[0].name}`, ar: '' }].filter((h) => !brand.headlines.some((x) => x.en === h.en))
    const headlines = [...fresh, ...brand.headlines]
    updateClient(brand.id, { headlines })
    setBrief({ client: brand.id, angle, headlines: headlines.slice(0, 2) })
    toast(`Brief "${angle}" sent`)
  }
  const comps = [...found, ...competitorAds.filter((c) => c.category === brandId), ...competitorAds.filter((c) => c.category !== brandId)].slice(0, 6)

  const step = (n: number, title: string, sub: string, right?: ReactNode) => (
    <div className="mb-5 mt-14 flex items-end gap-4 first:mt-0">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-fg">{n}</div>
      <div className="flex-1"><h2 className="text-lg font-semibold tracking-tight">{title}</h2><p className="mt-0.5 text-sm text-muted">{sub}</p></div>
      {right}
    </div>
  )
  const best = list.reduce((m, a, i) => (a.score > list[m].score ? i : m), 0)

  return (
    <div>
      <PageHeader
        title="Strategy & Briefs"
        sub="Three steps: pick the angle, check the brief, send it to production. Competitor ads at the bottom show what is working in the market."
        right={<div className="flex items-center gap-2.5 rounded-full border border-line bg-surface py-1 pl-1 pr-4 text-[13px] font-medium"><BrandMark brand={brand} size={28} round />{brand.name}</div>}
      />

      {step(1, 'Pick an angle', `Ideas for ${brand.name}, ranked by expected impact.`)}
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {list.map((a, i) => (
          <button key={a.title} onClick={() => { setSelected(i); addHours(3) }} className={cx('lift flex flex-col rounded-[var(--radius)] border bg-surface p-6 text-left cursor-pointer', selected === i ? 'border-accent ring-1 ring-accent' : 'border-line hover:border-line-strong')}>
            <div className="flex items-center gap-2">
              <Lightbulb size={16} className="text-muted" />
              {i === best && <Badge tone="success">Best bet</Badge>}
              <span className="tnum ml-auto text-2xl font-semibold tracking-tight">{a.score}</span>
            </div>
            <div className="mt-4 text-base font-semibold">{a.title}</div>
            <div className="mt-1.5 flex-1 text-[13px] leading-relaxed text-muted">{a.reason}</div>
            <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-surface-3"><div className="h-full rounded-full bg-accent" style={{ width: `${a.score}%` }} /></div>
            <div className="mt-4 text-[13px] font-medium text-accent">{selected === i ? 'Brief ready below' : 'Write brief'}</div>
          </button>
        ))}
      </div>

      {step(2, 'The brief', selected === null ? 'Pick an angle above and the Brief Writer agent writes it in under a minute.' : 'Written by the Brief Writer agent. Edit anything before you send it.', selected !== null && <Badge tone="success"><Timer size={11} /> Written in 41 sec</Badge>)}
      {!brief ? (
        <Card className="flex items-center gap-4 px-6 py-5 text-sm text-muted"><FileText size={18} className="text-faint" /> No angle picked yet.</Card>
      ) : (
        <Card className="appear">
          <div className="border-b border-line px-8 py-6">
            <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-faint">Creative brief · {brand.name}</div>
            <div className="mt-1.5 text-2xl font-semibold tracking-tight">{list[selected!].title}</div>
          </div>
          <div className="grid gap-10 px-8 py-7 lg:grid-cols-2">
            <div className="space-y-6">
              {brief.left.map((x) => <div key={x.h}><div className="text-[12px] font-medium text-faint">{x.h}</div><div className="mt-1 text-[14px] leading-relaxed">{x.t}</div></div>)}
              <div>
                <div className="text-[12px] font-medium text-faint">Hook ideas</div>
                <ol className="mt-2 space-y-2">{brief.hooks.map((h, i) => <li key={h} className="flex gap-3 text-[14px]"><span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-surface-2 text-[12px] font-semibold">{i + 1}</span>{h}</li>)}</ol>
              </div>
            </div>
            <div className="space-y-6">
              <div>
                <div className="text-[12px] font-medium text-faint">Deliverables</div>
                <div className="mt-2 divide-y divide-line rounded-2xl border border-line">
                  {brief.deliver.map(([a, b, c]) => <div key={a} className="flex items-center gap-3 px-4 py-3 text-[14px]"><span className="font-medium">{a}</span><span className="text-muted">{b}</span><span className="ml-auto rounded-full bg-surface-2 px-2.5 py-0.5 text-[11px] text-muted">{c}</span></div>)}
                </div>
              </div>
              <div>
                <div className="text-[12px] font-medium text-faint">Shotlist for UGC</div>
                <ul className="mt-2 space-y-1.5">{brief.shots.map((x) => <li key={x} className="flex gap-2 text-[14px]"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />{x}</li>)}</ul>
              </div>
              <div className="flex gap-6 text-[13px] text-muted"><span>Deadline: <b className="font-medium text-fg">5 working days</b></span><span>Owner: <b className="font-medium text-fg">Creative team</b></span></div>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 border-t border-line px-8 py-5">
            <Button variant="primary" onClick={() => { sendBrief(); navigate('/creative') }}><Image size={15} /> Send to Creative Engine</Button>
            <Button onClick={() => { sendBrief(); navigate('/video') }}><Film size={15} /> Send to Video Studio</Button>
            <Button variant="ghost" onClick={() => toast('Brief + shotlist sent to 2 creators via WhatsApp')}><Send size={15} /> Send to creators</Button>
          </div>
        </Card>
      )}

      {step(3, 'What competitors run', 'Ads that run for a long time are usually working. Those angles are worth testing.', <Button size="sm" onClick={scan} disabled={scanning}><Radar size={13} /> {scanning ? 'Scanning…' : 'Scan now'}</Button>)}
      <Card>
        {scanning && <div className="px-6 pt-4"><Progress value={scanP} /></div>}
        <div className="hidden grid-cols-[1fr_160px_110px_80px] gap-4 border-b border-line px-6 py-3 text-[11px] font-medium text-faint md:grid"><span>Hook</span><span>Angle</span><span>Format</span><span className="text-right">Running</span></div>
        <div className="divide-y divide-line">
          {comps.map((c) => (
            <div key={c.id} className="grid grid-cols-[1fr_auto] items-center gap-4 px-6 py-4 md:grid-cols-[1fr_160px_110px_80px]">
              <div className="min-w-0">
                <div className="text-[13.5px] font-medium">{c.hook}</div>
                <div className="mt-0.5 text-[12px] text-faint">{c.brand}</div>
              </div>
              <div className="hidden text-[13px] text-muted md:block">{c.angle}</div>
              <div className="hidden text-[12px] text-faint md:block">{c.format}</div>
              <div className={cx('text-right text-[13px] tnum', c.days > 30 ? 'font-medium text-success' : 'text-muted')}>{c.days} days</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
