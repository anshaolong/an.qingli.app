import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'
import type {
  AppState,
  Milestone,
  Project,
  Quote,
  QuotePolicy,
  Todo,
  TodaySlots,
} from '../domain/types'
import {
  completedToday,
  fillSlots,
  nextOrder,
  poolForPicking,
  resetForToday,
  slotTodos,
  sortPool,
} from '../domain/todos'
import { addDays, daysBetween, todayKey } from '../domain/date'
import { localNowIso, seedState } from '../data/seed'
import { projectProgress } from '../domain/projects'

const STORAGE_KEY = 'qingli.web.state.v1'

function cloneSlots(slots: TodaySlots): TodaySlots {
  return { date: slots.date, ids: [...slots.ids], doneIds: [...slots.doneIds] }
}

export interface UndoSnapshot {
  slots: TodaySlots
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

function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as AppState
      if (parsed && parsed.version === 1) return parsed
    }
  } catch {
    /* 读取失败时回落到示例数据 */
  }
  return seedState()
}

export const useQingliStore = defineStore('qingli', () => {
  const state = ref<AppState>(loadState())
  const toast = ref<{ message: string; undo: boolean; key: number } | null>(null)
  const lastUndo = ref<UndoSnapshot | null>(null)
  let toastTimer: ReturnType<typeof setTimeout> | null = null

  watch(
    state,
    (value) => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
      } catch {
        /* 本地存储不可用时保持内存态 */
      }
    },
    { deep: true },
  )

  const today = computed(() => todayKey())
  const slots = computed(() => state.value.slots)
  const slotList = computed(() => slotTodos(state.value.todos, state.value.slots))
  const doneSlotList = computed(() =>
    state.value.slots.doneIds
      .map((id) => state.value.todos.find((t) => t.id === id))
      .filter((t): t is Todo => !!t && t.status === 'done'),
  )
  const slotCompletedCount = computed(() => doneSlotList.value.length)
  const pool = computed(() => poolForPicking(state.value.todos, state.value.slots))
  const sortedOpen = computed(() => sortPool(state.value.todos))
  const archivedTodos = computed(() => state.value.todos.filter((t) => t.status === 'archived'))
  const doneToday = computed(() => completedToday(state.value.todos))
  const activeProjects = computed(() => state.value.projects.filter((p) => p.status === 'active'))
  const visibleProjects = computed(() => state.value.projects.filter((p) => p.status !== 'archived'))

  const weekDoneCount = computed(() => {
    const t = todayKey()
    const d = new Date(t)
    const offset = (d.getDay() + 6) % 7
    const start = addDays(t, -offset)
    return state.value.todos.filter(
      (todo) => todo.status === 'done' && todo.completedAt && todo.completedAt.slice(0, 10) >= start,
    ).length
  })

  const stats = computed(() => ({
    poolCount: sortedOpen.value.length,
    activeProjects: activeProjects.value.length,
    weekDone: weekDoneCount.value,
  }))

  function persistNow() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.value))
    } catch {
      /* ignore */
    }
  }

  function notify(message: string, undo = false) {
    toast.value = { message, undo, key: Date.now() }
    if (toastTimer) clearTimeout(toastTimer)
    toastTimer = setTimeout(() => {
      toast.value = null
    }, 5000)
  }

  function dismissToast() {
    toast.value = null
    if (toastTimer) clearTimeout(toastTimer)
  }

  function ensureToday() {
    if (state.value.slots.date !== todayKey()) {
      state.value.slots = resetForToday(state.value.todos, state.value.slots, todayKey())
      persistNow()
    } else {
      const filled = fillSlots(state.value.todos, state.value.slots)
      if (filled.ids.join(',') !== state.value.slots.ids.join(',')) {
        state.value.slots = filled
      }
    }
  }

  /* ---------------- 金句 ---------------- */

  function toggleQuote(id: string) {
    const quote = state.value.quotes.find((q) => q.id === id)
    if (!quote) return
    quote.enabled = !quote.enabled
    notify(quote.enabled ? '已启用，展示池即时生效' : '已停用')
  }

  function toggleFavorite(id: string) {
    const quote = state.value.quotes.find((q) => q.id === id)
    if (quote) quote.favorite = !quote.favorite
  }

  function saveQuote(
    payload: {
      id?: string
      text: string
      source: string
      tags: string[]
      placements: Quote['placements']
      favorite?: boolean
    },
  ): { ok: boolean; message?: string } {
    const text = payload.text.trim()
    if (!text) return { ok: false, message: '写一句只对你说的话' }
    if (payload.placements.length === 0) return { ok: false, message: '至少选择一处展示' }
    if (payload.id) {
      const quote = state.value.quotes.find((q) => q.id === payload.id)
      if (quote) {
        quote.text = text.slice(0, 140)
        quote.source = payload.source.trim()
        quote.tags = payload.tags
        quote.placements = payload.placements
        if (payload.favorite !== undefined) quote.favorite = payload.favorite
        notify('已保存')
        return { ok: true }
      }
    }
    const quote: Quote = {
      id: `quote-${Date.now()}`,
      text: text.slice(0, 140),
      source: payload.source.trim(),
      tags: payload.tags,
      enabled: true,
      builtin: false,
      favorite: payload.favorite ?? false,
      placements: payload.placements,
      createdAt: localNowIso(),
      lastShownAt: null,
    }
    state.value.quotes.unshift(quote)
    notify('已保存并启用')
    return { ok: true }
  }

  function deleteQuote(id: string): { ok: boolean; message?: string } {
    const quote = state.value.quotes.find((q) => q.id === id)
    if (!quote) return { ok: false }
    if (quote.builtin) return { ok: false, message: '内置金句不可删除，可停用' }
    state.value.quotes = state.value.quotes.filter((q) => q.id !== id)
    notify('已删除')
    return { ok: true }
  }

  function updatePolicy(patch: Partial<QuotePolicy>) {
    state.value.policy = { ...state.value.policy, ...patch }
  }

  function markQuotesShown(ids: string[]) {
    const now = localNowIso()
    ids.forEach((id) => {
      const quote = state.value.quotes.find((q) => q.id === id)
      if (quote) quote.lastShownAt = now
    })
  }

  function rotateSplash() {
    state.value.quoteCursor += 1
  }

  /* ---------------- 待办 ---------------- */

  function addTodo(input: NewTodoInput, position: 'head' | 'tail' = 'tail'): Todo {
    const order = position === 'head'
      ? Math.min(0, ...state.value.todos.map((t) => t.order)) - 1
      : nextOrder(state.value.todos)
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
    state.value.todos.push(todo)
    if (input.toToday) {
      if (state.value.slots.ids.length < 3) {
        state.value.slots = fillSlots(state.value.todos, state.value.slots)
        notify('已放入今日')
      } else {
        notify('今日已满，将排在池首')
      }
    }
    return todo
  }

  function updateTodo(id: string, patch: Partial<Todo>) {
    const todo = state.value.todos.find((t) => t.id === id)
    if (!todo) return
    Object.assign(todo, patch)
    if (todo.status !== 'open' && state.value.slots.ids.includes(id)) {
      state.value.slots.ids = state.value.slots.ids.filter((slotId) => slotId !== id)
      state.value.slots = fillSlots(state.value.todos, state.value.slots)
    }
  }

  function completeTodo(id: string): UndoSnapshot | null {
    const todo = state.value.todos.find((t) => t.id === id)
    if (!todo || todo.status !== 'open') return null
    const snapshot: UndoSnapshot = {
      slots: cloneSlots(state.value.slots),
      todoId: id,
      status: todo.status,
      completedAt: todo.completedAt,
    }
    todo.status = 'done'
    todo.completedAt = localNowIso()
    if (!state.value.slots.doneIds.includes(id)) state.value.slots.doneIds.push(id)
    state.value.slots.ids = state.value.slots.ids.filter((slotId) => slotId !== id)
    state.value.slots = fillSlots(state.value.todos, state.value.slots)
    lastUndo.value = snapshot
    notify('已完成', true)
    return snapshot
  }

  function undoComplete(snapshot: UndoSnapshot | null = lastUndo.value) {
    if (!snapshot) return
    const todo = state.value.todos.find((t) => t.id === snapshot.todoId)
    if (todo) {
      todo.status = snapshot.status
      todo.completedAt = snapshot.completedAt
    }
    state.value.slots = cloneSlots(snapshot.slots)
    lastUndo.value = null
    dismissToast()
    notify('已撤销')
  }

  function delayTodo(id: string) {
    const todo = state.value.todos.find((t) => t.id === id)
    if (!todo) return
    todo.dueDate = addDays(todayKey(), 1)
    todo.postponeCount += 1
    state.value.slots.ids = state.value.slots.ids.filter((slotId) => slotId !== id)
    state.value.slots = fillSlots(state.value.todos, state.value.slots)
    notify('已延到明天')
  }

  function archiveTodo(id: string) {
    const todo = state.value.todos.find((t) => t.id === id)
    if (!todo) return
    todo.status = 'archived'
    state.value.slots.ids = state.value.slots.ids.filter((slotId) => slotId !== id)
    state.value.slots.doneIds = state.value.slots.doneIds.filter((slotId) => slotId !== id)
    state.value.slots = fillSlots(state.value.todos, state.value.slots)
    notify('已归档')
  }

  function restoreTodo(id: string) {
    const todo = state.value.todos.find((t) => t.id === id)
    if (!todo) return
    todo.status = 'open'
    todo.completedAt = null
    state.value.slots = fillSlots(state.value.todos, state.value.slots)
  }

  function deleteTodo(id: string) {
    state.value.todos = state.value.todos.filter((t) => t.id !== id)
    state.value.slots.ids = state.value.slots.ids.filter((slotId) => slotId !== id)
    state.value.slots.doneIds = state.value.slots.doneIds.filter((slotId) => slotId !== id)
    state.value.slots = fillSlots(state.value.todos, state.value.slots)
    notify('已删除')
  }

  /** 拖动排序：order 即补位优先级，重排后不改变当前三槽（R-JH-06） */
  function reorderPool(fromId: string, toId: string) {
    if (fromId === toId) return
    const list = sortPool(state.value.todos)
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

  function reorderSlotToSlot(fromId: string, toId: string) {
    const ids = state.value.slots.ids
    const from = ids.indexOf(fromId)
    const to = ids.indexOf(toId)
    if (from < 0 || to < 0) return
    const moved = ids.splice(from, 1)[0]
    if (!moved) return
    ids.splice(to, 0, moved)
  }

  /* ---------------- 项目 ---------------- */

  function addProject(input: NewProjectInput): Project {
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
    state.value.projects.unshift(project)
    if (input.createTodos) {
      project.milestones.forEach((m) => {
        addTodo({ title: `${project.name} · ${m.name}`, dueDate: m.date, projectId: project.id, tags: [project.dimension] }, 'tail')
      })
    }
    notify('项目已创建')
    return project
  }

  function updateProject(id: string, patch: Partial<Project>) {
    const project = state.value.projects.find((p) => p.id === id)
    if (!project) return
    Object.assign(project, patch)
  }

  function toggleMilestone(projectId: string, milestoneId: string) {
    const project = state.value.projects.find((p) => p.id === projectId)
    if (!project) return
    const milestone = project.milestones.find((m) => m.id === milestoneId)
    if (!milestone) return
    milestone.done = !milestone.done
    if (project.milestones.every((m) => m.done) && project.milestones.length > 0) {
      notify('里程碑全部完成，是否结项？')
    }
  }

  function addMilestone(projectId: string, name: string, date: string) {
    const project = state.value.projects.find((p) => p.id === projectId)
    if (!project) return
    const milestone: Milestone = { id: `m-${Date.now()}`, name, date, done: false }
    project.milestones.push(milestone)
  }

  function removeMilestone(projectId: string, milestoneId: string) {
    const project = state.value.projects.find((p) => p.id === projectId)
    if (!project) return
    project.milestones = project.milestones.filter((m) => m.id !== milestoneId)
  }

  function setProjectStatus(id: string, status: Project['status']) {
    const project = state.value.projects.find((p) => p.id === id)
    if (!project) return
    project.status = status
    notify(`已标记为${status === 'archived' ? '归档' : status === 'paused' ? '暂停' : status === 'done' ? '完成' : '进行中'}`)
  }

  function deleteProject(id: string) {
    state.value.todos.forEach((todo) => {
      if (todo.projectId === id) todo.projectId = null
    })
    state.value.projects = state.value.projects.filter((p) => p.id !== id)
    notify('已删除项目，关联待办保留')
  }

  function generateTodoFromMilestone(projectId: string, milestoneId: string, toToday: boolean) {
    const project = state.value.projects.find((p) => p.id === projectId)
    const milestone = project?.milestones.find((m) => m.id === milestoneId)
    if (!project || !milestone) return
    addTodo(
      {
        title: `${project.name} · ${milestone.name}`,
        dueDate: milestone.date,
        projectId: project.id,
        tags: [project.dimension],
        toToday,
      },
      'tail',
    )
  }

  function remainingDays(project: Project): number | null {
    if (!project.endDate || project.longTerm) return null
    return daysBetween(todayKey(), project.endDate)
  }

  function projectRates(id: string): number {
    const project = state.value.projects.find((p) => p.id === id)
    return project ? projectProgress(project) : 0
  }

  function login(phone: string) {
    state.value.user.loggedIn = true
    state.value.user.phone = phone
  }

  function logout() {
    state.value.user.loggedIn = false
  }

  function exportJson(): string {
    return JSON.stringify(
      {
        exportedAt: localNowIso(),
        app: '清砾',
        version: 'V1 P0',
        user: state.value.user,
        quotes: state.value.quotes,
        quotePolicy: state.value.policy,
        todos: state.value.todos,
        projects: state.value.projects,
        todaySlots: state.value.slots,
      },
      null,
      2,
    )
  }

  function resetDemo() {
    state.value = seedState()
    persistNow()
    notify('已重置为示例数据')
  }

  return {
    state,
    toast,
    lastUndo,
    today,
    slots,
    slotList,
    doneSlotList,
    slotCompletedCount,
    pool,
    sortedOpen,
    archivedTodos,
    doneToday,
    activeProjects,
    visibleProjects,
    weekDoneCount,
    stats,
    notify,
    dismissToast,
    ensureToday,
    toggleQuote,
    toggleFavorite,
    saveQuote,
    deleteQuote,
    updatePolicy,
    markQuotesShown,
    rotateSplash,
    addTodo,
    updateTodo,
    completeTodo,
    undoComplete,
    delayTodo,
    archiveTodo,
    restoreTodo,
    deleteTodo,
    reorderPool,
    reorderSlotToSlot,
    addProject,
    updateProject,
    toggleMilestone,
    addMilestone,
    removeMilestone,
    setProjectStatus,
    deleteProject,
    generateTodoFromMilestone,
    remainingDays,
    projectRates,
    login,
    logout,
    exportJson,
    resetDemo,
  }
})
