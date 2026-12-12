import type { Brand } from '../data/mock'

export type Format = '1:1' | '4:5' | '9:16'

export function ProductShape({ shape, color, accent }: { shape: Brand['products'][number]['shape']; color: string; accent: string }) {
  const common = { fill: color, stroke: accent, strokeWidth: 1.5 }
  switch (shape) {
    case 'bottle':
      return (
        <svg viewBox="0 0 100 140" className="h-full w-full drop-shadow-xl">
          <rect x="40" y="6" width="20" height="18" rx="3" fill={accent} />
          <rect x="44" y="24" width="12" height="10" fill={accent} opacity="0.7" />
          <rect x="18" y="34" width="64" height="100" rx="12" {...common} />
          <rect x="30" y="66" width="40" height="30" rx="3" fill={accent} opacity="0.25" />
          <rect x="24" y="40" width="8" height="80" rx="4" fill="white" opacity="0.18" />
        </svg>
      )
    case 'jar':
      return (
        <svg viewBox="0 0 120 100" className="h-full w-full drop-shadow-xl">
          <rect x="18" y="16" width="84" height="20" rx="6" fill={accent} />
          <rect x="12" y="34" width="96" height="58" rx="14" {...common} />
          <rect x="34" y="52" width="52" height="20" rx="3" fill={accent} opacity="0.3" />
        </svg>
      )
    case 'tube':
      return (
        <svg viewBox="0 0 80 150" className="h-full w-full drop-shadow-xl">
          <path d="M14 10 h52 l-6 112 h-40 z" {...common} />
          <rect x="28" y="122" width="24" height="22" rx="3" fill={accent} />
          <rect x="24" y="46" width="32" height="40" rx="3" fill={accent} opacity="0.3" />
        </svg>
      )
    case 'shoe':
      return (
        <svg viewBox="0 0 160 90" className="h-full w-full drop-shadow-xl">
          <path d="M10 62 C10 40 30 30 52 30 L72 18 C84 34 104 42 130 46 C148 49 154 58 152 68 L12 72 Z" {...common} />
          <rect x="10" y="68" width="144" height="12" rx="6" fill={accent} />
          <path d="M60 34 l10 14 M72 28 l10 14 M84 30 l8 12" stroke={accent} strokeWidth="3" strokeLinecap="round" />
        </svg>
      )
    case 'cup':
      return (
        <svg viewBox="0 0 120 110" className="h-full w-full drop-shadow-xl">
          <path d="M18 24 h70 l-8 70 h-54 z" {...common} />
          <path d="M88 38 c20 0 20 30 -4 30" fill="none" stroke={accent} strokeWidth="6" />
          <rect x="10" y="96" width="90" height="8" rx="4" fill={accent} opacity="0.6" />
        </svg>
      )
    default:
      return (
        <svg viewBox="0 0 110 130" className="h-full w-full drop-shadow-xl">
          <path d="M20 30 h70 l8 94 h-86 z" {...common} />
          <path d="M38 30 c0 -24 34 -24 34 0" fill="none" stroke={accent} strokeWidth="4" />
          <rect x="34" y="62" width="42" height="26" rx="3" fill={accent} opacity="0.3" />
        </svg>
      )
  }
}

const layouts = ['hero', 'split', 'badge', 'minimal'] as const

export function CreativeTile({
  brand, productIdx = 0, headlineIdx = 0, format = '4:5', lang = 'en', variant = 0, showPrice = true, className = '',
}: {
  brand: Brand; productIdx?: number; headlineIdx?: number; format?: Format; lang?: 'en' | 'ar'; variant?: number; showPrice?: boolean; className?: string
}) {
  const p = brand.products[productIdx % brand.products.length]
  const h = brand.headlines[headlineIdx % brand.headlines.length]
  const layout = layouts[variant % layouts.length]
  const ar = lang === 'ar'
  const aspect = format === '1:1' ? '1 / 1' : format === '4:5' ? '4 / 5' : '9 / 16'
  const invert = variant % 3 === 2
  const bg = invert ? brand.colors.fg : brand.colors.bg
  const fg = invert ? brand.colors.bg : brand.colors.fg
  const acc = brand.colors.accent
  const cta = ar ? 'تسوق الآن' : 'Shop now'
  return (
    <div
      dir={ar ? 'rtl' : 'ltr'}
      className={`relative overflow-hidden rounded-lg ${className}`}
      style={{ aspectRatio: aspect, background: bg, color: fg, containerType: 'inline-size' }}
    >
      <div className="absolute inset-0" style={{ background: `radial-gradient(120% 80% at ${layout === 'split' ? '80%' : '50%'} 70%, ${acc}55, transparent 60%)` }} />
      <div className="absolute inset-0 flex flex-col p-[7cqw]">
        <div className="flex items-center justify-between text-[4.2cqw] font-bold tracking-[0.2em]" style={{ color: acc }}>
          <span>{brand.name.toUpperCase()}</span>
          {layout === 'badge' && <span className="rounded-full px-[3cqw] py-[1cqw] text-[3.4cqw] tracking-normal" style={{ background: acc, color: bg }}>{ar ? 'جديد' : 'NEW'}</span>}
        </div>
        <div className={`mt-[4cqw] font-semibold leading-[1.05] ${ar ? 'font-arabic' : ''}`} style={{ fontSize: layout === 'minimal' ? '7cqw' : '9cqw', maxWidth: layout === 'split' ? '60%' : '95%' }}>
          {ar ? h.ar : h.en}
        </div>
        <div className={`relative flex-1 ${layout === 'split' ? 'ms-[35%]' : ''}`}>
          <div className="absolute inset-x-[12%] inset-y-[8%]">
            <ProductShape shape={p.shape} color={invert ? brand.colors.bg : brand.colors.fg + 'dd'} accent={acc} />
          </div>
        </div>
        <div className="flex items-end justify-between gap-2">
          <div className="text-[3.6cqw] opacity-80">
            <div>{p.name}</div>
            {showPrice && <div className="font-semibold" style={{ color: acc }}>AED {p.price}</div>}
          </div>
          <div className={`rounded-full px-[4cqw] py-[2cqw] text-[3.6cqw] font-semibold ${ar ? 'font-arabic' : ''}`} style={{ background: acc, color: bg }}>{cta}</div>
        </div>
      </div>
    </div>
  )
}
