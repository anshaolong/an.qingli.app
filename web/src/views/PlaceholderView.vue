<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useQingliStore } from '../stores/qingli'

const route = useRoute()
const router = useRouter()
const store = useQingliStore()
const subscribed = ref(false)

const meta = computed(() => route.meta)
const points = computed(() => (meta.value.points as string[]) ?? [])

function back() {
  if (window.history.length > 1) router.back()
  else router.push('/today')
}

function subscribe() {
  subscribed.value = true
  store.notify('好的，上线时会在应用内提醒你')
}
</script>

<template>
  <div>
    <div class="page-head">
      <div>
        <h1>{{ meta.module }} <span class="tag" style="transform: translateY(-3px)">{{ meta.version }}</span></h1>
        <div class="sub">{{ meta.group }} · 入口已保留，功能正在路上</div>
      </div>
      <div class="actions">
        <button class="btn" @click="back">返回上一页</button>
      </div>
    </div>

    <div class="card" style="max-width: 720px">
      <div class="row" style="gap: 14px; align-items: flex-start">
        <div style="width: 46px; height: 46px; border-radius: 14px; background: var(--primary-soft); color: var(--primary); display: grid; place-items: center; font-size: 19px">
          砾
        </div>
        <div style="flex: 1">
          <div style="font-size: 16px; font-weight: 600">{{ meta.module }} · {{ meta.version }} 上线后你会看到</div>
          <div class="small muted" style="margin-top: 6px">{{ meta.desc }}</div>
        </div>
      </div>

      <div class="divider"></div>

      <div v-for="(point, index) in points" :key="point" class="row" style="gap: 10px; padding: 8px 0; align-items: flex-start">
        <div style="width: 20px; height: 20px; border-radius: 50%; background: var(--primary-soft); color: var(--primary); font-size: 10px; display: grid; place-items: center; flex: 0 0 20px">
          {{ index + 1 }}
        </div>
        <span class="small">{{ point }}</span>
      </div>

      <div class="divider"></div>

      <div class="row" style="gap: 8px; flex-wrap: wrap">
        <button class="btn pri" @click="router.push('/today')">回到今日</button>
        <button class="btn" :disabled="subscribed" @click="subscribe">
          {{ subscribed ? '已记录提醒' : '上线时通知我' }}
        </button>
      </div>
    </div>

    <div class="tiny muted" style="margin-top: 14px">
      首版只实现 P0 三栏目；该入口与路由已挂载，后续版本替换此页即可，不改导航结构。
    </div>
  </div>
</template>
