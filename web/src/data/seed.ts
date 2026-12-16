import type { AppState, Project, Quote, Todo, TodaySlots } from '../domain/types'
import { BUILTIN_QUOTES } from '../domain/quotes'
import { addDays, todayKey } from '../domain/date'

export function localNowIso(): string {
  const d = new Date()
  const p = (n: number) => (n < 10 ? `0${n}` : String(n))
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`
}

function isoDaysAgo(days: number): string {
  const now = new Date()
  now.setDate(now.getDate() - days)
  const p = (n: number) => (n < 10 ? `0${n}` : String(n))
  return `${now.getFullYear()}-${p(now.getMonth() + 1)}-${p(now.getDate())}T09:00:00`
}

export function seedQuotes(): Quote[] {
  return BUILTIN_QUOTES.map((q, i) => ({
    ...q,
    id: `quote-${String(i + 1).padStart(2, '0')}`,
    createdAt: isoDaysAgo(30 - i),
    lastShownAt: null,
  }))
}

export function seedTodos(): Todo[] {
  const today = todayKey()
  const base = { note: '', tags: [], postponeCount: 0, source: 'manual' as const, completedAt: null }
  return [
    {
      ...base,
      id: 'todo-01',
      title: '与设计师对齐项目时序图',
      tags: ['工作'],
      priority: 'high',
      dueDate: today,
      projectId: 'project-01',
      status: 'open',
      order: 1,
      note: '确认月份网格取整规则与跨年项目的截断表现。',
      createdAt: isoDaysAgo(4),
    },
    {
      ...base,
      id: 'todo-02',
      title: '跑步 25 分钟',
      tags: ['健康'],
      priority: 'medium',
      dueDate: today,
      projectId: 'project-03',
      status: 'open',
      order: 2,
      source: 'project',
      createdAt: isoDaysAgo(3),
    },
    {
      ...base,
      id: 'todo-03',
      title: '读完《深度工作》第 3 章',
      tags: ['学习'],
      priority: 'medium',
      dueDate: addDays(today, 2),
      projectId: 'project-02',
      status: 'open',
      order: 3,
      createdAt: isoDaysAgo(2),
    },
    {
      ...base,
      id: 'todo-04',
      title: '把相机挂闲鱼',
      tags: ['生活'],
      priority: 'low',
      dueDate: null,
      projectId: null,
      status: 'open',
      order: 4,
      createdAt: isoDaysAgo(2),
    },
    {
      ...base,
      id: 'todo-05',
      title: '整理 12 月里程碑',
      tags: ['工作'],
      priority: 'high',
      dueDate: addDays(today, -4),
      projectId: 'project-01',
      status: 'open',
      order: 5,
      createdAt: isoDaysAgo(8),
    },
    {
      ...base,
      id: 'todo-06',
      title: '预订春节回家的机票',
      tags: ['家庭'],
      priority: 'high',
      dueDate: addDays(today, 9),
      projectId: 'project-04',
      status: 'open',
      order: 6,
      createdAt: isoDaysAgo(1),
    },
    {
      ...base,
      id: 'todo-07',
      title: '写本周周报',
      tags: ['工作'],
      priority: 'medium',
      dueDate: addDays(today, 2),
      projectId: null,
      status: 'open',
      order: 7,
      createdAt: isoDaysAgo(1),
    },
    {
      ...base,
      id: 'todo-08',
      title: '修好坏掉的台灯',
      tags: ['生活'],
      priority: 'low',
      dueDate: null,
      projectId: null,
      status: 'open',
      order: 8,
      createdAt: isoDaysAgo(6),
    },
    {
      ...base,
      id: 'todo-09',
      title: '把上周的复盘写完',
      tags: ['工作'],
      priority: 'medium',
      dueDate: today,
      projectId: null,
      status: 'done',
      order: 9,
      completedAt: `${today}T09:12:00`,
      createdAt: isoDaysAgo(5),
    },
    {
      ...base,
      id: 'todo-10',
      title: '晨跑 5 公里',
      tags: ['健康'],
      priority: 'low',
      dueDate: today,
      projectId: 'project-03',
      status: 'done',
      order: 10,
      completedAt: `${today}T07:20:00`,
      source: 'project',
      createdAt: isoDaysAgo(7),
    },
    {
      ...base,
      id: 'todo-11',
      title: '归档旧版简历',
      tags: ['工作'],
      priority: 'low',
      dueDate: addDays(today, -20),
      projectId: null,
      status: 'archived',
      order: 11,
      completedAt: `${addDays(today, -20)}T10:00:00`,
      createdAt: isoDaysAgo(40),
    },
  ]
}

export function seedProjects(): Project[] {
  const year = new Date().getFullYear()
  const today = todayKey()
  return [
    {
      id: 'project-01',
      name: '清砾 V1 设计',
      dimension: '工作',
      startDate: `${year}-03-15`,
      endDate: `${year + 1}-01-31`,
      longTerm: false,
      status: 'active',
      goal: '把「金句 → 计划 → 项目」的闭环做成第一版可用产品。',
      manualProgress: null,
      createdAt: isoDaysAgo(120),
      milestones: [
        { id: 'm-01', name: '需求评审', date: `${year}-03-27`, done: true },
        { id: 'm-02', name: '原型定稿', date: `${year}-06-20`, done: true },
        { id: 'm-03', name: '首版开发完成', date: `${year}-11-30`, done: true },
        { id: 'm-04', name: '首轮评审', date: addDays(today, 2), done: false },
        { id: 'm-05', name: '正式上线', date: `${year + 1}-01-15`, done: false },
      ],
    },
    {
      id: 'project-02',
      name: '读 24 本书',
      dimension: '学习',
      startDate: `${year}-01-01`,
      endDate: `${year}-12-31`,
      longTerm: false,
      status: 'active',
      goal: '每月两本，读完写下三行笔记。',
      manualProgress: 79,
      createdAt: isoDaysAgo(300),
      milestones: [],
    },
    {
      id: 'project-03',
      name: '日常运动',
      dimension: '健康',
      startDate: `${year}-01-01`,
      endDate: null,
      longTerm: true,
      status: 'active',
      goal: '每周三次，不求强度，只求不断。',
      manualProgress: 42,
      createdAt: isoDaysAgo(320),
      milestones: [],
    },
    {
      id: 'project-04',
      name: '家庭旅行',
      dimension: '家庭',
      startDate: `${year}-10-01`,
      endDate: `${year + 1}-02-28`,
      longTerm: false,
      status: 'planning',
      goal: '带爸妈去一次海边，不赶行程。',
      manualProgress: null,
      createdAt: isoDaysAgo(80),
      milestones: [
        { id: 'm-06', name: '订机票与民宿', date: addDays(today, 6), done: false },
        { id: 'm-07', name: '出发', date: addDays(today, 30), done: false },
      ],
    },
    {
      id: 'project-05',
      name: '换工作准备',
      dimension: '工作',
      startDate: `${year}-04-01`,
      endDate: `${year}-08-31`,
      longTerm: false,
      status: 'paused',
      goal: '先梳理能力与作品集，再决定方向。',
      manualProgress: 33,
      createdAt: isoDaysAgo(200),
      milestones: [],
    },
    {
      id: 'project-06',
      name: '写作 12 篇',
      dimension: '兴趣',
      startDate: `${year}-09-01`,
      endDate: `${year}-12-31`,
      longTerm: false,
      status: 'active',
      goal: '每月一篇，写给自己看也算数。',
      manualProgress: null,
      createdAt: isoDaysAgo(90),
      milestones: [
        { id: 'm-08', name: '完成 1-3 篇', date: `${year}-11-30`, done: true },
        { id: 'm-09', name: '完成 4-6 篇', date: `${year}-12-20`, done: false },
        { id: 'm-10', name: '年终整理成册', date: `${year}-12-31`, done: false },
      ],
    },
    {
      id: 'project-07',
      name: '年度减脂计划',
      dimension: '健康',
      startDate: `${year}-01-01`,
      endDate: `${year}-12-31`,
      longTerm: false,
      status: 'done',
      goal: '体脂降到 18%，不靠极端饮食。',
      manualProgress: null,
      createdAt: isoDaysAgo(330),
      milestones: [
        { id: 'm-11', name: '一季度体测', date: `${year}-03-31`, done: true },
        { id: 'm-12', name: '半年度复盘', date: `${year}-06-30`, done: true },
        { id: 'm-13', name: '三季度体测', date: `${year}-09-30`, done: true },
        { id: 'm-14', name: '年度结项', date: `${year}-12-10`, done: true },
      ],
    },
  ]
}

export function seedState(): AppState {
  const today = todayKey()
  const slots: TodaySlots = {
    date: today,
    ids: ['todo-01', 'todo-02', 'todo-03'],
    doneIds: ['todo-09'],
  }
  return {
    version: 1,
    user: {
      loggedIn: true,
      phone: '138****8026',
      nickname: '砾友',
      joinedAt: isoDaysAgo(11),
      devices: [
        { id: 'd1', name: 'iPhone 15', lastActive: '刚刚' },
        { id: 'd2', name: 'Chrome · Web', lastActive: '当前设备' },
        { id: 'd3', name: 'Xiaomi Pad', lastActive: '2 天前' },
      ],
    },
    quotes: seedQuotes(),
    policy: {
      splashEnabled: true,
      homeEnabled: true,
      notifyEnabled: false,
      splashMode: 'rotate',
      rotateInterval: 5,
      homeCount: 3,
      dedupe7d: true,
      quietStart: '23:00',
      quietEnd: '07:00',
    },
    quoteCursor: 0,
    todos: seedTodos(),
    projects: seedProjects(),
    slots,
    usageDays: 12,
  }
}
