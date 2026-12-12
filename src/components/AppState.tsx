import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import { CheckCircle2 } from 'lucide-react'

export type Theme = 'midnight' | 'light' | 'desert' | 'emerald'

type Toast = { id: number; text: string }
type Ctx = {
  theme: Theme
  setTheme: (t: Theme) => void
  brandId: string
  setBrandId: (id: string) => void
  toast: (text: string) => void
  hoursBonus: number
  addHours: (h: number) => void
}

const AppCtx = createContext<Ctx>(null as unknown as Ctx)
export const useApp = () => useContext(AppCtx)

export function AppProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(() => (localStorage.getItem('vikst-theme') as Theme) || 'midnight')
  const [brandId, setBrandId] = useState('oud-amber')
  const [toasts, setToasts] = useState<Toast[]>([])
  const [hoursBonus, setHoursBonus] = useState(0)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('vikst-theme', theme)
  }, [theme])

  const toast = useCallback((text: string) => {
    const id = Date.now() + Math.random()
    setToasts((t) => [...t, { id, text }])
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3200)
  }, [])

  return (
    <AppCtx.Provider value={{ theme, setTheme: setThemeState, brandId, setBrandId, toast, hoursBonus, addHours: (h) => setHoursBonus((x) => x + h) }}>
      {children}
      <div className="pointer-events-none fixed bottom-5 right-5 z-[100] flex flex-col gap-2">
        {toasts.map((t) => (
          <div key={t.id} className="pointer-events-auto flex items-center gap-2 rounded-lg border border-line-strong bg-surface-2 px-4 py-3 text-sm shadow-2xl">
            <CheckCircle2 size={16} className="text-success" />
            {t.text}
          </div>
        ))}
      </div>
    </AppCtx.Provider>
  )
}
