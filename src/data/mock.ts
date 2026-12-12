// All data in this prototype is fictional. Brands, people and numbers are invented for demo purposes.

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
  products: { name: string; price: number; shape: 'bottle' | 'jar' | 'tube' | 'shoe' | 'bag' | 'cup' }[]
  headlines: { en: string; ar: string }[]
  lead: string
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
]

export const brandById = (id: string) => brands.find((b) => b.id === id) ?? brands[0]

export type Agent = {
  id: string
  name: string
  role: string
  module: string
  status: 'running' | 'idle' | 'waiting'
  runsToday: number
  hoursSavedMonth: number
  replaces: string
}

export const agents: Agent[] = [
  { id: 'a1', name: 'Static Agent', role: 'Designs static ads from brand kits', module: 'Creative Studio', status: 'running', runsToday: 214, hoursSavedMonth: 96, replaces: 'Graphic design' },
  { id: 'a2', name: 'Resize Agent', role: 'Adapts every creative to 1:1, 4:5, 9:16', module: 'Creative Studio', status: 'running', runsToday: 642, hoursSavedMonth: 31, replaces: 'Graphic design' },
  { id: 'a3', name: 'Brand QA Agent', role: 'Checks logo, colours, claims and copy length', module: 'Creative Studio', status: 'running', runsToday: 856, hoursSavedMonth: 18, replaces: 'Review' },
  { id: 'a4', name: 'Video Cut Agent', role: 'Finds best moments in raw UGC and cuts hooks', module: 'Video Studio', status: 'running', runsToday: 38, hoursSavedMonth: 64, replaces: 'Video editing' },
  { id: 'a5', name: 'Subtitle Agent', role: 'Burns in EN + AR subtitles', module: 'Video Studio', status: 'idle', runsToday: 41, hoursSavedMonth: 22, replaces: 'Video editing' },
  { id: 'a6', name: 'Competitor Radar', role: 'Scans ad libraries for new competitor angles', module: 'Strategy', status: 'running', runsToday: 12, hoursSavedMonth: 14, replaces: 'Creative strategy' },
  { id: 'a7', name: 'Brief Writer', role: 'Turns angles into full creative briefs', module: 'Strategy', status: 'waiting', runsToday: 9, hoursSavedMonth: 19, replaces: 'Creative strategy' },
  { id: 'a8', name: 'Launch Agent', role: 'Builds campaigns, naming, UTMs, pre-flight', module: 'Launch Center', status: 'idle', runsToday: 6, hoursSavedMonth: 21, replaces: 'Media buying' },
  { id: 'a9', name: 'Optimization Copilot', role: 'Watches every ad 24/7 and proposes actions', module: 'Optimization', status: 'running', runsToday: 288, hoursSavedMonth: 38, replaces: 'Media buying' },
  { id: 'a10', name: 'Budget Pacer', role: 'Keeps daily spend on target per client', module: 'Optimization', status: 'running', runsToday: 96, hoursSavedMonth: 9, replaces: 'Media buying' },
  { id: 'a11', name: 'Comment Agent', role: 'Replies to ad comments and DMs in EN + AR', module: 'Support', status: 'running', runsToday: 173, hoursSavedMonth: 27, replaces: 'Community management' },
  { id: 'a12', name: 'Report Agent', role: 'Writes weekly client reports', module: 'Reports', status: 'idle', runsToday: 4, hoursSavedMonth: 16, replaces: 'Account management' },
  { id: 'a13', name: 'Account Pulse', role: 'Flags at-risk clients before they churn', module: 'Command Center', status: 'running', runsToday: 24, hoursSavedMonth: 6, replaces: 'Account management' },
  { id: 'a14', name: 'Insight Agent', role: 'Feeds winning patterns back into briefs', module: 'Strategy', status: 'running', runsToday: 17, hoursSavedMonth: 11, replaces: 'Creative strategy' },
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
  { id: 'r4', severity: 'medium', brand: 'oud-amber', adId: 'ad2', title: 'Arabic version missing for top TikTok ad', why: '41% of Oud & Amber buyers browse in Arabic. Winner only runs in English.', action: 'Generate AR version in Creative Studio and launch as new ad', impact: 'Est. +8–12% conversions' },
  { id: 'r5', severity: 'opportunity', brand: 'qahwa-house', adId: 'ad7', title: 'Duplicate winner to Snapchat', why: 'Same audience profile performs well on Snapchat for similar brands.', action: 'Clone QH_Static_FirstBag to Snapchat with 9:16 resize', impact: 'New channel test, AED 300 / day' },
]

export const competitorAds = [
  { id: 'c1', brand: 'Competitor A (fragrance)', angle: 'Longevity proof', format: 'UGC 9:16', days: 41, hook: '"I sprayed this at 8am. It is now 11pm."', category: 'oud-amber' },
  { id: 'c2', brand: 'Competitor B (fragrance)', angle: 'Gifting', format: 'Static 4:5', days: 18, hook: '"The gift she will actually wear"', category: 'oud-amber' },
  { id: 'c3', brand: 'Competitor C (skincare)', angle: 'Climate problem', format: 'UGC 9:16', days: 63, hook: '"Your SPF is melting off in this heat"', category: 'sahra-skin' },
  { id: 'c4', brand: 'Competitor D (sportswear)', angle: 'Founder story', format: 'Video 4:5', days: 27, hook: '"We tested this in the desert first"', category: 'dune-active' },
  { id: 'c5', brand: 'Competitor E (coffee)', angle: 'Price anchor', format: 'Static 1:1', days: 52, hook: '"Less than AED 5 per cup"', category: 'qahwa-house' },
  { id: 'c6', brand: 'Competitor F (skincare)', angle: 'Routine demo', format: 'Carousel', days: 12, hook: '"3 steps, 2 minutes, all day glow"', category: 'sahra-skin' },
]

export const angles: Record<string, { title: string; reason: string; score: number }[]> = {
  'oud-amber': [
    { title: 'The 16-hour test', reason: 'Longevity proof ads run 41+ days in category, none of them in Arabic yet.', score: 92 },
    { title: 'Gift for Eid & Ramadan', reason: 'Seasonal gifting peak in the UAE. Your gift set has 2.3x AOV.', score: 87 },
    { title: 'Niche vs. designer', reason: 'Price comparison against designer fragrance builds value perception.', score: 74 },
  ],
  'sahra-skin': [
    { title: 'Summer heat proof', reason: 'Climate-problem hooks are the longest running ads in skincare (63 days).', score: 94 },
    { title: '2-minute routine', reason: 'Routine demos convert best with new customers in your data.', score: 81 },
    { title: 'Dermatologist in Dubai', reason: 'Authority angle not yet used by local competitors.', score: 70 },
  ],
  'dune-active': [
    { title: 'Tested at 45°C', reason: 'Founder/desert-test stories outperform product-only ads in sportswear.', score: 89 },
    { title: 'Run club community', reason: 'Social proof from Dubai run clubs, strong UGC potential.', score: 78 },
    { title: 'Free UAE delivery', reason: 'Your best static uses this offer, not yet tested in video.', score: 72 },
  ],
  'qahwa-house': [
    { title: 'Less than a café coffee', reason: 'Price-anchor hooks win 2.3x in your own account.', score: 91 },
    { title: 'Morning ritual', reason: 'Lifestyle UGC drives subscription sign-ups.', score: 76 },
    { title: 'Roasted locally', reason: '"Made in UAE" builds trust for subscriptions.', score: 69 },
  ],
}

export const tickets = [
  { id: 't1', brand: 'oud-amber', channel: 'Instagram comment', lang: 'ar', customer: 'Fatima', text: 'كم سعر العطر؟', translation: 'How much is the perfume?', sentiment: 'neutral', reply: 'Royal Oud 100ml is AED 690. You can order it from the link in our profile.', replyAr: 'سعر عطر رويال عود ١٠٠ مل هو ٦٩٠ درهم. يمكنك الطلب من الرابط في حسابنا.', status: 'Auto-sent' },
  { id: 't2', brand: 'sahra-skin', channel: 'WhatsApp', lang: 'en', customer: 'Priya', text: 'Is the SPF50 ok for sensitive skin? I react to most sunscreens.', translation: '', sentiment: 'neutral', reply: 'Hi Priya! Hydra Shield SPF50 is fragrance-free and made for sensitive skin. If you are unsure, we always suggest a small patch test first. Want a discount code for your first order?', replyAr: '', status: 'Needs approval' },
  { id: 't3', brand: 'dune-active', channel: 'Facebook comment', lang: 'en', customer: 'Mark', text: 'Ordered 9 days ago and still nothing. Terrible service.', translation: '', sentiment: 'negative', reply: 'Hi Mark, we are really sorry about this. We have sent you a DM to check your order number and fix this today.', replyAr: '', status: 'Escalated' },
  { id: 't4', brand: 'qahwa-house', channel: 'Instagram DM', lang: 'en', customer: 'Ahmed', text: 'Can I pause my subscription for one month?', translation: '', sentiment: 'neutral', reply: 'Of course Ahmed! You can pause anytime in your account under "My subscription". Enjoy your break and see you next month ☕', replyAr: '', status: 'Auto-sent' },
  { id: 't5', brand: 'oud-amber', channel: 'TikTok comment', lang: 'en', customer: 'jess.dxb', text: 'Does it really last 16 hours?? 😍', translation: '', sentiment: 'positive', reply: 'It really does! Our customers report 12–16 hours on skin. Try the Discovery Set first if you want to test 😊', replyAr: '', status: 'Needs approval' },
  { id: 't6', brand: 'sahra-skin', channel: 'Instagram comment', lang: 'ar', customer: 'Mariam', text: 'هل يوجد توصيل إلى العين؟', translation: 'Is there delivery to Al Ain?', sentiment: 'neutral', reply: 'Yes, we deliver to Al Ain within 1–2 days.', replyAr: 'نعم، نوصل إلى العين خلال يوم إلى يومين.', status: 'Auto-sent' },
]

export const fmtAED = (n: number) => 'AED ' + n.toLocaleString('en-US')
export const fmtK = (n: number) => (n >= 1000 ? (n / 1000).toFixed(n >= 100000 ? 0 : 1) + 'k' : String(n))
