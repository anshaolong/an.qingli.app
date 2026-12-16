<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useQingliStore } from '../stores/qingli'
import { todayKey } from '../domain/date'

const store = useQingliStore()
const router = useRouter()

const phone = ref('')
const code = ref('')
const codeSent = ref(false)
const exportDone = ref(false)

const policy = computed(() => store.state.policy)
const enabledQuotes = computed(() => store.state.quotes.filter((q) => q.enabled).length)

function sendCode() {
  codeSent.value = true
  store.notify('演示环境验证码：123456')
}

function login() {
  if (!phone.value.trim()) {
    store.notify('请输入手机号')
    return
  }
  if (code.value !== '123456') {
    store.notify('验证码错误，演示验证码为 123456')
    return
  }
  store.login(phone.value)
  store.notify('已登录，游客数据归入该账号')
}

function exportData() {
  const blob = new Blob([store.exportJson()], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `qingli-data-${todayKey()}.json`
  link.click()
  URL.revokeObjectURL(url)
  exportDone.value = true
  store.notify('已导出 JSON，仅包含 P0 栏目数据')
}

function reset() {
  if (!window.confirm('重置会用示例数据覆盖当前本地数据，确定继续？')) return
  store.resetDemo()
}
</script>

<template>
  <div>
    <div class="page-head">
      <div>
        <h1>设置</h1>
        <div class="sub">账号、展示策略、数据导出与本地存储说明</div>
      </div>
    </div>

    <div class="today-grid" style="grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr)">
      <div>
        <section class="card" style="margin-bottom: 14px">
          <div class="card-title"><span>账号与多端同步</span></div>
          <template v-if="store.state.user.loggedIn">
            <div class="row" style="gap: 12px">
              <div class="brand-logo" style="width: 42px; height: 42px; border-radius: 50%; font-size: 15px">
                {{ store.state.user.nickname.slice(0, 1) }}
              </div>
              <div style="flex: 1">
                <div class="small" style="font-weight: 600">{{ store.state.user.nickname }}</div>
                <div class="tiny muted">{{ store.state.user.phone }} · 已使用 {{ store.state.usageDays }} 天</div>
              </div>
              <button class="btn sm" @click="store.logout()">退出登录</button>
            </div>
            <div class="divider"></div>
            <div class="tiny muted" style="margin-bottom: 8px">已登录设备（不强制下线）</div>
            <div v-for="device in store.state.user.devices" :key="device.id" class="between" style="padding: 6px 0">
              <span class="small">{{ device.name }}</span>
              <span class="tiny muted">{{ device.lastActive }}</span>
            </div>
            <div class="tiny muted" style="margin-top: 10px; line-height: 1.8">
              首版无服务端，数据保存在本浏览器；跨端实时同步需服务端接入后生效（F-13）。
            </div>
          </template>
          <template v-else>
            <div class="fld">
              <label>手机号</label>
              <input v-model="phone" class="input" placeholder="请输入手机号" />
            </div>
            <div class="fld">
              <label>验证码</label>
              <div class="row">
                <input v-model="code" class="input" placeholder="6 位验证码" style="flex: 1" />
                <button class="btn sm" @click="sendCode">获取验证码</button>
              </div>
            </div>
            <button class="btn pri block" style="margin-top: 4px" @click="login">登录 / 注册</button>
            <div class="tiny muted" style="margin-top: 10px">
              演示环境不发送真实短信；也可保持游客态，仅本地使用。
            </div>
          </template>
        </section>

        <section class="card" style="margin-bottom: 14px">
          <div class="card-title">
            <span>金句展示策略</span>
            <button class="btn sm" @click="router.push('/quotes')">去调整</button>
          </div>
          <div class="kv"><span class="k">开屏</span><span class="v">{{ policy.splashEnabled ? '开启' : '关闭' }}</span></div>
          <div class="kv"><span class="k">首页</span><span class="v">{{ policy.homeEnabled ? `${policy.homeCount} 条` : '关闭' }}</span></div>
          <div class="kv"><span class="k">7 天去重</span><span class="v">{{ policy.dedupe7d ? '开启' : '关闭' }}</span></div>
          <div class="kv"><span class="k">免打扰</span><span class="v">{{ policy.quietStart }} – {{ policy.quietEnd }}</span></div>
          <div class="kv"><span class="k">已启用金句</span><span class="v">{{ enabledQuotes }} 句</span></div>
        </section>
      </div>

      <div>
        <section class="card" style="margin-bottom: 14px">
          <div class="card-title"><span>数据</span></div>
          <div class="tiny muted" style="line-height: 1.8; margin-bottom: 10px">
            支持导出 P0 栏目数据（金句 / 待办 / 项目 / 今日槽位）。导出为 JSON，含栏目说明字段，便于迁移与备份。
          </div>
          <button class="btn pri block" @click="exportData">导出我的数据（JSON）</button>
          <div v-if="exportDone" class="tiny muted" style="margin-top: 6px">已生成下载文件。</div>
          <button class="btn danger block" style="margin-top: 8px" @click="reset">重置为示例数据</button>
          <div class="tiny muted" style="margin-top: 10px">
            金额与隐私锁属于 P1 家底能力，首版未启用。
          </div>
        </section>

        <section class="card" style="margin-bottom: 14px">
          <div class="card-title"><span>关于清砾</span></div>
          <div class="kv"><span class="k">版本</span><span class="v">V1 首版 · P0</span></div>
          <div class="kv"><span class="k">范围</span><span class="v">金句 / 计划 / 项目</span></div>
          <div class="kv"><span class="k">数据位置</span><span class="v">浏览器本地存储</span></div>
          <div class="kv"><span class="k">内容来源</span><span class="v">内置公共领域 / 自撰</span></div>
          <div class="tiny muted" style="margin-top: 10px; line-height: 1.8">
            当前为可运行的首版实现：无服务端，离线可用，不承诺多端同步与通知推送。
          </div>
        </section>

        <section class="card">
          <div class="card-title"><span>首版假设（待产品确认）</span></div>
          <div class="tiny muted" style="line-height: 1.9">
            Q-02 金句来源：内置 10 句 + 用户自建<br />
            Q-03 开屏可关闭，默认开启<br />
            Q-06 项目与待办弱绑定，不做项目独立待办视图<br />
            Q-17 小程序轻量入口，复用 P0 数据<br />
            Q-22 首版提供仅 P0 栏目的数据导出
          </div>
        </section>
      </div>
    </div>
  </div>
</template>
