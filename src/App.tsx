import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { ArrowRight, Lock } from 'lucide-react'
import { AppProvider } from './components/AppState'
import { Shell } from './components/Shell'
import CommandCenter from './pages/CommandCenter'
import CreativeStudio from './pages/CreativeStudio'
import VideoStudio from './pages/VideoStudio'
import Strategy from './pages/Strategy'
import Launch from './pages/Launch'
import Optimize from './pages/Optimize'
import Support from './pages/Support'
import Reports from './pages/Reports'
import Portal from './pages/Portal'
import Capacity from './pages/Capacity'
import Agents from './pages/Agents'
import Team from './pages/Team'
import Settings from './pages/Settings'

// Simple demo gate so the link is not openly browsable. Not real security.
const ACCESS_CODE = 'vikst2027'

function Gate({ onPass }: { onPass: () => void }) {
  const [code, setCode] = useState('')
  const [err, setErr] = useState(false)
  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (code.trim().toLowerCase() === ACCESS_CODE) { sessionStorage.setItem('vikst-ok', '1'); onPass() } else setErr(true)
  }
  return (
    <div className="bg-grid relative flex h-full items-center justify-center p-6">
      <div className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(60% 50% at 50% 40%, var(--glow), transparent 70%), linear-gradient(transparent, var(--bg) 85%)' }} />
      <form onSubmit={submit} className="relative w-full max-w-sm rounded-2xl border border-line bg-surface/90 p-8 shadow-2xl backdrop-blur">
        <div className="ai-gradient mb-6 flex h-11 w-11 items-center justify-center rounded-xl">
          <svg width="20" height="20" viewBox="0 0 24 24"><path d="M5 6l7 13 7-13" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </div>
        <div className="text-xl font-semibold tracking-tight">VIKST OS</div>
        <div className="mt-1 text-sm text-muted">The AI operating system for VIKST. Private preview, powered by D9.</div>
        <div className="mt-6 flex items-center gap-2 rounded-lg border border-line bg-surface-2 px-3 focus-within:border-accent">
          <Lock size={14} className="text-faint" />
          <input autoFocus type="password" value={code} onChange={(e) => { setCode(e.target.value); setErr(false) }} placeholder="Access code" className="h-11 flex-1 bg-transparent text-sm outline-none placeholder:text-faint" />
        </div>
        {err && <div className="mt-2 text-xs text-danger">That code is not right.</div>}
        <button className="ai-gradient mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-lg text-sm font-medium text-white cursor-pointer">Enter <ArrowRight size={15} /></button>
        <div className="mt-6 text-center text-[11px] text-faint">Prototype with fictional brands and demo data.</div>
      </form>
    </div>
  )
}

export default function App() {
  const [ok, setOk] = useState(() => sessionStorage.getItem('vikst-ok') === '1')
  return (
    <AppProvider>
      {!ok ? <Gate onPass={() => setOk(true)} /> : (
        <BrowserRouter>
          <Routes>
            <Route element={<Shell />}>
              <Route path="/" element={<CommandCenter />} />
              <Route path="/agents" element={<Agents />} />
              <Route path="/team" element={<Team />} />
              <Route path="/strategy" element={<Strategy />} />
              <Route path="/creative" element={<CreativeStudio />} />
              <Route path="/video" element={<VideoStudio />} />
              <Route path="/launch" element={<Launch />} />
              <Route path="/optimize" element={<Optimize />} />
              <Route path="/support" element={<Support />} />
              <Route path="/reports" element={<Reports />} />
              <Route path="/portal" element={<Portal />} />
              <Route path="/capacity" element={<Capacity />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="*" element={<CommandCenter />} />
            </Route>
          </Routes>
        </BrowserRouter>
      )}
    </AppProvider>
  )
}
