// What each agent shows when you hover it: its latest piece of work.
// rows: [main line, small line under it, value on the right]
export type Preview = { title: string; when: string; rows?: [string, string?, string?][]; lines?: string[]; foot?: string }

export const previews: Record<string, Preview> = {
  g1: { title: 'Prospects this week', when: 'Mon 08:00', rows: [['Lulu Botanics', 'Skincare · English-only ads, 1 format', '92'], ['Palm & Paw', 'Pet food · creatives 64 days old', '84'], ['Rimal Kids', 'Kidswear · no TikTok yet', '71'], ['Saffa Tea', 'Tea gifts · strong reviews, weak ads', '58']], foot: 'Fit score out of 100' },
  g2: { title: 'Audit: Lulu Botanics', when: 'draft', lines: ['12 live ads, all English, all 1:1.', 'Best ad has run 71 days; frequency is likely high.', 'Quick wins: Arabic versions, 9:16 cuts, a bundle offer.'] },
  g3: { title: 'First email to Lulu Botanics', when: 'ready for you', lines: ['Hi Mariam, congrats on the new serum launch.', 'We looked at your ads and found three quick wins, short audit attached.', 'Worth a 15 minute call next week?'], foot: 'You press send' },
  g4: { title: 'Proposal: Palm & Paw', when: 'draft', rows: [['Creative + media buying', 'Meta and TikTok', 'AED 14,000 / mo'], ['Arabic creative pack', '24 statics, 6 videos', 'included'], ['Start date', '', '5 Jan']] },
  g5: { title: 'Onboarding: Zafran Pantry', when: 'today', rows: [['Drive folders created', '', 'done'], ['Brand kit collected', '', 'done'], ['Meta ad account access', 'request sent', 'waiting'], ['Kickoff call', '17 Dec, 11:00', 'booked']] },
  g6: { title: 'Upsell ideas', when: 'this month', rows: [['Sahra Skin', 'ROAS 3.9x on Meta, no Snapchat yet', 'Add Snapchat'], ['Qahwa House', '62% repeat buyers', 'Email flows'], ['Noor Atelier', 'Eid demand last year +180%', 'Eid package']] },

  a6: { title: 'New competitor ads', when: '2 h ago', rows: [['Desert Musk', '4 new UGC videos, "gift for him"', 'Oud & Amber'], ['GlowLab UAE', 'price-anchor statics, AED 99', 'Sahra Skin'], ['Strive ME', 'Ramadan running series', 'Dune Active']] },
  s1: { title: 'From 340 reviews: Sahra Skin', when: 'this week', rows: [['"No white cast at all"', 'mentioned 41 times', 'angle'], ['"Lasts through the beach day"', 'mentioned 28 times', 'angle'], ['"Smells like nothing"', 'mentioned 19 times', 'angle']] },
  s2: { title: 'Trending in the UAE', when: 'today', rows: [['"Get ready with me" desert edition', 'TikTok · rising', 'Dune Active'], ['Voice-over in Khaleeji Arabic', 'Reels · steady', 'all clients'], ['Unboxing with gift wrap', 'TikTok · rising', 'Noor Atelier']] },
  s3: { title: 'Season plan', when: '6 weeks ahead', rows: [['Ramadan', 'from 18 Feb · briefs due 7 Jan', '5 clients'], ['Eid al-Fitr', 'from 20 Mar · gift sets', '6 clients'], ['DSF', 'until 2 Feb · offers live', '3 clients']] },
  a7: { title: 'Brief: Royal Oud evening', when: 'waiting for you', lines: ['Angle: "the scent you are remembered by".', '3 statics, 2 UGC videos, EN + AR.', 'Shotlist: wrist close-up, evening table, gift box.'] },
  a14: { title: 'What wins right now', when: 'today 07:00', rows: [['Price in the first second', 'Qahwa House', '2.3x ROAS'], ['Arabic headline, English body', 'Oud & Amber', '+31% CTR'], ['Founder talking to camera', 'Sahra Skin', '1.8x hold']] },
  s4: { title: 'Offers to test', when: 'next 2 weeks', rows: [['Discovery Set + Royal Oud', 'Oud & Amber · margin stays 58%', 'bundle'], ['Free shipping above AED 250', 'Bayt Living · AOV 212 now', 'threshold'], ['Buy 2 get 1 dates box', 'Zafran Pantry', 'gift']] },

  a1: { title: 'Statics rendered', when: '10 min ago', rows: [['Oud & Amber · Royal Oud', '24 creatives, EN + AR', '21 passed'], ['Noor Atelier · Eid set', '12 creatives', '12 passed'], ['Bayt Living · Candles', '18 creatives', '16 passed']] },
  a2: { title: 'Resized', when: 'live', rows: [['Dune Active', '1:1 to 9:16, safe zones checked', '120'], ['Sahra Skin', '4:5 to 9:16', '48']] },
  c1: { title: 'Arabic headlines', when: 'today', rows: [['عطر يدوم طوال اليوم', 'A scent that lasts all day', 'Oud & Amber'], ['هدية تليق بها', 'A gift worthy of her', 'Noor Atelier'], ['قهوتك جاهزة كل صباح', 'Your coffee, ready every morning', 'Qahwa House']] },
  c2: { title: 'Hooks for Dune Active', when: '1 h ago', lines: ['"I ran 10k in 42 degrees. Here is what I wore."', '"Stop buying leggings that go see-through."', '"POV: your gym bag finally makes sense."'] },
  a4: { title: 'Cuts from raw footage', when: '25 min ago', rows: [['Dune Active · UGC Reem', '6 hook variants, 15s', 'ready'], ['Marsa Swim · beach shoot', '4 variants, 9:16', 'ready']] },
  a5: { title: 'Subtitles added', when: 'today', rows: [['Oud & Amber', '6 videos, EN + AR', 'done'], ['Qahwa House', '3 videos, AR', 'done']] },
  a3: { title: 'Brand QA', when: 'live', rows: [['Sahra Skin · static 07', 'logo smaller than 6%', 'fix'], ['Bayt Living · static 12', 'price differs from Shopify', 'fix'], ['Oud & Amber · 21 others', 'all checks passed', 'ok']] },
  c3: { title: 'Creators for Marsa Swim', when: 'suggested', rows: [['@layla.swims', 'Dubai · 48k · modest fashion', '94'], ['@noura_active', 'Abu Dhabi · 22k · fitness', '88'], ['@hessa.daily', 'Sharjah · 61k · lifestyle', '79']] },

  a8: { title: 'Pre-flight', when: 'last launch', rows: [['Ad account', 'Oud & Amber own account', 'ok'], ['Naming and UTMs', '24 ads', 'ok'], ['Status', 'created as paused', 'ok']] },
  a9: { title: 'Proposals', when: '30 min ago', rows: [['Scale RoyalOud_UGC_9x16', 'ROAS 7.2x, frequency 2.0', '+20%'], ['Pause HydraShield static', 'frequency 4.1, CTR down', 'pause'], ['Refresh Dune hooks', '3 ads fatigued', 'brief']] },
  a10: { title: 'Pacing today', when: '14:00', rows: [['Oud & Amber', 'AED 2,140 of 3,600', 'on plan'], ['Sahra Skin', 'AED 1,980 of 2,500', 'ahead'], ['Marsa Swim', 'AED 610 of 2,000', 'behind']] },
  m1: { title: 'Stock check', when: 'every 15 min', rows: [['Noor Atelier · Pearl studs', 'sold out', 'ads paused'], ['Bayt Living · Oud candle', 'back in stock', 'restarted'], ['Dune Active · Flex leggings S', '4 left', 'watching']] },
  m2: { title: 'Events health', when: '1 h ago', rows: [['Qahwa House · Purchase', 'match quality 8.1', 'ok'], ['Marsa Swim · AddToCart', 'down 64% since 09:00', 'alert'], ['Oud & Amber · Purchase', 'match quality 7.4', 'ok']] },
  m3: { title: 'Ad reviews', when: 'today', rows: [['Sahra Skin · "before/after"', 'rejected, health claim', 'appeal drafted'], ['Dune Active account', 'no warnings', 'ok']] },
  m4: { title: 'Landing pages', when: '06:00', rows: [['Bayt Living /candles', 'loads in 4.8s on mobile', 'slow'], ['Noor Atelier /eid', 'price matches ad', 'ok'], ['Zafran Pantry /gifts', 'out of stock variant', 'fix']] },
  m5: { title: 'Catalog fixes', when: 'today', rows: [['Marsa Swim', '38 titles shortened, sizes added', 'done'], ['Zafran Pantry', '12 images on white background', 'done']] },

  a11: { title: 'Comment answered', when: '3 min ago', lines: ['"Do you deliver to Al Ain?"', 'Reply: "Yes, free delivery across the UAE in 1 to 2 days."'], foot: 'In the brand\'s voice · EN + AR' },
  k1: { title: 'WhatsApp, Qahwa House', when: '8 min ago', lines: ['"Hi, where is my order? It was last week."', 'Reply: "It left our warehouse this morning, tracking QH-48211. Thanks for waiting."'], foot: 'Answered in 40 seconds' },
  k3: { title: 'Waiting for client approval', when: 'today', rows: [['Oud & Amber', '24 statics · shared 14 Dec', 'reminded'], ['Zafran Pantry', '12 statics · shared 12 Dec', 'reminded twice']] },
  a12: { title: 'Weekly reports', when: 'Mon 08:00', rows: [['Qahwa House', 'ROAS 4.3x, +6%', 'ready'], ['Oud & Amber', 'ROAS 4.6x, +1%', 'ready'], ['Marsa Swim', 'ROAS 2.5x, -8%', 'check']] },
  k2: { title: 'Call notes: Sahra Skin', when: 'yesterday', lines: ['Launch SPF 30 travel size in January.', 'Client wants more Arabic UGC.', '3 tasks created for Mia, Omar and Hamza.'] },
  a13: { title: 'Account health', when: '09:00', rows: [['Marsa Swim', 'ROAS below target 3 weeks, slow replies', 'at risk'], ['Bayt Living', 'approvals take 4 days', 'watch'], ['Oud & Amber', 'all good', 'healthy']] },

  a15: { title: 'Tasks created', when: 'live', rows: [['Review 24 statics', 'to Sara', 'creative'], ['Fix pixel Marsa Swim', 'to Lina', 'media'], ['Send report Qahwa House', 'to Hamza', 'care']] },
  o1: { title: 'Team load this week', when: '08:00', rows: [['Creative team', '5 people', '86%'], ['Media buyers', '4 people', '72%'], ['Account managers', '3 people', '94%, warn']] },
  o2: { title: 'Invoices for January', when: '1 Jan', rows: [['Oud & Amber', 'retainer + performance', 'AED 18,400'], ['Sahra Skin', 'retainer', 'AED 12,000'], ['5 more clients', '', 'AED 61,500']] },
  o3: { title: 'Spend vs invoiced', when: 'November', rows: [['Meta spend, all clients', '', 'AED 612,400'], ['Invoiced media fee', '', 'AED 61,240'], ['Difference', 'Dune Active, 2 days not billed', 'AED 1,180']] },
  o4: { title: 'Late invoices', when: 'today', rows: [['Bayt Living', 'INV-1142 · 9 days late', 'reminder sent'], ['Marsa Swim', 'INV-1139 · paid this morning', 'closed']] },
  o5: { title: 'Friday report', when: 'Fri 16:00', rows: [['Revenue this month', 'retainers + performance', 'AED 186k'], ['Hours saved by agents', '', '612 h'], ['Needs you', 'Marsa Swim call, 1 proposal', '2 things']] },
}
