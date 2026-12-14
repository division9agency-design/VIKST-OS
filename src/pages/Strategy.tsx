import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FileText, Lightbulb, Radar, Send, Image, Film, Timer } from 'lucide-react'
import { angles, brandById, competitorAds } from '../data/mock'
import { useApp } from '../components/AppState'
import { Badge, Button, Card, CardHeader, PageHeader, Progress, cx, useTypewriter } from '../components/ui'

function buildBrief(brandName: string, angle: string, category: string) {
  return `CREATIVE BRIEF: ${angle.toUpperCase()}
Client: ${brandName} (${category})

Objective
Drive first purchases from cold audiences in the UAE at a CPA under the account target.

Audience
Women and men 24–40 in Dubai and Abu Dhabi, mobile-first, browsing in English and Arabic.

Key message
"${angle}": prove the claim in the first 3 seconds, then show the product in use.

Hook ideas
1. Open on the problem in the customer's own words
2. Show the proof moment (time stamp, before/after)
3. Price or offer on screen within 2 seconds

Deliverables
• 24 statics (1:1, 4:5, 9:16) in EN + AR → Creative Engine
• 3 UGC videos, 6 hook variants each → Video Studio
• 2 creators, 45–60s raw footage each

Shotlist (UGC)
• Close-up of product, natural light
• Creator talking to camera, outdoor UAE setting
• Proof moment with phone clock visible

Deadline: 5 working days · Owner: Creative team`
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
  const brief = selected === null ? '' : buildBrief(brand.name, list[selected].title, brand.category)
  const typed = useTypewriter(brief, 8, selected !== null)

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

  return (
    <div>
      <PageHeader
        title="Strategy & Briefs"
        sub="Competitor Radar watches the ad libraries 24/7. The Angle Bank turns that into ideas for each client, and the Brief Writer turns an idea into a full brief in seconds."
      />

      <div className="grid gap-6 xl:grid-cols-[1fr_1.2fr]">
        <div className="space-y-6">
          <Card>
            <CardHeader title="Competitor Radar" sub="Long-running ads = proven angles" icon={<Radar size={16} />} right={<Button size="sm" onClick={scan} disabled={scanning}><Radar size={13} /> {scanning ? 'Scanning…' : 'Scan now'}</Button>} />
            {scanning && <div className="px-5 pt-3"><Progress value={scanP} /></div>}
            <div className="divide-y divide-line">
              {comps.map((c) => (
                <div key={c.id} className="flex items-start gap-3 px-5 py-3">
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-surface-3 text-[10px] text-muted">{c.format.split(' ')[0]}</div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[13px] font-medium">{c.hook}</div>
                    <div className="mt-1 flex flex-wrap gap-1.5"><Badge>{c.brand}</Badge><Badge tone="accent">{c.angle}</Badge><Badge>{c.format}</Badge></div>
                  </div>
                  <div className="text-right text-xs"><div className={cx('font-medium', c.days > 30 ? 'text-success' : 'text-muted')}>{c.days} days</div><div className="text-faint">active</div></div>
                </div>
              ))}
            </div>
          </Card>

          <Card glow>
            <CardHeader title={`Angle Bank · ${brand.name}`} sub="AI-ranked ideas with the reasoning behind them" icon={<Lightbulb size={16} />} />
            <div className="space-y-2 p-3">
              {list.map((a, i) => (
                <button key={a.title} onClick={() => { setSelected(i); addHours(3) }} className={cx('w-full rounded-xl border p-3.5 text-left transition cursor-pointer', selected === i ? 'border-accent bg-accent/5' : 'border-line hover:border-line-strong bg-surface-2')}>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">{a.title}</span>
                    <span className="ml-auto text-xs text-faint">score</span>
                    <span className="text-sm font-medium text-accent">{a.score}</span>
                  </div>
                  <div className="mt-1 text-xs text-muted">{a.reason}</div>
                  <div className="mt-2 text-[11px] text-accent">{selected === i ? 'Brief generated →' : 'Click to write brief →'}</div>
                </button>
              ))}
            </div>
          </Card>
        </div>

        <Card className="flex flex-col">
          <CardHeader title="Brief Builder" sub={selected === null ? 'Pick an angle to start' : 'Written by Brief Writer agent, edit anything'} icon={<FileText size={16} />} right={selected !== null && <Badge tone="success"><Timer size={11} /> 41 sec</Badge>} />
          {selected === null ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-3 p-10 text-center text-muted">
              <FileText className="text-faint" />
              <div className="text-sm">Choose an angle on the left.<br />The agent writes a full brief: goal, audience, hooks, deliverables and shotlist.</div>
            </div>
          ) : (
            <>
              <pre className="flex-1 whitespace-pre-wrap p-5 font-sans text-[13px] leading-relaxed text-fg">{typed}<span className="text-faint">▍</span></pre>
              <div className="flex flex-wrap gap-2 border-t border-line p-4">
                <Button variant="primary" onClick={() => { sendBrief(); navigate('/creative') }}><Image size={15} /> Send to Creative Engine</Button>
                <Button onClick={() => { sendBrief(); navigate('/video') }}><Film size={15} /> Send to Video Studio</Button>
                <Button variant="ghost" onClick={() => toast('Brief + shotlist sent to 2 creators via WhatsApp')}><Send size={15} /> Send to creators</Button>
              </div>
            </>
          )}
        </Card>
      </div>
    </div>
  )
}
