# VIKST OS (prototype)

Clickable front-end prototype of an AI operating system for VIKST, a UAE performance agency for D2C e-commerce brands. Built by D9.

**Front-end only.** No backend, no real ads, no real AI calls. All brands (Oud & Amber, Sahra Skin, Dune Active, Qahwa House), people and numbers are fictional demo data. Arabic copy should be checked by a native speaker.

Access code on the start screen: `vikst2027` (a demo gate, not real security). Change it in `src/App.tsx`.

## Modules
| Route | Module |
|---|---|
| `/` | Command Center (manager dashboard, live agent feed, approvals) |
| `/agents` | AI Workforce (all agents, SOP → agent) |
| `/team` | Team & Capacity |
| `/strategy` | Strategy & Briefs (Competitor Radar, Angle Bank, Brief Builder) |
| `/creative` | Creative Studio (statics, EN/AR, formats, Brand QA) |
| `/video` | Video Studio (AI cuts, hooks, subtitles) |
| `/launch` | Launch Center (setup, naming, pre-flight, launch) |
| `/optimize` | Media Buying & Optimization Copilot |
| `/support` | Customer Support (comments + DMs, EN/AR replies) |
| `/reports` | Client Reports |
| `/portal` | Client Portal preview |
| `/capacity` | ROI & Capacity Calculator |
| `/settings` | Theme switcher + connections |

## Re-theming
All colours, radius and fonts are CSS variables in `src/index.css` (`[data-theme="..."]` blocks). Add or change a block to restyle the whole app. Mock data lives in `src/data/mock.ts`.

## Run locally
```
npm install
npm run dev
```
Stack: Vite, React, TypeScript, Tailwind CSS v4, Motion, Recharts, lucide-react. Deploys to Vercel as a static site (`vercel.json` handles SPA routes).
