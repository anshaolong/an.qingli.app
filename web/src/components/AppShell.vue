<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useQingliStore } from '../stores/qingli'
import { formatDateCN, formatWeekday, todayKey } from '../domain/date'

const route = useRoute()
const store = useQingliStore()

const groups = [
  {
    name: '今日',
    items: [
      { to: '/today', label: '今日', soon: '' },
      { to: '/quotes', label: '金句库', soon: '' },
    ],
  },
  {
    name: '推进',
    items: [
      { to: '/plan', label: '计划', soon: '' },
      { to: '/project', label: '项目', soon: '' },
    ],
  },
  {
    name: '家底',
    items: [
      { to: '/assets', label: '资产', soon: 'V1.1' },
      { to: '/finance', label: '财务', soon: 'V1.1' },
    ],
  },
  {
    name: '成长',
    items: [
      { to: '/health', label: '健康', soon: 'V1.1' },
      { to: '/talent', label: '禀赋', soon: 'V1.2' },
      { to: '/choice', label: '选择', soon: 'V1.2' },
      { to: '/time', label: '时间', soon: 'V1.2' },
    ],
  },
  {
    name: '设置',
    items: [{ to: '/settings', label: '设置', soon: '' }],
  },
]

const title = computed(() => (route.meta.title as string) ?? '今日')
const group = computed(() => (route.meta.group as string) ?? '今日')
const dateText = computed(() => `${formatDateCN(todayKey())} ${formatWeekday(todayKey())}`)

function isActive(to: string): boolean {
  return route.path === to
}
</script>

<template>
  <div class="shell">
    <aside class="sidebar">
      <div class="brand">
        <div class="brand-logo">砾</div>
        <div>
          <b>清砾</b>
          <span>把注意力还给要走的路</span>
        </div>
      </div>
      <nav>
        <div v-for="g in groups" :key="g.name" class="nav-group">
          <div class="nav-title">{{ g.name }}</div>
          <router-link
            v-for="item in g.items"
            :key="item.to"
            :to="item.to"
            class="nav-item"
            :class="{ on: isActive(item.to) }"
          >
            {{ item.label }}
            <span v-if="item.soon" class="soon">{{ item.soon }}</span>
          </router-link>
        </div>
      </nav>
      <div style="margin-top: auto; padding: 12px 10px 0" class="tiny muted">
        V1 首版 · P0<br />
        本地保存，离线可用
      </div>
    </aside>

    <div class="main">
      <header class="topbar">
        <div class="crumb">
          <span>{{ group }}</span>
          <span>/</span>
          <b>{{ title }}</b>
        </div>
        <div class="topbar-right">
          <span>{{ dateText }}</span>
          <span class="dot"></span>
          <span>连续使用 {{ store.state.usageDays }} 天</span>
        </div>
      </header>
      <main class="page">
        <slot />
      </main>
    </div>

    <div v-if="store.toast" class="toast">
      <span>{{ store.toast.message }}</span>
      <b v-if="store.toast.undo" @click="store.undoComplete()">撤销</b>
    </div>
  </div>
</template>
