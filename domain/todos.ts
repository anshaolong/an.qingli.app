import type { Todo, TodaySlots } from './types'
import { isOverdue, todayKey } from './date'

export const PRIORITY_LABEL: Record<Todo['priority'], string> = {
  high: '高',
  medium: '中',
  low: '低',
}

export const PRIORITY_COLOR: Record<Todo['priority'], string> = {
  high: '#c05b4d',
  medium: '#c9a05a',
  low: '#9aa39c',
}

/** R-JH-03 取数顺序：已逾期优先 > 手动排序值升序 > 截止日升序 > 创建时间升序 */
export function sortPool(todos: Todo[], today = todayKey()): Todo[] {
  return [...todos]
    .filter((t) => t.status === 'open')
    .sort((a, b) => {
      const ao = isOverdue(a.dueDate, today) ? 0 : 1
      const bo = isOverdue(b.dueDate, today) ? 0 : 1
      if (ao !== bo) return ao - bo
      if (a.order !== b.order) return a.order - b.order
      const ad = a.dueDate ?? '9999-12-31'
      const bd = b.dueDate ?? '9999-12-31'
      if (ad !== bd) return ad < bd ? -1 : 1
      return a.createdAt < b.createdAt ? -1 : a.createdAt > b.createdAt ? 1 : 0
    })
}

export function poolForPicking(todos: Todo[], slots: TodaySlots): Todo[] {
  const taken = slots.ids.concat(slots.doneIds)
  return sortPool(todos).filter((t) => taken.indexOf(t.id) < 0)
}

/** R-JH-01 / R-JH-04 固定 3 槽，池不足时留空槽，不重复填充 */
export function fillSlots(todos: Todo[], slots: TodaySlots): TodaySlots {
  const ids = slots.ids.filter((id) => {
    const todo = todos.find((t) => t.id === id)
    return !!todo && todo.status === 'open' && slots.doneIds.indexOf(id) < 0
  })
  const candidate = poolForPicking(todos, { ...slots, ids })
  while (ids.length < 3 && candidate.length > 0) {
    const next = candidate.shift()
    if (next) ids.push(next.id)
  }
  return { date: slots.date, ids: ids.slice(0, 3), doneIds: [...slots.doneIds] }
}

/** R-JH-05 / F-15 跨天重置：清空当天槽位与完成记录，未完成项留在池中原排序位置，重新取 3 条 */
export function resetForToday(todos: Todo[], slots: TodaySlots, today = todayKey()): TodaySlots {
  if (slots.date === today) {
    return fillSlots(todos, slots)
  }
  return fillSlots(todos, { date: today, ids: [], doneIds: [] })
}

export function completedToday(todos: Todo[], today = todayKey()): Todo[] {
  return todos.filter((t) => t.status === 'done' && t.completedAt && t.completedAt.slice(0, 10) === today)
}

export function slotTodos(todos: Todo[], slots: TodaySlots): (Todo | null)[] {
  const result: (Todo | null)[] = []
  for (let i = 0; i < 3; i += 1) {
    const id = slots.ids[i]
    result.push(id ? todos.find((t) => t.id === id) ?? null : null)
  }
  return result
}

export function doneSlotTodos(todos: Todo[], slots: TodaySlots): Todo[] {
  return slots.doneIds
    .map((id) => todos.find((t) => t.id === id))
    .filter((t): t is Todo => !!t && t.status === 'done')
}

export function nextOrder(todos: Todo[]): number {
  const max = todos.reduce((acc, t) => Math.max(acc, t.order), 0)
  return max + 1
}
