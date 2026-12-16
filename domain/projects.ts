import type { Milestone, Project, ProjectStatus } from './types'
import { daysBetween, monthOf, todayKey, yearOf } from './date'

export const DIMENSIONS: Project['dimension'][] = ['工作', '学习', '健康', '家庭', '财务', '兴趣', '其他']

export const STATUS_LABEL: Record<ProjectStatus, string> = {
  planning: '计划中',
  active: '进行中',
  paused: '已暂停',
  done: '已完成',
  archived: '已归档',
}

export function projectProgress(project: Project): number {
  if (project.milestones.length > 0) {
    const done = project.milestones.filter((m) => m.done).length
    return Math.round((done / project.milestones.length) * 100)
  }
  return Math.max(0, Math.min(100, project.manualProgress ?? 0))
}

export interface TimelineBar {
  left: number
  width: number
  longTerm: boolean
  crossStart: boolean
  crossEnd: boolean
}

/** R-XM-02 / 03 / 04：自然月取整、跨年截断、长期渐隐 */
export function timelineBar(project: Project, year: number): TimelineBar | null {
  const startYear = yearOf(project.startDate)
  const endYear = project.endDate ? yearOf(project.endDate) : null
  if (startYear > year) return null
  if (endYear !== null && endYear < year) return null

  const startIdx = startYear < year ? 0 : monthOf(project.startDate)
  const isLong = project.longTerm || !project.endDate
  const endIdx = isLong ? 11 : endYear !== null && endYear > year ? 11 : monthOf(project.endDate as string)
  const width = Math.max(1, endIdx - startIdx + 1) / 12 * 100
  return {
    left: (startIdx / 12) * 100,
    width,
    longTerm: isLong,
    crossStart: startYear < year,
    crossEnd: !!project.endDate && endYear !== null && endYear > year,
  }
}

export function todayLinePercent(year: number, today = todayKey()): number {
  if (yearOf(today) !== year) return yearOf(today) < year ? 0 : 100
  const [y, m, d] = today.split('-').map(Number)
  const dayOfYear = Math.floor((new Date(y, m - 1, d).getTime() - new Date(y, 0, 1).getTime()) / 86400000)
  return Math.min(100, Math.max(0, (dayOfYear / 365) * 100))
}

export function upcomingMilestones(projects: Project[], year: number, month?: number) {
  const result: { project: Project; milestone: Milestone }[] = []
  projects.forEach((project) => {
    if (project.status === 'archived') return
    project.milestones.forEach((milestone) => {
      if (milestone.done) return
      if (yearOf(milestone.date) !== year) return
      if (month !== undefined && monthOf(milestone.date) !== month) return
      if (daysBetween(todayKey(), milestone.date) < -30) return
      result.push({ project: project, milestone: milestone })
    })
  })
  result.sort((a, b) => (a.milestone.date < b.milestone.date ? -1 : 1))
  return result
}

export function projectTodoCount(projectId: string, todos: { projectId: string | null; status: string }[]): number {
  return todos.filter((t) => t.projectId === projectId && t.status !== 'archived').length
}

export function yearCoverage(projects: Project[], year: number): number {
  const active = projects.filter((p) => p.status !== 'archived' && timelineBar(p, year))
  if (active.length === 0) return 0
  const total = active.reduce((acc, p) => {
    const bar = timelineBar(p, year)
    return acc + (bar ? bar.width : 0)
  }, 0)
  return Math.round(Math.min(100, total / active.length))
}
