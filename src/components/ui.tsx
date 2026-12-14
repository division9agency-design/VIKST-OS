import { type ReactNode, type ButtonHTMLAttributes } from 'react'
import { Clock } from 'lucide-react'

export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ')

const tidy = (s: string) => (/\.\s/.test(s) ? s : s.replace(/\.$/, ''))

export function Card({ children, className, glow }: { children: ReactNode; className?: string; glow?: boolean }) {
  return (
    <div className={cx('rounded-[var(--radius)] border border-line bg-surface', glow && 'ai-glow', className)}>
      {children}
    </div>
  )
}

export function CardHeader({ title, sub, right, icon }: { title: ReactNode; sub?: ReactNode; right?: ReactNode; icon?: ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-line px-6 py-5">
      <div className="flex items-start gap-3">
        {icon && <div className="mt-0.5 text-muted">{icon}</div>}
        <div>
          <div className="text-sm font-medium">{title}</div>
          {sub && <div className="mt-0.5 text-xs text-muted">{typeof sub === 'string' ? tidy(sub) : sub}</div>}
        </div>
      </div>
      {right}
    </div>
  )
}

type BtnProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'ghost' | 'ai' | 'danger'; size?: 'sm' | 'md' }
export function Button({ variant = 'secondary', size = 'md', className, children, ...rest }: BtnProps) {
  const v = {
    primary: 'bg-primary text-primary-fg hover:opacity-90',
    secondary: 'bg-surface-2 text-fg border border-line hover:border-line-strong hover:bg-surface-3',
    ghost: 'text-muted hover:text-fg hover:bg-surface-2',
    ai: 'bg-primary text-primary-fg hover:opacity-90',
    danger: 'bg-danger/15 text-danger border border-danger/30 hover:bg-danger/25',
  }[variant]
  const s = size === 'sm' ? 'h-8 px-3 text-xs' : 'h-10 px-4 text-sm'
  return (
    <button
      className={cx('inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-[background-color,border-color,color,opacity,transform] duration-150 ease-out active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none cursor-pointer', v, s, className)}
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
  const c = tone === 'success' ? 'bg-success' : tone === 'warning' ? 'bg-warning' : 'bg-faint'
  return <span className={cx('inline-block h-2 w-2 rounded-full', c)} />
}

export function Progress({ value, className, tone = 'accent' }: { value: number; className?: string; tone?: 'accent' | 'success' | 'warning' | 'danger' }) {
  const t = { accent: 'bg-accent', success: 'bg-success', warning: 'bg-warning', danger: 'bg-danger' }[tone]
  return (
    <div className={cx('h-1.5 w-full overflow-hidden rounded-full bg-surface-3', className)}>
      <div className={cx('h-full rounded-full', t)} style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
    </div>
  )
}

export function Stat({ label, value, delta, hint, icon, goodWhenDown, vs = 'vs last month' }: { label: string; value: ReactNode; delta?: string; hint?: string; icon?: ReactNode; goodWhenDown?: boolean; vs?: string }) {
  const isDown = !!delta?.startsWith('-')
  const up = goodWhenDown ?? /time|turnaround|revision|response|brief → live|reaction|escalat/i.test(label) ? isDown : !isDown
  return (
    <Card className="p-5">
      <div className="flex items-center justify-between text-xs text-muted">
        <span>{label}</span>
        {icon}
      </div>
      <div className="tnum mt-3 text-2xl font-medium tracking-tight">{value}</div>
      <div className="mt-1.5 text-xs">
        {delta && <div className={up ? 'text-success' : 'text-danger'}>{delta} <span className="text-faint">{vs}</span></div>}
        {hint && <div className="mt-0.5 text-faint">{hint}</div>}
      </div>
    </Card>
  )
}

export function PageHeader({ title, sub, right }: { title: string; sub?: string; right?: ReactNode; eyebrow?: string }) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
      <div>
        <h1 className="text-[26px] font-medium tracking-tight">{title}</h1>
        {sub && <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-muted">{tidy(sub)}</p>}
      </div>
      {right && <div className="flex items-center gap-2">{right}</div>}
    </div>
  )
}

export function TimeSaved({ manual, ai }: { manual: string; ai: string }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-3 py-1.5 text-xs text-muted">
      <Clock size={13} />
      <span>
        Manual ≈ <b className="text-fg">{manual}</b> · Now <b className="text-success">{ai}</b>
      </span>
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
        <span className={cx('absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-[left] duration-150', on ? 'left-[18px]' : 'left-0.5')} />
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

// Demo team photos (fictional people, AI-generated) live in /public/team.
const photos = new Set(['viktor', 'sara', 'yusuf', 'mia', 'karim', 'noor', 'omar', 'lina', 'aisha', 'hamza', 'elena', 'rami', 'dina'])

export function Avatar({ name, size = 28 }: { name: string; size?: number }) {
  const first = name.split(' ')[0].toLowerCase()
  if (photos.has(first)) return <img src={`/team/${first}.webp`} alt={name} width={size} height={size} className="shrink-0 rounded-full bg-surface-3 object-cover" style={{ width: size, height: size }} />
  const initials = name.split(' ').map((p) => p[0]).join('').slice(0, 2)
  return (
    <div className="flex shrink-0 items-center justify-center rounded-full bg-surface-3 text-[10px] font-medium text-muted" style={{ width: size, height: size }}>
      {initials}
    </div>
  )
}

export function BrandMark({ brand, size = 32 }: { brand: { initials: string; colors: { bg: string; fg: string; accent: string } }; size?: number }) {
  return (
    <div
      className="flex shrink-0 items-center justify-center rounded-lg text-[11px] font-semibold"
      style={{ width: size, height: size, background: brand.colors.bg, color: brand.colors.accent, border: `1px solid ${brand.colors.accent}40` }}
    >
      {brand.initials}
    </div>
  )
}

// Text appears at once (no typing effect); the container fades in via the .appear class.
export function useTypewriter(text: string, _speed = 12, start = true) {
  return start ? text : ''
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

export function Modal({ open, onClose, title, children, footer, width = 480 }: { open: boolean; onClose: () => void; title: ReactNode; children: ReactNode; footer?: ReactNode; width?: number }) {
  if (!open) return null
  return (
    <div className="fade-in fixed inset-0 z-[80] flex items-center justify-center bg-black/50 p-4" onClick={onClose}>
      <div className="pop-in w-full overflow-hidden rounded-xl border border-line-strong bg-surface shadow-2xl" style={{ maxWidth: width }} onClick={(e) => e.stopPropagation()}>
        <div className="border-b border-line px-5 py-4 text-sm font-medium">{title}</div>
        <div className="max-h-[70vh] overflow-y-auto p-5">{children}</div>
        {footer && <div className="flex justify-end gap-2 border-t border-line px-5 py-3">{footer}</div>}
      </div>
    </div>
  )
}

export function Field({ label, children, hint }: { label: string; children: ReactNode; hint?: string }) {
  return (
    <label className="mb-4 block">
      <div className="mb-1 text-xs text-muted">{label}</div>
      {children}
      {hint && <div className="mt-1 text-[11px] text-faint">{hint}</div>}
    </label>
  )
}

export const inputCls = 'h-9 w-full rounded-md border border-line bg-surface-2 px-3 text-sm outline-none focus:border-fg/40'
