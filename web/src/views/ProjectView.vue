<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useQingliStore } from '../stores/qingli'
import type { Project, ProjectDimension, ProjectStatus } from '../domain/types'
import {
  DIMENSIONS,
  STATUS_LABEL,
  projectProgress,
  projectTodoCount,
  timelineBar,
  todayLinePercent,
  upcomingMilestones,
  yearCoverage,
} from '../domain/projects'
import {
  addDays,
  daysBetween,
  formatMonthCN,
  pad2,
  parseDateKey,
  relativeDays,
  todayKey,
} from '../domain/date'

const store = useQingliStore()
const route = useRoute()
const router = useRouter()

const year = ref(new Date().getFullYear())
const view = ref<'year' | 'month'>('year')
const monthIndex = ref(new Date().getMonth())
const dimension = ref<'全部' | ProjectDimension>('全部')
const showDone = ref(false)
const showArchived = ref(false)
const openId = ref<string | null>(null)
const highlightId = ref<string | null>(null)
const showNew = ref(false)
const editMode = ref(false)

const form = ref({
  name: '',
  dimension: '工作' as ProjectDimension,
  startDate: todayKey(),
  endDate: addDays(todayKey(), 90),
  longTerm: false,
  goal: '',
  createTodos: false,
})
const milestoneDraft = ref<{ name: string; date: string }[]>([])
const milestoneInput = ref({ name: '', date: addDays(todayKey(), 7) })

const editingProject = computed(() => store.state.projects.find((p) => p.id === openId.value) ?? null)

const dimensionFilters = computed(() => ['全部', ...DIMENSIONS] as const)

const filteredProjects = computed(() => {
  return store.state.projects.filter((p) => {
    if (dimension.value !== '全部' && p.dimension !== dimension.value) return false
    if (p.status === 'archived' && !showArchived.value) return false
    if (p.status === 'done' && !showDone.value && !showArchived.value) return false
    return true
  })
})

const rows = computed(() =>
  filteredProjects.value
    .map((project) => ({ project, bar: timelineBar(project, year.value) }))
    .filter((row): row is { project: Project; bar: NonNullable<ReturnType<typeof timelineBar>> } => !!row.bar)
    .sort((a, b) => a.project.startDate.localeCompare(b.project.startDate)),
)

const todayPercent = computed(() => todayLinePercent(year.value))
const isCurrentYear = computed(() => year.value === new Date().getFullYear())

const stats = computed(() => {
  const inYear = store.state.projects.filter((p) => timelineBar(p, year.value) && p.status !== 'archived')
  return {
    active: inYear.filter((p) => p.status === 'active').length,
    done: inYear.filter((p) => p.status === 'done').length,
    coverage: yearCoverage(inYear, year.value),
    milestones: upcomingMilestones(inYear, year.value, monthIndex.value).length,
  }
})

const nearMilestones = computed(() =>
  upcomingMilestones(store.visibleProjects, year.value, monthIndex.value).slice(0, 5),
)

const monthKey = computed(() => `${year.value}-${pad2(monthIndex.value + 1)}`)
const monthProjects = computed(() => {
  const start = `${monthKey.value}-01`
  const end = `${monthKey.value}-${pad2(new Date(year.value, monthIndex.value + 1, 0).getDate())}`
  return store.state.projects.filter((p) => {
    if (p.status === 'archived') return false
    if (p.status === 'done' && !showDone.value) return false
    if (dimension.value !== '全部' && p.dimension !== dimension.value) return false
    const projectEnd = p.endDate ?? '9999-12-31'
    return p.startDate <= end && projectEnd >= start
  })
})

const monthGroups = computed(() => {
  const week: Project[] = []
  const rest: Project[] = []
  const paused: Project[] = []
  monthProjects.value.forEach((p) => {
    if (p.status === 'paused') {
      paused.push(p)
      return
    }
    const near = monthKey.value === todayKey().slice(0, 7) && p.milestones
      .filter((m) => !m.done)
      .some((m) => {
        const diff = daysBetween(todayKey(), m.date)
        return diff >= 0 && diff <= 7
      })
    if (near) week.push(p)
    else rest.push(p)
  })
  return { week, rest, paused }
})

const monthMilestoneCount = computed(
  () => monthProjects.value.reduce((acc, p) => acc + p.milestones.filter((m) => m.date.startsWith(monthKey.value)).length, 0),
)

const drawerProject = computed(() => editingProject.value)
const drawerTodos = computed(() =>
  drawerProject.value
    ? store.state.todos.filter((t) => t.projectId === drawerProject.value?.id && t.status !== 'archived')
    : [],
)

const ringStyle = computed(() => {
  const percent = drawerProject.value ? projectProgress(drawerProject.value) : 0
  return {
    background: `conic-gradient(var(--primary) 0% ${percent}%, #eceee9 ${percent}% 100%)`,
  }
})

onMounted(() => {
  const open = route.query.open
  if (typeof open === 'string') openId.value = open
  const y = route.query.year
  if (typeof y === 'string' && Number(y) > 2000) year.value = Number(y)
})

watch(
  () => route.query.open,
  (value) => {
    if (typeof value === 'string') openId.value = value
  },
)

function openProject(project: Project) {
  openId.value = project.id
  editMode.value = false
  router.replace({ path: '/project', query: { open: project.id, year: String(year.value) } })
}

function closeDrawer() {
  openId.value = null
  editMode.value = false
  router.replace({ path: '/project', query: { year: String(year.value) } })
}

function switchView(next: 'year' | 'month') {
  view.value = next
}

function prevYear() {
  year.value -= 1
}

function nextYear() {
  year.value += 1
}

function goMonth(index: number) {
  monthIndex.value = index
  view.value = 'month'
}

function barClass(project: Project): Record<string, boolean> {
  return {
    sand: project.dimension === '家庭' || project.dimension === '兴趣',
    pause: project.status === 'paused',
    done: project.status === 'done',
    fade: project.longTerm,
  }
}

function barLabel(project: Project): string {
  const percent = projectProgress(project)
  return `${project.name} ${percent}%`
}

function milestoneNear(date: string): string {
  return relativeDays(date)
}

function milestoneNearText(project: Project): string {
  const milestone = nearestMilestone(project)
  return milestone ? relativeDays(milestone.date) : ''
}

function isMilestoneOverdue(project: Project): boolean {
  const milestone = nearestMilestone(project)
  return milestone ? daysBetween(todayKey(), milestone.date) < 0 : false
}

function setStatusFor(project: Project, status: ProjectStatus) {
  store.setProjectStatus(project.id, status)
}

function val(e: Event): string {
  const target = e.target as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
  return target.value
}

function relatedTodoCount(projectId: string): number {
  return projectTodoCount(projectId, store.state.todos)
}

function nearestMilestone(project: Project) {
  return project.milestones
    .filter((m) => !m.done)
    .sort((a, b) => a.date.localeCompare(b.date))[0] ?? null
}

function openNewProject() {
  form.value = {
    name: '',
    dimension: '工作',
    startDate: todayKey(),
    endDate: addDays(todayKey(), 90),
    longTerm: false,
    goal: '',
    createTodos: false,
  }
  milestoneDraft.value = []
  showNew.value = true
}

function addMilestoneRow() {
  const name = milestoneInput.value.name.trim()
  if (!name) return
  milestoneDraft.value.push({ name, date: milestoneInput.value.date || todayKey() })
  milestoneInput.value = { name: '', date: milestoneInput.value.date }
}

function removeMilestoneRow(index: number) {
  milestoneDraft.value.splice(index, 1)
}

function submitProject() {
  if (!form.value.name.trim()) return
  if (!form.value.longTerm && form.value.endDate < form.value.startDate) {
    store.notify('结束日期不能早于开始日期')
    return
  }
  const project = store.addProject({
    name: form.value.name,
    dimension: form.value.dimension,
    startDate: form.value.startDate,
    endDate: form.value.longTerm ? null : form.value.endDate,
    longTerm: form.value.longTerm,
    goal: form.value.goal,
    milestones: milestoneDraft.value,
    createTodos: form.value.createTodos,
  })
  showNew.value = false
  year.value = parseDateKey(project.startDate).getFullYear()
  highlightId.value = project.id
  setTimeout(() => {
    highlightId.value = null
  }, 2000)
}

function saveProjectEdit() {
  if (!drawerProject.value) return
  if (!form.value.longTerm && form.value.endDate < form.value.startDate) {
    store.notify('结束日期不能早于开始日期')
    return
  }
  store.updateProject(drawerProject.value.id, {
    name: form.value.name,
    dimension: form.value.dimension,
    startDate: form.value.startDate,
    endDate: form.value.longTerm ? null : form.value.endDate,
    longTerm: form.value.longTerm,
    goal: form.value.goal,
  })
  store.notify('项目已更新')
  editMode.value = false
}

function startEdit() {
  if (!drawerProject.value) return
  form.value = {
    name: drawerProject.value.name,
    dimension: drawerProject.value.dimension,
    startDate: drawerProject.value.startDate,
    endDate: drawerProject.value.endDate ?? addDays(drawerProject.value.startDate, 90),
    longTerm: drawerProject.value.longTerm,
    goal: drawerProject.value.goal,
    createTodos: false,
  }
  editMode.value = true
}

function setStatus(status: ProjectStatus) {
  if (!drawerProject.value) return
  if (status === 'archived' && !window.confirm('归档后项目只读，且默认不出现在时序图。继续？')) return
  store.setProjectStatus(drawerProject.value.id, status)
  if (status === 'archived') closeDrawer()
}

function removeProject() {
  if (!drawerProject.value) return
  if (!window.confirm(`删除「${drawerProject.value.name}」？关联待办会保留，只解除关联。`)) return
  store.deleteProject(drawerProject.value.id)
  closeDrawer()
}

function generate(milestoneId: string, toToday: boolean) {
  if (!drawerProject.value) return
  store.generateTodoFromMilestone(drawerProject.value.id, milestoneId, toToday)
}

function goTodo(id: string) {
  router.push({ path: '/plan', query: { todo: id } })
}

function setManualProgress(value: string) {
  if (!drawerProject.value) return
  store.updateProject(drawerProject.value.id, { manualProgress: Number(value) })
}

function periodText(project: Project): string {
  const start = project.startDate.slice(0, 7)
  const end = project.longTerm || !project.endDate ? '长期' : project.endDate.slice(0, 7)
  return `${start} → ${end}`
}

function daysLeft(project: Project): number | null {
  if (!project.endDate || project.longTerm) return null
  return daysBetween(todayKey(), project.endDate)
}
</script>

<template>
  <div>
    <div class="page-head">
      <div>
        <h1>项目时序</h1>
        <div class="sub">
          {{ year }} 年 · 进行中 {{ stats.active }} · 已完成 {{ stats.done }} · 时序显示 {{ rows.length }}
        </div>
      </div>
      <div class="actions">
        <div class="seg">
          <button :class="{ on: view === 'year' }" @click="switchView('year')">年视图</button>
          <button :class="{ on: view === 'month' }" @click="switchView('month')">月视图</button>
        </div>
        <button class="btn" @click="prevYear">‹ {{ year - 1 }}</button>
        <button class="btn" @click="nextYear">{{ year + 1 }} ›</button>
        <button class="btn pri" @click="openNewProject">＋ 新建项目</button>
      </div>
    </div>

    <div class="chips" style="margin-bottom: 12px">
      <button
        v-for="d in dimensionFilters"
        :key="d"
        class="chip"
        :class="{ on: dimension === d }"
        @click="dimension = d"
      >
        {{ d }}
      </button>
      <label class="row tiny muted" style="margin-left: 8px; cursor: pointer">
        <input v-model="showDone" type="checkbox" /> 显示已完成
      </label>
      <label class="row tiny muted" style="cursor: pointer">
        <input v-model="showArchived" type="checkbox" /> 显示归档
      </label>
      <span class="tiny muted" style="margin-left: auto">色条按自然月取整 · 红线为今日</span>
    </div>

    <template v-if="view === 'year'">
      <div class="gantt">
        <div class="g-months">
          <span>项目</span>
          <div class="g-month-head">
            <button v-for="m in 12" :key="m" @click="goMonth(m - 1)">{{ m }}月</button>
          </div>
        </div>

        <div v-if="rows.length === 0" class="g-empty">
          该筛选下暂无项目。先定一个 3 个月内能完成的目标。
        </div>

        <div v-for="row in rows" v-show="rows.length" :key="row.project.id" class="g-row" :class="{ highlight: highlightId === row.project.id }">
          <div class="row" style="gap: 6px; padding-right: 10px">
            <span
              class="dot"
              :class="{
                sand: row.project.dimension === '家庭' || row.project.dimension === '兴趣',
                gray: row.project.status === 'paused' || row.project.status === 'archived',
              }"
            ></span>
            <span class="nm" style="cursor: pointer" @click="openProject(row.project)">{{ row.project.name }}</span>
            <span class="tag" style="transform: scale(0.92)">{{ row.project.dimension }}</span>
          </div>
          <div class="g-track">
            <div
              class="g-bar"
              :class="barClass(row.project)"
              :style="{ left: `${row.bar.left}%`, width: `${row.bar.width}%` }"
              :title="`${row.project.startDate} → ${row.project.endDate ?? '长期'}`"
              @click="openProject(row.project)"
            >
              {{ barLabel(row.project) }}
              <span v-if="row.bar.crossStart || row.bar.crossEnd" class="cross">↔ 跨年</span>
              <span v-else-if="row.bar.longTerm" class="cross">长期</span>
            </div>
            <div v-if="isCurrentYear" class="g-now" :style="{ left: `${todayPercent}%` }"></div>
          </div>
        </div>
      </div>

      <div class="stat-grid">
        <div class="stat-card">
          <div class="tiny muted">进行中</div>
          <div class="num">{{ stats.active }}</div>
        </div>
        <div class="stat-card">
          <div class="tiny muted">已完成</div>
          <div class="num">{{ stats.done }}</div>
        </div>
        <div class="stat-card">
          <div class="tiny muted">年度覆盖率</div>
          <div class="num">{{ stats.coverage }}%</div>
        </div>
        <div class="stat-card">
          <div class="tiny muted">本月到期里程碑</div>
          <div class="num">{{ stats.milestones }}</div>
        </div>
      </div>

      <div class="card" style="margin-top: 16px">
        <div class="card-title">
          <span>本月临近里程碑</span>
          <span class="tiny muted">{{ formatMonthCN(monthKey) }}</span>
        </div>
        <div v-if="nearMilestones.length === 0" class="empty" style="padding: 14px">本月暂无临近里程碑</div>
        <div v-for="item in nearMilestones" :key="item.milestone.id" class="between" style="padding: 7px 0">
          <div class="row">
            <span class="dot sand"></span>
            <span class="small">{{ item.project.name }} · {{ item.milestone.name }}</span>
          </div>
          <span class="tiny muted">{{ item.milestone.date.slice(5) }} · {{ milestoneNear(item.milestone.date) }}</span>
        </div>
      </div>

      <div class="tiny muted" style="margin-top: 14px">
        时序图是项目栏目的唯一主视图；列表形态由「计划」承担。跨年项目在本年度截断显示，长期项目延伸至 12 月并渐隐。
      </div>
    </template>

    <template v-else>
      <div class="between" style="margin-bottom: 12px">
        <div class="chips">
          <button
            v-for="m in 12"
            :key="m"
            class="chip"
            :class="{ on: monthIndex === m - 1 }"
            @click="monthIndex = m - 1"
          >
            {{ m }}月
          </button>
        </div>
        <span class="tiny muted">{{ monthProjects.length }} 个项目 · {{ monthMilestoneCount }} 个里程碑</span>
      </div>

      <div v-if="monthProjects.length === 0" class="card empty">
        <b>这个月是空的</b>
        要不要留白，或者补一件事
        <div style="margin-top: 10px">
          <button class="btn sm pri" @click="openNewProject">＋ 新建项目</button>
        </div>
      </div>

      <template v-else>
        <div v-for="group in [
          { name: '本周', items: monthGroups.week, tag: 'pri' },
          { name: '本月内', items: monthGroups.rest, tag: '' },
          { name: '已暂停', items: monthGroups.paused, tag: 'sand' },
        ]" :key="group.name">
          <div v-if="group.items.length" class="sec-t" style="margin: 14px 0 8px; font-size: 11px; color: var(--muted); letter-spacing: 1.2px">
            {{ group.name }} · {{ group.items.length }}
          </div>
          <div v-if="group.items.length" class="month-grid">
            <div v-for="project in group.items" :key="project.id" class="month-card" @click="openProject(project)">
              <div class="between" style="margin-bottom: 8px">
                <div class="row">
                  <span class="dot" :class="{ sand: project.status === 'paused' }"></span>
                  <b class="small">{{ project.name }}</b>
                </div>
                <span class="tag" :class="group.tag">{{ STATUS_LABEL[project.status] }}</span>
              </div>
              <div class="tiny muted" style="margin-bottom: 8px">
                {{ project.dimension }} · {{ periodText(project) }}
              </div>
              <div class="bar" style="margin-bottom: 5px">
                <i :style="{ width: `${projectProgress(project)}%` }"></i>
              </div>
              <div class="between tiny muted">
                <span>进度 {{ projectProgress(project) }}%</span>
                <span>关联待办 {{ relatedTodoCount(project.id) }}</span>
              </div>
              <div v-if="nearestMilestone(project)" class="tiny" style="margin-top: 8px; color: var(--ink2)">
                最近里程碑：{{ nearestMilestone(project)?.name }} ·
                <span :style="{ color: isMilestoneOverdue(project) ? 'var(--danger)' : '' }">
                  {{ milestoneNearText(project) }}
                </span>
              </div>
              <div v-if="project.status === 'paused'" style="margin-top: 10px">
                <button class="btn sm" @click.stop="setStatusFor(project, 'active')">重新安排</button>
              </div>
            </div>
          </div>
        </div>
      </template>
    </template>

    <!-- 项目详情 -->
    <div v-if="drawerProject" class="overlay" @click.self="closeDrawer">
      <aside class="drawer">
        <div class="drawer-head">
          <h2>项目详情</h2>
          <button class="close" @click="closeDrawer">✕</button>
        </div>

        <div v-if="!editMode" class="card" style="margin-bottom: 14px">
          <div class="row" style="gap: 16px; align-items: flex-start">
            <div class="progress-ring" :style="ringStyle"><b>{{ projectProgress(drawerProject) }}%</b></div>
            <div style="flex: 1; min-width: 0">
              <div style="font-size: 17px; font-weight: 600">{{ drawerProject.name }}</div>
              <div class="row" style="gap: 5px; margin-top: 6px; flex-wrap: wrap">
                <span class="tag pri">{{ drawerProject.dimension }}</span>
                <span class="tag" :class="{ sand: drawerProject.status === 'paused' }">{{ STATUS_LABEL[drawerProject.status] }}</span>
                <span v-if="drawerProject.longTerm" class="tag">长期</span>
                <span v-if="drawerProject.status === 'archived'" class="tag">只读</span>
              </div>
              <div class="tiny muted" style="margin-top: 8px">{{ periodText(drawerProject) }}</div>
              <div class="tiny muted" style="margin-top: 2px">
                <template v-if="daysLeft(drawerProject) !== null">剩余 {{ daysLeft(drawerProject) }} 天</template>
                <template v-else>长期项目，无结束日期</template>
              </div>
            </div>
          </div>
          <div class="divider"></div>
          <div class="tiny muted">目标</div>
          <div class="small" style="margin-top: 4px">{{ drawerProject.goal || '还没有写下目标' }}</div>
          <div class="divider"></div>
          <div class="row" style="gap: 6px; flex-wrap: wrap">
            <button class="btn sm" @click="startEdit">编辑</button>
            <button v-if="drawerProject.status === 'active' || drawerProject.status === 'planning'" class="btn sm" @click="setStatus('paused')">暂停</button>
            <button v-if="drawerProject.status === 'paused'" class="btn sm" @click="setStatus('active')">恢复</button>
            <button v-if="drawerProject.status !== 'done'" class="btn sm" @click="setStatus('done')">标记完成</button>
            <button v-if="drawerProject.status !== 'archived'" class="btn sm" @click="setStatus('archived')">归档</button>
            <button class="btn sm danger" @click="removeProject">删除</button>
          </div>
        </div>

        <div v-else class="card" style="margin-bottom: 14px">
          <div class="fld">
            <label>名称（≤40 字）</label>
            <input v-model="form.name" class="input" maxlength="40" />
          </div>
          <div class="row" style="gap: 10px; align-items: flex-start">
            <div class="fld" style="flex: 1">
              <label>维度</label>
              <select v-model="form.dimension" class="select">
                <option v-for="d in DIMENSIONS" :key="d" :value="d">{{ d }}</option>
              </select>
            </div>
            <div class="fld" style="flex: 1">
              <label>长期项目</label>
              <label class="row small" style="cursor: pointer; padding-top: 8px">
                <input v-model="form.longTerm" type="checkbox" /> 无结束日期
              </label>
            </div>
          </div>
          <div class="row" style="gap: 10px; align-items: flex-start">
            <div class="fld" style="flex: 1">
              <label>开始日期</label>
              <input v-model="form.startDate" type="date" class="input" />
            </div>
            <div class="fld" style="flex: 1">
              <label>结束日期</label>
              <input v-model="form.endDate" type="date" class="input" :disabled="form.longTerm" />
            </div>
          </div>
          <div class="fld">
            <label>目标一句话</label>
            <input v-model="form.goal" class="input" placeholder="例如：把闭环做成第一版可用产品" />
          </div>
          <div class="actions" style="justify-content: flex-end">
            <button class="btn" @click="editMode = false">取消</button>
            <button class="btn pri" @click="saveProjectEdit">保存</button>
          </div>
        </div>

        <div class="card" style="margin-bottom: 14px">
          <div class="card-title">
            <span>里程碑</span>
            <span class="tiny muted">
              {{ drawerProject.milestones.filter((m) => m.done).length }} / {{ drawerProject.milestones.length }}
            </span>
          </div>
          <div v-if="drawerProject.milestones.length === 0">
            <div class="tiny muted" style="margin-bottom: 8px">暂无里程碑，进度可手动设置。</div>
            <div class="row">
              <input
                class="range"
                type="range"
                min="0"
                max="100"
                :value="drawerProject.manualProgress ?? 0"
                :disabled="drawerProject.status === 'archived'"
                @change="setManualProgress(val($event))"
              />
              <span class="tiny muted">{{ drawerProject.manualProgress ?? 0 }}%</span>
            </div>
          </div>
          <div v-for="m in drawerProject.milestones" :key="m.id" class="between" style="padding: 8px 0; border-bottom: 1px solid var(--line2)">
            <div class="row" style="gap: 8px; align-items: flex-start">
              <button
                class="check"
                :class="{ on: m.done }"
                :disabled="drawerProject.status === 'archived'"
                @click="store.toggleMilestone(drawerProject.id, m.id)"
              >
                ✓
              </button>
              <div>
                <div class="small" :style="{ textDecoration: m.done ? 'line-through' : 'none', opacity: m.done ? 0.55 : 1 }">
                  {{ m.name }}
                </div>
                <div class="tiny muted">
                  {{ m.date }}
                  <span v-if="!m.done" :style="{ color: daysBetween(todayKey(), m.date) < 0 ? 'var(--danger)' : '' }">
                    · {{ milestoneNear(m.date) }}
                  </span>
                </div>
              </div>
            </div>
            <div class="row" style="gap: 4px">
              <button class="btn sm" :disabled="drawerProject.status === 'archived' || m.done" @click="generate(m.id, false)">入池</button>
              <button class="btn sm" :disabled="drawerProject.status === 'archived' || m.done" @click="generate(m.id, true)">今日</button>
            </div>
          </div>
          <div v-if="drawerProject.milestones.length" class="tiny muted" style="margin-top: 8px">
            勾选里程碑即时重算进度；「入池 / 今日」会生成一条关联待办。
          </div>
        </div>

        <div class="card">
          <div class="card-title">
            <span>关联待办</span>
            <span class="tiny muted">{{ drawerTodos.length }} 条</span>
          </div>
          <div v-if="drawerTodos.length === 0" class="empty" style="padding: 12px">
            还没有关联待办，可以从里程碑生成
          </div>
          <div
            v-for="todo in drawerTodos"
            :key="todo.id"
            class="between"
            style="padding: 7px 0; border-bottom: 1px solid var(--line2); cursor: pointer"
            @click="goTodo(todo.id)"
          >
            <div class="row">
              <span class="dot" :class="{ sand: todo.status === 'done' }"></span>
              <span class="small" :style="{ textDecoration: todo.status === 'done' ? 'line-through' : 'none' }">
                {{ todo.title }}
              </span>
            </div>
            <span class="tiny muted">{{ todo.dueDate ?? '无截止' }}</span>
          </div>
        </div>
      </aside>
    </div>

    <!-- 新建项目 -->
    <div v-if="showNew" class="overlay center" @click.self="showNew = false">
      <div class="modal wide">
        <div class="drawer-head">
          <h2>新建项目</h2>
          <button class="close" @click="showNew = false">✕</button>
        </div>
        <div class="fld">
          <label>项目名称（≤40 字）</label>
          <input v-model="form.name" class="input" maxlength="40" placeholder="例如：清砾 V1 设计" />
        </div>
        <div class="row" style="gap: 10px; align-items: flex-start">
          <div class="fld" style="flex: 1">
            <label>维度</label>
            <select v-model="form.dimension" class="select">
              <option v-for="d in DIMENSIONS" :key="d" :value="d">{{ d }}</option>
            </select>
          </div>
          <div class="fld" style="flex: 1">
            <label>长期项目</label>
            <label class="row small" style="cursor: pointer; padding-top: 8px">
              <input v-model="form.longTerm" type="checkbox" /> 无结束日期
            </label>
          </div>
        </div>
        <div class="row" style="gap: 10px; align-items: flex-start">
          <div class="fld" style="flex: 1">
            <label>开始日期</label>
            <input v-model="form.startDate" type="date" class="input" />
          </div>
          <div class="fld" style="flex: 1">
            <label>结束日期</label>
            <input v-model="form.endDate" type="date" class="input" :disabled="form.longTerm" />
          </div>
        </div>
        <div class="fld">
          <label>目标一句话</label>
          <input v-model="form.goal" class="input" placeholder="这个项目完成后，什么会不一样？" />
        </div>

        <div class="fld">
          <label>里程碑（回车连续添加）</label>
          <div class="row" style="gap: 6px">
            <input
              v-model="milestoneInput.name"
              class="input"
              style="flex: 1"
              placeholder="里程碑名称"
              @keydown.enter="addMilestoneRow"
            />
            <input v-model="milestoneInput.date" type="date" class="input" style="width: 140px" />
            <button class="btn" @click="addMilestoneRow">添加</button>
          </div>
          <div v-for="(m, index) in milestoneDraft" :key="`${m.name}-${index}`" class="between" style="padding: 7px 0; border-bottom: 1px solid var(--line2)">
            <div class="row">
              <span class="dot"></span>
              <span class="small">{{ m.name }}</span>
              <span class="tiny muted">{{ m.date }}</span>
            </div>
            <button class="btn sm ghost" @click="removeMilestoneRow(index)">移除</button>
          </div>
          <label class="row tiny muted" style="cursor: pointer; margin-top: 10px">
            <input v-model="form.createTodos" type="checkbox" /> 为每个里程碑生成待办
          </label>
        </div>

        <div class="actions" style="justify-content: flex-end">
          <button class="btn" @click="showNew = false">取消</button>
          <button class="btn pri" :disabled="!form.name.trim()" @click="submitProject">保存</button>
        </div>
      </div>
    </div>
  </div>
</template>
