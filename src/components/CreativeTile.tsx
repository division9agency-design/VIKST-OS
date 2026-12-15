import { useId, type ReactNode } from 'react'
import type { Brand } from '../data/mock'

export type Format = '1:1' | '4:5' | '9:16'

export function ProductShape({ shape, color, accent, photo }: { shape: Brand['products'][number]['shape']; color: string; accent: string; photo?: string }) {
  const uid = useId().replace(/:/g, '')
  if (photo) return <img src={photo} alt="" className="h-full w-full object-contain drop-shadow-[0_12px_18px_rgba(0,0,0,0.35)]" draggable={false} />
  const g = `g${uid}`, sh = `s${uid}`
  const common = { fill: `url(#${g})`, stroke: accent, strokeWidth: 1.2 }
  // Soft studio light: a vertical sheen over the base colour, plus a floor shadow.
  const defs = (
    <defs>
      <linearGradient id={g} x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stopColor={color} stopOpacity="0.78" />
        <stop offset="0.35" stopColor={color} />
        <stop offset="0.7" stopColor={color} stopOpacity="0.92" />
        <stop offset="1" stopColor={color} stopOpacity="0.7" />
      </linearGradient>
      <radialGradient id={sh}><stop offset="0" stopColor="#000" stopOpacity="0.35" /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient>
    </defs>
  )
  const shine = (x: number, y: number, h: number) => <rect x={x} y={y} width="5" height={h} rx="2.5" fill="#fff" opacity="0.28" />
  switch (shape) {
    case 'bottle':
      return (
        <svg viewBox="0 0 100 150" className="h-full w-full">
          {defs}<ellipse cx="50" cy="142" rx="38" ry="5" fill={`url(#${sh})`} />
          <rect x="38" y="4" width="24" height="20" rx="4" fill={accent} />
          <rect x="43" y="24" width="14" height="10" fill={accent} opacity="0.75" />
          <rect x="16" y="34" width="68" height="104" rx="14" {...common} />
          <rect x="28" y="70" width="44" height="30" rx="3" fill={accent} opacity="0.22" />
          {shine(24, 42, 84)}
        </svg>
      )
    case 'jar':
      return (
        <svg viewBox="0 0 120 110" className="h-full w-full">
          {defs}<ellipse cx="60" cy="102" rx="50" ry="5" fill={`url(#${sh})`} />
          <rect x="16" y="14" width="88" height="22" rx="6" fill={accent} />
          <rect x="10" y="34" width="100" height="62" rx="14" {...common} />
          <rect x="32" y="52" width="56" height="24" rx="3" fill={accent} opacity="0.26" />
          {shine(18, 40, 48)}
        </svg>
      )
    case 'tube':
      return (
        <svg viewBox="0 0 80 160" className="h-full w-full">
          {defs}<ellipse cx="40" cy="152" rx="26" ry="4" fill={`url(#${sh})`} />
          <path d="M12 8 h56 l-7 114 h-42 z" {...common} />
          <rect x="26" y="122" width="28" height="24" rx="3" fill={accent} />
          <rect x="22" y="46" width="36" height="42" rx="3" fill={accent} opacity="0.26" />
          {shine(18, 14, 96)}
        </svg>
      )
    case 'shoe':
      return (
        <svg viewBox="0 0 160 100" className="h-full w-full">
          {defs}<ellipse cx="82" cy="88" rx="70" ry="5" fill={`url(#${sh})`} />
          <path d="M10 62 C10 40 30 30 52 30 L72 18 C84 34 104 42 130 46 C148 49 154 58 152 68 L12 72 Z" {...common} />
          <rect x="10" y="68" width="144" height="12" rx="6" fill={accent} />
          <path d="M60 34 l10 14 M72 28 l10 14 M84 30 l8 12" stroke={accent} strokeWidth="3" strokeLinecap="round" />
        </svg>
      )
    case 'cup':
      return (
        <svg viewBox="0 0 120 120" className="h-full w-full">
          {defs}<ellipse cx="56" cy="110" rx="46" ry="5" fill={`url(#${sh})`} />
          <path d="M18 24 h70 l-8 70 h-54 z" {...common} />
          <path d="M88 38 c20 0 20 30 -4 30" fill="none" stroke={accent} strokeWidth="6" />
          <rect x="10" y="96" width="90" height="8" rx="4" fill={accent} opacity="0.6" />
          {shine(26, 30, 56)}
        </svg>
      )
    case 'box':
      return (
        <svg viewBox="0 0 130 120" className="h-full w-full">
          {defs}<ellipse cx="65" cy="112" rx="56" ry="5" fill={`url(#${sh})`} />
          <rect x="14" y="40" width="102" height="66" rx="6" {...common} />
          <rect x="10" y="28" width="110" height="18" rx="4" fill={accent} />
          <rect x="58" y="28" width="14" height="78" fill={accent} opacity="0.55" />
          <path d="M65 28 c-14 -18 -30 -10 -18 0 M65 28 c14 -18 30 -10 18 0" fill="none" stroke={accent} strokeWidth="4" strokeLinecap="round" />
          {shine(20, 50, 48)}
        </svg>
      )
    case 'garment':
      return (
        <svg viewBox="0 0 120 150" className="h-full w-full">
          {defs}<ellipse cx="60" cy="144" rx="44" ry="4" fill={`url(#${sh})`} />
          <path d="M42 8 c6 10 30 10 36 0 l30 18 -12 26 -12 -6 v92 h-48 v-92 l-12 6 -12 -26 z" {...common} />
          <path d="M44 60 h32" stroke={accent} strokeWidth="5" strokeLinecap="round" opacity="0.7" />
          {shine(40, 40, 90)}
        </svg>
      )
    default:
      return (
        <svg viewBox="0 0 110 140" className="h-full w-full">
          {defs}<ellipse cx="55" cy="132" rx="46" ry="5" fill={`url(#${sh})`} />
          <path d="M20 30 h70 l8 94 h-86 z" {...common} />
          <path d="M38 30 c0 -24 34 -24 34 0" fill="none" stroke={accent} strokeWidth="4" />
          <rect x="34" y="62" width="42" height="26" rx="3" fill={accent} opacity="0.3" />
          {shine(26, 36, 80)}
        </svg>
      )
  }
}

export const layouts = ['hero', 'split', 'badge', 'minimal', 'model-left', 'model-right'] as const
export type Layout = (typeof layouts)[number] | 'model-full' | 'grid' | 'review'
export const layoutLabel: Record<Layout, string> = {
  hero: 'Packshot hero', split: 'Copy left, product right', badge: 'Packshot with badge', minimal: 'Minimal packshot',
  'model-left': 'On-model left, product right', 'model-right': 'Product left, on-model right',
  'model-full': 'Full-bleed on-model', grid: 'Three-panel grid', review: 'Review card with stars',
}
const shippedModels = new Set(['oud-amber', 'sahra-skin', 'dune-active', 'qahwa-house', 'noor-atelier', 'bayt-living', 'marsa-swim', 'zafran-pantry'])
export const modelPhoto = (b: Brand) => b.modelPhoto ?? (shippedModels.has(b.id) ? `/models/${b.id}.webp` : undefined)
export const layoutFor = (variant: number) => layouts[variant % layouts.length]

export function CreativeTile({
  brand, productIdx = 0, headlineIdx = 0, format = '4:5', lang = 'en', variant = 0, showPrice = true, className = '', layout: forced, badge, invert: forceInvert,
}: {
  brand: Brand; productIdx?: number; headlineIdx?: number; format?: Format; lang?: 'en' | 'ar'; variant?: number; showPrice?: boolean; className?: string
  layout?: Layout; badge?: string; invert?: boolean
}) {
  const p = brand.products[productIdx % brand.products.length]
  const h = brand.headlines[headlineIdx % brand.headlines.length]
  const model = modelPhoto(brand)
  let layout: Layout = forced ?? layoutFor(variant)
  if (!model && (layout.startsWith('model') || layout === 'grid')) layout = 'hero'
  const ar = lang === 'ar'
  const aspect = format === '1:1' ? '1 / 1' : format === '4:5' ? '4 / 5' : '9 / 16'
  const invert = forceInvert ?? (variant % 3 === 2 && !layout.startsWith('model'))
  const bg = invert ? brand.colors.fg : brand.colors.bg
  const fg = invert ? brand.colors.bg : brand.colors.fg
  const acc = brand.colors.accent
  const cta = ar ? 'تسوق الآن' : 'Shop now'
  const headline = ar ? h.ar || h.en : h.en
  const tall = format === '9:16'
  const product = <ProductShape shape={p.shape} photo={p.photo} color={invert ? brand.colors.bg : brand.colors.fg} accent={acc} />
  const badgeEl = badge && <span className="rounded-full px-[3cqw] py-[1cqw] text-[3.2cqw] font-semibold tracking-normal whitespace-nowrap" style={{ background: acc, color: bg }}>{badge}</span>
  const footer = (
    <div className="flex items-end justify-between gap-2">
      <div className="text-[3.6cqw] opacity-80">
        <div>{p.name}</div>
        {showPrice && <div className="font-semibold" style={{ color: acc }}>AED {p.price}</div>}
      </div>
      <div className={`rounded-full px-[4cqw] py-[2cqw] text-[3.6cqw] font-semibold whitespace-nowrap ${ar ? 'font-arabic' : ''}`} style={{ background: acc, color: bg }}>{cta}</div>
    </div>
  )
  const wordmark = <span className="text-[4cqw] font-bold tracking-[0.2em]" style={{ color: acc }}>{brand.name.toUpperCase()}</span>
  const shell = (children: ReactNode) => (
    <div dir={ar ? 'rtl' : 'ltr'} className={`relative overflow-hidden rounded-lg ${className}`} style={{ aspectRatio: aspect, background: bg, color: fg, containerType: 'inline-size' }}>
      {children}
    </div>
  )

  if (layout === 'model-left' || layout === 'model-right') {
    const photo = <div className="relative overflow-hidden" style={{ flex: '1 1 50%' }}><img src={model} alt="" draggable={false} className="absolute inset-0 h-full w-full object-cover" /></div>
    const side = (
      <div className="relative flex flex-col p-[5cqw]" style={{ flex: '1 1 50%' }}>
        <div className="absolute inset-0" style={{ background: `radial-gradient(90% 60% at 50% 65%, ${acc}44, transparent 65%)` }} />
        <div className="relative flex flex-col items-start gap-[2cqw]"><span className="text-[3.4cqw] font-bold tracking-[0.18em]" style={{ color: acc }}>{brand.name.toUpperCase()}</span>{badgeEl}</div>
        <div className={`relative mt-[3cqw] font-semibold leading-[1.08] ${ar ? 'font-arabic' : ''}`} style={{ fontSize: tall ? '7.5cqw' : '5.4cqw' }}>{headline}</div>
        <div className="relative my-[2cqw] flex-1"><div className="absolute inset-x-[8%] inset-y-[4%]">{product}</div></div>
        <div className="relative flex flex-col items-stretch gap-[2cqw]">
          <div className="text-[3.2cqw] leading-tight opacity-80"><span>{p.name}</span>{showPrice && <span className="font-semibold" style={{ color: acc }}> · AED {p.price}</span>}</div>
          <div className={`rounded-full py-[1.8cqw] text-center text-[3.4cqw] font-semibold ${ar ? 'font-arabic' : ''}`} style={{ background: acc, color: bg }}>{cta}</div>
        </div>
      </div>
    )
    const first = layout === 'model-left'
    return shell(
      <div className={`absolute inset-0 flex ${tall ? 'flex-col' : 'flex-row'}`}>
        {first ? photo : side}{first ? side : photo}
      </div>,
    )
  }

  if (layout === 'model-full') {
    return shell(
      <>
        <img src={model} alt="" draggable={false} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0" style={{ background: `linear-gradient(to top, ${bg} 8%, ${bg}cc 30%, transparent 62%)` }} />
        <div className="absolute inset-0 flex flex-col p-[7cqw]">
          <div className="flex items-start justify-between">{wordmark}{badgeEl}</div>
          <div className="flex-1" />
          <div className="flex items-end gap-[4cqw]">
            <div className="flex-1">
              <div className={`mb-[4cqw] font-semibold leading-[1.05] ${ar ? 'font-arabic' : ''}`} style={{ fontSize: '8cqw' }}>{headline}</div>
              {footer}
            </div>
            <div className="h-[30cqw] w-[24cqw] shrink-0 rounded-[3cqw] p-[2cqw]" style={{ background: `${bg}ee`, boxShadow: `inset 0 0 0 1px ${acc}55` }}>{product}</div>
          </div>
        </div>
      </>,
    )
  }

  if (layout === 'grid') {
    return shell(
      <div className="absolute inset-0 grid gap-[1.5cqw] p-[1.5cqw]" style={{ gridTemplateColumns: '1.2fr 1fr', gridTemplateRows: '1fr 1fr' }}>
        <div className="relative row-span-2 overflow-hidden rounded-[2cqw]"><img src={model} alt="" draggable={false} className="absolute inset-0 h-full w-full object-cover" /></div>
        <div className="relative rounded-[2cqw] p-[3cqw]" style={{ background: `${acc}22` }}><div className="absolute inset-[10%]">{product}</div></div>
        <div className="flex flex-col justify-between rounded-[2cqw] p-[4cqw]" style={{ background: acc, color: bg }}>
          <div className="text-[3.4cqw] font-bold tracking-[0.18em]">{brand.name.toUpperCase()}</div>
          <div className={`font-semibold leading-[1.05] ${ar ? 'font-arabic' : ''}`} style={{ fontSize: '5cqw' }}>{headline}</div>
          <div className="text-[3.4cqw] font-semibold">{showPrice ? `AED ${p.price} · ` : ''}{cta}</div>
        </div>
      </div>,
    )
  }

  if (layout === 'review') {
    return shell(
      <>
        <div className="absolute inset-0" style={{ background: `radial-gradient(120% 80% at 50% 80%, ${acc}44, transparent 60%)` }} />
        <div className="absolute inset-0 flex flex-col p-[7cqw]">
          <div className="flex items-start justify-between">{wordmark}{badgeEl}</div>
          <div className="mt-[5cqw] rounded-[3cqw] p-[5cqw]" style={{ background: `${fg}14`, boxShadow: `inset 0 0 0 1px ${acc}44` }}>
            <div className="text-[5cqw] tracking-[0.1em]" style={{ color: '#e9a132' }}>★★★★★</div>
            <div className={`mt-[2cqw] font-semibold leading-[1.15] ${ar ? 'font-arabic' : ''}`} style={{ fontSize: '6.2cqw' }}>“{headline}”</div>
            <div className="mt-[2cqw] text-[3.4cqw] opacity-70">{ar ? 'مشتري موثّق، دبي' : 'Verified buyer, Dubai'}</div>
          </div>
          <div className="relative flex-1"><div className="absolute inset-x-[18%] inset-y-[8%]">{product}</div></div>
          {footer}
        </div>
      </>,
    )
  }

  return shell(
    <>
      <div className="absolute inset-0" style={{ background: `radial-gradient(120% 80% at ${layout === 'split' ? '80%' : '50%'} 70%, ${acc}55, transparent 60%)` }} />
      <div className="absolute inset-0 flex flex-col p-[7cqw]">
        <div className="flex items-center justify-between text-[4.2cqw] font-bold tracking-[0.2em]" style={{ color: acc }}>
          <span>{brand.name.toUpperCase()}</span>
          {badge ? badgeEl : layout === 'badge' && <span className="rounded-full px-[3cqw] py-[1cqw] text-[3.4cqw] tracking-normal" style={{ background: acc, color: bg }}>{ar ? 'جديد' : 'NEW'}</span>}
        </div>
        <div className={`mt-[4cqw] font-semibold leading-[1.05] ${ar ? 'font-arabic' : ''}`} style={{ fontSize: layout === 'minimal' ? '7cqw' : '9cqw', maxWidth: layout === 'split' ? '60%' : '95%' }}>
          {headline}
        </div>
        <div className={`relative flex-1 ${layout === 'split' ? 'ms-[35%]' : ''}`}>
          <div className="absolute inset-x-[12%] inset-y-[8%]">{product}</div>
        </div>
        {footer}
      </div>
    </>,
  )
}
