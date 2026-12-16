import type { Quote, QuotePlacement, QuotePolicy } from './types'
import { daysBetween, todayKey } from './date'

export const BUILTIN_QUOTES: Omit<Quote, 'id' | 'createdAt' | 'lastShownAt'>[] = [
  {
    text: '让人疲惫的不是遥远的路途，而是鞋子里的沙砾。',
    source: '清砾',
    tags: ['自省'],
    enabled: true,
    builtin: true,
    favorite: true,
    placements: ['splash', 'home', 'widget'],
  },
  {
    text: '先把鞋里的沙倒干净，再谈远方。',
    source: '清砾',
    tags: ['行动'],
    enabled: true,
    builtin: true,
    favorite: false,
    placements: ['splash', 'home', 'widget'],
  },
  {
    text: '你不需要看清整条路，只需要迈出下一步。',
    source: '清砾',
    tags: ['行动', '鼓励'],
    enabled: true,
    builtin: true,
    favorite: false,
    placements: ['splash', 'home', 'widget'],
  },
  {
    text: '慢慢来，比较快。',
    source: '清砾',
    tags: ['沉淀'],
    enabled: true,
    builtin: true,
    favorite: true,
    placements: ['splash', 'home', 'widget'],
  },
  {
    text: '把注意力放回你能改变的那一件事上。',
    source: '清砾',
    tags: ['专注'],
    enabled: true,
    builtin: true,
    favorite: false,
    placements: ['splash', 'home', 'widget'],
  },
  {
    text: '不积跬步，无以至千里；不积小流，无以成江海。',
    source: '《荀子 · 劝学》',
    tags: ['行动', '沉淀'],
    enabled: true,
    builtin: true,
    favorite: false,
    placements: ['splash', 'home', 'widget'],
  },
  {
    text: '知人者智，自知者明。胜人者有力，自胜者强。',
    source: '《道德经》',
    tags: ['自省'],
    enabled: true,
    builtin: true,
    favorite: false,
    placements: ['splash', 'home', 'widget'],
  },
  {
    text: '工欲善其事，必先利其器。',
    source: '《论语 · 卫灵公》',
    tags: ['方法'],
    enabled: true,
    builtin: true,
    favorite: false,
    placements: ['splash', 'home', 'widget'],
  },
  {
    text: '山重水复疑无路，柳暗花明又一村。',
    source: '陆游《游山西村》',
    tags: ['鼓励'],
    enabled: true,
    builtin: true,
    favorite: false,
    placements: ['splash', 'home', 'widget'],
  },
  {
    text: '重要的是你和谁一起走，也是你决定什么时候停下来。',
    source: '清砾',
    tags: ['自省', '鼓励'],
    enabled: true,
    builtin: true,
    favorite: false,
    placements: ['splash', 'home', 'widget'],
  },
]

/** R-JQ-01 展示池：已启用且包含展示位；池为空回落到内置包（不看启用状态，保证不空屏） */
export function displayPool(quotes: Quote[], placement: QuotePlacement): Quote[] {
  const pool = quotes.filter((q) => q.enabled && q.placements.indexOf(placement) >= 0)
  if (pool.length > 0) return pool
  return quotes.filter((q) => q.builtin && q.placements.indexOf(placement) >= 0)
}

function notShownIn7Days(quotes: Quote[]): Quote[] {
  const today = todayKey()
  return quotes.filter((q) => !q.lastShownAt || daysBetween(q.lastShownAt.slice(0, 10), today) >= 7)
}

/** R-JQ-03 7 天去重：优先未出现过的句子；不足时回落到全部候选，保证不空 */
export function orderCandidateQuotes(quotes: Quote[], dedupe: boolean): Quote[] {
  const sorted = quotes.slice().sort((a, b) => {
    const at = a.lastShownAt ? new Date(a.lastShownAt).getTime() : 0
    const bt = b.lastShownAt ? new Date(b.lastShownAt).getTime() : 0
    return at - bt
  })
  if (!dedupe) return sorted
  const fresh = notShownIn7Days(sorted)
  if (fresh.length === 0) return sorted
  const rest: Quote[] = []
  sorted.forEach((quote) => {
    let exists = false
    fresh.forEach((item) => {
      if (item.id === quote.id) exists = true
    })
    if (!exists) rest.push(quote)
  })
  return fresh.concat(rest)
}

/** R-JQ-04 首页最多 3 条，按实际数量展示，不补位 */
export function selectHomeQuotes(quotes: Quote[], policy: QuotePolicy): Quote[] {
  if (!policy.homeEnabled) return []
  const pool = displayPool(quotes, 'home')
  const ordered = orderCandidateQuotes(pool, policy.dedupe7d)
  return ordered.slice(0, Math.max(1, Math.min(3, policy.homeCount)))
}

/** 开屏选句：固定 = 当天同一句；轮播 / 随机 = 按游标推进 */
export function selectSplashQuote(
  quotes: Quote[],
  policy: QuotePolicy,
  cursor: number,
): { quote: Quote | null; pool: Quote[]; index: number } {
  if (!policy.splashEnabled) return { quote: null, pool: [], index: 0 }
  const pool = displayPool(quotes, 'splash')
  if (pool.length === 0) return { quote: null, pool: [], index: 0 }
  const ordered = orderCandidateQuotes(pool, policy.dedupe7d)
  if (policy.splashMode === 'fixed') {
    const today = todayKey()
    const seed = today.split('-').reduce((acc, part) => acc + Number(part), 0)
    const index = seed % ordered.length
    return { quote: ordered[index] ?? null, pool: ordered, index }
  }
  const index = Math.abs(cursor) % ordered.length
  return { quote: ordered[index] ?? null, pool: ordered, index }
}

export function countEnabled(quotes: Quote[]): number {
  return quotes.filter((q) => q.enabled).length
}
