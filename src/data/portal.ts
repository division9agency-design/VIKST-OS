// Client portal demo data. All people and brands are fictional.
import { useEffect, useState } from 'react'

export const clientContacts: Record<string, { name: string; email: string; title: string }> = {
  'oud-amber': { name: 'Layla Haddad', email: 'layla@oudandamber.ae', title: 'Founder' },
  'sahra-skin': { name: 'Mariam Al Nuaimi', email: 'mariam@sahraskin.ae', title: 'Head of E-commerce' },
  'dune-active': { name: 'Faisal Rahman', email: 'faisal@duneactive.ae', title: 'Co-founder' },
  'qahwa-house': { name: 'Tariq Saeed', email: 'tariq@qahwahouse.ae', title: 'Founder' },
  'noor-atelier': { name: 'Hessa Al Mansoori', email: 'hessa@nooratelier.ae', title: 'Creative Director' },
  'bayt-living': { name: 'Rania Khoury', email: 'rania@baytliving.ae', title: 'Marketing Manager' },
  'marsa-swim': { name: 'Sofia Nasser', email: 'sofia@marsaswim.ae', title: 'Founder' },
  'zafran-pantry': { name: 'Yousef Karim', email: 'yousef@zafranpantry.ae', title: 'Managing Director' },
}

export const contactFor = (brandId: string, brandName: string) =>
  clientContacts[brandId] ?? { name: `${brandName} team`, email: `hello@${brandId.replace(/[^a-z]/g, '')}.ae`, title: 'Client' }

export type ChatMsg = { id: string; from: 'client' | string; text: string; time: string }

// Seed conversation: from = 'client' or a team user id. 'am' and 'lead' are filled in per brand.
const seed = (am: string, lead: string, buyer: string, product: string): ChatMsg[] => [
  { id: 's1', from: am, text: `Good morning! Quick update: last week was your best week this month. The Arabic version of the ${product} ad is now the top performer.`, time: 'Mon 09:12' },
  { id: 's2', from: 'client', text: 'Great to hear. Can we push more budget into that one before the holidays?', time: 'Mon 10:40' },
  { id: 's3', from: buyer, text: 'Yes. I raised that ad set by 20% this morning and will watch it daily. If it keeps its return, we go up again on Thursday.', time: 'Mon 11:05' },
  { id: 's4', from: lead, text: 'New holiday creatives are ready for you in Approvals. Twelve of them, English and Arabic.', time: 'Today 08:30' },
]

const KEY = 'vikst-portal-chat-v2'
const read = (): Record<string, ChatMsg[]> => { try { return JSON.parse(localStorage.getItem(KEY) || '{}') } catch { return {} } }

export function useChat(brandId: string, team: { am?: string; lead?: string; buyer?: string }, product: string) {
  const [all, setAll] = useState<Record<string, ChatMsg[]>>(read)
  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(all)) }, [all])
  const msgs = all[brandId] ?? seed(team.am ?? 'u9', team.lead ?? 'u1', team.buyer ?? 'u5', product)
  const add = (m: Omit<ChatMsg, 'id' | 'time'>) =>
    setAll((a) => ({ ...a, [brandId]: [...(a[brandId] ?? msgs), { ...m, id: 'm' + Date.now() + Math.random(), time: new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }) }] }))
  return { msgs, add }
}

// Dates count from today so the portal never shows a plan in the past.
const inDays = (n: number) => { const d = new Date(); d.setDate(d.getDate() + n); return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) }
export const upcoming = [
  { date: inDays(1), title: 'Holiday creatives go live', note: 'After your approval' },
  { date: inDays(3), title: 'New Arabic video test', note: 'In production' },
  { date: inDays(7), title: 'Monthly strategy call', note: 'Google Meet, 30 min' },
  { date: inDays(16), title: 'Next month: plan and budget', note: 'Shared here for approval' },
]

export const weekActivity = (product: string) => [
  { day: 'Today', text: '12 holiday creatives shared for your approval' },
  { day: 'Yesterday', text: `Budget raised 20% on the best ${product} ad` },
  { day: 'Sat', text: 'Two tired ads paused, money moved to winners' },
  { day: 'Thu', text: 'Weekly report sent' },
  { day: 'Wed', text: 'Arabic version of the top ad went live' },
]
