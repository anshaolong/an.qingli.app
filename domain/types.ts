export type QuotePlacement = 'splash' | 'home' | 'widget'
export type SplashMode = 'rotate' | 'fixed' | 'random'

export interface Quote {
  id: string
  text: string
  source: string
  tags: string[]
  enabled: boolean
  builtin: boolean
  favorite: boolean
  placements: QuotePlacement[]
  createdAt: string
  lastShownAt: string | null
}

export interface QuotePolicy {
  splashEnabled: boolean
  homeEnabled: boolean
  notifyEnabled: boolean
  splashMode: SplashMode
  rotateInterval: number
  homeCount: number
  dedupe7d: boolean
  quietStart: string
  quietEnd: string
}

export type TodoPriority = 'low' | 'medium' | 'high'
export type TodoStatus = 'open' | 'done' | 'archived'
export type TodoSource = 'manual' | 'project'

export interface Todo {
  id: string
  title: string
  note: string
  tags: string[]
  priority: TodoPriority
  dueDate: string | null
  projectId: string | null
  status: TodoStatus
  completedAt: string | null
  order: number
  postponeCount: number
  source: TodoSource
  createdAt: string
}

export interface Milestone {
  id: string
  name: string
  date: string
  done: boolean
}

export type ProjectStatus = 'planning' | 'active' | 'paused' | 'done' | 'archived'
export type ProjectDimension = '工作' | '学习' | '健康' | '家庭' | '财务' | '兴趣' | '其他'

export interface Project {
  id: string
  name: string
  dimension: ProjectDimension
  startDate: string
  endDate: string | null
  longTerm: boolean
  status: ProjectStatus
  goal: string
  manualProgress: number | null
  milestones: Milestone[]
  createdAt: string
}

export interface TodaySlots {
  date: string
  ids: string[]
  doneIds: string[]
}

export interface UserProfile {
  loggedIn: boolean
  phone: string
  nickname: string
  joinedAt: string
  devices: { id: string; name: string; lastActive: string }[]
}

export interface AppState {
  version: number
  user: UserProfile
  quotes: Quote[]
  policy: QuotePolicy
  quoteCursor: number
  todos: Todo[]
  projects: Project[]
  slots: TodaySlots
  usageDays: number
}
