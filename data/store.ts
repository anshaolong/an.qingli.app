import type { AppState, Milestone, Project, Quote, QuotePolicy, Todo } from '../domain/types'
import { fillSlots, nextOrder, resetForToday, sortPool } from '../domain/todos'
import { addDays, todayKey } from '../domain/date'
import { localNowIso, seedState } from './seed'

const STORAGE_KEY = 'qingli.app.state.v1'

export interface UndoSnapshot {
  slots: AppState['slots']
  todoId: string
  status: Todo['status']
  completedAt: string | null
}

export interface NewTodoInput {
  title: string
  note?: string
  tags?: string[]
  priority?: Todo['priority']
  dueDate?: string | null
  projectId?: string | null
  toToday?: boolean
}

export interface NewProjectInput {
  name: string
  dimension: Project['dimension']
  startDate: string
  endDate: string | null
  longTerm: boolean
  goal?: string
  milestones?: { name: string; date: string }[]
  createTodos?: boolean
}

function cloneSlots(slots: AppState['slots']): AppState['slots'] {
  return { date: slots.date, ids: [...slots.ids], doneIds: [...slots.doneIds] }
}

export function loadState(): AppState {
  try {
    const raw = uni.getStorageSync(STORAGE_KEY) as string
    if (raw) {
      const parsed = JSON.parse(raw) as AppState
      if (parsed && parsed.version === 1) return parsed
    }
  } catch (e) {
    console.log('读取本地数据失败，使用示例数据', e)
  }
  const initial = seedState()
  saveState(initial)
  return initial
}

export function saveState(state: AppState) {
  try {
    uni.setStorageSync(STORAGE_KEY, JSON.stringify(state))
  } catch (e) {
    console.log('保存本地数据失败', e)
  }
}

export function replaceState(target: AppState, fresh: AppState) {
  target.version = fresh.version
  target.user = fresh.user
  target.quotes = fresh.quotes
  target.policy = fresh.policy
  target.quoteCursor = fresh.quoteCursor
  target.todos = fresh.todos
  target.projects = fresh.projects
  target.slots = fresh.slots
  target.usageDays = fresh.usageDays
}

export function ensureToday(state: AppState): boolean {
  const today = todayKey()
  if (state.slots.date !== today) {
    state.slots = resetForToday(state.todos, state.slots, today)
    return true
  }
  const filled = fillSlots(state.todos, state.slots)
  if (filled.ids.join(',') !== state.slots.ids.join(',')) {
    state.slots = filled
    return true
  }
  return false
}

/* ---------------- 金句 ---------------- */

export function toggleQuote(state: AppState, id: string) {
  const quote = state.quotes.find((q) => q.id === id)
  if (quote) quote.enabled = !quote.enabled
}

export function toggleFavorite(state: AppState, id: string) {
  const quote = state.quotes.find((q) => q.id === id)
  if (quote) quote.favorite = !quote.favorite
}

export function markQuotesShown(state: AppState, ids: string[]) {
  const now = localNowIso()
  ids.forEach((id) => {
    const quote = state.quotes.find((q) => q.id === id)
    if (quote) quote.lastShownAt = now
  })
}

export function saveQuote(
  state: AppState,
  payload: {
    id?: string
    text: string
    source: string
    tags: string[]
    placements: Quote['placements']
    favorite?: boolean
  },
): { ok: boolean; message: string } {
  const text = payload.text.trim()
  if (!text) return { ok: false, message: '写一句只对你说的话' }
  if (payload.placements.length === 0) return { ok: false, message: '至少选择一处展示' }
  if (payload.id) {
    const quote = state.quotes.find((q) => q.id === payload.id)
    if (quote) {
      quote.text = text.slice(0, 140)
      quote.source = payload.source.trim()
      quote.tags = payload.tags
      quote.placements = payload.placements
      if (payload.favorite !== undefined) quote.favorite = payload.favorite
      return { ok: true, message: '已保存' }
    }
  }
  state.quotes.unshift({
    id: `quote-${Date.now()}`,
    text: text.slice(0, 140),
    source: payload.source.trim(),
    tags: payload.tags,
    enabled: true,
    builtin: false,
    favorite: payload.favorite === true,
    placements: payload.placements,
    createdAt: localNowIso(),
    lastShownAt: null,
  })
  return { ok: true, message: '已保存并启用' }
}

export function deleteQuote(state: AppState, id: string): { ok: boolean; message: string } {
  const quote = state.quotes.find((q) => q.id === id)
  if (!quote) return { ok: false, message: '金句不存在' }
  if (quote.builtin) return { ok: false, message: '内置金句不可删除，可停用' }
  state.quotes = state.quotes.filter((q) => q.id !== id)
  return { ok: true, message: '已删除' }
}

export function updatePolicy(state: AppState, patch: Partial<QuotePolicy>) {
  if (patch.splashEnabled !== undefined) state.policy.splashEnabled = patch.splashEnabled
  if (patch.homeEnabled !== undefined) state.policy.homeEnabled = patch.homeEnabled
  if (patch.notifyEnabled !== undefined) state.policy.notifyEnabled = patch.notifyEnabled
  if (patch.splashMode !== undefined) state.policy.splashMode = patch.splashMode
  if (patch.rotateInterval !== undefined) state.policy.rotateInterval = patch.rotateInterval
  if (patch.homeCount !== undefined) state.policy.homeCount = patch.homeCount
  if (patch.dedupe7d !== undefined) state.policy.dedupe7d = patch.dedupe7d
  if (patch.quietStart !== undefined) state.policy.quietStart = patch.quietStart
  if (patch.quietEnd !== undefined) state.policy.quietEnd = patch.quietEnd
}

/* ---------------- 待办 ---------------- */

export function addTodo(state: AppState, input: NewTodoInput, position: 'head' | 'tail' = 'tail'): Todo {
  let order = nextOrder(state.todos)
  if (position === 'head') {
    let min = 0
    state.todos.forEach((t) => {
      if (t.order < min) min = t.order
    })
    order = min - 1
  }
  const todo: Todo = {
    id: `todo-${Date.now()}`,
    title: input.title.trim().slice(0, 60),
    note: (input.note ?? '').slice(0, 500),
    tags: input.tags ?? [],
    priority: input.priority ?? 'medium',
    dueDate: input.dueDate ?? null,
    projectId: input.projectId ?? null,
    status: 'open',
    completedAt: null,
    order,
    postponeCount: 0,
    source: input.projectId ? 'project' : 'manual',
    createdAt: localNowIso(),
  }
  state.todos.push(todo)
  if (input.toToday) {
    state.slots = fillSlots(state.todos, state.slots)
  }
  return todo
}

export function updateTodo(state: AppState, id: string, patch: Partial<Todo>) {
  const todo = state.todos.find((t) => t.id === id)
  if (!todo) return
  if (patch.title !== undefined) todo.title = patch.title.slice(0, 60)
  if (patch.note !== undefined) todo.note = patch.note.slice(0, 500)
  if (patch.tags !== undefined) todo.tags = patch.tags
  if (patch.priority !== undefined) todo.priority = patch.priority
  if (patch.dueDate !== undefined) todo.dueDate = patch.dueDate
  if (patch.projectId !== undefined) todo.projectId = patch.projectId
  if (patch.status !== undefined) todo.status = patch.status
  if (patch.completedAt !== undefined) todo.completedAt = patch.completedAt
  if (patch.order !== undefined) todo.order = patch.order
  if (patch.postponeCount !== undefined) todo.postponeCount = patch.postponeCount
  if (patch.source !== undefined) todo.source = patch.source
  if (todo.status !== 'open' && state.slots.ids.indexOf(id) >= 0) {
    state.slots.ids = state.slots.ids.filter((slotId) => slotId !== id)
    state.slots = fillSlots(state.todos, state.slots)
  }
}

export function completeTodo(state: AppState, id: string): UndoSnapshot | null {
  const todo = state.todos.find((t) => t.id === id)
  if (!todo || todo.status !== 'open') return null
  const snapshot: UndoSnapshot = {
    slots: cloneSlots(state.slots),
    todoId: id,
    status: todo.status,
    completedAt: todo.completedAt,
  }
  todo.status = 'done'
  todo.completedAt = localNowIso()
  if (state.slots.doneIds.indexOf(id) < 0) state.slots.doneIds.push(id)
  state.slots.ids = state.slots.ids.filter((slotId) => slotId !== id)
  state.slots = fillSlots(state.todos, state.slots)
  return snapshot
}

export function undoComplete(state: AppState, snapshot: UndoSnapshot) {
  const todo = state.todos.find((t) => t.id === snapshot.todoId)
  if (todo) {
    todo.status = snapshot.status
    todo.completedAt = snapshot.completedAt
  }
  state.slots = cloneSlots(snapshot.slots)
}

export function delayTodo(state: AppState, id: string) {
  const todo = state.todos.find((t) => t.id === id)
  if (!todo) return
  todo.dueDate = addDays(todayKey(), 1)
  todo.postponeCount += 1
  state.slots.ids = state.slots.ids.filter((slotId) => slotId !== id)
  state.slots = fillSlots(state.todos, state.slots)
}

export function archiveTodo(state: AppState, id: string) {
  const todo = state.todos.find((t) => t.id === id)
  if (!todo) return
  todo.status = 'archived'
  state.slots.ids = state.slots.ids.filter((slotId) => slotId !== id)
  state.slots.doneIds = state.slots.doneIds.filter((slotId) => slotId !== id)
  state.slots = fillSlots(state.todos, state.slots)
}

export function restoreTodo(state: AppState, id: string) {
  const todo = state.todos.find((t) => t.id === id)
  if (!todo) return
  todo.status = 'open'
  todo.completedAt = null
  state.slots = fillSlots(state.todos, state.slots)
}

export function deleteTodo(state: AppState, id: string) {
  state.todos = state.todos.filter((t) => t.id !== id)
  state.slots.ids = state.slots.ids.filter((slotId) => slotId !== id)
  state.slots.doneIds = state.slots.doneIds.filter((slotId) => slotId !== id)
  state.slots = fillSlots(state.todos, state.slots)
}

/** 上移 / 下移调整补位顺序（移动端以按钮替代拖拽） */
export function moveTodo(state: AppState, id: string, direction: number) {
  const list = sortPool(state.todos)
  const index = list.findIndex((t) => t.id === id)
  const target = index + direction
  if (index < 0 || target < 0 || target >= list.length) return
  const current = list[index]
  const other = list[target]
  if (!current || !other) return
  const tmp = current.order
  current.order = other.order
  other.order = tmp
}

export function reorderPool(state: AppState, fromId: string, toId: string) {
  if (fromId === toId) return
  const list = sortPool(state.todos)
  const from = list.findIndex((t) => t.id === fromId)
  const to = list.findIndex((t) => t.id === toId)
  if (from < 0 || to < 0) return
  const moved = list.splice(from, 1)[0]
  if (!moved) return
  list.splice(to, 0, moved)
  list.forEach((todo, index) => {
    todo.order = index + 1
  })
}

export function reorderSlots(state: AppState, fromId: string, toId: string) {
  const ids = state.slots.ids
  const from = ids.indexOf(fromId)
  const to = ids.indexOf(toId)
  if (from < 0 || to < 0) return
  const moved = ids.splice(from, 1)[0]
  if (!moved) return
  ids.splice(to, 0, moved)
}

/* ---------------- 项目 ---------------- */

export function addProject(state: AppState, input: NewProjectInput): Project {
  const project: Project = {
    id: `project-${Date.now()}`,
    name: input.name.trim().slice(0, 40),
    dimension: input.dimension,
    startDate: input.startDate,
    endDate: input.longTerm ? null : input.endDate,
    longTerm: input.longTerm,
    status: 'planning',
    goal: (input.goal ?? '').slice(0, 200),
    manualProgress: null,
    createdAt: localNowIso(),
    milestones: (input.milestones ?? []).map((m, index) => ({
      id: `m-${Date.now()}-${index}`,
      name: m.name,
      date: m.date,
      done: false,
    })),
  }
  state.projects.unshift(project)
  if (input.createTodos) {
    project.milestones.forEach((m) => {
      addTodo(state, {
        title: `${project.name} · ${m.name}`,
        dueDate: m.date,
        projectId: project.id,
        tags: [project.dimension],
      })
    })
  }
  return project
}

export function updateProject(state: AppState, id: string, patch: Partial<Project>) {
  const project = state.projects.find((p) => p.id === id)
  if (!project) return
  if (patch.name !== undefined) project.name = patch.name
  if (patch.dimension !== undefined) project.dimension = patch.dimension
  if (patch.startDate !== undefined) project.startDate = patch.startDate
  if (patch.endDate !== undefined) project.endDate = patch.endDate
  if (patch.longTerm !== undefined) project.longTerm = patch.longTerm
  if (patch.status !== undefined) project.status = patch.status
  if (patch.goal !== undefined) project.goal = patch.goal
  if (patch.manualProgress !== undefined) project.manualProgress = patch.manualProgress
  if (patch.milestones !== undefined) project.milestones = patch.milestones
}

export function toggleMilestone(state: AppState, projectId: string, milestoneId: string): boolean {
  const project = state.projects.find((p) => p.id === projectId)
  if (!project) return false
  const milestone = project.milestones.find((m) => m.id === milestoneId)
  if (!milestone) return false
  milestone.done = !milestone.done
  let allDone = project.milestones.length > 0
  project.milestones.forEach((m) => {
    if (!m.done) allDone = false
  })
  return allDone
}

export function setProjectStatus(state: AppState, id: string, status: Project['status']) {
  const project = state.projects.find((p) => p.id === id)
  if (project) project.status = status
}

export function deleteProject(state: AppState, id: string) {
  state.todos.forEach((todo) => {
    if (todo.projectId === id) todo.projectId = null
  })
  state.projects = state.projects.filter((p) => p.id !== id)
}

export function generateTodoFromMilestone(
  state: AppState,
  projectId: string,
  milestoneId: string,
  toToday: boolean,
): Todo | null {
  const project = state.projects.find((p) => p.id === projectId)
  const milestone: Milestone | undefined = project
    ? project.milestones.find((m) => m.id === milestoneId)
    : undefined
  if (!project || !milestone) return null
  return addTodo(state, {
    title: `${project.name} · ${milestone.name}`,
    dueDate: milestone.date,
    projectId: project.id,
    tags: [project.dimension],
    toToday,
  })
}

export function exportJson(state: AppState): string {
  return JSON.stringify(
    {
      exportedAt: localNowIso(),
      app: '清砾',
      version: 'V1 P0',
      user: state.user,
      quotes: state.quotes,
      quotePolicy: state.policy,
      todos: state.todos,
      projects: state.projects,
      todaySlots: state.slots,
    },
    null,
    2,
  )
}

export function resetState(): AppState {
  const initial = seedState()
  saveState(initial)
  return initial
}
