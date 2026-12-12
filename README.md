# VIKST OS (prototype)

Clickable front-end prototype of an AI operating system for VIKST, a UAE performance agency for D2C e-commerce brands. Built by D9.

**Front-end only.** No backend, no real ads, no real AI calls. All brands (Oud & Amber, Sahra Skin, Dune Active, Qahwa House), people and numbers are fictional demo data. Arabic copy should be checked by a native speaker.

**Demo sign-in.** Every role has a demo account (listed on the sign-in screen). Password `Vikst2027!`, 2FA code `246810`. Sign-in and permissions run in the browser for this prototype only; the production build needs a real auth backend.

## Roles
Viktor (Owner / Admin) sees everything: business dashboard, Capacity planner, Team & Access (add employees, roles and permissions, security, audit log). Employees (creative lead, designer, video editor, media buyer, strategist, account manager, community manager) only see the modules and clients their role allows, with their own dashboard and KPIs.

## Modules
| Route | Module |
|---|---|
| `/` | Dashboard (owner: business overview; employees: my KPIs, tasks, agents) |
| `/tasks` | Task board (drag and drop, agent-created tasks) |
| `/clients`, `/clients/:id` | Clients with overview, competitors, ads, team |
| `/strategy` | Strategy & Briefs |
| `/creative` | Creative Engine (sends approved batches to Launch Center) |
| `/video` | Video Studio |
| `/launch` | Launch Center (incoming batches, setup, pre-flight, launch) |
| `/optimize` | Media Buying copilot |
| `/support` | Customer Support |
| `/reports`, `/portal` | Client Reports, Client Portal preview |
| `/agents` | Automations by layer, built and maintained by D9 (hover a layer to highlight them) |
| `/capacity` | Capacity planner: load per role, bottleneck, room for new clients, hires needed |
| `/clients/:id` → Accounts | Client ad accounts (Meta, TikTok, Snapchat, Google), Shopify, Drive, WhatsApp, with verification checks |
| `/settings` | Personal connections per employee (Google Drive, Gmail, Calendar, WhatsApp, Slack) |
| `/access` | Team & Access (owner only) |

## Re-theming
All colours, radius and fonts are CSS variables in `src/index.css` (`[data-theme="dark"]` and `[data-theme="light"]`). Add or change a block to restyle the whole app. Mock data lives in `src/data/mock.ts`.

## Run locally
```
npm install
npm run dev
```
Stack: Vite, React, TypeScript, Tailwind CSS v4, Motion, Recharts, lucide-react. Deploys to Vercel as a static site (`vercel.json` handles SPA routes).
