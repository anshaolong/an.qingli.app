<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useQingliStore } from '../stores/qingli'
import type { Todo } from '../domain/types'
import {
  addDays,
  formatDateCN,
  formatDue,
  isThisWeek,
  isToday,
  isOverdue,
  todayKey,
} from '../domain/date'
import { PRIORITY_COLOR, PRIORITY_LABEL } from '../domain/todos'

const store = useQingliStore()
const route = useRoute()
const router = useRouter()

type Filter = 'all' | 'today' | 'week' | 'archived'

const filter = ref<Filter>('all')
const quickTitle = ref('')
const selectedId = ref<string | null>(null)
const dragId = ref<string | null>(null)
const overId = ref<string | null>(null)
const slotDragId = ref<string | null>(null)
const showNew = ref(false)

const form = ref({
  title: '',
  priority: 'medium' as Todo['priority'],
  dueDate: todayKey() as string,
  tags: '',
  projectId: '',
  note: '',
  toToday: false,
})

const today = computed(() => todayKey())

const filterCounts = computed(() => ({
  all: store.sortedOpen.length,
  today: store.sortedOpen.filter((t) => isToday(t.dueDate)).length,
  week: store.sortedOpen.filter((t) => isThisWeek(t.dueDate)).length,
  archived: store.archivedTodos.length,
}))

const list = computed(() => {
  if (filter.value === 'archived') return store.archivedTodos
  if (filter.value === 'today') return store.sortedOpen.filter((t) => isToday(t.dueDate))
  if (filter.value === 'week') return store.sortedOpen.filter((t) => isThisWeek(t.dueDate))
  return store.sortedOpen
})

const selected = computed<Todo | null>(
  () => store.state.todos.find((t) => t.id === selectedId.value) ?? null,
)
const selectedProject = computed(() =>
  selected.value?.projectId
    ? store.state.projects.find((p) => p.id === selected.value?.projectId) ?? null
    : null,
)

const tagText = ref('')

watch(
  selected,
  (todo) => {
    tagText.value = todo ? todo.tags.join('、') : ''
  },
  { immediate: true },
)

onMounted(() => {
  const queryTodo = route.query.todo
  if (typeof queryTodo === 'string' && store.state.todos.some((t) => t.id === queryTodo)) {
    selectedId.value = queryTodo
  } else {
    const first = store.slotList.find((t) => !!t) ?? store.sortedOpen[0]
    selectedId.value = first ? first.id : null
  }
  if (route.query.new === '1') showNew.value = true
})

watch(
  () => route.query.todo,
  (value) => {
    if (typeof value === 'string') selectedId.value = value
  },
)

watch(
  () => route.query.new,
  (value) => {
    if (value === '1') showNew.value = true
  },
)

function selectTodo(id: string) {
  selectedId.value = id
  router.replace({ path: '/plan', query: { todo: id } })
}

function quickAdd() {
  const title = quickTitle.value.trim()
  if (!title) return
  const todo = store.addTodo({ title }, 'tail')
  store.ensureToday()
  quickTitle.value = ''
  selectedId.value = todo.id
}

function submitNew() {
  if (!form.value.title.trim()) return
  const todo = store.addTodo({
    title: form.value.title,
    priority: form.value.priority,
    dueDate: form.value.dueDate || null,
    tags: form.value.tags.split(/[、,\s]+/).filter(Boolean),
    projectId: form.value.projectId || null,
    note: form.value.note,
    toToday: form.value.toToday,
  })
  showNew.value = false
  selectedId.value = todo.id
  form.value = {
    title: '',
    priority: 'medium',
    dueDate: todayKey(),
    tags: '',
    projectId: '',
    note: '',
    toToday: false,
  }
}

function onDrop(targetId: string) {
  if (dragId.value) store.reorderPool(dragId.value, targetId)
  dragId.value = null
  overId.value = null
}

function onSlotDrop(targetId: string) {
  if (slotDragId.value) store.reorderSlotToSlot(slotDragId.value, targetId)
  slotDragId.value = null
}

function changePriority(value: string) {
  if (!selected.value) return
  store.updateTodo(selected.value.id, { priority: value as Todo['priority'] })
}

function changeDue(value: string) {
  if (!selected.value) return
  store.updateTodo(selected.value.id, { dueDate: value || null })
}

function changeProject(value: string) {
  if (!selected.value) return
  store.updateTodo(selected.value.id, { projectId: value || null })
}

function commitTags() {
  if (!selected.value) return
  store.updateTodo(selected.value.id, {
    tags: tagText.value.split(/[、,\s]+/).filter(Boolean),
  })
}

function removeTodo() {
  if (!selected.value) return
  if (!window.confirm(`删除「${selected.value.title}」？删除后不可恢复。`)) return
  const id = selected.value.id
  selectedId.value = null
  store.deleteTodo(id)
}

function openProject() {
  if (selectedProject.value) router.push({ path: '/project', query: { open: selectedProject.value.id } })
}

function val(e: Event): string {
  const target = e.target as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
  return target.value
}

function updateTitle(e: Event) {
  if (selected.value) store.updateTodo(selected.value.id, { title: val(e) })
}

function updateNote(e: Event) {
  if (selected.value) store.updateTodo(selected.value.id, { note: val(e) })
}
</script>

<template>
  <div>
    <div class="page-head">
      <div>
        <h1>计划</h1>
        <div class="sub">
          全部待办 {{ store.sortedOpen.length }} 件 · 今日完成 {{ store.doneToday.length }} · 本周
          {{ store.weekDoneCount }}
        </div>
      </div>
      <div class="actions">
        <button class="btn" @click="filter = filter === 'archived' ? 'all' : 'archived'">
          {{ filter === 'archived' ? '返回待办' : '已归档' }}
        </button>
        <button class="btn pri" @click="showNew = true">＋ 新建待办</button>
      </div>
    </div>

    <div class="plan-grid">
      <section class="card" style="padding: 14px">
        <div class="card-title" style="margin-bottom: 10px">
          <span>待办池</span>
          <span class="tiny muted">{{ filterCounts.all }} 件 · 拖动调整补位顺序</span>
        </div>
        <input
          v-model="quickTitle"
          class="quick-add"
          placeholder="＋ 添加一件事，回车即入池…"
          @keydown.enter="quickAdd"
        />
        <div class="chips" style="margin-bottom: 8px">
          <button class="chip" :class="{ on: filter === 'all' }" @click="filter = 'all'">
            全部 {{ filterCounts.all }}
          </button>
          <button class="chip" :class="{ on: filter === 'today' }" @click="filter = 'today'">
            今天 {{ filterCounts.today }}
          </button>
          <button class="chip" :class="{ on: filter === 'week' }" @click="filter = 'week'">
            本周 {{ filterCounts.week }}
          </button>
          <button class="chip" :class="{ on: filter === 'archived' }" @click="filter = 'archived'">
            已归档 {{ filterCounts.archived }}
          </button>
        </div>

        <div v-if="list.length === 0" class="empty">
          <b>{{ filter === 'archived' ? '还没有归档的待办' : '池子空了' }}</b>
          {{ filter === 'archived' ? '归档的任务会保留在这里' : '在上方输入一件事，回车入池' }}
        </div>

        <div
          v-for="todo in list"
          :key="todo.id"
          class="pool-row"
          :class="{ selected: selectedId === todo.id, dragover: overId === todo.id }"
          :draggable="filter !== 'archived'"
          @dragstart="dragId = todo.id"
          @dragover.prevent="overId = todo.id"
          @dragleave="overId === todo.id ? (overId = null) : null"
          @drop="onDrop(todo.id)"
          @click="selectTodo(todo.id)"
        >
          <span v-if="filter !== 'archived'" class="drag-handle">≡</span>
          <button
            v-if="filter !== 'archived'"
            class="check"
            @click.stop="store.completeTodo(todo.id)"
          >
            ✓
          </button>
          <span v-else class="check on" style="opacity: 0.4">✓</span>
          <div style="flex: 1; min-width: 0">
            <div class="title">{{ todo.title }}</div>
            <div class="meta">
              <span v-for="tag in todo.tags" :key="tag" class="tag">{{ tag }}</span>
              <span :style="{ color: isOverdue(todo.dueDate) ? 'var(--danger)' : undefined }">
                {{ formatDue(todo.dueDate) }}
                <template v-if="isOverdue(todo.dueDate)">· 逾期</template>
              </span>
              <span v-if="todo.projectId" class="tag pri">
                {{ store.state.projects.find((p) => p.id === todo.projectId)?.name ?? '项目' }}
              </span>
            </div>
          </div>
          <span
            class="dot"
            :style="{ background: PRIORITY_COLOR[todo.priority] }"
            :title="`优先级${PRIORITY_LABEL[todo.priority]}`"
          ></span>
          <button
            v-if="filter === 'archived'"
            class="btn sm"
            @click.stop="store.restoreTodo(todo.id)"
          >
            恢复
          </button>
        </div>

        <div class="tiny muted" style="margin-top: 8px">
          勾选即完成；归档项不参与补位；空槽时新任务会按顺序补入。
        </div>
      </section>

      <section class="card" style="border-color: var(--primary); padding: 14px">
        <div class="card-title" style="margin-bottom: 10px">
          <span>今日聚焦</span>
          <span class="tiny muted"> {{ formatDateCN(today) }} · {{ store.slotCompletedCount }} / 3 </span>
        </div>

        <div
          v-for="todo in store.doneSlotList"
          :key="`done-${todo.id}`"
          class="focus-card done"
        >
          <div class="row">
            <span class="check on">✓</span>
            <span class="small" style="text-decoration: line-through">{{ todo.title }}</span>
          </div>
        </div>

        <div
          v-for="(todo, index) in store.slotList"
          :key="todo ? todo.id : `slot-${index}`"
          class="focus-card"
          :class="{ active: index === 0 }"
          :draggable="!!todo"
          @dragstart="slotDragId = todo ? todo.id : null"
          @dragover.prevent
          @drop="todo ? onSlotDrop(todo.id) : null"
        >
          <template v-if="todo">
            <div class="between" style="margin-bottom: 6px">
              <span class="tag" :class="index === 0 ? 'pri' : 'sand'">
                {{ index === 0 ? '正在做' : '待开始' }} · 0{{ index + 1 }}
              </span>
              <span
                class="dot"
                :style="{ background: PRIORITY_COLOR[todo.priority] }"
                :title="`优先级${PRIORITY_LABEL[todo.priority]}`"
              ></span>
            </div>
            <div class="small" style="font-weight: 600; cursor: pointer" @click="selectTodo(todo.id)">
              {{ todo.title }}
            </div>
            <div class="tiny muted" style="margin-top: 4px">
              <span v-for="tag in todo.tags" :key="tag" class="tag">{{ tag }}</span>
              {{ formatDue(todo.dueDate) }}
              <template v-if="isOverdue(todo.dueDate)">· 逾期</template>
              <template v-if="todo.projectId">
                · {{ store.state.projects.find((p) => p.id === todo.projectId)?.name }}
              </template>
            </div>
            <div class="row" style="gap: 6px; margin-top: 9px">
              <button class="btn sm" style="flex: 1" @click="store.delayTodo(todo.id)">延到明天</button>
              <button class="btn sm pri" style="flex: 1" @click="store.completeTodo(todo.id)">完成</button>
            </div>
          </template>
          <template v-else>
            <div class="tiny muted" style="text-align: center; padding: 6px 0">
              第 {{ index + 1 }} 格 · {{ store.sortedOpen.length ? '池中不足 3 条' : '池子空了，去添加一件事' }}
            </div>
          </template>
        </div>

        <div class="tiny muted" style="margin-top: 8px">
          {{ store.doneToday.length }} 件今日完成 · 撤销在提示条 5 秒内有效
        </div>
      </section>

      <section class="card" style="padding: 14px">
        <div class="card-title" style="margin-bottom: 10px">
          <span>待办详情</span>
          <span v-if="selected" class="tiny muted">{{ selected.postponeCount }} 次推迟</span>
        </div>

        <div v-if="!selected" class="empty">
          <b>选择左侧任一待办</b>
          在右侧直接改细节，不跳页
        </div>

        <template v-else>
          <input
            class="input"
            style="font-size: 14px; font-weight: 600; margin-bottom: 6px"
            :value="selected.title"
            maxlength="60"
            @change="updateTitle"
          />
          <div class="tiny muted" style="margin-bottom: 8px">
            创建于 {{ selected.createdAt.slice(5, 10).replace('-', '/') }} ·
            <template v-if="selected.status === 'done'">已完成</template>
            <template v-else-if="selected.status === 'archived'">已归档</template>
            <template v-else>进行中</template>
            <template v-if="selected.postponeCount >= 3"> · 要不要拆小一点？</template>
          </div>

          <div class="kv">
            <span class="k">状态</span>
            <span class="v">
              <span class="tag" :class="selected.status === 'done' ? 'pri' : ''">
                {{ selected.status === 'done' ? '已完成' : selected.status === 'archived' ? '已归档' : '进行中' }}
              </span>
            </span>
          </div>
          <div class="kv">
            <span class="k">优先级</span>
            <span class="v">
              <select class="select" style="width: 96px; padding: 4px 8px" :value="selected.priority" @change="changePriority(val($event))">
                <option value="high">高</option>
                <option value="medium">中</option>
                <option value="low">低</option>
              </select>
            </span>
          </div>
          <div class="kv">
            <span class="k">截止</span>
            <span class="v">
              <input class="input" type="date" style="width: 140px; padding: 4px 8px" :value="selected.dueDate ?? ''" @change="changeDue(val($event))" />
            </span>
          </div>
          <div class="kv">
            <span class="k">标签</span>
            <span class="v">
              <input class="input" style="width: 150px; padding: 4px 8px" :value="tagText" placeholder="工作、生活" @input="tagText = val($event)" @change="commitTags" />
            </span>
          </div>
          <div class="kv">
            <span class="k">关联项目</span>
            <span class="v">
              <select class="select" style="width: 150px; padding: 4px 8px" :value="selected.projectId ?? ''" @change="changeProject(val($event))">
                <option value="">不关联</option>
                <option v-for="project in store.visibleProjects" :key="project.id" :value="project.id">
                  {{ project.name }}
                </option>
              </select>
            </span>
          </div>
          <div class="kv">
            <span class="k">备注</span>
          </div>
          <textarea
            class="textarea"
            style="min-height: 66px; font-size: 12px"
            maxlength="500"
            placeholder="补充一点上下文"
            :value="selected.note"
            @change="updateNote"
          ></textarea>

          <div v-if="selectedProject" style="margin-top: 10px">
            <button class="btn sm" style="width: 100%" @click="openProject">
              查看项目：{{ selectedProject.name }} ›
            </button>
          </div>

          <template v-if="selected.status === 'open'">
            <button class="btn pri block" style="margin-top: 12px" @click="store.completeTodo(selected.id)">
              标记完成
            </button>
            <div class="row" style="gap: 6px; margin-top: 6px">
              <button class="btn sm" style="flex: 1" @click="store.delayTodo(selected.id)">延到明天</button>
              <button class="btn sm" style="flex: 1" @click="store.archiveTodo(selected.id)">归档</button>
            </div>
            <button class="btn sm danger block" style="margin-top: 6px" @click="removeTodo">删除</button>
          </template>
          <template v-else-if="selected.status === 'done'">
            <button class="btn pri block" style="margin-top: 12px" @click="store.restoreTodo(selected.id)">
              撤销完成
            </button>
            <button class="btn sm danger block" style="margin-top: 6px" @click="removeTodo">删除</button>
          </template>
          <template v-else>
            <button class="btn pri block" style="margin-top: 12px" @click="store.restoreTodo(selected.id)">
              恢复到待办池
            </button>
          </template>
        </template>
      </section>
    </div>

    <div v-if="showNew" class="overlay center" @click.self="showNew = false">
      <div class="modal">
        <div class="drawer-head">
          <h2>新建待办</h2>
          <button class="close" @click="showNew = false">✕</button>
        </div>
        <div class="fld">
          <label>标题（≤60 字）</label>
          <input v-model="form.title" class="input" maxlength="60" placeholder="例如：与设计师对齐项目时序图" />
        </div>
        <div class="row" style="gap: 10px; align-items: flex-start">
          <div class="fld" style="flex: 1">
            <label>优先级</label>
            <select v-model="form.priority" class="select">
              <option value="high">高</option>
              <option value="medium">中</option>
              <option value="low">低</option>
            </select>
          </div>
          <div class="fld" style="flex: 1">
            <label>截止日</label>
            <input v-model="form.dueDate" type="date" class="input" :max="addDays(today, 1825)" />
          </div>
        </div>
        <div class="fld">
          <label>标签（用、或空格分隔）</label>
          <input v-model="form.tags" class="input" placeholder="工作、生活" />
        </div>
        <div class="fld">
          <label>关联项目</label>
          <select v-model="form.projectId" class="select">
            <option value="">不关联</option>
            <option v-for="project in store.visibleProjects" :key="project.id" :value="project.id">
              {{ project.name }}
            </option>
          </select>
        </div>
        <div class="fld">
          <label>备注（≤500 字）</label>
          <textarea v-model="form.note" class="textarea" maxlength="500"></textarea>
        </div>
        <label class="row" style="cursor: pointer; margin-bottom: 14px">
          <input v-model="form.toToday" type="checkbox" />
          <span class="small">直接放入今日（槽位已满时排在池首）</span>
        </label>
        <div class="actions" style="justify-content: flex-end">
          <button class="btn" @click="showNew = false">取消</button>
          <button class="btn pri" :disabled="!form.title.trim()" @click="submitNew">保存</button>
        </div>
      </div>
    </div>
  </div>
</template>
