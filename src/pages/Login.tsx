import { useState } from 'react'
import { ArrowRight, KeyRound, Lock, Mail, ShieldCheck } from 'lucide-react'
import { roleLabel } from '../data/mock'
import { clientContacts } from '../data/portal'
import { BrandMark } from '../components/ui'
import { useApp } from '../components/AppState'
import { Avatar } from '../components/ui'
import { Logo } from '../components/Shell'

// DEMO ONLY: credentials are checked in the browser. The real build uses a proper auth backend.
export const DEMO_PASSWORD = 'Vikst2027!'
export const DEMO_2FA = '246810'

export default function Login({ onClient }: { onClient: (brandId: string) => void }) {
  const { users, login, clients } = useApp()
  const [side, setSide] = useState<'team' | 'client'>('team')
  const [email, setEmail] = useState('')
  const [pw, setPw] = useState('')
  const [step, setStep] = useState<'creds' | '2fa'>('creds')
  const [code, setCode] = useState('')
  const [err, setErr] = useState('')
  const user = users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase())

  const submitCreds = (e: React.FormEvent) => {
    e.preventDefault()
    if (side === 'client') {
      const id = Object.keys(clientContacts).find((k) => clientContacts[k].email === email.trim().toLowerCase())
      if (!id || pw !== DEMO_PASSWORD) return setErr('Email or password is incorrect.')
      return onClient(id)
    }
    if (!user || pw !== DEMO_PASSWORD) return setErr('Email or password is incorrect.')
    if (user.status === 'disabled') return setErr('This account has been disabled by an admin.')
    setErr(''); setStep('2fa')
  }
  const submitCode = (e: React.FormEvent) => {
    e.preventDefault()
    if (code.replace(/\s/g, '') !== DEMO_2FA) return setErr('That code is not valid.')
    login(user!.id)
  }

  const demo = users.filter((u) => u.status !== 'disabled').filter((u, i, arr) => arr.findIndex((x) => x.role === u.role) === i)

  return (
    <div className="grid h-full lg:grid-cols-[1fr_440px]">
      <div className="flex flex-col justify-between p-8 lg:p-12">
        <Logo size="lg" />
        <div className="mx-auto w-full max-w-sm">
          <div className="mb-8 inline-flex rounded-full border border-line bg-surface-2 p-1">
            {(['team', 'client'] as const).map((x) => <button key={x} type="button" onClick={() => { setSide(x); setStep('creds'); setErr(''); setEmail(''); setPw('') }} className={`rounded-full px-4 py-1.5 text-[13px] font-medium cursor-pointer ${side === x ? 'bg-surface text-fg shadow-sm' : 'text-muted'}`}>{x === 'team' ? 'VIKST team' : 'Client portal'}</button>)}
          </div>
          <h1 className="text-2xl font-medium tracking-tight">{side === 'team' ? 'Sign in' : 'Welcome back'}</h1>
          <p className="mt-1 text-sm text-muted">{side === 'team' ? 'The workspace for the VIKST team.' : 'Your results, ads and team in one place.'}</p>

          {step === 'creds' ? (
            <form onSubmit={submitCreds} className="mt-8 space-y-3">
              <label className="block">
                <span className="text-xs text-muted">{side === 'team' ? 'Work email' : 'Email'}</span>
                <div className="mt-1 flex items-center gap-2 rounded-md border border-line bg-surface px-3 focus-within:border-fg/40">
                  <Mail size={14} className="text-faint" />
                  <input value={email} onChange={(e) => { setEmail(e.target.value); setErr('') }} placeholder={side === 'team' ? 'name@vikst.ae' : 'you@yourbrand.com'} className="h-10 flex-1 bg-transparent text-sm outline-none placeholder:text-faint" />
                </div>
              </label>
              <label className="block">
                <span className="text-xs text-muted">Password</span>
                <div className="mt-1 flex items-center gap-2 rounded-md border border-line bg-surface px-3 focus-within:border-fg/40">
                  <Lock size={14} className="text-faint" />
                  <input type="password" value={pw} onChange={(e) => { setPw(e.target.value); setErr('') }} className="h-10 flex-1 bg-transparent text-sm outline-none" />
                </div>
              </label>
              {err && <div className="text-xs text-danger">{err}</div>}
              <button className="flex h-10 w-full items-center justify-center gap-2 rounded-md bg-primary text-sm font-medium text-primary-fg hover:opacity-90 cursor-pointer">Continue <ArrowRight size={14} /></button>
            </form>
          ) : (
            <form onSubmit={submitCode} className="mt-8 space-y-3">
              <div className="flex items-center gap-3 rounded-md border border-line bg-surface p-3 text-sm">
                <Avatar name={user!.name} size={30} />
                <div><div className="font-medium">{user!.name}</div><div className="text-xs text-faint">{user!.email}</div></div>
              </div>
              <label className="block">
                <span className="text-xs text-muted">6-digit code from your authenticator app</span>
                <div className="mt-1 flex items-center gap-2 rounded-md border border-line bg-surface px-3 focus-within:border-fg/40">
                  <KeyRound size={14} className="text-faint" />
                  <input autoFocus inputMode="numeric" value={code} onChange={(e) => { setCode(e.target.value); setErr('') }} placeholder="000 000" className="tnum h-10 flex-1 bg-transparent text-sm tracking-[0.3em] outline-none placeholder:text-faint" />
                </div>
              </label>
              {err && <div className="text-xs text-danger">{err}</div>}
              <button className="flex h-10 w-full items-center justify-center gap-2 rounded-md bg-primary text-sm font-medium text-primary-fg hover:opacity-90 cursor-pointer">Verify and sign in</button>
              <button type="button" onClick={() => { setStep('creds'); setCode(''); setErr('') }} className="w-full text-center text-xs text-muted hover:text-fg cursor-pointer">Back</button>
            </form>
          )}
          <div className="mt-6 flex items-center gap-2 text-[11px] text-faint"><ShieldCheck size={12} /> {side === 'team' ? 'Two-factor authentication is required for every account.' : 'Private to your brand. Ads always run in your own ad accounts.'}</div>
        </div>
        <div className="text-[11px] text-faint">Prototype · fictional brands and data · demo sign-in</div>
      </div>

      <div className="hidden border-l border-line bg-surface p-8 lg:block">
        {side === 'client' ? (
          <>
            <div className="text-xs text-faint">Demo client accounts</div>
            <p className="mt-2 text-[13px] text-muted">Each client only sees their own portal. Click to fill in.</p>
            <div className="mt-3 rounded-md border border-line bg-surface-2 px-3 py-2 text-xs text-muted">Password <code className="text-fg">{DEMO_PASSWORD}</code></div>
            <div className="mt-4 space-y-1">
              {clients.filter((c) => clientContacts[c.id]).map((c) => (
                <button key={c.id} onClick={() => { setEmail(clientContacts[c.id].email); setPw(DEMO_PASSWORD); setErr('') }} className="flex w-full items-center gap-3 rounded-xl px-2 py-2 text-left hover:bg-surface-2 cursor-pointer">
                  <BrandMark brand={c} size={28} />
                  <div className="min-w-0 flex-1"><div className="text-[13px]">{clientContacts[c.id].name}</div><div className="text-[11px] text-faint">{c.name}</div></div>
                  <span className="text-[11px] text-faint">{clientContacts[c.id].email}</span>
                </button>
              ))}
            </div>
          </>
        ) : (<>
        <div className="text-xs text-faint">Demo accounts</div>
        <p className="mt-2 text-[13px] text-muted">Each role sees a different workspace. Click a person to fill in the email.</p>
        <div className="mt-3 rounded-md border border-line bg-surface-2 px-3 py-2 text-xs text-muted">Password <code className="text-fg">{DEMO_PASSWORD}</code> · 2FA code <code className="text-fg">{DEMO_2FA}</code></div>
        <div className="mt-4 space-y-1">
          {demo.map((u) => (
            <button key={u.id} onClick={() => { setEmail(u.email); setPw(DEMO_PASSWORD); setStep('creds'); setErr('') }} className="flex w-full items-center gap-3 rounded-md px-2 py-2 text-left hover:bg-surface-2 cursor-pointer">
              <Avatar name={u.name} size={28} />
              <div className="min-w-0 flex-1">
                <div className="text-[13px]">{u.name}</div>
                <div className="text-[11px] text-faint">{roleLabel(u.role)}</div>
              </div>
              <span className="text-[11px] text-faint">{u.email}</span>
            </button>
          ))}
        </div>
        </>)}
      </div>
    </div>
  )
}
