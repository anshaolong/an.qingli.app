export const WEEKDAYS = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']

export function pad2(n: number): string {
  return n < 10 ? `0${n}` : String(n)
}

export function toDateKey(d: Date): string {
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`
}

export function todayKey(): string {
  return toDateKey(new Date())
}

export function parseDateKey(key: string): Date {
  const [y, m, d] = key.split('-').map(Number)
  return new Date(y, (m ?? 1) - 1, d ?? 1)
}

export function addDays(key: string, days: number): string {
  const d = parseDateKey(key)
  d.setDate(d.getDate() + days)
  return toDateKey(d)
}

export function formatDateCN(key: string): string {
  const d = parseDateKey(key)
  return `${d.getMonth() + 1} 月 ${d.getDate()} 日`
}

export function formatWeekday(key: string): string {
  return WEEKDAYS[parseDateKey(key).getDay()] ?? ''
}

export function daysBetween(from: string, to: string): number {
  const a = parseDateKey(from).getTime()
  const b = parseDateKey(to).getTime()
  return Math.round((b - a) / 86400000)
}

export function isOverdue(dueDate: string | null, today = todayKey()): boolean {
  return !!dueDate && dueDate < today
}

export function isToday(dueDate: string | null, today = todayKey()): boolean {
  return dueDate === today
}

export function isThisWeek(dueDate: string | null, today = todayKey()): boolean {
  if (!dueDate) return false
  const d = parseDateKey(today)
  const offset = (d.getDay() + 6) % 7
  const start = addDays(today, -offset)
  const end = addDays(start, 6)
  return dueDate >= start && dueDate <= end
}

export function formatDue(dueDate: string | null, today = todayKey()): string {
  if (!dueDate) return '无截止'
  if (dueDate === today) return '今天'
  if (dueDate === addDays(today, 1)) return '明天'
  if (dueDate === addDays(today, -1)) return '昨天'
  return `${parseDateKey(dueDate).getMonth() + 1}/${parseDateKey(dueDate).getDate()}`
}

export function formatDateTime(iso: string | null): string {
  if (!iso) return ''
  const d = new Date(iso)
  return `${d.getMonth() + 1}/${d.getDate()} ${pad2(d.getHours())}:${pad2(d.getMinutes())}`
}

export function relativeDays(dateKey: string, today = todayKey()): string {
  const diff = daysBetween(today, dateKey)
  if (diff === 0) return '今天'
  if (diff === 1) return '明天'
  if (diff > 1) return `${diff} 天后`
  if (diff === -1) return '昨天'
  return `逾期 ${-diff} 天`
}

export function daysInMonth(year: number, monthIndex: number): number {
  return new Date(year, monthIndex + 1, 0).getDate()
}

export function yearOf(key: string): number {
  return parseDateKey(key).getFullYear()
}

export function monthOf(key: string): number {
  return parseDateKey(key).getMonth()
}

export function firstDayOfYear(year: number): string {
  return `${year}-01-01`
}

export function lastDayOfYear(year: number): string {
  return `${year}-12-31`
}

export function formatMonthCN(month: string): string {
  const [y, m] = month.split('-')
  return `${y} 年 ${Number(m)} 月`
}

export const MONTHS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
