// Logos for the fictional demo brands. Each brand gets its own simple mark (SVG),
// drawn in the brand's own colours. Brands added later fall back to their initials.
import type { ReactNode } from 'react'

type B = { id: string; initials: string; colors: { bg: string; fg: string; accent: string } }

const marks: Record<string, (c: B['colors']) => ReactNode> = {
  // Perfume drop with an amber core
  'oud-amber': (c) => (
    <>
      <path d="M20 7c4.6 6.3 7.5 10.6 7.5 14.6a7.5 7.5 0 0 1-15 0C12.5 17.6 15.4 13.3 20 7Z" fill="none" stroke={c.accent} strokeWidth="1.8" />
      <circle cx="20" cy="22.3" r="3.1" fill={c.accent} />
    </>
  ),
  // Sun rising over the horizon
  'sahra-skin': (c) => (
    <>
      <path d="M11 24a9 9 0 0 1 18 0" fill={c.accent} />
      <path d="M8 27.5h24" stroke={c.fg} strokeWidth="1.8" strokeLinecap="round" />
      <path d="M12 31h16" stroke={c.fg} strokeWidth="1.8" strokeLinecap="round" opacity=".45" />
    </>
  ),
  // Two dune lines, sharp and sporty
  'dune-active': (c) => (
    <>
      <path d="M7 26c5-7 9-9 13-5s8 2 13-6" fill="none" stroke={c.accent} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M7 31c5-4 9-5 13-2s8 1 13-3" fill="none" stroke={c.fg} strokeWidth="1.8" strokeLinecap="round" opacity=".6" />
    </>
  ),
  // Coffee bean
  'qahwa-house': (c) => (
    <>
      <ellipse cx="20" cy="20" rx="8" ry="11" transform="rotate(28 20 20)" fill={c.accent} />
      <path d="M15.2 11.6c3.2 3.6 3.6 6.3 2.4 9.3s-0.6 5.7 2.6 8.8" fill="none" stroke={c.bg} strokeWidth="1.8" strokeLinecap="round" />
    </>
  ),
  // Four-point star of light (noor = light)
  'noor-atelier': (c) => (
    <>
      <path d="M20 7c1 7.2 5.8 12 13 13-7.2 1-12 5.8-13 13-1-7.2-5.8-12-13-13 7.2-1 12-5.8 13-13Z" fill={c.accent} />
      <circle cx="20" cy="20" r="2" fill={c.bg} />
    </>
  ),
  // Arched doorway (bayt = home)
  'bayt-living': (c) => (
    <>
      <path d="M12 32V19a8 8 0 0 1 16 0v13" fill="none" stroke={c.accent} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M17 32v-9a3 3 0 0 1 6 0v9" fill={c.accent} opacity=".35" />
      <path d="M9 32h22" stroke={c.fg} strokeWidth="1.8" strokeLinecap="round" />
    </>
  ),
  // Waves over a sun (marsa = harbour)
  'marsa-swim': (c) => (
    <>
      <circle cx="20" cy="15" r="5" fill={c.accent} />
      <path d="M8 24c2.4-2 4.8-2 7.2 0s4.8 2 7.2 0 4.8-2 7.2 0" fill="none" stroke={c.fg} strokeWidth="2" strokeLinecap="round" />
      <path d="M8 29.5c2.4-2 4.8-2 7.2 0s4.8 2 7.2 0 4.8-2 7.2 0" fill="none" stroke={c.fg} strokeWidth="2" strokeLinecap="round" opacity=".5" />
    </>
  ),
  // Saffron flower: three petals and stigma threads
  'zafran-pantry': (c) => (
    <>
      <path d="M20 8c3.5 3.5 3.5 9 0 13-3.5-4-3.5-9.5 0-13Z" fill={c.accent} />
      <path d="M9.5 15c4.9-.5 9 2.8 10.5 6-4.6 1-9-1.6-10.5-6Z" fill={c.accent} opacity=".75" />
      <path d="M30.5 15c-4.9-.5-9 2.8-10.5 6 4.6 1 9-1.6 10.5-6Z" fill={c.accent} opacity=".75" />
      <path d="M20 21v11M20 26l-3.5 4M20 26l3.5 4" stroke={c.fg} strokeWidth="1.6" strokeLinecap="round" />
    </>
  ),
}

export const hasLogo = (id: string) => id in marks

export function BrandLogo({ brand, size = 32, round = false }: { brand: B; size?: number; round?: boolean }) {
  const m = marks[brand.id]
  const radius = round ? '9999px' : `${Math.round(size * 0.28)}px`
  if (!m) {
    return (
      <div className="flex shrink-0 items-center justify-center font-semibold"
        style={{ width: size, height: size, borderRadius: radius, background: brand.colors.bg, color: brand.colors.accent, fontSize: Math.max(9, size * 0.34), border: `1px solid ${brand.colors.accent}40` }}>
        {brand.initials}
      </div>
    )
  }
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" className="shrink-0" style={{ borderRadius: radius }} role="img" aria-label={`${brand.id} logo`}>
      <rect width="40" height="40" fill={brand.colors.bg} />
      {m(brand.colors)}
    </svg>
  )
}
