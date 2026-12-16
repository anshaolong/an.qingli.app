<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useQingliStore } from '../stores/qingli'
import { selectHomeQuotes } from '../domain/quotes'
import type { Quote } from '../domain/types'
import {
  addDays,
  daysBetween,
  formatDateTime,
  formatDue,
  formatWeekday,
  isOverdue,
  parseDateKey,
  todayKey,
} from '../domain/date'
import { projectProgress, upcomingMilestones } from '../domain/projects'
import { PRIORITY_COLOR } from '../domain/todos'

const store = useQingliStore()
const router = useRouter()

const homeList = ref<Quote[]>([])
const quoteIndex = ref(0)
const showWeekDetail = ref(false)
const today = computed(() => todayKey())

const currentQuote = computed(() => homeList.value[quoteIndex.value] ?? null)
const quoteTotal = computed(() => homeList.value.length)

const activeSlots = computed(() => store.slotList)
const doneTodaySlots = computed(() => store.doneSlotList)
const completedCount = computed(() => Math.min(3, doneTodaySlots.value.length))
const allClear = computed(
  () => activeSlots.value.every((t) => !t) && doneTodaySlots.value.length === 0,
)

const projects = computed(() =>
  store.activeProjects
    .slice()
    .sort((a, b) => projectProgress(b) - projectProgress(a))
    .slice(0, 3),
)

const weekMilestones = computed(() => {
  const year = parseDateKey(todayKey()).getFullYear()
  return upcomingMilestones(store.visibleProjects, year).filter(({ milestone }) => {
    const diff = daysBetween(todayKey(), milestone.date)
    return diff >= 0 && diff <= 7
  })
})

const weekDays = computed(() => {
  const t = todayKey()
  const d = parseDateKey(t)
  const offset = (d.getDay() + 6) % 7
  const start = addDays(t, -offset)
  const labels = ['一', '二', '三', '四', '五', '六', '日']
  const doneDates = new Set(
    store.state.todos
      .filter((todo) => todo.status === 'done' && todo.completedAt)
      .map((todo) => todo.completedAt!.slice(0, 10)),
  )
  return labels.map((label, index) => {
    const date = addDays(start, index)
    return {
      label,
      date,
      done: doneDates.has(date),
      today: date === t,
      day: parseDateKey(date).getDate(),
    }
  })
})

const weekCompleted = computed(() => {
  const t = todayKey()
  const offset = (parseDateKey(t).getDay() + 6) % 7
  const start = addDays(t, -offset)
  return store.state.todos
    .filter((todo) => todo.status === 'done' && todo.completedAt && todo.completedAt.slice(0, 10) >= start)
    .sort((a, b) => (b.completedAt ?? '').localeCompare(a.completedAt ?? ''))
})

onMounted(() => {
  homeList.value = selectHomeQuotes(store.state.quotes, store.state.policy)
  if (homeList.value.length > 0) {
    store.markQuotesShown(homeList.value.map((q) => q.id))
  }
})

function rotate(step: number) {
  if (quoteTotal.value === 0) return
  quoteIndex.value = (quoteIndex.value + step + quoteTotal.value) % quoteTotal.value
}

function goTodo(id: string) {
  router.push({ path: '/plan', query: { todo: id } })
}

function goNewTodo() {
  router.push({ path: '/plan', query: { new: '1' } })
}

function goProject() {
  router.push('/project')
}

function goQuotes() {
  router.push('/quotes')
}

function goPlan() {
  router.push('/plan')
}

function slotLabel(index: number): string {
  return index === 0 ? '正在做' : '待开始'
}
</script>

<template>
  <div>
    <div class="page-head">
      <div>
        <h1>{{ today.slice(5).replace('-', ' 月 ') }} 日，{{ formatWeekday(today) }}</h1>
        <div class="sub">连续使用 {{ store.state.usageDays }} 天 · 今天只做 3 件事</div>
      </div>
      <div class="actions">
        <button class="btn" @click="goQuotes">金句库</button>
        <button class="btn pri" @click="goNewTodo">＋ 加一件事</button>
      </div>
    </div>

    <div v-if="currentQuote" class="quote-banner">
      <div style="flex: 1">
        <div class="qtext">{{ currentQuote.text }}</div>
        <div class="qmeta">
          — {{ currentQuote.source || '自建' }}
          <template v-if="currentQuote.tags.length"> · {{ currentQuote.tags.join(' · ') }}</template>
          <template v-if="quoteTotal > 1"> · 第 {{ quoteIndex + 1 }} / {{ quoteTotal }} 条</template>
        </div>
      </div>
      <div class="quote-nav">
        <button v-if="quoteTotal > 1" class="icon-btn" @click="rotate(-1)">‹</button>
        <button v-if="quoteTotal > 1" class="icon-btn" @click="rotate(1)">›</button>
        <span v-if="quoteTotal <= 1" class="tiny">还可添加更多金句</span>
      </div>
    </div>
    <div v-else class="notice">
      <span>首页金句已关闭或没有可用金句。</span>
      <button class="btn sm" @click="goQuotes">去开启</button>
    </div>

    <div class="today-grid">
      <section class="card">
        <div class="card-title">
          <span>今日三件事</span>
          <span class="tiny muted">完成 {{ completedCount }} / 3</span>
        </div>

        <div v-if="allClear" class="empty">
          <b>今天清空了</b>
          池子也空了，去添加一件明天要做的事
          <div style="margin-top: 10px">
            <button class="btn sm pri" @click="goNewTodo">＋ 加一件事</button>
          </div>
        </div>

        <template v-else>
          <div v-for="todo in doneTodaySlots" :key="todo.id" class="slot-row done">
            <span class="check on">✓</span>
            <div style="flex: 1; min-width: 0">
              <div class="title strike">{{ todo.title }}</div>
              <div class="meta">
                <span>{{ todo.completedAt ? todo.completedAt.slice(11, 16) : '' }} 完成</span>
                <span v-if="todo.projectId">· 已归档到项目</span>
              </div>
            </div>
          </div>

          <div
            v-for="(todo, index) in activeSlots"
            :key="todo ? todo.id : `empty-${index}`"
            class="slot-row"
          >
            <template v-if="todo">
              <button class="check" @click="store.completeTodo(todo.id)">✓</button>
              <div style="flex: 1; min-width: 0">
                <div class="title" style="cursor: pointer" @click="goTodo(todo.id)">
                  {{ todo.title }}
                </div>
                <div class="meta">
                  <span class="tag" :class="index === 0 ? 'pri' : ''">{{ slotLabel(index) }}</span>
                  <span v-for="tag in todo.tags" :key="tag" class="tag">{{ tag }}</span>
                  <span :style="{ color: isOverdue(todo.dueDate) ? 'var(--danger)' : undefined }">
                    {{ formatDue(todo.dueDate) }}
                    <template v-if="isOverdue(todo.dueDate)">· 逾期</template>
                  </span>
                  <span
                    class="dot"
                    :style="{ background: PRIORITY_COLOR[todo.priority] }"
                    :title="`优先级${todo.priority}`"
                  ></span>
                </div>
              </div>
              <button class="btn sm" @click="store.completeTodo(todo.id)">完成</button>
            </template>
            <template v-else>
              <span class="check" style="opacity: 0.4"></span>
              <div style="flex: 1" class="placeholder-slot">
                第 {{ index + 1 }} 格 · 池子空了，去添加一件事
              </div>
            </template>
          </div>

          <div
            class="tiny muted"
            style="margin-top: 10px; padding-top: 10px; border-top: 1px dashed var(--line2)"
          >
            完成一条后，池中下一条自动补入第 3 格 ·
            <a style="color: var(--primary); cursor: pointer" @click="goPlan">
              待办池 {{ store.sortedOpen.length }} ›
            </a>
          </div>
        </template>
      </section>

      <section class="card">
        <div class="card-title">
          <span>项目 · 进行中</span>
          <a class="tiny" style="color: var(--primary); cursor: pointer" @click="goProject">时序图 ›</a>
        </div>
        <template v-if="projects.length">
          <div class="stat-big">
            {{ store.activeProjects.length }}<span> 个</span>
          </div>
          <div class="tiny muted" style="margin-bottom: 14px">
            {{ weekMilestones.length }} 个里程碑本周到期
          </div>
          <div v-for="project in projects" :key="project.id" style="margin-bottom: 12px">
            <div class="between" style="margin-bottom: 5px">
              <span class="small">{{ project.name }}</span>
              <span class="tiny muted">{{ projectProgress(project) }}%</span>
            </div>
            <div class="bar">
              <i :style="{ width: `${projectProgress(project)}%` }"></i>
            </div>
          </div>
          <div class="tiny muted" style="margin-top: 12px">
            本周到期：
            <template v-if="weekMilestones.length">
              {{ weekMilestones[0]?.milestone.name }}（{{ weekMilestones[0]?.milestone.date.slice(5) }}）
            </template>
            <template v-else>无</template>
          </div>
        </template>
        <div v-else class="empty">
          <b>还没有进行中的项目</b>
          先定一个 3 个月内能完成的目标
          <div style="margin-top: 10px">
            <button class="btn sm pri" @click="goProject">去创建</button>
          </div>
        </div>
      </section>

      <section class="card">
        <div class="card-title">
          <span>本周完成</span>
          <a class="tiny" style="color: var(--primary); cursor: pointer" @click="goPlan">计划 ›</a>
        </div>
        <div class="stat-big">
          {{ store.weekDoneCount }}<span> 件</span>
        </div>
        <div class="tiny muted">池中还有 {{ store.sortedOpen.length }} 件待办</div>
        <div class="week-grid">
          <div v-for="day in weekDays" :key="day.date" class="week-day">
            <div>{{ day.label }}</div>
            <i :class="{ on: day.done, today: day.today && !day.done }">
              {{ day.done ? '✓' : day.day }}
            </i>
          </div>
        </div>
        <div v-if="weekCompleted.length" style="margin-top: 10px">
          <div v-for="todo in weekCompleted.slice(0, 3)" :key="todo.id" class="week-done-row">
            <span class="tiny" style="color: var(--ink2)">{{ todo.title }}</span>
            <span class="tiny muted">{{ formatDateTime(todo.completedAt) }}</span>
          </div>
          <button v-if="weekCompleted.length > 3" class="btn sm ghost" style="margin-top: 6px; width: 100%" @click="showWeekDetail = true">
            查看全部 {{ weekCompleted.length }} 件 ›
          </button>
        </div>
        <div v-else class="tiny muted" style="margin-top: 10px">本周还没有完成记录，先完成一件小事。</div>
        <div class="divider"></div>
        <div class="tiny muted" style="line-height: 1.8">
          健康、资产、财务将在 V1.1 接入；首版本周完成只统计计划模块。
        </div>
      </section>
    </div>

    <div class="tiny muted" style="margin-top: 16px">
      Web 与移动端共享同一套规则：完成一条自动补位，跨天 0 点把未完成项退回待办池。
    </div>

    <div v-if="showWeekDetail" class="overlay" @click.self="showWeekDetail = false">
      <aside class="drawer">
        <div class="drawer-head">
          <h2>本周完成 · {{ weekCompleted.length }} 件</h2>
          <button class="close" @click="showWeekDetail = false">✕</button>
        </div>
        <div class="card">
          <div v-for="todo in weekCompleted" :key="todo.id" class="week-done-row" style="padding: 9px 0">
            <div style="flex: 1; min-width: 0">
              <div class="small">{{ todo.title }}</div>
              <div class="tiny muted" style="margin-top: 2px">
                {{ formatDateTime(todo.completedAt) }}
                <template v-if="todo.projectId">
                  · {{ store.state.projects.find((p) => p.id === todo.projectId)?.name }}
                </template>
              </div>
            </div>
            <span class="tag pri">已完成</span>
          </div>
        </div>
        <div class="tiny muted">统计口径：本周一 00:00 至今完成的待办，不含已归档删除项。</div>
      </aside>
    </div>
  </div>
</template>
