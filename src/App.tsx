import { BrowserRouter, Route, Routes } from 'react-router-dom'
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
import Capacity from './pages/Capacity'
import Agents from './pages/Agents'
import Access from './pages/Access'
import Settings from './pages/Settings'

function Routed() {
  const { me } = useApp()
  if (!me) return <Login />
  return (
    <BrowserRouter>
      <Routes>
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
