import { createRouter, createWebHistory } from 'vue-router'
import TodayView from '../views/TodayView.vue'
import QuotesView from '../views/QuotesView.vue'
import PlanView from '../views/PlanView.vue'
import ProjectView from '../views/ProjectView.vue'
import PlaceholderView from '../views/PlaceholderView.vue'
import SettingsView from '../views/SettingsView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/today' },
    { path: '/today', name: 'today', component: TodayView, meta: { title: '今日', group: '今日' } },
    { path: '/quotes', name: 'quotes', component: QuotesView, meta: { title: '金句库', group: '今日' } },
    { path: '/plan', name: 'plan', component: PlanView, meta: { title: '计划', group: '推进' } },
    { path: '/project', name: 'project', component: ProjectView, meta: { title: '项目时序', group: '推进' } },
    { path: '/settings', name: 'settings', component: SettingsView, meta: { title: '设置', group: '设置' } },
    {
      path: '/assets',
      name: 'assets',
      component: PlaceholderView,
      meta: {
        title: '资产',
        group: '家底',
        module: '资产',
        version: 'V1.1',
        desc: '记下有什么、值多少、放在哪，以后能找到。',
        points: ['按分类与位置整理物品清单', '记录估值变化与借出状态', '导出 CSV 做一次完整盘点'],
      },
    },
    {
      path: '/finance',
      name: 'finance',
      component: PlaceholderView,
      meta: {
        title: '财务',
        group: '家底',
        module: '财务',
        version: 'V1.1',
        desc: '账户、余额与流水，月底知道钱流向哪。',
        points: ['账户余额总览', '记一笔与月度支出结构', '历史流水检索与导出'],
      },
    },
    {
      path: '/health',
      name: 'health',
      component: PlaceholderView,
      meta: {
        title: '健康',
        group: '成长',
        module: '健康',
        version: 'V1.1',
        desc: '按计划运动，看到连续记录，不断链。',
        points: ['每周运动计划', '打卡与连续天数', '运动记录与周进度'],
      },
    },
    {
      path: '/talent',
      name: 'talent',
      component: PlaceholderView,
      meta: {
        title: '禀赋',
        group: '成长',
        module: '禀赋',
        version: 'V1.2',
        desc: '用多元理论测评认识自己的能力倾向。',
        points: ['多维测评量表', '答题可中断并保存草稿', '只给能力倾向描述，不做职业结论'],
      },
    },
    {
      path: '/choice',
      name: 'choice',
      component: PlaceholderView,
      meta: {
        title: '选择',
        group: '成长',
        module: '选择',
        version: 'V1.2',
        desc: '用方法把选择拆开，让感觉变成可比较的依据。',
        points: ['决策方法库', '决策向导（因素与权重）', '把结论转成待办'],
      },
    },
    {
      path: '/time',
      name: 'time',
      component: PlaceholderView,
      meta: {
        title: '时间',
        group: '成长',
        module: '时间',
        version: 'V1.2',
        desc: '找到一种可立刻套用的时间方法。',
        points: ['时间方法库', '方法详情与步骤', '套用到计划生成待办'],
      },
    },
    { path: '/:pathMatch(.*)*', redirect: '/today' },
  ],
  scrollBehavior() {
    return { top: 0 }
  },
})

router.afterEach((to) => {
  const title = (to.meta.title as string) || '今日'
  document.title = `清砾 · ${title}`
})

export default router
