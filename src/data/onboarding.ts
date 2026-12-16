import { useCallback, useEffect, useState } from 'react'

// Onboarding: Viktor's Loom videos per department, tool and SOP, each with a short check.
export type Lesson = {
  id: string
  section: 'Start here' | 'Departments' | 'Tools' | 'SOPs'
  title: string
  mins: number
  summary: string
  points: string[]
  quiz: { q: string; options: string[]; a: number }[]
}

export const lessons: Lesson[] = [
  { id: 'l1', section: 'Start here', title: 'Welcome to VIKST', mins: 6, summary: 'Why VIKST exists, who our clients are and what good work looks like here.',
    points: ['We only work with D2C e-commerce brands in the UAE and GCC.', 'Our promise to clients: more profitable growth from paid social, not more ads.', 'Everyone owns their clients. If something is unclear, ask early.'],
    quiz: [{ q: 'Which clients does VIKST work with?', options: ['Any business in Dubai', 'D2C e-commerce brands in the UAE and GCC', 'Only enterprise retailers'], a: 1 }, { q: 'What do we promise clients?', options: ['The lowest CPM', 'More profitable growth from paid social', 'A fixed number of ads per month'], a: 1 }] },
  { id: 'l2', section: 'Start here', title: 'How a client week runs', mins: 8, summary: 'From brief to launch to report: the rhythm every account follows.',
    points: ['Monday: report and plan. Tuesday to Thursday: produce and launch. Friday: review.', 'New creatives go through Brand QA and client approval before launch.', 'Ads are always created paused in the client\'s own ad account.'],
    quiz: [{ q: 'Where do new ads go live?', options: ['In the VIKST ad account', 'In the client\'s own ad account', 'In whichever account has budget'], a: 1 }, { q: 'When is the weekly client report sent?', options: ['Monday', 'Wednesday', 'Friday'], a: 0 }] },
  { id: 'l3', section: 'Start here', title: 'Using VIKST OS', mins: 7, summary: 'Your dashboard, tasks, planner and where the agents fit in.',
    points: ['Your dashboard shows only your clients and your work.', 'Agents prepare work; a person always checks it.', 'Connect your own Drive, Gmail and calendar under Settings.'],
    quiz: [{ q: 'Who checks the work agents prepare?', options: ['Nobody, it goes live directly', 'A person on the team', 'The client'], a: 1 }] },

  { id: 'l4', section: 'Departments', title: 'Creative team', mins: 11, summary: 'How statics and videos are made, reviewed and delivered.',
    points: ['Every batch starts from an approved brief.', 'Arabic versions are written natively, not translated word for word.', 'Brand QA checks logo size, colours, claims and prices.'],
    quiz: [{ q: 'How are Arabic headlines made?', options: ['Google Translate', 'Written natively in Gulf Arabic', 'Left in English'], a: 1 }, { q: 'What starts a creative batch?', options: ['An approved brief', 'A client WhatsApp', 'A free moment'], a: 0 }] },
  { id: 'l5', section: 'Departments', title: 'Media buying', mins: 14, summary: 'Account structure, testing, scaling and when to pause.',
    points: ['Structure: prospecting broad, catalog, retargeting 30 days.', 'Scale winners by about 20% at a time, never double overnight.', 'Pause when frequency climbs and CTR drops for three days.'],
    quiz: [{ q: 'How fast do we scale a winning ad set?', options: ['Double the budget', 'About 20% at a time', 'Only on Mondays'], a: 1 }, { q: 'What is a sign of creative fatigue?', options: ['Rising frequency and falling CTR', 'A low CPM', 'More comments'], a: 0 }] },
  { id: 'l6', section: 'Departments', title: 'Strategy and briefs', mins: 9, summary: 'Turning competitor research and reviews into angles that sell.',
    points: ['Ads that run longer than 30 days are usually working.', 'Each angle needs a reason: a customer quote, a number or a test.', 'A brief always includes hooks, formats and a shotlist.'],
    quiz: [{ q: 'What does a long-running competitor ad usually mean?', options: ['It is working', 'They forgot to switch it off', 'Nothing'], a: 0 }] },
  { id: 'l7', section: 'Departments', title: 'Client care', mins: 8, summary: 'Reporting, calls and how we handle complaints.',
    points: ['Reply to clients within 4 working hours.', 'Bad news goes out early, with a plan.', 'Escalate anything about money or contracts to Viktor.'],
    quiz: [{ q: 'What do we do with bad news?', options: ['Wait for the monthly call', 'Share it early, with a plan', 'Leave it out of the report'], a: 1 }] },

  { id: 'l8', section: 'Tools', title: 'Meta Ads Manager at VIKST', mins: 12, summary: 'Naming, UTMs, audiences and the settings we always check.',
    points: ['Naming: Brand_Type_Product_Hook_Format_Language.', 'Every ad gets UTMs before launch.', 'Advantage+ placements on, but check the 9:16 crop.'],
    quiz: [{ q: 'Which name follows our convention?', options: ['new ad 3 final', 'OA_Static_RoyalOud_AScent_9x16_AR', 'Royal Oud test'], a: 1 }] },
  { id: 'l9', section: 'Tools', title: 'TikTok and Snapchat', mins: 9, summary: 'What is different on TikTok and Snap, and when we use Spark Ads.',
    points: ['Native-looking video beats polished video on TikTok.', 'Spark Ads need the creator\'s authorisation code.', 'Snap works well for younger Gulf audiences.'],
    quiz: [{ q: 'What do Spark Ads need?', options: ['A creator authorisation code', 'A Shopify plan', 'A Meta pixel'], a: 0 }] },
  { id: 'l10', section: 'Tools', title: 'Shopify and Triple Whale', mins: 10, summary: 'Reading sales, stock and blended ROAS correctly.',
    points: ['Platform ROAS and blended ROAS are not the same number.', 'Check stock before scaling a product.', 'We report blended numbers to the client.'],
    quiz: [{ q: 'Which ROAS do we report to clients?', options: ['Meta ROAS only', 'Blended ROAS', 'The highest one'], a: 1 }] },
  { id: 'l11', section: 'Tools', title: 'Creative Engine and Video Studio', mins: 8, summary: 'Making a batch, checking QA and sharing it with the client.',
    points: ['Pick products and headlines, then generate.', 'Fix every QA flag before sharing.', 'Share with the client from the Engine; they approve in the portal.'],
    quiz: [{ q: 'Where does the client approve creatives?', options: ['On WhatsApp', 'In the client portal', 'By email'], a: 1 }] },

  { id: 'l12', section: 'SOPs', title: 'Launch checklist', mins: 6, summary: 'The pre-flight every launch goes through.',
    points: ['Right ad account, right pixel, right page.', 'Created paused, checked by a second person.', 'Budget matches the client plan.'],
    quiz: [{ q: 'How are campaigns created?', options: ['Live immediately', 'Paused, then checked', 'Only by Viktor'], a: 1 }] },
  { id: 'l13', section: 'SOPs', title: 'Weekly report', mins: 5, summary: 'What goes in, what stays out and how to write it.',
    points: ['Three parts: this week, what worked, next week.', 'Plain language. No jargon the client does not use.', 'Account manager checks before it is sent.'],
    quiz: [{ q: 'Who checks the report before sending?', options: ['The account manager', 'Nobody', 'The client'], a: 0 }] },
  { id: 'l14', section: 'SOPs', title: 'Escalations and complaints', mins: 5, summary: 'When to escalate and to whom.',
    points: ['Customer complaints from ads go to the client the same day.', 'Account warnings from Meta go to the media buying lead at once.', 'Money and contract topics go to Viktor.'],
    quiz: [{ q: 'Who handles contract questions?', options: ['Any team member', 'Viktor', 'The designer'], a: 1 }] },
]

export const sections = ['Start here', 'Departments', 'Tools', 'SOPs'] as const

// Demo progress for the rest of the team (owner view).
export const teamProgress: Record<string, number> = { u1: 14, u2: 14, u3: 11, u4: 14, u5: 9, u6: 14, u7: 12, u8: 14, u9: 14, u10: 13, u11: 14, u12: 0 }
export const introMeetings: Record<string, string> = { u12: 'Not booked', u5: '16 Dec, 10:00', u7: 'Done' }

type State = { done: string[]; meeting?: string }
const KEY = 'vikst-onboarding-v2'
const read = (): Record<string, State> => { try { return JSON.parse(localStorage.getItem(KEY) || '{}') } catch { return {} } }

export function useOnboarding(userId: string) {
  const [all, setAll] = useState<Record<string, State>>(read)
  useEffect(() => { const f = () => setAll(read()); window.addEventListener('storage', f); return () => window.removeEventListener('storage', f) }, [])
  const mine = all[userId] ?? { done: [] }
  const save = useCallback((next: State) => {
    const updated = { ...read(), [userId]: next }
    localStorage.setItem(KEY, JSON.stringify(updated)); setAll(updated)
  }, [userId])
  return {
    done: mine.done,
    meeting: mine.meeting,
    complete: (id: string) => { if (!mine.done.includes(id)) save({ ...mine, done: [...mine.done, id] }) },
    book: (slot: string) => save({ ...mine, meeting: slot }),
  }
}
