// All data in this prototype is fictional. Brands, people and numbers are invented for demo purposes.

export type Product = { name: string; price: number; shape: 'bottle' | 'jar' | 'tube' | 'shoe' | 'bag' | 'cup' | 'box' | 'garment'; photo?: string; sku?: string; stock?: number }

export type Brand = {
  id: string
  name: string
  category: string
  city: string
  initials: string
  colors: { bg: string; fg: string; accent: string }
  roas: number
  spend: number // AED / month
  revenue: number // AED / month
  status: 'Scaling' | 'Testing' | 'Stable' | 'Needs attention'
  products: Product[]
  headlines: { en: string; ar: string }[]
  lead: string
  modelPhoto?: string
}

export const brands: Brand[] = [
  {
    id: 'oud-amber',
    name: 'Oud & Amber',
    category: 'Luxury fragrance',
    city: 'Dubai',
    initials: 'OA',
    colors: { bg: '#1d140f', fg: '#f3e6d3', accent: '#c99a5b' },
    roas: 4.6,
    spend: 182000,
    revenue: 837200,
    status: 'Scaling',
    products: [
      { name: 'Royal Oud 100ml', price: 690, shape: 'bottle' },
      { name: 'Amber Nights 50ml', price: 420, shape: 'bottle' },
      { name: 'Discovery Set', price: 260, shape: 'bag' },
    ],
    headlines: [
      { en: 'A scent that lasts all day', ar: 'عطر يدوم طوال اليوم' },
      { en: 'Discover the new collection', ar: 'اكتشف المجموعة الجديدة' },
      { en: 'Crafted for the evening', ar: 'صُنع للمساء' },
    ],
    lead: 'Sara K.',
  },
  {
    id: 'sahra-skin',
    name: 'Sahra Skin',
    category: 'Skincare for hot climates',
    city: 'Abu Dhabi',
    initials: 'SS',
    colors: { bg: '#f4e4d8', fg: '#3b2a22', accent: '#e07a5f' },
    roas: 3.4,
    spend: 96000,
    revenue: 326400,
    status: 'Testing',
    products: [
      { name: 'Hydra Shield SPF50', price: 145, shape: 'tube' },
      { name: 'Desert Dew Serum', price: 210, shape: 'bottle' },
      { name: 'Night Repair Cream', price: 185, shape: 'jar' },
    ],
    headlines: [
      { en: 'Glow through the summer heat', ar: 'إشراقة رغم حرارة الصيف' },
      { en: 'Made for UAE weather', ar: 'مصمم لطقس الإمارات' },
      { en: '20% off this week', ar: 'خصم ٢٠٪ هذا الأسبوع' },
    ],
    lead: 'Omar H.',
  },
  {
    id: 'dune-active',
    name: 'Dune Active',
    category: 'Performance sportswear',
    city: 'Dubai',
    initials: 'DA',
    colors: { bg: '#111317', fg: '#f2f4f7', accent: '#d6ff4f' },
    roas: 2.1,
    spend: 124000,
    revenue: 260400,
    status: 'Needs attention',
    products: [
      { name: 'Dune Runner 2', price: 449, shape: 'shoe' },
      { name: 'Heat Tech Tee', price: 129, shape: 'bag' },
      { name: 'Trail Bottle', price: 89, shape: 'bottle' },
    ],
    headlines: [
      { en: 'Built for 45°C runs', ar: 'صُمم للجري في ٤٥ درجة' },
      { en: 'Move without limits', ar: 'تحرك بلا حدود' },
      { en: 'Free delivery across the UAE', ar: 'توصيل مجاني في جميع أنحاء الإمارات' },
    ],
    lead: 'Lina M.',
  },
  {
    id: 'qahwa-house',
    name: 'Qahwa House',
    category: 'Specialty coffee subscriptions',
    city: 'Sharjah',
    initials: 'QH',
    colors: { bg: '#2b3a2f', fg: '#f6efe2', accent: '#e3b35b' },
    roas: 3.9,
    spend: 58000,
    revenue: 226200,
    status: 'Stable',
    products: [
      { name: 'Signature Blend 1kg', price: 140, shape: 'bag' },
      { name: 'Cardamom Roast', price: 95, shape: 'bag' },
      { name: 'Ceramic Cup Set', price: 120, shape: 'cup' },
    ],
    headlines: [
      { en: 'Fresh coffee, every month', ar: 'قهوة طازجة كل شهر' },
      { en: 'Your first bag is on us', ar: 'الكيس الأول علينا' },
      { en: 'Roasted in the UAE', ar: 'محمصة في الإمارات' },
    ],
    lead: 'Sara K.',
  },
  {
    id: 'noor-atelier',
    name: 'Noor Atelier',
    category: 'Fine jewellery',
    city: 'Dubai',
    initials: 'NA',
    colors: { bg: '#f4eee6', fg: '#2a2420', accent: '#a9824a' },
    roas: 5.2,
    spend: 74000,
    revenue: 384800,
    status: 'Scaling',
    products: [
      { name: 'Crescent Pendant 18k', price: 2450, shape: 'box' },
      { name: 'Pearl Drop Earrings', price: 1180, shape: 'box' },
      { name: 'Hilal Gold Cuff', price: 3900, shape: 'box' },
    ],
    headlines: [
      { en: 'Gold that tells your story', ar: 'ذهب يحكي قصتك' },
      { en: 'Hand-finished in Dubai', ar: 'مصنوع يدوياً في دبي' },
      { en: 'The Eid gift she keeps forever', ar: 'هدية العيد التي تبقى للأبد' },
    ],
    lead: 'Hamza B.',
  },
  {
    id: 'bayt-living',
    name: 'Bayt Living',
    category: 'Home fragrance & decor',
    city: 'Dubai',
    initials: 'BL',
    colors: { bg: '#e8e3da', fg: '#2e3832', accent: '#5f8370' },
    roas: 3.1,
    spend: 42000,
    revenue: 130200,
    status: 'Stable',
    products: [
      { name: 'Oud Reed Diffuser', price: 210, shape: 'bottle' },
      { name: 'Linen & Musk Candle', price: 145, shape: 'jar' },
      { name: 'Ceramic Bakhoor Burner', price: 320, shape: 'cup' },
    ],
    headlines: [
      { en: 'Make home smell like home', ar: 'اجعل بيتك برائحة البيت' },
      { en: 'Bakhoor, made modern', ar: 'البخور بلمسة عصرية' },
      { en: 'Free delivery over AED 200', ar: 'توصيل مجاني للطلبات فوق ٢٠٠ درهم' },
    ],
    lead: 'Omar H.',
  },
  {
    id: 'marsa-swim',
    name: 'Marsa Swim',
    category: 'Modest & resort swimwear',
    city: 'Abu Dhabi',
    initials: 'MS',
    colors: { bg: '#0f3b49', fg: '#f6efe4', accent: '#f0a35e' },
    roas: 2.7,
    spend: 61000,
    revenue: 164700,
    status: 'Testing',
    products: [
      { name: 'Coral Long-Sleeve Swimsuit', price: 390, shape: 'garment' },
      { name: 'Sand Wrap Set', price: 340, shape: 'garment' },
      { name: 'Linen Beach Kaftan', price: 280, shape: 'garment' },
    ],
    headlines: [
      { en: 'Covered, cool and confident', ar: 'محتشمة، مرتاحة وواثقة' },
      { en: 'Made for 40°C beach days', ar: 'مصممة لأيام الشاطئ في ٤٠ درجة' },
      { en: 'New resort drop is live', ar: 'مجموعة المنتجع الجديدة متوفرة الآن' },
    ],
    lead: 'Lina M.',
  },
  {
    id: 'zafran-pantry',
    name: 'Zafran Pantry',
    category: 'Gourmet dates & saffron gifts',
    city: 'Sharjah',
    initials: 'ZP',
    colors: { bg: '#3a1e1a', fg: '#f7ead6', accent: '#e0a23a' },
    roas: 4.1,
    spend: 38000,
    revenue: 155800,
    status: 'Scaling',
    products: [
      { name: 'Medjool Gift Box 1kg', price: 165, shape: 'box' },
      { name: 'Persian Saffron 3g', price: 95, shape: 'jar' },
      { name: 'Ramadan Hamper', price: 480, shape: 'bag' },
    ],
    headlines: [
      { en: 'The gift every majlis loves', ar: 'الهدية التي يحبها كل مجلس' },
      { en: 'Hand-picked Medjool dates', ar: 'تمور مجدول مختارة يدوياً' },
      { en: 'Order by 2pm, delivered today', ar: 'اطلب قبل ٢ ظهراً واستلم اليوم' },
    ],
    lead: 'Elena V.',
  },
]

// Registry: the app keeps this in sync with clients in state, so added clients and uploaded photos work everywhere.
let registry: Brand[] = brands
export const setBrandRegistry = (list: Brand[]) => { registry = list }
export const allBrands = () => registry
export const brandById = (id: string) => registry.find((b) => b.id === id) ?? registry[0]

export type Agent = {
  id: string
  name: string
  role: string
  module: string
  status: 'running' | 'idle' | 'waiting' | 'off'
  dept: DeptId
  icon: string
  suggested?: boolean
  runsToday: number
  hoursSavedMonth: number
  replaces: string
  layers: LayerId[]
  supervisor: RoleId
  trigger: string
  tools: string[]
}

export type DeptId = 'growth' | 'strategy' | 'creative' | 'media' | 'care' | 'ops'

export const departments: { id: DeptId; label: string; desc: string }[] = [
  { id: 'strategy', label: 'Strategy', desc: 'Research, angles and briefs' },
  { id: 'creative', label: 'Creative', desc: 'Statics, video and copy' },
  { id: 'media', label: 'Media buying', desc: 'Launch, optimise, protect' },
  { id: 'care', label: 'Client care', desc: 'Support, reports and calls' },
  { id: 'growth', label: 'New business', desc: 'Find and win new clients' },
  { id: 'ops', label: 'Operations & finance', desc: 'Tasks, capacity and invoices' },
]

export type LayerId = 'strategy' | 'photo' | 'video' | 'launch' | 'media' | 'support' | 'reporting' | 'ops'

export const layers: { id: LayerId; label: string; desc: string }[] = [
  { id: 'strategy', label: 'Strategy', desc: 'Research, angles and briefs' },
  { id: 'photo', label: 'Photo', desc: 'Static ads via Creative Engine' },
  { id: 'video', label: 'Video', desc: 'Editing, hooks and subtitles' },
  { id: 'launch', label: 'Launch', desc: 'Campaign build and go-live' },
  { id: 'media', label: 'Media buying', desc: 'Optimisation and budgets' },
  { id: 'support', label: 'Support', desc: 'Comments, DMs and customers' },
  { id: 'reporting', label: 'Reporting', desc: 'Client reports and insights' },
  { id: 'ops', label: 'Operations', desc: 'Tasks, QA and account health' },
]

export const agents: Agent[] = [
  { id: 'g1', dept: 'growth', name: 'Prospect Finder', role: 'Finds UAE D2C brands whose ads leave money on the table: no Arabic, one format, creatives older than 30 days', module: 'New business', status: 'off', runsToday: 0, hoursSavedMonth: 0, replaces: 'Sales', layers: ['ops'], supervisor: 'owner', trigger: 'Every Monday', tools: ['Meta Ad Library', 'Shopify', 'Google'], icon: 'google', suggested: true },
  { id: 'g2', dept: 'growth', name: 'Ad Audit Writer', role: 'Writes a one-page audit of a prospect\'s live ads, with three quick wins', module: 'New business', status: 'off', runsToday: 0, hoursSavedMonth: 0, replaces: 'Sales', layers: ['ops'], supervisor: 'owner', trigger: 'When a prospect is picked', tools: ['Meta Ad Library', 'Google Docs'], icon: 'meta', suggested: true },
  { id: 'g3', dept: 'growth', name: 'First Email', role: 'Drafts a short, personal first email with the audit attached. You press send', module: 'New business', status: 'off', runsToday: 0, hoursSavedMonth: 0, replaces: 'Sales', layers: ['ops'], supervisor: 'owner', trigger: 'After an audit', tools: ['Gmail'], icon: 'gmail', suggested: true },
  { id: 'g4', dept: 'growth', name: 'Proposal Writer', role: 'Turns a discovery call into a priced proposal in VIKST style', module: 'New business', status: 'off', runsToday: 0, hoursSavedMonth: 0, replaces: 'Sales', layers: ['ops'], supervisor: 'owner', trigger: 'After a call', tools: ['Google Docs', 'Meet'], icon: 'docs', suggested: true },
  { id: 'g5', dept: 'growth', name: 'Onboarding Agent', role: 'Sets up Drive folders, brand kit, ad account access requests and the kickoff agenda', module: 'Clients', status: 'running', runsToday: 2, hoursSavedMonth: 9, replaces: 'Account management', layers: ['ops'], supervisor: 'account_manager', trigger: 'When a client signs', tools: ['Google Drive', 'Meta Business'], icon: 'drive' },
  { id: 'g6', dept: 'growth', name: 'Upsell Spotter', role: 'Spots clients ready for an extra channel, more creatives or a bigger retainer', module: 'Clients', status: 'off', runsToday: 0, hoursSavedMonth: 0, replaces: 'Account management', layers: ['ops', 'reporting'], supervisor: 'owner', trigger: 'Monthly', tools: ['Shopify', 'Meta Ads'], icon: 'shopify', suggested: true },
  { id: 'a6', dept: 'strategy', name: 'Competitor Radar', role: 'Scans ad libraries daily for new competitor ads and angles', module: 'Strategy', status: 'running', runsToday: 12, hoursSavedMonth: 14, replaces: 'Creative strategy', layers: ['strategy'], supervisor: 'strategist', trigger: 'Every 6 hours', tools: ['Meta Ad Library', 'TikTok Creative Center'], icon: 'meta' },
  { id: 's1', dept: 'strategy', name: 'Review Miner', role: 'Reads product reviews and support chats and turns customer words into ad angles', module: 'Strategy', status: 'off', runsToday: 0, hoursSavedMonth: 0, replaces: 'Creative strategy', layers: ['strategy'], supervisor: 'strategist', trigger: 'Weekly', tools: ['Shopify', 'WhatsApp'], icon: 'shopify', suggested: true },
  { id: 's2', dept: 'strategy', name: 'Trend Scout', role: 'Finds sounds, formats and hooks trending in the UAE this week', module: 'Strategy', status: 'running', runsToday: 6, hoursSavedMonth: 8, replaces: 'Creative strategy', layers: ['strategy', 'video'], supervisor: 'strategist', trigger: 'Daily 08:00', tools: ['TikTok Creative Center'], icon: 'tiktok' },
  { id: 's3', dept: 'strategy', name: 'Season Planner', role: 'Plans Ramadan, Eid, White Friday, DSF and National Day pushes six weeks ahead', module: 'Strategy', status: 'off', runsToday: 0, hoursSavedMonth: 0, replaces: 'Creative strategy', layers: ['strategy'], supervisor: 'strategist', trigger: 'Six weeks before each season', tools: ['Google Calendar', 'Shopify'], icon: 'calendar', suggested: true },
  { id: 'a7', dept: 'strategy', name: 'Brief Writer', role: 'Turns a chosen angle into a full creative brief and shotlist', module: 'Strategy', status: 'waiting', runsToday: 9, hoursSavedMonth: 19, replaces: 'Creative strategy', layers: ['strategy', 'photo', 'video'], supervisor: 'strategist', trigger: 'When an angle is approved', tools: ['Brand kits', 'Google Docs'], icon: 'docs' },
  { id: 'a14', dept: 'strategy', name: 'Insight Agent', role: 'Feeds winning patterns from live ads back into new briefs', module: 'Strategy', status: 'running', runsToday: 17, hoursSavedMonth: 11, replaces: 'Creative strategy', layers: ['strategy', 'media', 'reporting'], supervisor: 'strategist', trigger: 'Daily 07:00', tools: ['Meta Ads', 'TikTok Ads'], icon: 'meta' },
  { id: 's4', dept: 'strategy', name: 'Offer Tester', role: 'Suggests bundles and offers to test, based on margin and order value', module: 'Strategy', status: 'off', runsToday: 0, hoursSavedMonth: 0, replaces: 'Creative strategy', layers: ['strategy', 'media'], supervisor: 'strategist', trigger: 'Every two weeks', tools: ['Shopify'], icon: 'shopify', suggested: true },
  { id: 'a1', dept: 'creative', name: 'Static Agent', role: 'Renders static ads from brand kit, packshots and approved copy', module: 'Creative Engine', status: 'running', runsToday: 214, hoursSavedMonth: 96, replaces: 'Graphic design', layers: ['photo'], supervisor: 'creative_lead', trigger: 'When a brief is approved', tools: ['Creative Engine', 'Shopify', 'Google Drive'], icon: 'engine' },
  { id: 'a2', dept: 'creative', name: 'Resize Agent', role: 'Adapts every creative to 1:1, 4:5 and 9:16 safely', module: 'Creative Engine', status: 'running', runsToday: 642, hoursSavedMonth: 31, replaces: 'Graphic design', layers: ['photo', 'video'], supervisor: 'creative_lead', trigger: 'After every render', tools: ['Creative Engine'], icon: 'engine' },
  { id: 'c1', dept: 'creative', name: 'Arabic Copy Agent', role: 'Writes native Gulf Arabic headlines, not word-for-word translations', module: 'Creative Engine', status: 'running', runsToday: 48, hoursSavedMonth: 14, replaces: 'Copywriting', layers: ['photo', 'video'], supervisor: 'creative_lead', trigger: 'With every new headline', tools: ['Brand kits'], icon: 'docs' },
  { id: 'c2', dept: 'creative', name: 'Hook Writer', role: 'Writes ten opening lines per video, based on what wins now', module: 'Video Studio', status: 'running', runsToday: 22, hoursSavedMonth: 10, replaces: 'Creative strategy', layers: ['video'], supervisor: 'video_editor', trigger: 'When footage is uploaded', tools: ['TikTok Ads', 'Meta Ads'], icon: 'tiktok' },
  { id: 'a4', dept: 'creative', name: 'Video Cut Agent', role: 'Finds the strongest moments in raw footage and cuts hook variants', module: 'Video Studio', status: 'running', runsToday: 38, hoursSavedMonth: 64, replaces: 'Video editing', layers: ['video'], supervisor: 'video_editor', trigger: 'When footage lands in Drive', tools: ['Google Drive', 'Transcription'], icon: 'drive' },
  { id: 'a5', dept: 'creative', name: 'Subtitle Agent', role: 'Adds English and Arabic subtitles in brand style', module: 'Video Studio', status: 'idle', runsToday: 41, hoursSavedMonth: 22, replaces: 'Video editing', layers: ['video'], supervisor: 'video_editor', trigger: 'After every cut', tools: ['Transcription', 'Translation'], icon: 'youtube' },
  { id: 'a3', dept: 'creative', name: 'Brand QA Agent', role: 'Checks logo size, colours, claims and copy length on every asset', module: 'Creative Engine', status: 'running', runsToday: 856, hoursSavedMonth: 18, replaces: 'Review', layers: ['photo', 'video', 'ops'], supervisor: 'creative_lead', trigger: 'After every render', tools: ['Brand kits'], icon: 'engine' },
  { id: 'c3', dept: 'creative', name: 'Creator Scout', role: 'Finds UAE UGC creators who fit the brand and sends them the brief', module: 'Video Studio', status: 'off', runsToday: 0, hoursSavedMonth: 0, replaces: 'Production', layers: ['video'], supervisor: 'creative_lead', trigger: 'When a brief needs UGC', tools: ['Instagram', 'TikTok'], icon: 'instagram', suggested: true },
  { id: 'a8', dept: 'media', name: 'Launch Agent', role: 'Builds campaigns with naming, audiences and UTMs, and runs the pre-flight', module: 'Launch Center', status: 'idle', runsToday: 6, hoursSavedMonth: 21, replaces: 'Media buying', layers: ['launch', 'photo', 'video'], supervisor: 'media_buyer', trigger: 'When a batch is approved', tools: ['Meta Ads', 'TikTok Ads', 'Snapchat Ads'], icon: 'meta' },
  { id: 'a9', dept: 'media', name: 'Optimization Copilot', role: 'Watches every ad and proposes pause, scale and refresh actions', module: 'Media Buying', status: 'running', runsToday: 288, hoursSavedMonth: 38, replaces: 'Media buying', layers: ['media'], supervisor: 'media_buyer', trigger: 'Every 30 minutes', tools: ['Meta Ads', 'TikTok Ads'], icon: 'meta' },
  { id: 'a10', dept: 'media', name: 'Budget Pacer', role: 'Keeps daily spend on plan per client and channel', module: 'Media Buying', status: 'running', runsToday: 96, hoursSavedMonth: 9, replaces: 'Media buying', layers: ['media', 'launch'], supervisor: 'media_buyer', trigger: 'Hourly', tools: ['Meta Ads', 'TikTok Ads'], icon: 'meta' },
  { id: 'm1', dept: 'media', name: 'Stock Watch', role: 'Pauses ads when a product sells out and restarts them when it is back', module: 'Media Buying', status: 'off', runsToday: 0, hoursSavedMonth: 0, replaces: 'Media buying', layers: ['media'], supervisor: 'media_buyer', trigger: 'Every 15 minutes', tools: ['Shopify', 'Meta Ads'], icon: 'shopify', suggested: true },
  { id: 'm2', dept: 'media', name: 'Pixel Watchdog', role: 'Checks pixel and Conversions API events every hour and alerts on drops', module: 'Media Buying', status: 'running', runsToday: 24, hoursSavedMonth: 6, replaces: 'Media buying', layers: ['media'], supervisor: 'media_buyer', trigger: 'Hourly', tools: ['Meta Events Manager', 'Google Analytics'], icon: 'analytics' },
  { id: 'm3', dept: 'media', name: 'Policy Guard', role: 'Catches rejected ads and account warnings and drafts the appeal', module: 'Media Buying', status: 'off', runsToday: 0, hoursSavedMonth: 0, replaces: 'Media buying', layers: ['media', 'launch'], supervisor: 'media_buyer', trigger: 'On every rejection', tools: ['Meta Ads', 'TikTok Ads'], icon: 'meta', suggested: true },
  { id: 'm4', dept: 'media', name: 'Landing Page Checker', role: 'Checks speed, price and stock on the page behind every live ad', module: 'Media Buying', status: 'off', runsToday: 0, hoursSavedMonth: 0, replaces: 'Media buying', layers: ['media'], supervisor: 'media_buyer', trigger: 'Daily 06:00', tools: ['Shopify', 'Chrome'], icon: 'chrome', suggested: true },
  { id: 'm5', dept: 'media', name: 'Feed Fixer', role: 'Cleans product titles and images in the catalog used by catalog ads', module: 'Media Buying', status: 'running', runsToday: 3, hoursSavedMonth: 7, replaces: 'Media buying', layers: ['media'], supervisor: 'media_buyer', trigger: 'Daily', tools: ['Shopify', 'Meta Commerce'], icon: 'shopify' },
  { id: 'a11', dept: 'care', name: 'Comment Agent', role: 'Answers ad comments and DMs in English and Arabic, escalates complaints', module: 'Customer Support', status: 'running', runsToday: 173, hoursSavedMonth: 27, replaces: 'Community management', layers: ['support'], supervisor: 'community', trigger: 'On every comment or DM', tools: ['Instagram', 'Facebook', 'TikTok'], icon: 'instagram' },
  { id: 'k1', dept: 'care', name: 'WhatsApp Agent', role: 'Answers order and delivery questions on the brand\'s WhatsApp', module: 'Customer Support', status: 'running', runsToday: 94, hoursSavedMonth: 21, replaces: 'Community management', layers: ['support'], supervisor: 'community', trigger: 'On every message', tools: ['WhatsApp', 'Shopify'], icon: 'whatsapp' },
  { id: 'k3', dept: 'care', name: 'Approval Chaser', role: 'Reminds clients kindly about creatives waiting for their approval', module: 'Client Portal', status: 'running', runsToday: 5, hoursSavedMonth: 4, replaces: 'Account management', layers: ['reporting', 'support'], supervisor: 'account_manager', trigger: '24 h after sharing', tools: ['WhatsApp', 'Client portal'], icon: 'whatsapp' },
  { id: 'a12', dept: 'care', name: 'Report Agent', role: 'Writes the weekly client report with results and next steps', module: 'Client Reports', status: 'idle', runsToday: 4, hoursSavedMonth: 16, replaces: 'Account management', layers: ['reporting'], supervisor: 'account_manager', trigger: 'Mondays 08:00', tools: ['Meta Ads', 'Shopify', 'Google Sheets'], icon: 'sheets' },
  { id: 'k2', dept: 'care', name: 'Meeting Notes', role: 'Writes notes and to-dos from every client call and puts them in tasks', module: 'Clients', status: 'running', runsToday: 3, hoursSavedMonth: 8, replaces: 'Account management', layers: ['reporting'], supervisor: 'account_manager', trigger: 'After every call', tools: ['Google Meet', 'VIKST OS tasks'], icon: 'meet' },
  { id: 'a13', dept: 'care', name: 'Account Pulse', role: 'Flags at-risk clients early from results and communication', module: 'Clients', status: 'running', runsToday: 24, hoursSavedMonth: 6, replaces: 'Account management', layers: ['ops', 'reporting'], supervisor: 'owner', trigger: 'Daily 09:00', tools: ['All data sources'], icon: 'vikst' },
  { id: 'a15', dept: 'ops', name: 'Task Router', role: 'Creates tasks from agent output and assigns them to the right person', module: 'Operations', status: 'running', runsToday: 61, hoursSavedMonth: 12, replaces: 'Project management', layers: ['ops'], supervisor: 'owner', trigger: 'On every agent result', tools: ['VIKST OS tasks'], icon: 'vikst' },
  { id: 'o1', dept: 'ops', name: 'Capacity Planner', role: 'Balances workload across the team and warns before someone is overbooked', module: 'Capacity', status: 'running', runsToday: 8, hoursSavedMonth: 6, replaces: 'Project management', layers: ['ops'], supervisor: 'owner', trigger: 'Daily 08:00', tools: ['VIKST OS tasks', 'Google Calendar'], icon: 'calendar' },
  { id: 'o2', dept: 'ops', name: 'Invoice Sender', role: 'Sends retainer and performance invoices on the 1st of each month', module: 'Operations', status: 'idle', runsToday: 0, hoursSavedMonth: 5, replaces: 'Finance', layers: ['ops'], supervisor: 'owner', trigger: '1st of the month', tools: ['Xero'], icon: 'xero' },
  { id: 'o3', dept: 'ops', name: 'Spend Reconciler', role: 'Matches ad spend per client account with what was invoiced', module: 'Operations', status: 'off', runsToday: 0, hoursSavedMonth: 0, replaces: 'Finance', layers: ['ops'], supervisor: 'owner', trigger: 'Monthly', tools: ['Meta Ads', 'Xero', 'Google Sheets'], icon: 'sheets', suggested: true },
  { id: 'o4', dept: 'ops', name: 'Payment Chaser', role: 'Follows up on late invoices politely, then tells you', module: 'Operations', status: 'off', runsToday: 0, hoursSavedMonth: 0, replaces: 'Finance', layers: ['ops'], supervisor: 'owner', trigger: '7 days after due date', tools: ['Gmail', 'Xero'], icon: 'gmail', suggested: true },
  { id: 'o5', dept: 'ops', name: 'Friday Report', role: 'One page for Viktor every Friday: revenue, margin, risks and wins', module: 'Operations', status: 'running', runsToday: 1, hoursSavedMonth: 3, replaces: 'Management', layers: ['ops', 'reporting'], supervisor: 'owner', trigger: 'Fridays 16:00', tools: ['All data sources'], icon: 'vikst' },
]

export const totalHoursSaved = agents.reduce((s, a) => s + a.hoursSavedMonth, 0)

export const activityTemplates = [
  'Video Cut Agent created 6 hook variants for Dune Active',
  'Static Agent rendered 48 statics for Oud & Amber (EN + AR)',
  'Brand QA Agent flagged 2 creatives for Sahra Skin: logo too small',
  'Optimization Copilot paused ad "DA_UGC_Hook3" (CPA +62%)',
  'Competitor Radar found 3 new angles in the fragrance category',
  'Comment Agent answered 14 questions on Qahwa House ads',
  'Budget Pacer shifted AED 1,200 to the winning ad set for Sahra Skin',
  'Brief Writer drafted "Summer heat proof" brief for Sahra Skin',
  'Report Agent prepared the weekly report for Qahwa House',
  'Resize Agent adapted 120 creatives to 9:16 for TikTok',
  'Account Pulse: Dune Active ROAS down 3 days in a row, flagged for review',
  'Subtitle Agent added Arabic subtitles to 6 videos for Oud & Amber',
  'Launch Agent passed pre-flight for "QH_Subscription_Jan"',
  'Insight Agent: "price-anchor" hooks win 2.3x on Qahwa House',
]

export const approvals = [
  { id: 'p1', type: 'Creatives', title: '24 statics for Oud & Amber, Royal Oud launch', brand: 'oud-amber', by: 'Static Agent', to: '/creative' },
  { id: 'p2', type: 'Budget', title: 'Raise Sahra Skin winner budget by 20%', brand: 'sahra-skin', by: 'Optimization Copilot', to: '/optimize' },
  { id: 'p3', type: 'Video', title: '6 UGC hook variants for Dune Active', brand: 'dune-active', by: 'Video Cut Agent', to: '/video' },
  { id: 'p4', type: 'Brief', title: '"Summer heat proof" brief, Sahra Skin', brand: 'sahra-skin', by: 'Brief Writer', to: '/strategy' },
  { id: 'p5', type: 'Report', title: 'Weekly report Qahwa House, ready to send', brand: 'qahwa-house', by: 'Report Agent', to: '/reports' },
]

export const team = [
  { name: 'Sara K.', role: 'Creative lead', team: 'Creative', load: 62, aiShare: 71 },
  { name: 'Yusuf A.', role: 'Graphic designer', team: 'Creative', load: 48, aiShare: 78 },
  { name: 'Mia R.', role: 'Graphic designer', team: 'Creative', load: 55, aiShare: 74 },
  { name: 'Karim D.', role: 'Video editor', team: 'Creative', load: 81, aiShare: 52 },
  { name: 'Noor S.', role: 'Video editor', team: 'Creative', load: 67, aiShare: 58 },
  { name: 'Omar H.', role: 'Head of performance', team: 'Marketing', load: 74, aiShare: 44 },
  { name: 'Lina M.', role: 'Media buyer', team: 'Marketing', load: 88, aiShare: 39 },
  { name: 'Jonas P.', role: 'Media buyer', team: 'Marketing', load: 69, aiShare: 47 },
  { name: 'Aisha T.', role: 'Creative strategist', team: 'Marketing', load: 58, aiShare: 61 },
  { name: 'Hamza B.', role: 'Account manager', team: 'Marketing', load: 64, aiShare: 55 },
  { name: 'Elena V.', role: 'Account manager', team: 'Marketing', load: 59, aiShare: 57 },
  { name: 'Rami F.', role: 'Community manager', team: 'Marketing', load: 41, aiShare: 82 },
  { name: 'Dina L.', role: 'Analyst', team: 'Marketing', load: 52, aiShare: 66 },
]

export const hoursTrend = [
  { week: 'W40', manual: 412, ai: 38 },
  { week: 'W41', manual: 398, ai: 61 },
  { week: 'W42', manual: 371, ai: 92 },
  { week: 'W43', manual: 344, ai: 131 },
  { week: 'W44', manual: 318, ai: 168 },
  { week: 'W45', manual: 296, ai: 204 },
  { week: 'W46', manual: 274, ai: 241 },
  { week: 'W47', manual: 251, ai: 279 },
  { week: 'W48', manual: 238, ai: 312 },
  { week: 'W49', manual: 226, ai: 341 },
]

export type Ad = {
  id: string
  name: string
  brand: string
  platform: 'Meta' | 'TikTok' | 'Snapchat'
  status: 'Active' | 'Paused' | 'Learning'
  spend: number
  roas: number
  cpa: number
  ctr: number
  freq: number
  trend: number[]
}

export const ads: Ad[] = [
  { id: 'ad1', name: 'OA_Static_RoyalOud_Lasts_4x5', brand: 'oud-amber', platform: 'Meta', status: 'Active', spend: 18400, roas: 6.1, cpa: 74, ctr: 2.4, freq: 1.9, trend: [4.8, 5.2, 5.6, 5.9, 6.0, 6.1, 6.1] },
  { id: 'ad2', name: 'OA_UGC_Gift_Hook2_9x16', brand: 'oud-amber', platform: 'TikTok', status: 'Active', spend: 12100, roas: 4.2, cpa: 98, ctr: 1.8, freq: 2.2, trend: [3.9, 4.1, 4.3, 4.2, 4.2, 4.3, 4.2] },
  { id: 'ad3', name: 'SS_Static_Heat_20off_1x1', brand: 'sahra-skin', platform: 'Meta', status: 'Active', spend: 9200, roas: 5.3, cpa: 41, ctr: 3.1, freq: 1.6, trend: [3.2, 3.8, 4.4, 4.9, 5.1, 5.2, 5.3] },
  { id: 'ad4', name: 'SS_UGC_Routine_Hook1_9x16', brand: 'sahra-skin', platform: 'Snapchat', status: 'Active', spend: 7400, roas: 1.6, cpa: 128, ctr: 0.9, freq: 4.1, trend: [3.1, 2.8, 2.4, 2.1, 1.9, 1.7, 1.6] },
  { id: 'ad5', name: 'DA_UGC_Hook3_45C_9x16', brand: 'dune-active', platform: 'TikTok', status: 'Active', spend: 14800, roas: 1.2, cpa: 212, ctr: 0.7, freq: 3.4, trend: [2.4, 2.0, 1.8, 1.6, 1.4, 1.3, 1.2] },
  { id: 'ad6', name: 'DA_Static_Runner2_Free_4x5', brand: 'dune-active', platform: 'Meta', status: 'Learning', spend: 3100, roas: 2.9, cpa: 96, ctr: 1.9, freq: 1.2, trend: [0, 1.8, 2.2, 2.5, 2.7, 2.8, 2.9] },
  { id: 'ad7', name: 'QH_Static_FirstBag_1x1', brand: 'qahwa-house', platform: 'Meta', status: 'Active', spend: 8800, roas: 4.4, cpa: 36, ctr: 2.7, freq: 2.0, trend: [4.0, 4.1, 4.3, 4.4, 4.5, 4.4, 4.4] },
  { id: 'ad8', name: 'QH_UGC_Morning_Hook2_9x16', brand: 'qahwa-house', platform: 'Meta', status: 'Paused', spend: 2900, roas: 1.4, cpa: 109, ctr: 0.8, freq: 3.8, trend: [2.0, 1.8, 1.6, 1.5, 1.4, 1.4, 1.4] },
]

export type Recommendation = {
  id: string
  severity: 'high' | 'medium' | 'opportunity'
  brand: string
  adId: string
  title: string
  why: string
  action: string
  impact: string
}

export const recommendations: Recommendation[] = [
  { id: 'r1', severity: 'high', brand: 'sahra-skin', adId: 'ad4', title: 'Creative fatigue on SS_UGC_Routine_Hook1', why: 'Frequency 4.1 and CTR down 38% in 5 days. CPA is 3.1x the account average.', action: 'Pause ad and replace with 2 new hook variants from Video Studio', impact: 'Est. AED 2,900 saved / week' },
  { id: 'r2', severity: 'high', brand: 'dune-active', adId: 'ad5', title: 'DA_UGC_Hook3 is burning budget', why: 'ROAS fell from 2.4 to 1.2 over 7 days while spend kept rising.', action: 'Pause ad, move AED 1,500/day to DA_Static_Runner2', impact: 'Est. +0.6 ROAS on account' },
  { id: 'r3', severity: 'opportunity', brand: 'sahra-skin', adId: 'ad3', title: 'Scale the "Heat 20% off" winner', why: 'ROAS 5.3 and rising for 6 days, frequency still low (1.6).', action: 'Raise ad set budget by 20% (AED 1,800 → 2,160 / day)', impact: 'Est. +AED 11,000 revenue / week' },
  { id: 'r4', severity: 'medium', brand: 'oud-amber', adId: 'ad2', title: 'Arabic version missing for top TikTok ad', why: '41% of Oud & Amber buyers browse in Arabic. Winner only runs in English.', action: 'Generate AR version in Creative Engine and launch as new ad', impact: 'Est. +8–12% conversions' },
  { id: 'r5', severity: 'opportunity', brand: 'qahwa-house', adId: 'ad7', title: 'Duplicate winner to Snapchat', why: 'Same audience profile performs well on Snapchat for similar brands.', action: 'Clone QH_Static_FirstBag to Snapchat with 9:16 resize', impact: 'New channel test, AED 300 / day' },
]

export const competitorAds = [
  { id: 'c1', brand: 'Competitor A (fragrance)', angle: 'Longevity proof', format: 'UGC 9:16', days: 41, hook: '"I sprayed this at 8am. It is now 11pm."', category: 'oud-amber' },
  { id: 'c2', brand: 'Competitor B (fragrance)', angle: 'Gifting', format: 'Static 4:5', days: 18, hook: '"The gift she will actually wear"', category: 'oud-amber' },
  { id: 'c7', brand: 'Competitor G (fragrance)', angle: 'Dupe comparison', format: 'UGC 9:16', days: 37, hook: '"Smells like AED 1,200. Costs AED 380."', category: 'oud-amber' },
  { id: 'c8', brand: 'Competitor H (fragrance)', angle: 'Compliment proof', format: 'Video 4:5', days: 22, hook: '"Three people asked what I was wearing"', category: 'oud-amber' },
  { id: 'c3', brand: 'Competitor C (skincare)', angle: 'Climate problem', format: 'UGC 9:16', days: 63, hook: '"Your SPF is melting off in this heat"', category: 'sahra-skin' },
  { id: 'c6', brand: 'Competitor F (skincare)', angle: 'Routine demo', format: 'Carousel', days: 12, hook: '"3 steps, 2 minutes, all day glow"', category: 'sahra-skin' },
  { id: 'c9', brand: 'Competitor I (skincare)', angle: 'Before and after', format: 'Static 4:5', days: 33, hook: '"Day 1 vs day 28, no filter"', category: 'sahra-skin' },
  { id: 'c4', brand: 'Competitor D (sportswear)', angle: 'Founder story', format: 'Video 4:5', days: 27, hook: '"We tested this in the desert first"', category: 'dune-active' },
  { id: 'c10', brand: 'Competitor J (sportswear)', angle: 'Heat test', format: 'UGC 9:16', days: 44, hook: '"10k at 41°C and still dry"', category: 'dune-active' },
  { id: 'c11', brand: 'Competitor K (sportswear)', angle: 'Community', format: 'Video 9:16', days: 15, hook: '"Saturday 5am, 200 runners, one kit"', category: 'dune-active' },
  { id: 'c5', brand: 'Competitor E (coffee)', angle: 'Price anchor', format: 'Static 1:1', days: 52, hook: '"Less than AED 5 per cup"', category: 'qahwa-house' },
  { id: 'c12', brand: 'Competitor L (coffee)', angle: 'Subscription ease', format: 'UGC 9:16', days: 29, hook: '"I have not bought coffee in 6 months"', category: 'qahwa-house' },
  { id: 'c13', brand: 'Competitor M (jewellery)', angle: 'Gifting', format: 'Static 4:5', days: 34, hook: '"She opened it and went quiet"', category: 'noor-atelier' },
  { id: 'c14', brand: 'Competitor N (jewellery)', angle: 'Craft', format: 'Video 4:5', days: 21, hook: '"14 hours of work in one pendant"', category: 'noor-atelier' },
  { id: 'c15', brand: 'Competitor O (home fragrance)', angle: 'Hosting', format: 'UGC 9:16', days: 29, hook: '"Every guest asks about this smell"', category: 'bayt-living' },
  { id: 'c16', brand: 'Competitor P (home fragrance)', angle: 'Modern bakhoor', format: 'Static 1:1', days: 18, hook: '"Bakhoor for apartments"', category: 'bayt-living' },
  { id: 'c17', brand: 'Competitor Q (swimwear)', angle: 'Fit proof', format: 'UGC 9:16', days: 31, hook: '"Jumped in, nothing moved"', category: 'marsa-swim' },
  { id: 'c18', brand: 'Competitor R (swimwear)', angle: 'Drop urgency', format: 'Static 4:5', days: 9, hook: '"Last drop sold out in 3 days"', category: 'marsa-swim' },
  { id: 'c19', brand: 'Competitor S (gourmet)', angle: 'Ramadan gifting', format: 'Static 4:5', days: 16, hook: '"The box everyone brings to iftar"', category: 'zafran-pantry' },
  { id: 'c20', brand: 'Competitor T (gourmet)', angle: 'Corporate', format: 'Carousel', days: 26, hook: '"50 gift boxes, one WhatsApp message"', category: 'zafran-pantry' },
]

export const angles: Record<string, { title: string; ad?: string; reason: string; score: number }[]> = {
  'oud-amber': [
    { title: 'The 16-hour test', ad: 'Still there at midnight', reason: 'Longevity proof ads run 41+ days in category, none of them in Arabic yet.', score: 92 },
    { title: 'Gift for Eid & Ramadan', ad: 'The gift they will actually wear', reason: 'Seasonal gifting peak in the UAE. Your gift set has 2.3x AOV.', score: 87 },
    { title: 'Niche vs. designer', ad: 'Niche oud, not designer prices', reason: 'Price comparison against designer fragrance builds value perception.', score: 74 },
  ],
  'sahra-skin': [
    { title: 'Summer heat proof', ad: 'Made for 45°C days', reason: 'Climate-problem hooks are the longest running ads in skincare (63 days).', score: 94 },
    { title: '2-minute routine', ad: 'Your whole routine in 2 minutes', reason: 'Routine demos convert best with new customers in your data.', score: 81 },
    { title: 'Dermatologist in Dubai', ad: 'Approved by a Dubai dermatologist', reason: 'Authority angle not yet used by local competitors.', score: 70 },
  ],
  'dune-active': [
    { title: 'Tested at 45°C', ad: 'Tested at 45°C in the desert', reason: 'Founder/desert-test stories outperform product-only ads in sportswear.', score: 89 },
    { title: 'Run club community', ad: 'Dubai\'s run clubs wear Dune', reason: 'Social proof from Dubai run clubs, strong UGC potential.', score: 78 },
    { title: 'Free UAE delivery', ad: 'Free delivery across the UAE', reason: 'Your best static uses this offer, not yet tested in video.', score: 72 },
  ],
  'qahwa-house': [
    { title: 'Less than a café coffee', ad: 'Better than café coffee, for less', reason: 'Price-anchor hooks win 2.3x in your own account.', score: 91 },
    { title: 'Morning ritual', ad: 'Your morning, done right', reason: 'Lifestyle UGC drives subscription sign-ups.', score: 76 },
    { title: 'Roasted locally', ad: 'Roasted in the UAE this week', reason: '"Made in UAE" builds trust for subscriptions.', score: 69 },
  ],
  'noor-atelier': [
    { title: 'A gift for 20 years', ad: 'A gift she keeps for 20 years', reason: 'Gifting hooks run 34+ days in category; your Eid sales are 3x a normal month.', score: 90 },
    { title: 'Made by hand in Dubai', ad: 'Made by hand in Dubai', reason: 'Craft videos hold attention 2x longer than product-only statics.', score: 82 },
    { title: 'Engraved for her', ad: 'Engraved with her name', reason: 'Personalisation is the top question in your DMs.', score: 75 },
  ],
  'bayt-living': [
    { title: 'Guests always ask', ad: 'Guests always ask what it is', reason: 'Hosting angle is the longest running ad in home fragrance (29 days).', score: 86 },
    { title: 'Bakhoor without smoke', ad: 'Bakhoor, without the smoke', reason: 'Modern bakhoor is your best converting product page.', score: 79 },
    { title: 'Free delivery over AED 200', ad: 'Free delivery over AED 200', reason: 'Raises AOV; not yet tested in video.', score: 68 },
  ],
  'marsa-swim': [
    { title: 'Coverage that stays put', ad: 'Coverage that stays put', reason: 'Fit-and-coverage UGC drives most saves in modest swim.', score: 88 },
    { title: '40°C beach test', ad: 'Made for a 40°C beach day', reason: 'Climate hooks win across UAE fashion clients.', score: 77 },
    { title: 'Resort drop countdown', ad: 'The resort drop lands Friday', reason: 'Launch urgency doubled CTR on your last drop.', score: 71 },
  ],
  'zafran-pantry': [
    { title: 'Iftar-ready gifts', ad: 'Iftar-ready, beautifully boxed', reason: 'Ramadan gifting peak; competitors started 16 days ago.', score: 93 },
    { title: 'Corporate gifting', ad: 'Gifts your clients will remember', reason: 'B2B orders are 4x AOV and come in through WhatsApp.', score: 84 },
    { title: 'Same-day in Sharjah & Dubai', ad: 'Delivered today in Dubai & Sharjah', reason: 'Delivery promise wins for last-minute gifts.', score: 73 },
  ],
}

export const tickets = [
  { id: 't1', brand: 'oud-amber', channel: 'Instagram comment', lang: 'ar', customer: 'Fatima', text: 'كم سعر العطر؟', translation: 'How much is the perfume?', sentiment: 'neutral', reply: 'Royal Oud 100ml is AED 690. You can order it from the link in our profile.', replyAr: 'سعر عطر رويال عود ١٠٠ مل هو ٦٩٠ درهم. يمكنك الطلب من الرابط في حسابنا.', status: 'Auto-sent' },
  { id: 't2', brand: 'sahra-skin', channel: 'WhatsApp', lang: 'en', customer: 'Priya', text: 'Is the SPF50 ok for sensitive skin? I react to most sunscreens.', translation: '', sentiment: 'neutral', reply: 'Hi Priya! Hydra Shield SPF50 is fragrance-free and made for sensitive skin. If you are unsure, we always suggest a small patch test first. Want a discount code for your first order?', replyAr: '', status: 'Needs approval' },
  { id: 't3', brand: 'dune-active', channel: 'Facebook comment', lang: 'en', customer: 'Mark', text: 'Ordered 9 days ago and still nothing. Terrible service.', translation: '', sentiment: 'negative', reply: 'Hi Mark, we are really sorry about this. We have sent you a DM to check your order number and fix this today.', replyAr: '', status: 'Escalated' },
  { id: 't4', brand: 'qahwa-house', channel: 'Instagram DM', lang: 'en', customer: 'Ahmed', text: 'Can I pause my subscription for one month?', translation: '', sentiment: 'neutral', reply: 'Of course Ahmed! You can pause anytime in your account under "My subscription". Enjoy your break and see you next month', replyAr: '', status: 'Auto-sent' },
  { id: 't5', brand: 'oud-amber', channel: 'TikTok comment', lang: 'en', customer: 'jess.dxb', text: 'Does it really last 16 hours?? 😍', translation: '', sentiment: 'positive', reply: 'It really does! Our customers report 12–16 hours on skin. Try the Discovery Set first if you want to test it', replyAr: '', status: 'Needs approval' },
  { id: 't6', brand: 'sahra-skin', channel: 'Instagram comment', lang: 'ar', customer: 'Mariam', text: 'هل يوجد توصيل إلى العين؟', translation: 'Is there delivery to Al Ain?', sentiment: 'neutral', reply: 'Yes, we deliver to Al Ain within 1–2 days.', replyAr: 'نعم، نوصل إلى العين خلال يوم إلى يومين.', status: 'Auto-sent' },
  { id: 't7', brand: 'noor-atelier', channel: 'Instagram DM', lang: 'en', customer: 'Layla', text: 'Can you engrave initials on the Crescent Pendant before the 20th?', translation: '', sentiment: 'positive', reply: 'Yes, we can engrave up to 3 initials at no extra cost. Order by the 17th and it arrives before the 20th in Dubai.', replyAr: '', status: 'Needs approval' },
  { id: 't8', brand: 'zafran-pantry', channel: 'WhatsApp', lang: 'ar', customer: 'Khalid', text: 'أحتاج ٢٠ صندوق تمر لشركة، هل يوجد خصم؟', translation: 'I need 20 date boxes for a company, is there a discount?', sentiment: 'positive', reply: 'For 20 boxes you get 15% off and free branded ribbons. Shall we send a quote?', replyAr: 'لطلب ٢٠ صندوقاً تحصل على خصم ١٥٪ وأشرطة مطبوعة بشعار شركتكم مجاناً. هل نرسل لك عرض السعر؟', status: 'Needs approval' },
  { id: 't9', brand: 'marsa-swim', channel: 'TikTok comment', lang: 'en', customer: 'hessa.ad', text: 'Is the coral one see-through when wet?', translation: '', sentiment: 'neutral', reply: 'No, it is fully lined and stays opaque in the water. Our model wears size S in the video.', replyAr: '', status: 'Auto-sent' },
  { id: 't10', brand: 'bayt-living', channel: 'Facebook comment', lang: 'en', customer: 'Sam', text: 'My diffuser arrived broken.', translation: '', sentiment: 'negative', reply: 'So sorry Sam. Please send a photo to our WhatsApp and we will ship a replacement today.', replyAr: '', status: 'Escalated' },
]

export const fmtAED = (n: number) => 'AED ' + n.toLocaleString('en-US')
export const fmtK = (n: number) => (n >= 1000 ? (n / 1000).toFixed(n >= 100000 ? 0 : 1) + 'k' : String(n))

// ---------- People, roles and permissions ----------

export type RoleId = 'owner' | 'creative_lead' | 'designer' | 'video_editor' | 'media_buyer' | 'strategist' | 'account_manager' | 'community'

export const roles: { id: RoleId; label: string; team: 'Leadership' | 'Creative' | 'Marketing' }[] = [
  { id: 'owner', label: 'Owner / Admin', team: 'Leadership' },
  { id: 'creative_lead', label: 'Creative lead', team: 'Creative' },
  { id: 'designer', label: 'Graphic designer', team: 'Creative' },
  { id: 'video_editor', label: 'Video editor', team: 'Creative' },
  { id: 'media_buyer', label: 'Media buyer', team: 'Marketing' },
  { id: 'strategist', label: 'Creative strategist', team: 'Marketing' },
  { id: 'account_manager', label: 'Account manager', team: 'Marketing' },
  { id: 'community', label: 'Community manager', team: 'Marketing' },
]
export const roleLabel = (r: RoleId) => roles.find((x) => x.id === r)?.label ?? r

export type ModuleId = 'home' | 'tasks' | 'clients' | 'agents' | 'strategy' | 'creative' | 'video' | 'launch' | 'optimize' | 'support' | 'reports' | 'portal' | 'capacity' | 'access'

export const defaultPermissions: Record<RoleId, ModuleId[]> = {
  owner: ['home', 'tasks', 'clients', 'agents', 'strategy', 'creative', 'video', 'launch', 'optimize', 'support', 'reports', 'portal', 'capacity', 'access'],
  creative_lead: ['home', 'tasks', 'clients', 'agents', 'strategy', 'creative', 'video', 'launch'],
  designer: ['home', 'tasks', 'clients', 'creative'],
  video_editor: ['home', 'tasks', 'clients', 'video'],
  media_buyer: ['home', 'tasks', 'clients', 'launch', 'optimize', 'reports'],
  strategist: ['home', 'tasks', 'clients', 'strategy', 'creative', 'video'],
  account_manager: ['home', 'tasks', 'clients', 'reports', 'portal', 'support'],
  community: ['home', 'tasks', 'support'],
}

export type User = {
  id: string
  name: string
  email: string
  role: RoleId
  clients: string[]
  status: 'active' | 'invited' | 'disabled'
  twoFA: boolean
  lastLogin: string
}

const ALL = ['oud-amber', 'sahra-skin', 'dune-active', 'qahwa-house', 'noor-atelier', 'bayt-living', 'marsa-swim', 'zafran-pantry']
export const seedUsers: User[] = [
  { id: 'u0', name: 'Viktor Moller', email: 'viktor@vikst.ae', role: 'owner', clients: ALL, status: 'active', twoFA: true, lastLogin: 'Today 09:12' },
  { id: 'u1', name: 'Sara Khan', email: 'sara@vikst.ae', role: 'creative_lead', clients: ALL, status: 'active', twoFA: true, lastLogin: 'Today 08:41' },
  { id: 'u2', name: 'Yusuf Ali', email: 'yusuf@vikst.ae', role: 'designer', clients: ['oud-amber', 'qahwa-house', 'noor-atelier', 'bayt-living'], status: 'active', twoFA: true, lastLogin: 'Today 08:55' },
  { id: 'u3', name: 'Mia Ross', email: 'mia@vikst.ae', role: 'designer', clients: ['sahra-skin', 'dune-active', 'marsa-swim', 'zafran-pantry'], status: 'active', twoFA: true, lastLogin: 'Yesterday 17:20' },
  { id: 'u4', name: 'Karim Daoud', email: 'karim@vikst.ae', role: 'video_editor', clients: ALL, status: 'active', twoFA: true, lastLogin: 'Today 09:30' },
  { id: 'u5', name: 'Noor Saleh', email: 'noor@vikst.ae', role: 'video_editor', clients: ['oud-amber', 'dune-active'], status: 'active', twoFA: false, lastLogin: 'Today 10:02' },
  { id: 'u6', name: 'Omar Haddad', email: 'omar@vikst.ae', role: 'media_buyer', clients: ['sahra-skin', 'qahwa-house', 'bayt-living', 'zafran-pantry'], status: 'active', twoFA: true, lastLogin: 'Today 07:58' },
  { id: 'u7', name: 'Lina Mansour', email: 'lina@vikst.ae', role: 'media_buyer', clients: ['oud-amber', 'dune-active', 'noor-atelier', 'marsa-swim'], status: 'active', twoFA: true, lastLogin: 'Today 08:12' },
  { id: 'u8', name: 'Aisha Tariq', email: 'aisha@vikst.ae', role: 'strategist', clients: ALL, status: 'active', twoFA: true, lastLogin: 'Today 09:05' },
  { id: 'u9', name: 'Hamza Bakr', email: 'hamza@vikst.ae', role: 'account_manager', clients: ['oud-amber', 'sahra-skin', 'noor-atelier', 'bayt-living'], status: 'active', twoFA: true, lastLogin: 'Today 08:30' },
  { id: 'u10', name: 'Elena Vos', email: 'elena@vikst.ae', role: 'account_manager', clients: ['dune-active', 'qahwa-house', 'marsa-swim', 'zafran-pantry'], status: 'active', twoFA: true, lastLogin: 'Yesterday 18:44' },
  { id: 'u11', name: 'Rami Fares', email: 'rami@vikst.ae', role: 'community', clients: ALL, status: 'active', twoFA: true, lastLogin: 'Today 09:47' },
  { id: 'u12', name: 'Dina Laham', email: 'dina@vikst.ae', role: 'media_buyer', clients: ['qahwa-house'], status: 'invited', twoFA: false, lastLogin: 'Never' },
]

// Role dashboards: the numbers each person is measured on
export const roleKpis: Record<RoleId, { label: string; value: string; delta?: string; hint?: string }[]> = {
  owner: [],
  creative_lead: [
    { label: 'Team output this week', value: '512', delta: '+34%', hint: 'statics + videos' },
    { label: 'Delivered on time', value: '96%', delta: '+8%' },
    { label: 'QA pass rate', value: '93%', delta: '+5%' },
    { label: 'Briefs in production', value: '7' },
  ],
  designer: [
    { label: 'Creatives delivered this week', value: '186', delta: '+41%' },
    { label: 'QA pass rate', value: '94%', delta: '+3%' },
    { label: 'Avg. turnaround', value: '3.2 h', delta: '-62%', hint: 'brief to approved' },
    { label: 'Revisions requested', value: '6', delta: '-4' },
  ],
  video_editor: [
    { label: 'Videos delivered this week', value: '42', delta: '+55%' },
    { label: 'Hook variants', value: '126', delta: '+80%' },
    { label: 'Avg. edit time', value: '18 min', delta: '-71%' },
    { label: 'Approval rate', value: '88%', delta: '+6%' },
  ],
  media_buyer: [
    { label: 'Blended ROAS, my accounts', value: '3.4x', delta: '+0.3' },
    { label: 'Spend pacing', value: '98%', hint: 'of plan this month' },
    { label: 'Open recommendations', value: '5' },
    { label: 'Ads launched this week', value: '64', delta: '+22' },
  ],
  strategist: [
    { label: 'Briefs written', value: '9', delta: '+4' },
    { label: 'Angles in test', value: '14' },
    { label: 'Angle win rate', value: '31%', delta: '+6%' },
    { label: 'New competitor ads', value: '23', hint: 'last 7 days' },
  ],
  account_manager: [
    { label: 'Avg. client health', value: '82', delta: '+5', hint: 'out of 100' },
    { label: 'Reports due', value: '2', hint: 'this week' },
    { label: 'Open client requests', value: '3' },
    { label: 'Client approvals waiting', value: '6' },
  ],
  community: [
    { label: 'Open conversations', value: '12' },
    { label: 'Avg. response time', value: '2 min', delta: '-96%' },
    { label: 'Auto-resolved by agent', value: '78%', delta: '+9%' },
    { label: 'Escalations', value: '1' },
  ],
}

// ---------- Tasks ----------
export type TaskStatus = 'todo' | 'doing' | 'review' | 'done'
export type Task = {
  id: string
  title: string
  client: string
  assignee: string // user id
  module: ModuleId
  status: TaskStatus
  due: string
  source: 'Agent' | 'Manual' | 'Client'
  agent?: string
}

export const seedTasks: Task[] = [
  { id: 'k1', title: 'Review 24 statics, Royal Oud launch', client: 'oud-amber', assignee: 'u2', module: 'creative', status: 'review', due: 'Today', source: 'Agent', agent: 'a1' },
  { id: 'k2', title: 'Fix 2 statics flagged by Brand QA (logo size)', client: 'sahra-skin', assignee: 'u3', module: 'creative', status: 'todo', due: 'Today', source: 'Agent', agent: 'a3' },
  { id: 'k3', title: 'Pick best 3 of 6 hook variants, Dune Runner UGC', client: 'dune-active', assignee: 'u4', module: 'video', status: 'doing', due: 'Today', source: 'Agent', agent: 'a4' },
  { id: 'k4', title: 'Approve pause + budget shift, DA_UGC_Hook3', client: 'dune-active', assignee: 'u7', module: 'optimize', status: 'todo', due: 'Today', source: 'Agent', agent: 'a9' },
  { id: 'k5', title: 'Scale Sahra Skin winner +20%', client: 'sahra-skin', assignee: 'u6', module: 'optimize', status: 'todo', due: 'Today', source: 'Agent', agent: 'a9' },
  { id: 'k6', title: 'Write brief: "Summer heat proof"', client: 'sahra-skin', assignee: 'u8', module: 'strategy', status: 'doing', due: 'Tomorrow', source: 'Manual' },
  { id: 'k7', title: 'Send weekly report to Qahwa House', client: 'qahwa-house', assignee: 'u10', module: 'reports', status: 'review', due: 'Mon', source: 'Agent', agent: 'a12' },
  { id: 'k8', title: 'Handle escalated delivery complaint (Mark)', client: 'dune-active', assignee: 'u11', module: 'support', status: 'todo', due: 'Today', source: 'Agent', agent: 'a11' },
  { id: 'k9', title: 'Client asked for Eid gift set campaign', client: 'oud-amber', assignee: 'u9', module: 'portal', status: 'todo', due: 'Fri', source: 'Client' },
  { id: 'k10', title: 'Launch Qahwa House January subscription campaign', client: 'qahwa-house', assignee: 'u6', module: 'launch', status: 'todo', due: 'Wed', source: 'Manual' },
  { id: 'k11', title: 'Arabic subtitle check, 6 videos', client: 'oud-amber', assignee: 'u5', module: 'video', status: 'todo', due: 'Tomorrow', source: 'Agent', agent: 'a5' },
  { id: 'k12', title: 'Competitor B started gifting angle, review', client: 'oud-amber', assignee: 'u8', module: 'strategy', status: 'todo', due: 'Thu', source: 'Agent', agent: 'a6' },
  { id: 'k13', title: 'Q1 creative plan for all clients', client: 'oud-amber', assignee: 'u1', module: 'creative', status: 'doing', due: '20 Dec', source: 'Manual' },
  { id: 'k14', title: 'Onboard Dina (media buyer)', client: 'qahwa-house', assignee: 'u0', module: 'access', status: 'todo', due: 'Mon', source: 'Manual' },
  { id: 'k16', title: 'New packshots Qahwa House: update brand kit in engine', client: 'qahwa-house', assignee: 'u2', module: 'creative', status: 'todo', due: 'Tomorrow', source: 'Client' },
  { id: 'k17', title: 'Arabic layout check, Oud & Amber Eid set', client: 'oud-amber', assignee: 'u2', module: 'creative', status: 'doing', due: 'Today', source: 'Agent', agent: 'a3' },
  { id: 'k18', title: 'Refresh fatigued Sahra Skin UGC: 2 new hooks', client: 'sahra-skin', assignee: 'u4', module: 'video', status: 'todo', due: 'Tomorrow', source: 'Agent', agent: 'a9' },
  { id: 'k15', title: '48 statics delivered to Drive', client: 'qahwa-house', assignee: 'u2', module: 'creative', status: 'done', due: 'Yesterday', source: 'Agent', agent: 'a1' },
  { id: 'k19', title: 'Eid campaign statics, Crescent Pendant (EN + AR)', client: 'noor-atelier', assignee: 'u2', module: 'creative', status: 'doing', due: 'Tomorrow', source: 'Manual' },
  { id: 'k20', title: 'New product photos from client: Marsa resort drop', client: 'marsa-swim', assignee: 'u3', module: 'creative', status: 'todo', due: 'Today', source: 'Client' },
  { id: 'k21', title: 'Ramadan hamper prospecting campaign', client: 'zafran-pantry', assignee: 'u6', module: 'launch', status: 'todo', due: 'Thu', source: 'Agent', agent: 'a7' },
  { id: 'k22', title: 'Weekly report Bayt Living', client: 'bayt-living', assignee: 'u9', module: 'reports', status: 'todo', due: 'Mon', source: 'Agent', agent: 'a12' },
  { id: 'k23', title: 'Cut 6 hooks from creator try-on, Marsa Swim', client: 'marsa-swim', assignee: 'u5', module: 'video', status: 'todo', due: 'Wed', source: 'Manual' },
]

// ---------- Competitors per client ----------
export type Competitor = {
  id: string
  client: string
  name: string
  activeAds: number
  newAds7d: number
  topAngle: string
  formats: string
  sov: number // share of voice %
  trend: number[] // active ads over 8 weeks
  latest: { hook: string; format: string; days: number; angle: string }[]
}

export const seedCompetitors: Competitor[] = [
  { id: 'cp1', client: 'oud-amber', name: 'Maison Sable', activeAds: 84, newAds7d: 12, topAngle: 'Longevity proof', formats: '60% UGC video', sov: 31, trend: [52, 58, 61, 66, 70, 74, 79, 84], latest: [{ hook: '"I sprayed this at 8am. It is now 11pm."', format: 'UGC 9:16', days: 41, angle: 'Longevity proof' }, { hook: '"Smells like a 1,500 AED bottle"', format: 'Static 4:5', days: 9, angle: 'Price comparison' }] },
  { id: 'cp2', client: 'oud-amber', name: 'Atar Atelier', activeAds: 37, newAds7d: 6, topAngle: 'Gifting', formats: '70% static', sov: 18, trend: [20, 22, 25, 24, 28, 31, 33, 37], latest: [{ hook: '"The gift she will actually wear"', format: 'Static 4:5', days: 18, angle: 'Gifting' }] },
  { id: 'cp3', client: 'oud-amber', name: 'Nuit d\'Orient', activeAds: 22, newAds7d: 1, topAngle: 'Heritage', formats: 'Mixed', sov: 11, trend: [30, 28, 27, 26, 25, 24, 22, 22], latest: [{ hook: '"Three generations of oud"', format: 'Video 4:5', days: 66, angle: 'Heritage' }] },
  { id: 'cp4', client: 'sahra-skin', name: 'Glow Arabia', activeAds: 61, newAds7d: 9, topAngle: 'Climate problem', formats: '65% UGC video', sov: 27, trend: [40, 44, 47, 50, 53, 55, 58, 61], latest: [{ hook: '"Your SPF is melting off in this heat"', format: 'UGC 9:16', days: 63, angle: 'Climate problem' }, { hook: '"3 steps, 2 minutes, all day glow"', format: 'Carousel', days: 12, angle: 'Routine demo' }] },
  { id: 'cp5', client: 'sahra-skin', name: 'Derma Dunes', activeAds: 29, newAds7d: 4, topAngle: 'Dermatologist', formats: '50% static', sov: 14, trend: [18, 19, 21, 22, 24, 25, 27, 29], latest: [{ hook: '"Recommended by Dubai dermatologists"', format: 'Static 1:1', days: 21, angle: 'Authority' }] },
  { id: 'cp6', client: 'dune-active', name: 'Sandstorm Athletics', activeAds: 73, newAds7d: 15, topAngle: 'Founder story', formats: '55% video', sov: 34, trend: [44, 49, 53, 58, 62, 66, 70, 73], latest: [{ hook: '"We tested this in the desert first"', format: 'Video 4:5', days: 27, angle: 'Founder story' }, { hook: '"Run club approved"', format: 'UGC 9:16', days: 6, angle: 'Community' }] },
  { id: 'cp7', client: 'dune-active', name: 'Pace Gulf', activeAds: 33, newAds7d: 3, topAngle: 'Discount', formats: '80% static', sov: 15, trend: [38, 36, 35, 34, 34, 33, 33, 33], latest: [{ hook: '"40% off all running shoes"', format: 'Static 1:1', days: 14, angle: 'Discount' }] },
  { id: 'cp8', client: 'qahwa-house', name: 'Bean Souk', activeAds: 26, newAds7d: 5, topAngle: 'Price anchor', formats: '60% static', sov: 22, trend: [14, 16, 17, 19, 21, 22, 24, 26], latest: [{ hook: '"Less than AED 5 per cup"', format: 'Static 1:1', days: 52, angle: 'Price anchor' }] },
  { id: 'cp9', client: 'qahwa-house', name: 'Roast Republic', activeAds: 18, newAds7d: 2, topAngle: 'Morning ritual', formats: '70% UGC', sov: 13, trend: [12, 13, 13, 15, 16, 16, 17, 18], latest: [{ hook: '"My 6am ritual before the school run"', format: 'UGC 9:16', days: 19, angle: 'Lifestyle' }] },
  { id: 'cp10', client: 'noor-atelier', name: 'Lumière Gold', activeAds: 48, newAds7d: 7, topAngle: 'Gifting', formats: '60% static', sov: 26, trend: [30, 33, 36, 38, 41, 43, 46, 48], latest: [{ hook: '"She will open it twice: once now, once in 20 years"', format: 'Static 4:5', days: 34, angle: 'Gifting' }] },
  { id: 'cp11', client: 'noor-atelier', name: 'Dahab House', activeAds: 21, newAds7d: 2, topAngle: 'Craft', formats: '70% video', sov: 12, trend: [18, 19, 19, 20, 20, 21, 21, 21], latest: [{ hook: '"72 hours of handwork in one ring"', format: 'Video 9:16', days: 48, angle: 'Craft' }] },
  { id: 'cp12', client: 'bayt-living', name: 'Majlis & Co', activeAds: 39, newAds7d: 6, topAngle: 'Hosting', formats: '55% UGC', sov: 24, trend: [22, 25, 27, 30, 32, 35, 37, 39], latest: [{ hook: '"Guests always ask what this smell is"', format: 'UGC 9:16', days: 29, angle: 'Hosting' }] },
  { id: 'cp13', client: 'marsa-swim', name: 'Wave Modest', activeAds: 52, newAds7d: 11, topAngle: 'Fit & coverage', formats: '65% UGC', sov: 30, trend: [28, 32, 36, 40, 43, 46, 49, 52], latest: [{ hook: '"Finally a swimsuit that does not ride up"', format: 'UGC 9:16', days: 22, angle: 'Fit' }] },
  { id: 'cp14', client: 'zafran-pantry', name: 'Nakheel Dates', activeAds: 44, newAds7d: 9, topAngle: 'Ramadan gifting', formats: '60% static', sov: 28, trend: [20, 24, 28, 32, 35, 38, 41, 44], latest: [{ hook: '"Iftar starts with the right date"', format: 'Static 4:5', days: 16, angle: 'Ramadan' }] },
]
