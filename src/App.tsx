import { useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useNavigate, useParams } from 'react-router-dom'
import { AppProvider, useApp } from './components/AppState'
import { Shell } from './components/Shell'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Planner from './pages/Planner'
import Onboarding from './pages/Onboarding'
import Tasks from './pages/Tasks'
import Clients from './pages/Clients'
import ClientDetail from './pages/ClientDetail'
import CreativeStudio from './pages/CreativeStudio'
import VideoStudio from './pages/VideoStudio'
import Strategy from './pages/Strategy'
import Launch from './pages/Launch'
import Optimize from './pages/Optimize'
import Support from './pages/Support'
import Reports from './pages/Reports'
import Portal from './pages/Portal'
import ClientPortal from './pages/ClientPortal'
import Capacity from './pages/Capacity'
import Agents from './pages/Agents'
import Access from './pages/Access'
import Settings from './pages/Settings'

function PortalPreview() {
  const { id } = useParams()
  const { can, myClients } = useApp()
  const navigate = useNavigate()
  if (!can('portal') || !myClients.some((c) => c.id === id)) return <Navigate to="/portal" replace />
  return <ClientPortal brandId={id!} mode="preview" onExit={() => navigate('/portal')} />
}

function Routed() {
  const { me } = useApp()
  // Demo client session: a client signs in and sees only their own portal.
  const [client, setClient] = useState<string | null>(() => sessionStorage.getItem('vikst-client'))
  if (!me && client) return <ClientPortal brandId={client} mode="client" onExit={() => { sessionStorage.removeItem('vikst-client'); setClient(null) }} />
  if (!me) return <Login onClient={(id) => { sessionStorage.setItem('vikst-client', id); setClient(id) }} />
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/portal/:id" element={<PortalPreview />} />
        <Route element={<Shell />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/tasks" element={<Tasks />} />
          <Route path="/planner" element={<Planner />} />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/clients" element={<Clients />} />
          <Route path="/clients/:id" element={<ClientDetail />} />
          <Route path="/agents" element={<Agents />} />
          <Route path="/strategy" element={<Strategy />} />
          <Route path="/creative" element={<CreativeStudio />} />
          <Route path="/video" element={<VideoStudio />} />
          <Route path="/launch" element={<Launch />} />
          <Route path="/optimize" element={<Optimize />} />
          <Route path="/support" element={<Support />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/portal" element={<Portal />} />
          <Route path="/capacity" element={<Capacity />} />
          <Route path="/access" element={<Access />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<Dashboard />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default function App() {
  return (
    <AppProvider>
      <Routed />
    </AppProvider>
  )
}
