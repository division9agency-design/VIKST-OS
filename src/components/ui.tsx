import { useEffect, useState, type ReactNode, type ButtonHTMLAttributes } from 'react'
import { Clock, Sparkles } from 'lucide-react'

export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ')

export function Card({ children, className, glow }: { children: ReactNode; className?: string; glow?: boolean }) {
  return (
    <div className={cx('rounded-[var(--radius)] border border-line bg-surface', glow && 'ai-glow', className)}>
      {children}
    </div>
  )
}

export function CardHeader({ title, sub, right, icon }: { title: ReactNode; sub?: ReactNode; right?: ReactNode; icon?: ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4">
      <div className="flex items-start gap-3">
        {icon && <div className="mt-0.5 text-muted">{icon}</div>}
        <div>
          <div className="text-sm font-semibold">{title}</div>
          {sub && <div className="mt-0.5 text-xs text-muted">{sub}</div>}
        </div>
      </div>
      {right}
    </div>
  )
}

type BtnProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'ghost' | 'ai' | 'danger'; size?: 'sm' | 'md' }
export function Button({ variant = 'secondary', size = 'md', className, children, ...rest }: BtnProps) {
  const v = {
    primary: 'bg-accent text-accent-fg hover:brightness-110',
    secondary: 'bg-surface-2 text-fg border border-line hover:border-line-strong hover:bg-surface-3',
    ghost: 'text-muted hover:text-fg hover:bg-surface-2',
    ai: 'ai-gradient text-white hover:brightness-110 shadow-[0_0_24px_var(--glow)]',
    danger: 'bg-danger/15 text-danger border border-danger/30 hover:bg-danger/25',
  }[variant]
  const s = size === 'sm' ? 'h-8 px-3 text-xs' : 'h-10 px-4 text-sm'
  return (
    <button
      className={cx('inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none cursor-pointer', v, s, className)}
      {...rest}
    >
      {children}
    </button>
  )
}

export function Badge({ children, tone = 'neutral', className }: { children: ReactNode; tone?: 'neutral' | 'accent' | 'success' | 'warning' | 'danger'; className?: string }) {
  const t = {
    neutral: 'bg-surface-3 text-muted',
    accent: 'bg-accent/15 text-accent',
    success: 'bg-success/15 text-success',
    warning: 'bg-warning/15 text-warning',
    danger: 'bg-danger/15 text-danger',
  }[tone]
  return <span className={cx('inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-medium whitespace-nowrap', t, className)}>{children}</span>
}

export function LiveDot({ tone = 'success' }: { tone?: 'success' | 'warning' | 'muted' }) {
  const c = tone === 'success' ? 'bg-success pulse-dot' : tone === 'warning' ? 'bg-warning' : 'bg-faint'
  return <span className={cx('inline-block h-2 w-2 rounded-full', c)} />
}

export function Progress({ value, className, tone = 'accent' }: { value: number; className?: string; tone?: 'accent' | 'success' | 'warning' | 'danger' }) {
  const t = { accent: 'ai-gradient', success: 'bg-success', warning: 'bg-warning', danger: 'bg-danger' }[tone]
  return (
    <div className={cx('h-1.5 w-full overflow-hidden rounded-full bg-surface-3', className)}>
      <div className={cx('h-full rounded-full transition-all duration-500', t)} style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
    </div>
  )
}

export function Stat({ label, value, delta, hint, icon }: { label: string; value: ReactNode; delta?: string; hint?: string; icon?: ReactNode }) {
  const up = delta?.startsWith('+')
  return (
    <Card className="p-5">
      <div className="flex items-center justify-between text-xs text-muted">
        <span>{label}</span>
        {icon}
      </div>
      <div className="mt-3 text-2xl font-semibold tracking-tight">{value}</div>
      <div className="mt-1.5 flex items-center gap-2 text-xs">
        {delta && <span className={up ? 'text-success' : 'text-danger'}>{delta}</span>}
        {hint && <span className="text-faint">{hint}</span>}
      </div>
    </Card>
  )
}

export function PageHeader({ title, sub, right, eyebrow }: { title: string; sub?: string; right?: ReactNode; eyebrow?: string }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        {eyebrow && <div className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-accent"><Sparkles size={12} />{eyebrow}</div>}
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        {sub && <p className="mt-1 max-w-2xl text-sm text-muted">{sub}</p>}
      </div>
      {right && <div className="flex items-center gap-2">{right}</div>}
    </div>
  )
}

export function TimeSaved({ manual, ai }: { manual: string; ai: string }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-lg border border-success/30 bg-success/10 px-3 py-1.5 text-xs text-success">
      <Clock size={13} />
      <span>
        Manual ≈ <b>{manual}</b> · With AI <b>{ai}</b>
      </span>
      <span className="text-success/60">(example)</span>
    </div>
  )
}

export function Tabs<T extends string>({ tabs, value, onChange }: { tabs: { id: T; label: ReactNode }[]; value: T; onChange: (v: T) => void }) {
  return (
    <div className="inline-flex rounded-lg border border-line bg-surface-2 p-1">
      {tabs.map((t) => (
        <button
          key={t.id}
          onClick={() => onChange(t.id)}
          className={cx('rounded-md px-3 py-1.5 text-xs font-medium transition cursor-pointer', value === t.id ? 'bg-surface text-fg shadow-sm' : 'text-muted hover:text-fg')}
        >
          {t.label}
        </button>
      ))}
    </div>
  )
}

export function Toggle({ on, onChange, label }: { on: boolean; onChange: (v: boolean) => void; label?: ReactNode }) {
  return (
    <button onClick={() => onChange(!on)} className="inline-flex items-center gap-2 text-sm cursor-pointer">
      <span className={cx('relative h-5 w-9 rounded-full transition', on ? 'bg-accent' : 'bg-surface-3 border border-line')}>
        <span className={cx('absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-all', on ? 'left-[18px]' : 'left-0.5')} />
      </span>
      {label && <span className="text-muted">{label}</span>}
    </button>
  )
}

export function Chip({ active, children, onClick }: { active?: boolean; children: ReactNode; onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      className={cx('rounded-lg border px-3 py-1.5 text-xs font-medium transition cursor-pointer', active ? 'border-accent bg-accent/10 text-accent' : 'border-line bg-surface-2 text-muted hover:text-fg hover:border-line-strong')}
    >
      {children}
    </button>
  )
}

export function Avatar({ name, size = 28 }: { name: string; size?: number }) {
  const initials = name.split(' ').map((p) => p[0]).join('').slice(0, 2)
  const hue = [...name].reduce((s, c) => s + c.charCodeAt(0), 0) % 360
  return (
    <div
      className="flex shrink-0 items-center justify-center rounded-full text-[10px] font-semibold text-white"
      style={{ width: size, height: size, background: `linear-gradient(135deg, hsl(${hue} 60% 45%), hsl(${(hue + 40) % 360} 60% 35%))` }}
    >
      {initials}
    </div>
  )
}

export function BrandMark({ brand, size = 32 }: { brand: { initials: string; colors: { bg: string; fg: string; accent: string } }; size?: number }) {
  return (
    <div
      className="flex shrink-0 items-center justify-center rounded-lg text-[11px] font-bold tracking-wide"
      style={{ width: size, height: size, background: brand.colors.bg, color: brand.colors.accent, border: `1px solid ${brand.colors.accent}40` }}
    >
      {brand.initials}
    </div>
  )
}

export function useTypewriter(text: string, speed = 12, start = true) {
  const [out, setOut] = useState('')
  useEffect(() => {
    if (!start) { setOut(''); return }
    setOut('')
    let i = 0
    const id = setInterval(() => {
      i += 2
      setOut(text.slice(0, i))
      if (i >= text.length) clearInterval(id)
    }, speed)
    return () => clearInterval(id)
  }, [text, speed, start])
  return out
}

export function Empty({ icon, title, sub }: { icon: ReactNode; title: string; sub?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 py-16 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-line bg-surface-2 text-muted">{icon}</div>
      <div className="text-sm font-medium">{title}</div>
      {sub && <div className="max-w-sm text-xs text-muted">{sub}</div>}
    </div>
  )
}

export function Sparkline({ data, color = 'var(--accent)', w = 90, h = 28 }: { data: number[]; color?: string; w?: number; h?: number }) {
  const max = Math.max(...data), min = Math.min(...data)
  const pts = data.map((d, i) => `${(i / (data.length - 1)) * w},${h - ((d - min) / (max - min || 1)) * (h - 4) - 2}`).join(' ')
  return (
    <svg width={w} height={h} className="overflow-visible">
      <polyline points={pts} fill="none" stroke={color} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
