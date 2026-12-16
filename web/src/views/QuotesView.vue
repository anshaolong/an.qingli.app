<script setup lang="ts">
import { computed, ref } from 'vue'
import { useQingliStore } from '../stores/qingli'
import type { Quote, QuotePlacement, QuotePolicy, SplashMode } from '../domain/types'

const store = useQingliStore()

type Filter = 'all' | 'enabled' | 'favorite'
const filter = ref<Filter>('all')
const search = ref('')
const showEditor = ref(false)
const showPolicy = ref(false)

const form = ref({
  id: '' as string | undefined,
  text: '',
  source: '',
  tags: '',
  placements: ['splash', 'home'] as QuotePlacement[],
  favorite: false,
  builtin: false,
})

const policyDraft = ref<QuotePolicy>({ ...store.state.policy })
const placements: QuotePlacement[] = ['splash', 'home', 'widget']
const splashModes: SplashMode[] = ['rotate', 'fixed', 'random']
const homeCounts = [1, 2, 3]

const enabledCount = computed(() => store.state.quotes.filter((q) => q.enabled).length)
const totalCount = computed(() => store.state.quotes.length)
const favoriteCount = computed(() => store.state.quotes.filter((q) => q.favorite).length)

const list = computed(() => {
  const keyword = search.value.trim()
  return store.state.quotes.filter((q) => {
    if (filter.value === 'enabled' && !q.enabled) return false
    if (filter.value === 'favorite' && !q.favorite) return false
    if (keyword && !q.text.includes(keyword) && !q.source.includes(keyword)) return false
    return true
  })
})

const policySummary = computed(() => {
  const p = store.state.policy
  const parts: string[] = []
  parts.push(p.splashEnabled ? `开屏 ${modeLabel(p.splashMode)}` : '开屏已关闭')
  if (p.homeEnabled) parts.push(`首页 ${p.homeCount} 条`)
  else parts.push('首页已关闭')
  if (p.dedupe7d) parts.push('7 天去重')
  parts.push(`免打扰 ${p.quietStart}–${p.quietEnd}`)
  return parts.join(' · ')
})

const draftSummary = computed(() => {
  const p = policyDraft.value
  const parts: string[] = []
  parts.push(p.splashEnabled ? `开屏 ${modeLabel(p.splashMode)}` : '开屏已关闭')
  if (p.homeEnabled) parts.push(`首页 ${p.homeCount} 条`)
  else parts.push('首页已关闭')
  if (p.dedupe7d) parts.push('7 天去重')
  parts.push(`免打扰 ${p.quietStart}–${p.quietEnd}`)
  return parts.join(' · ')
})

function modeLabel(mode: SplashMode): string {
  return mode === 'rotate' ? '轮播' : mode === 'fixed' ? '单条固定' : '每次随机'
}

function placementLabel(p: QuotePlacement): string {
  return p === 'splash' ? '开屏' : p === 'home' ? '首页' : '桌面组件'
}

function openNew() {
  form.value = {
    id: undefined,
    text: '',
    source: '',
    tags: '',
    placements: ['splash', 'home'],
    favorite: false,
    builtin: false,
  }
  showEditor.value = true
}

function openEdit(quote: Quote) {
  form.value = {
    id: quote.id,
    text: quote.text,
    source: quote.source,
    tags: quote.tags.join('、'),
    placements: [...quote.placements],
    favorite: quote.favorite,
    builtin: quote.builtin,
  }
  showEditor.value = true
}

function togglePlacement(p: QuotePlacement) {
  const index = form.value.placements.indexOf(p)
  if (index >= 0) form.value.placements.splice(index, 1)
  else form.value.placements.push(p)
}

function saveQuote() {
  const result = store.saveQuote({
    id: form.value.id,
    text: form.value.text,
    source: form.value.source,
    tags: form.value.tags.split(/[、,\s]+/).filter(Boolean),
    placements: form.value.placements,
    favorite: form.value.favorite,
  })
  if (!result.ok) {
    store.notify(result.message ?? '保存失败')
    return
  }
  showEditor.value = false
}

function removeQuote() {
  if (!form.value.id) return
  if (!window.confirm('删除这句金句？')) return
  const result = store.deleteQuote(form.value.id)
  if (!result.ok) {
    store.notify(result.message ?? '无法删除')
    return
  }
  showEditor.value = false
}

function enableAll() {
  store.state.quotes.forEach((q) => {
    q.enabled = true
  })
  store.notify('已启用全部金句')
}

function openPolicy() {
  policyDraft.value = { ...store.state.policy }
  showPolicy.value = true
}

function savePolicy() {
  const p = policyDraft.value
  if (!p.splashEnabled && !p.homeEnabled && !p.notifyEnabled) {
    if (!window.confirm('三个展示位全部关闭后，金句将不再出现。仍要保存吗？')) return
  }
  store.updatePolicy({ ...p, homeCount: Number(p.homeCount), rotateInterval: Number(p.rotateInterval) })
  store.notify('展示策略已生效')
  showPolicy.value = false
}
</script>

<template>
  <div>
    <div class="page-head">
      <div>
        <h1>金句库</h1>
        <div class="sub">
          已启用 {{ enabledCount }} / 全部 {{ totalCount }} · {{ policySummary }}
        </div>
      </div>
      <div class="actions">
        <button class="btn" @click="openPolicy">展示策略</button>
        <button class="btn pri" @click="openNew">＋ 新建金句</button>
      </div>
    </div>

    <div v-if="enabledCount === 0" class="notice">
      <span>当前没有启用任何金句，开屏会回落到内置包。至少启用 1 句。</span>
      <button class="btn sm" @click="enableAll">一键全部启用</button>
    </div>

    <div class="chips" style="margin-bottom: 14px">
      <button class="chip" :class="{ on: filter === 'all' }" @click="filter = 'all'">
        全部 {{ totalCount }}
      </button>
      <button class="chip" :class="{ on: filter === 'enabled' }" @click="filter = 'enabled'">
        已启用 {{ enabledCount }}
      </button>
      <button class="chip" :class="{ on: filter === 'favorite' }" @click="filter = 'favorite'">
        收藏 {{ favoriteCount }}
      </button>
      <input v-model="search" class="input" style="width: 200px; padding: 5px 10px; border-radius: 999px" placeholder="搜索金句或出处" />
    </div>

    <div v-if="list.length === 0" class="card empty">
      <b>这里还没有句子</b>
      写一句只对你说的话，它会在开屏或首页出现
      <div style="margin-top: 10px">
        <button class="btn sm pri" @click="openNew">＋ 新建金句</button>
      </div>
    </div>

    <div v-else class="quote-list">
      <article
        v-for="quote in list"
        :key="quote.id"
        class="quote-card"
        :class="{ disabled: !quote.enabled }"
        @click="openEdit(quote)"
      >
        <div class="text">{{ quote.text }}</div>
        <div class="meta">
          <span>{{ quote.source || '自建' }}</span>
          <span v-for="tag in quote.tags" :key="tag" class="tag">{{ tag }}</span>
          <span v-if="quote.builtin" class="tag">内置</span>
          <span v-if="quote.favorite" class="tag sand">收藏</span>
          <span style="margin-left: auto; display: flex; gap: 4px">
            <span v-for="p in quote.placements" :key="p" class="tag pri">{{ placementLabel(p) }}</span>
          </span>
        </div>
        <div class="between" style="margin-top: 12px" @click.stop>
          <button class="btn sm ghost" @click="store.toggleFavorite(quote.id)">
            {{ quote.favorite ? '★ 已收藏' : '☆ 收藏' }}
          </button>
          <div class="row">
            <span class="tiny muted">{{ quote.enabled ? '已启用' : '已停用' }}</span>
            <button class="switch" :class="{ on: quote.enabled }" @click="store.toggleQuote(quote.id)"></button>
          </div>
        </div>
      </article>
    </div>

    <div class="tiny muted" style="margin-top: 14px">
      内置 10 句为公共领域或自撰内容，不可删除、可停用；自建金句支持编辑与删除。展示池为空时自动回落到内置包。
    </div>

    <!-- 编辑金句 -->
    <div v-if="showEditor" class="overlay center" @click.self="showEditor = false">
      <div class="modal">
        <div class="drawer-head">
          <h2>{{ form.id ? '编辑金句' : '新建金句' }}</h2>
          <button class="close" @click="showEditor = false">✕</button>
        </div>

        <div class="fld">
          <label>正文（{{ form.text.length }} / 140）</label>
          <textarea
            v-model="form.text"
            class="textarea"
            maxlength="140"
            placeholder="写一句只对你说的话"
            style="min-height: 92px; font-size: 14px"
          ></textarea>
        </div>

        <div class="row" style="gap: 10px; align-items: flex-start">
          <div class="fld" style="flex: 1">
            <label>出处（选填）</label>
            <input v-model="form.source" class="input" maxlength="40" placeholder="清砾 / 《荀子》" />
          </div>
          <div class="fld" style="flex: 1">
            <label>标签（用、分隔）</label>
            <input v-model="form.tags" class="input" placeholder="鼓励、自省" />
          </div>
        </div>

        <div class="fld">
          <label>展示位置（至少选一处）</label>
          <div class="chips">
            <button
              v-for="p in placements"
              :key="p"
              class="chip"
              :class="{ on: form.placements.includes(p) }"
              @click="togglePlacement(p)"
            >
              {{ placementLabel(p) }}
            </button>
          </div>
        </div>

        <div class="fld">
          <label>首页样式实时预览</label>
          <div class="preview-home">
            <div class="p-text">{{ form.text || '写一句只对你说的话' }}</div>
            <div class="p-src">— {{ form.source || '自建' }}{{ form.tags ? ` · ${form.tags}` : '' }}</div>
          </div>
        </div>

        <div class="actions" style="justify-content: flex-end">
          <button v-if="form.id && !form.builtin" class="btn danger" style="margin-right: auto" @click="removeQuote">
            删除
          </button>
          <button class="btn" @click="showEditor = false">取消</button>
          <button class="btn pri" :disabled="!form.text.trim() || form.placements.length === 0" @click="saveQuote">
            保存
          </button>
        </div>
        <div v-if="form.builtin" class="tiny muted" style="margin-top: 8px">内置金句不可删除，可停用。</div>
      </div>
    </div>

    <!-- 展示策略 -->
    <div v-if="showPolicy" class="overlay" @click.self="showPolicy = false">
      <aside class="drawer">
        <div class="drawer-head">
          <h2>展示策略</h2>
          <button class="close" @click="showPolicy = false">✕</button>
        </div>

        <div class="card" style="margin-bottom: 12px">
          <div class="between" style="margin-bottom: 12px">
            <span class="small">开屏金句</span>
            <button class="switch" :class="{ on: policyDraft.splashEnabled }" @click="policyDraft.splashEnabled = !policyDraft.splashEnabled"></button>
          </div>
          <div class="between" style="margin-bottom: 12px">
            <span class="small">首页金句</span>
            <button class="switch" :class="{ on: policyDraft.homeEnabled }" @click="policyDraft.homeEnabled = !policyDraft.homeEnabled"></button>
          </div>
          <div class="between">
            <span class="small">通知推送</span>
            <button class="switch" :class="{ on: policyDraft.notifyEnabled }" @click="policyDraft.notifyEnabled = !policyDraft.notifyEnabled"></button>
          </div>
        </div>

        <div class="fld">
          <label>开屏方式</label>
          <div class="seg" style="width: 100%">
            <button
              v-for="mode in splashModes"
              :key="mode"
              style="flex: 1"
              :class="{ on: policyDraft.splashMode === mode }"
              @click="policyDraft.splashMode = mode"
            >
              {{ modeLabel(mode) }}
            </button>
          </div>
        </div>

        <div class="fld">
          <label>轮播间隔：{{ policyDraft.rotateInterval }} 秒</label>
          <input v-model.number="policyDraft.rotateInterval" class="range" type="range" min="2" max="10" step="1" />
        </div>

        <div class="fld">
          <label>首页展示条数</label>
          <div class="seg" style="width: 100%">
            <button
              v-for="n in homeCounts"
              :key="n"
              style="flex: 1"
              :class="{ on: policyDraft.homeCount === n }"
              @click="policyDraft.homeCount = n"
            >
              {{ n }} 条
            </button>
          </div>
          <div v-if="enabledCount < policyDraft.homeCount" class="tiny muted" style="margin-top: 5px">
            已启用 {{ enabledCount }} 句，少于配置条数时按实际数量展示，不补位。
          </div>
        </div>

        <div class="between" style="padding: 10px 0; border-bottom: 1px dashed var(--line2)">
          <div>
            <div class="small">7 天内不重复</div>
            <div class="tiny muted">同一句 7 天内优先不重复出现</div>
          </div>
          <button class="switch" :class="{ on: policyDraft.dedupe7d }" @click="policyDraft.dedupe7d = !policyDraft.dedupe7d"></button>
        </div>

        <div class="fld" style="margin-top: 12px">
          <label>免打扰时段（支持跨 0 点）</label>
          <div class="row">
            <input v-model="policyDraft.quietStart" type="time" class="input" />
            <span class="muted">—</span>
            <input v-model="policyDraft.quietEnd" type="time" class="input" />
          </div>
          <div class="tiny muted" style="margin-top: 5px">免打扰只影响通知，不影响开屏展示。</div>
        </div>

        <div class="note-block" style="margin-top: 10px">
          <b>当前生效</b><br />
          {{ draftSummary }}
        </div>

        <div class="actions" style="margin-top: 14px">
          <button class="btn" style="flex: 1" @click="showPolicy = false">取消</button>
          <button class="btn pri" style="flex: 1" @click="savePolicy">保存</button>
        </div>
      </aside>
    </div>
  </div>
</template>
