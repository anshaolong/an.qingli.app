<script setup lang="ts">
import { onBeforeUnmount, onMounted } from 'vue'
import AppShell from './components/AppShell.vue'
import { useQingliStore } from './stores/qingli'

const store = useQingliStore()
let timer: ReturnType<typeof setInterval> | null = null

onMounted(() => {
  store.ensureToday()
  timer = setInterval(() => store.ensureToday(), 60_000)
})

onBeforeUnmount(() => {
  if (timer) clearInterval(timer)
})
</script>

<template>
  <AppShell>
    <router-view />
  </AppShell>
</template>
