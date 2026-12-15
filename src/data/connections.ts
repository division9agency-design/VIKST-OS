// Connections: which client accounts and which personal tools are linked.
// In the real build these are OAuth connections; tokens live encrypted on the server, never in the browser.

export type Platform = 'Meta' | 'TikTok' | 'Snapchat' | 'Google'

export type AdAccount = {
  platform: Platform
  accountId: string
  accountName: string
  currency: string
  identity: string // Facebook page / IG handle / TikTok profile
  pixel: string
  access: 'Advertiser' | 'Admin' | 'Analyst'
  payment: 'ok' | 'issue'
  status: 'verified' | 'needs_attention' | 'not_connected'
  lastCheck: string
}

export type ClientConnections = {
  ads: AdAccount[]
  shopify: { store: string; status: 'connected' | 'not_connected' }
  drive: { folder: string; status: 'connected' | 'not_connected' }
  whatsapp: { group: string; status: 'connected' | 'not_connected' }
}

const acc = (platform: Platform, accountId: string, accountName: string, identity: string, pixel: string, extra: Partial<AdAccount> = {}): AdAccount => ({
  platform, accountId, accountName, currency: 'AED', identity, pixel, access: 'Advertiser', payment: 'ok', status: 'verified', lastCheck: 'Today 08:00', ...extra,
})

export const seedClientConnections: Record<string, ClientConnections> = {
  'oud-amber': {
    ads: [
      acc('Meta', 'act_2841 0937 5512', 'Oud & Amber | UAE | AED', 'Oud & Amber · @oudandamber', 'OA Pixel · oudandamber.ae'),
      acc('TikTok', '7291 4408 1120', 'Oud & Amber TT UAE', '@oudandamber', 'OA TikTok Pixel'),
      acc('Snapchat', 'c1a9-44f0-snap', 'Oud & Amber Snap', 'oudandamber', 'OA Snap Pixel'),
    ],
    shopify: { store: 'oudandamber.myshopify.com', status: 'connected' },
    drive: { folder: 'Clients / Oud & Amber', status: 'connected' },
    whatsapp: { group: 'VIKST x Oud & Amber', status: 'connected' },
  },
  'sahra-skin': {
    ads: [
      acc('Meta', 'act_3307 1185 2046', 'Sahra Skin | GCC | AED', 'Sahra Skin · @sahraskin', 'Sahra Pixel · sahraskin.com'),
      acc('TikTok', '7302 9917 4431', 'Sahra Skin TikTok', '@sahraskin', 'Sahra TikTok Pixel', { payment: 'issue', status: 'needs_attention', lastCheck: 'Today 08:00' }),
    ],
    shopify: { store: 'sahraskin.myshopify.com', status: 'connected' },
    drive: { folder: 'Clients / Sahra Skin', status: 'connected' },
    whatsapp: { group: 'Sahra x VIKST', status: 'connected' },
  },
  'dune-active': {
    ads: [
      acc('Meta', 'act_1950 6624 8873', 'Dune Active | UAE | AED', 'Dune Active · @duneactive', 'Dune Pixel · duneactive.ae'),
      acc('Google', '482-119-3307', 'Dune Active Search', 'duneactive.ae', 'GA4 · duneactive.ae'),
    ],
    shopify: { store: 'duneactive.myshopify.com', status: 'connected' },
    drive: { folder: 'Clients / Dune Active', status: 'connected' },
    whatsapp: { group: '', status: 'not_connected' },
  },
  'qahwa-house': {
    ads: [
      acc('Meta', 'act_4418 2093 7710', 'Qahwa House | UAE | AED', 'Qahwa House · @qahwahouse', 'Qahwa Pixel · qahwahouse.ae'),
      acc('TikTok', '', '', '', '', { status: 'not_connected', lastCheck: 'Never' }),
    ],
    shopify: { store: 'qahwahouse.myshopify.com', status: 'connected' },
    drive: { folder: '', status: 'not_connected' },
    whatsapp: { group: 'Qahwa House team', status: 'connected' },
  },
  'noor-atelier': {
    ads: [
      acc('Meta', 'act_6120 4471 3398', 'Noor Atelier | UAE | AED', 'Noor Atelier · @nooratelier', 'Noor Pixel · nooratelier.ae'),
      acc('Snapchat', '9a44-12be-snap', 'Noor Atelier Snap', 'nooratelier', 'Noor Snap Pixel'),
    ],
    shopify: { store: 'nooratelier.myshopify.com', status: 'connected' },
    drive: { folder: 'Clients / Noor Atelier', status: 'connected' },
    whatsapp: { group: 'Noor x VIKST', status: 'connected' },
  },
  'bayt-living': {
    ads: [acc('Meta', 'act_7731 0285 6640', 'Bayt Living | UAE | AED', 'Bayt Living · @baytliving', 'Bayt Pixel · baytliving.ae')],
    shopify: { store: 'baytliving.myshopify.com', status: 'connected' },
    drive: { folder: 'Clients / Bayt Living', status: 'connected' },
    whatsapp: { group: 'Bayt Living team', status: 'connected' },
  },
  'marsa-swim': {
    ads: [
      acc('Meta', 'act_8045 3317 2209', 'Marsa Swim | GCC | AED', 'Marsa Swim · @marsaswim', 'Marsa Pixel · marsaswim.com'),
      acc('TikTok', '7318 5520 9064', 'Marsa Swim TikTok', '@marsaswim', 'Marsa TikTok Pixel'),
    ],
    shopify: { store: 'marsaswim.myshopify.com', status: 'connected' },
    drive: { folder: 'Clients / Marsa Swim', status: 'connected' },
    whatsapp: { group: 'Marsa x VIKST', status: 'connected' },
  },
  'zafran-pantry': {
    ads: [
      acc('Meta', 'act_9902 6618 4415', 'Zafran Pantry | UAE | AED', 'Zafran Pantry · @zafranpantry', 'Zafran Pixel · zafranpantry.ae'),
      acc('Snapchat', '3c71-80d2-snap', 'Zafran Snap', 'zafranpantry', 'Zafran Snap Pixel'),
    ],
    shopify: { store: 'zafranpantry.myshopify.com', status: 'connected' },
    drive: { folder: 'Clients / Zafran Pantry', status: 'connected' },
    whatsapp: { group: 'Zafran orders', status: 'connected' },
  },
}

export const emptyClientConnections = (): ClientConnections => ({
  ads: [acc('Meta', '', '', '', '', { status: 'not_connected', lastCheck: 'Never' })],
  shopify: { store: '', status: 'not_connected' },
  drive: { folder: '', status: 'not_connected' },
  whatsapp: { group: '', status: 'not_connected' },
})

export type PersonalTool = 'google_drive' | 'gmail' | 'google_calendar' | 'whatsapp' | 'slack' | 'loom' | 'figma' | 'notion' | 'canva'
export const personalTools: { id: PersonalTool; label: string; desc: string; scope: string; icon: string }[] = [
  { id: 'google_calendar', label: 'Google Calendar', desc: 'Your week, client calls and deadlines in one planner.', scope: 'Events you choose to sync', icon: 'calendar' },
  { id: 'google_drive', label: 'Google Drive', desc: 'Pick up client assets and save finished work in the right client folder.', scope: 'Only folders you select', icon: 'drive' },
  { id: 'gmail', label: 'Gmail', desc: 'Send approvals and reports from your own address.', scope: 'Send + read threads you link', icon: 'gmail' },
  { id: 'whatsapp', label: 'WhatsApp Business', desc: 'Client questions arrive as tasks, replies go back to the same chat.', scope: 'Client groups you are in', icon: 'whatsapp' },
  { id: 'slack', label: 'Slack', desc: 'Notifications for tasks, approvals and alerts.', scope: 'Notifications only', icon: 'slack' },
  { id: 'loom', label: 'Loom', desc: 'Record walkthroughs and attach them to tasks or SOPs.', scope: 'Videos you share', icon: 'loom' },
  { id: 'figma', label: 'Figma', desc: 'Open brand files and templates next to the Creative Engine.', scope: 'Files you open', icon: 'figma' },
  { id: 'canva', label: 'Canva', desc: 'Bring your Canva designs, end cards and templates into the Creative Engine and Video Studio.', scope: 'Designs and brand kits you pick', icon: 'canva' },
  { id: 'notion', label: 'Notion', desc: 'Link briefs and notes to clients.', scope: 'Pages you share', icon: 'notion' },
]

export const seedUserConnections: Record<string, PersonalTool[]> = {
  u0: ['google_drive', 'gmail', 'google_calendar', 'whatsapp', 'canva'],
}
