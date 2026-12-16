/* M2 项目 + M3 资产 */
window.reg([
{
  id: 'XM-01', name: '年度时序图', mod: 'M2 项目', priority: 'P0', platforms: ['m'], tab: 'project',
  nav: { title: '项目', right: '＋' },
  body:
    '<div class="between" style="margin:4px 2px 12px">' +
      '<div class="row" style="gap:14px"><span class="small muted">‹</span>' +
        '<span style="font-size:17px;font-weight:600">2026</span><span class="small muted">›</span></div>' +
      '<div class="segbar" style="margin:0;width:132px"><span class="on">年</span><span>月</span></div></div>' +
    '<div class="chips"><span class="chip on">全部</span><span class="chip">工作</span><span class="chip">学习</span>' +
      '<span class="chip">健康</span><span class="chip">家庭</span><span class="chip">财务</span><span class="chip">兴趣</span></div>' +
    '<div class="gantt">' +
      '<div class="g-months"><span></span>' + ['1','2','3','4','5','6','7','8','9','10','11','12']
        .map(function (m) { return '<span>' + m + '</span>'; }).join('') + '</div>' +
      '<div class="g-row"><span class="nm">清砾 v1 设计</span><div class="g-track">' +
        '<div class="g-bar" style="left:16.6%;width:75%">设计与验证</div></div></div>' +
      '<div class="g-row"><span class="nm">年度减脂计划</span><div class="g-track">' +
        '<div class="g-bar done" style="left:0;width:58%">已完成</div>' +
        '<div class="g-bar sand" style="left:58%;width:16.6%">复查</div></div></div>' +
      '<div class="g-row"><span class="nm">读 24 本书</span><div class="g-track">' +
        '<div class="g-bar" style="left:0;width:100%">持续中</div></div></div>' +
      '<div class="g-row"><span class="nm">家庭旅行</span><div class="g-track">' +
        '<div class="g-bar sand" style="left:41.6%;width:25%">2 次</div></div></div>' +
      '<div class="g-row"><span class="nm">换工作准备</span><div class="g-track">' +
        '<div class="g-bar pause" style="left:33.3%;width:33.3%">暂停</div></div></div>' +
      '<div class="g-row"><span class="nm">写作 12 篇</span><div class="g-track">' +
        '<div class="g-bar" style="left:75%;width:25%">Q4</div></div></div>' +
      '<div style="margin-top:8px;border-top:1px solid var(--line2);padding-top:8px" class="row tiny muted" style="gap:12px">' +
        '<span class="dot"></span>进行中 <span class="dot sand"></span>已排期 <span class="dot gray"></span>已暂停</div>' +
    '</div>' +
    '<div class="grid3" style="margin-top:12px">' +
      '<div class="card" style="margin:0;padding:10px;text-align:center"><div class="money" style="font-size:17px">3</div>' +
        '<div class="tiny muted">进行中</div></div>' +
      '<div class="card" style="margin:0;padding:10px;text-align:center"><div class="money" style="font-size:17px">2</div>' +
        '<div class="tiny muted">已完成</div></div>' +
      '<div class="card" style="margin:0;padding:10px;text-align:center"><div class="money" style="font-size:17px">68%</div>' +
        '<div class="tiny muted">年度覆盖率</div></div></div>' +
    '<div class="card" style="margin-top:12px">' +
      '<div class="tiny muted">本月临近</div>' +
      '<div class="row" style="margin-top:6px"><span class="dot sand"></span>' +
        '<span class="small" style="flex:1">清砾 v1 · 里程碑「首轮评审」</span><span class="tiny muted">12/18</span></div>' +
      '<div class="row" style="margin-top:6px"><span class="dot sand"></span>' +
        '<span class="small" style="flex:1">家庭旅行 · 订机票</span><span class="tiny muted">12/22</span></div></div>',
  note: {
    goal: '用**时间轴**而不是任务列表表达项目，回答「这一年我在推进什么、有没有过度集中」。这是项目栏目与普通待办产品的核心差异。',
    items: ['年份切换（2000-2100）', '年 / 月视图切换', '维度筛选 chips（可多选）', '时序图：项目名固定列 + 12 月网格 + 色条 + 今日竖线', '图例（进行中/已排期/已暂停）', '统计（进行中、已完成、年度覆盖率）', '本月临近里程碑'],
    acts: ['左右滑动查看 12 个月（窄屏时网格可横向滚动）', '点击色条 → XM-03 详情', '点击月份表头 → 跳到 XM-02 该月视图', '切换年份 → 数据整体重绘并保留筛选', '右上 ＋ 新建项目'],
    states: ['跨年项目 → 本年显示截断段并加「跨年」角标', '无结束日期 → 色条延伸至 12 月并渐隐', '已归档项目默认不显示（可在筛选里打开）', '无项目 → 空态「先定一个 3 个月内能完成的目标」', '筛选后无结果 → 「该维度暂无项目」'],
    ac: ['新建 3-12 月项目 → 色条从第 3 格开始到第 12 格', '点击 6 月表头 → 进入 2026-06 月视图', '归档项目后默认从图上消失'],
    flow: 'F-04 创建项目并拆里程碑 ｜ F-14 月度回看'
  }
},
{
  id: 'XM-02', name: '月度视图', mod: 'M2 项目', priority: 'P0', platforms: ['m'],
  nav: { title: '2026 年 12 月', back: true, right: '年视图' },
  body:
    '<div class="card flat" style="padding:12px 10px">' +
      '<div style="display:flex;justify-content:space-between;padding:0 2px">' +
      ['1','2','3','4','5','6','7','8','9','10','11','12'].map(function (m) {
        var on = m === '12';
        return '<span style="font-size:10.5px;width:7.6%;text-align:center;padding:4px 0;border-radius:6px;' +
          (on ? 'background:var(--primary);color:#fff;font-weight:600' : 'color:#a8aba4') + '">' + m + '</span>';
      }).join('') + '</div></div>' +
    '<div class="grid3" style="margin:10px 0 4px">' +
      '<div class="card" style="margin:0;padding:10px;text-align:center"><div class="money" style="font-size:17px">4</div>' +
        '<div class="tiny muted">本月项目</div></div>' +
      '<div class="card" style="margin:0;padding:10px;text-align:center"><div class="money" style="font-size:17px">6</div>' +
        '<div class="tiny muted">里程碑</div></div>' +
      '<div class="card" style="margin:0;padding:10px;text-align:center"><div class="money" style="font-size:17px">2</div>' +
        '<div class="tiny muted">本月到期</div></div></div>' +
    '<div class="sec-t"><span>本周</span></div>' +
    '<div class="card">' +
      '<div class="between"><div class="row"><span class="dot"></span><b class="small">清砾 v1 设计</b>' +
        '<span class="tag pri">工作</span></div><span class="tiny muted">62%</span></div>' +
      '<div class="bar" style="margin:9px 0 7px"><i style="width:62%"></i></div>' +
      '<div class="tiny muted">最近里程碑：首轮评审 · 12/18（4 天后）</div>' +
      '<div class="row" style="margin-top:10px;gap:6px"><span class="tag">关联待办 3</span>' +
        '<span class="tag">2026.03 - 2026.12</span></div></div>' +
    '<div class="card">' +
      '<div class="between"><div class="row"><span class="dot sand"></span><b class="small">家庭旅行</b>' +
        '<span class="tag sand">家庭</span></div><span class="tiny muted">25%</span></div>' +
      '<div class="bar sand" style="margin:9px 0 7px"><i style="width:25%"></i></div>' +
      '<div class="tiny muted">最近里程碑：订机票 · 12/22（8 天后）</div></div>' +
    '<div class="sec-t"><span>本月内</span><span class="tiny">3 个</span></div>' +
    '<div class="card" style="opacity:.85">' +
      '<div class="between"><div class="row"><span class="dot"></span><b class="small">读 24 本书</b>' +
        '<span class="tag pri">学习</span></div><span class="tiny muted">79%</span></div>' +
      '<div class="bar" style="margin:9px 0 7px"><i style="width:79%"></i></div>' +
      '<div class="tiny muted">12 月已读 2 本 · 目标剩 5 本</div></div>' +
    '<div class="card" style="opacity:.85">' +
      '<div class="between"><div class="row"><span class="dot"></span><b class="small">写作 12 篇</b>' +
        '<span class="tag">兴趣</span></div><span class="tiny muted">33%</span></div>' +
      '<div class="bar" style="margin:9px 0 7px"><i style="width:33%"></i></div>' +
      '<div class="tiny muted">本月 1 篇待交 · 12/28</div></div>' +
    '<div class="sec-t"><span>已暂停</span></div>' +
    '<div class="card" style="opacity:.6">' +
      '<div class="between"><div class="row"><span class="dot gray"></span><b class="small">换工作准备</b>' +
        '<span class="tag">工作</span></div><span class="tiny muted">暂停中</span></div>' +
      '<div class="tiny muted" style="margin-top:6px">自 9 月起暂停 · 要不要重新安排？</div></div>',
  note: {
    goal: '年度视图回答「宏观」，月度视图回答「这个月到底要交付什么」。月度是承上启下的执行层，也是月度回看（F-14）的主入口。',
    items: ['月份切换 + 12 月刻度快速跳转', '本月项目数 / 里程碑数 / 本月到期数', '按「本周 / 本月内 / 已暂停」分组的项目卡', '每卡：进度、最近里程碑与剩余天数、关联待办数、周期'],
    acts: ['点击刻度月份快速跳转', '点击项目卡进入 XM-03', '「年视图」返回 XM-01', '左右滑动切换上一月 / 下一月'],
    states: ['本月无项目 → 空态「这个月是空的，要不要给自己留白或补一件事」', '里程碑已过期未完成 → 标「逾期」淡红', '已暂停项目折叠在底部，可一键「重新安排」'],
    ac: ['月份切换后分组内容与里程碑日期正确', '项目进度与 XM-03 里程碑勾选一致', ' paused 项目不出现在本周组'],
    flow: 'F-14 月度回看 ｜ F-04 创建项目并拆里程碑'
  }
},
{
  id: 'XM-03', name: '项目详情', mod: 'M2 项目', priority: 'P0', platforms: ['m'],
  nav: { title: '项目详情', back: true, right: '编辑' },
  body:
    '<div class="row" style="gap:14px;margin:8px 2px 16px">' +
      '<div style="width:76px;height:76px;border-radius:50%;flex:0 0 76px;' +
        'background:conic-gradient(var(--primary) 0 62%,#eceee9 62% 100%);display:grid;place-items:center">' +
        '<div style="width:60px;height:60px;border-radius:50%;background:var(--paper);display:grid;place-items:center;' +
        'font-size:16px;font-weight:600">62%</div></div>' +
      '<div style="flex:1"><div style="font-size:18px;font-weight:600;line-height:1.4">清砾 v1 设计</div>' +
        '<div class="row" style="gap:6px;margin-top:6px"><span class="tag pri">工作</span>' +
        '<span class="tag">进行中</span></div>' +
        '<div class="tiny muted" style="margin-top:6px">2026.03 - 2026.12 · 剩 17 天</div></div></div>' +
    '<div class="sec-t"><span>目标</span></div>' +
    '<div class="card flat small" style="line-height:1.7">完成 9 个栏目的第一轮需求与可评审原型，形成 v0.2 修订清单。</div>' +
    '<div class="sec-t"><span>里程碑 5 / 8</span><span class="tiny" style="color:var(--primary)">＋ 添加</span></div>' +
    '<div class="card" style="padding:4px 14px">' +
      '<div class="list-row"><span class="check on">✓</span><div style="flex:1"><div class="small" style="text-decoration:line-through;color:var(--muted)">需求访谈与栏目拆解</div></div><span class="tiny muted">10/28</span></div>' +
      '<div class="list-row"><span class="check on">✓</span><div style="flex:1"><div class="small" style="text-decoration:line-through;color:var(--muted)">信息架构定稿</div></div><span class="tiny muted">11/15</span></div>' +
      '<div class="list-row"><span class="check on">✓</span><div style="flex:1"><div class="small" style="text-decoration:line-through;color:var(--muted)">9 栏目线框图</div></div><span class="tiny muted">12/02</span></div>' +
      '<div class="list-row"><span class="check"></span><div style="flex:1"><div class="small" style="font-weight:600">首轮评审</div>' +
        '<div class="tiny" style="color:var(--sand);margin-top:3px">4 天后</div></div><span class="tiny muted">12/18</span></div>' +
      '<div class="list-row"><span class="check"></span><div style="flex:1"><div class="small">v0.2 修订</div></div><span class="tiny muted">12/24</span></div></div>' +
    '<div class="sec-t"><span>关联待办</span><span class="tiny" style="color:var(--primary)">＋ 生成</span></div>' +
    '<div class="card" style="padding:4px 14px">' +
      '<div class="list-row"><span class="check"></span><div style="flex:1"><div class="small">与设计师对齐时序图</div>' +
        '<div class="tiny muted" style="margin-top:3px">今天 18:00</div></div></div>' +
      '<div class="list-row"><span class="check"></span><div style="flex:1"><div class="small">补充边界条件表</div>' +
        '<div class="tiny muted" style="margin-top:3px">12/16</div></div></div>' +
      '<div class="list-row"><span class="check on">✓</span><div style="flex:1"><div class="small" style="text-decoration:line-through;color:var(--muted)">整理待确认问题清单</div></div></div></div>' +
    '<div class="row" style="gap:8px;margin-top:16px"><button class="btn" style="flex:1">暂停</button>' +
      '<button class="btn" style="flex:1">归档</button></div>',
  note: {
    goal: '把一个项目讲清楚：目标、进度、里程碑、以及它落到哪些具体待办上。项目不是容器，是「一条有始有终的时间线」。',
    items: ['进度环（里程碑完成率，无里程碑时可手动设置）', '项目名 / 维度 / 状态 / 周期 / 剩余天数', '目标（一句话）', '里程碑清单（可勾选、含日期、临近提示）', '关联待办（来自计划，可跳转）', '操作：编辑 / 暂停 / 归档'],
    acts: ['勾选里程碑 → 进度环即时重算', '点击关联待办 → JH-04；点击「＋ 生成」→ 新建待办并自动带上项目', '暂停 → 状态变更，时序图色条转灰', '归档 → 二次确认，从时序图默认隐藏但保留数据'],
    states: ['无里程碑 → 进度处显示「设置进度」手动滑杆', '里程碑全部完成 → 进度 100% 并提示「是否结项」', '项目已归档 → 页面只读并显示「已归档」', '关联待办被删除 → 仅从列表消失，不影响项目'],
    ac: ['勾 3/8 里程碑 → 进度 37.5%（向下取整显示 38%）', '归档后 XM-01 默认不显示该项目', '从此处生成的待办出现在 JH-01'],
    flow: 'F-04 创建项目并拆里程碑 ｜ F-05 项目待办联动'
  }
},
{
  id: 'XM-04', name: '新建项目', mod: 'M2 项目', priority: 'P0', platforms: ['m'],
  nav: { title: '新建项目', back: true, right: '保存' },
  body:
    '<div class="fld"><label>项目名称</label><div class="input">清砾 v1 设计</div></div>' +
    '<div class="fld"><label>维度</label><div class="chips" style="flex-wrap:wrap;overflow:visible">' +
      '<span class="chip on">工作</span><span class="chip">学习</span><span class="chip">健康</span>' +
      '<span class="chip">家庭</span><span class="chip">财务</span><span class="chip">兴趣</span><span class="chip">＋</span></div></div>' +
    '<div class="fld"><label>周期</label>' +
      '<div class="card" style="padding:12px 14px">' +
        '<div class="between"><span class="small">开始</span><span class="small money">2026.03.01</span></div>' +
        '<div class="between" style="margin-top:9px"><span class="small">结束</span><span class="small money">2026.12.31</span></div>' +
        '<div class="list-row" style="border-top:1px solid var(--line2);margin-top:9px;padding-bottom:0">' +
          '<div style="flex:1"><div class="small">长期项目（不设结束）</div>' +
          '<div class="tiny muted">时序图上延伸至年末并渐隐</div></div><span class="sw"></span></div></div></div>' +
    '<div class="fld"><label>目标（一句话）</label>' +
      '<div class="input" style="min-height:56px;line-height:1.6">完成 9 个栏目的第一轮需求与可评审原型</div></div>' +
    '<div class="fld"><label>里程碑</label>' +
      '<div class="card" style="padding:10px 14px">' +
        '<div class="row" style="gap:8px"><span class="dot"></span><span class="small" style="flex:1">需求访谈与栏目拆解</span>' +
          '<span class="tiny muted">10/28</span><span class="tiny muted">×</span></div>' +
        '<div class="row" style="gap:8px;margin-top:9px"><span class="dot"></span><span class="small" style="flex:1">信息架构定稿</span>' +
          '<span class="tiny muted">11/15</span><span class="tiny muted">×</span></div>' +
        '<div class="row" style="gap:8px;margin-top:9px;color:#b3b6af"><span class="dot gray"></span>' +
          '<span class="small" style="flex:1">输入里程碑后回车可连续添加</span></div></div></div>' +
    '<div class="card" style="padding:4px 14px">' +
      '<div class="list-row"><div style="flex:1"><div class="small">为里程碑生成待办</div>' +
        '<div class="tiny muted">默认关闭，避免项目一建就塞满待办池</div></div><span class="sw"></span></div></div>' +
    '<button class="btn pri block" style="margin-top:10px">创建项目</button>',
  note: {
    goal: '创建成本要低：名称 + 维度 + 周期三步就能建。里程碑支持连续回车添加，符合「先记下来再想清楚」的使用习惯。',
    items: ['名称（≤40 字）', '维度（单选，可新建）', '起止日期 + 长期开关', '目标（一句话）', '里程碑（快速连续添加、可删）', '是否为里程碑生成待办'],
    acts: ['输入里程碑后回车 → 追加一行并保持焦点，可连续输入', '打开「长期项目」→ 结束日期置灰', '保存 → 回到 XM-01，新项目色条高亮 2 秒', '若开启生成待办 → 每个里程碑生成 1 条待办（默认不带截止日）'],
    states: ['名称为空 → 保存置灰', '结束早于开始 → 保存拦截并提示', '无里程碑 → 允许创建，详情页进度改为手动', '标题重复 → 提示「已有同名项目」但允许继续'],
    ac: ['连续添加 3 个里程碑只需 1 次点击保存', '长期项目在时序图延伸到 12 月', '生成待办开关关闭时不产生任何待办'],
    flow: 'F-04 创建项目并拆里程碑 ｜ F-05 项目待办联动'
  }
},
{
  id: 'ZC-01', name: '资产清单', mod: 'M3 资产', priority: 'P1', platforms: ['m'], tab: 'home',
  nav: { title: '资产', right: '按位置' },
  body:
    '<div class="card" style="background:linear-gradient(135deg,#f7f4ec,#efe9db);border-color:#eae0cc">' +
      '<div class="tiny" style="color:#a2906c">总估值 · 86 件</div>' +
      '<div class="money" style="font-size:28px;margin:4px 0 2px">¥ 86,400</div>' +
      '<div class="tiny" style="color:#8a6a2c">较上月 +2.1%（+1,780）· 3 件未估值</div></div>' +
    '<div class="chips"><span class="chip on">全部 86</span><span class="chip">数码 12</span><span class="chip">家居 24</span>' +
      '<span class="chip">藏书 38</span><span class="chip">服饰 6</span><span class="chip">工具 4</span><span class="chip">其他 2</span></div>' +
    '<div class="card" style="padding:2px 14px">' +
      '<div class="list-row"><span class="ico g">📷</span>' +
        '<div style="flex:1"><div class="small">富士 X-T5 相机</div>' +
        '<div class="tiny muted" style="margin-top:3px">书房 · 抽屉 2 · 在用</div></div>' +
        '<div style="text-align:right"><div class="money small">¥ 9,800</div>' +
        '<div class="tiny muted">购入 2024.06</div></div></div>' +
      '<div class="list-row"><span class="ico">💻</span>' +
        '<div style="flex:1"><div class="small">MacBook Pro 14</div>' +
        '<div class="tiny muted" style="margin-top:3px">随身 · 在用</div></div>' +
        '<div style="text-align:right"><div class="money small">¥ 12,400</div>' +
        '<div class="tiny muted">购入 2023.11</div></div></div>' +
      '<div class="list-row"><span class="ico s">🎧</span>' +
        '<div style="flex:1"><div class="small">Sony WH-1000XM5</div>' +
        '<div class="tiny muted" style="margin-top:3px">办公室 · <span style="color:#c9a05a">借给 张 三 42 天</span></div></div>' +
        '<div style="text-align:right"><div class="money small">¥ 1,600</div>' +
        '<div class="tiny muted">计入总估值</div></div></div>' +
      '<div class="list-row"><span class="ico">📚</span>' +
        '<div style="flex:1"><div class="small">藏书（一批）</div>' +
        '<div class="tiny muted" style="margin-top:3px">客厅书柜 · 38 本 · 在用</div></div>' +
        '<div style="text-align:right"><div class="money small">¥ 3,200</div>' +
        '<div class="tiny muted">估值</div></div></div>' +
      '<div class="list-row" style="opacity:.7"><span class="ico s">🪑</span>' +
        '<div style="flex:1"><div class="small">人体工学椅</div>' +
        '<div class="tiny muted" style="margin-top:3px">老家 · 闲置 8 个月</div></div>' +
        '<div style="text-align:right"><div class="money small">¥ 1,200</div>' +
        '<div class="tiny muted">建议处理</div></div></div>' +
      '<div class="list-row" style="opacity:.55"><span class="ico">📱</span>' +
        '<div style="flex:1"><div class="small">iPhone 13</div>' +
        '<div class="tiny muted" style="margin-top:3px">已处置 · 2025.09 折抵</div></div>' +
        '<div style="text-align:right"><div class="money small" style="text-decoration:line-through">¥ 2,100</div>' +
        '<div class="tiny muted">不计入</div></div></div>' +
    '</div>' +
    '<div class="tiny muted" style="text-align:center;padding:10px">已处置资产保留记录，但不计入总估值</div>' +
    '<div class="fab">＋</div>',
  note: {
    goal: '回答「我有什么、值多少、在哪」。核心不是记账，而是**位置与归属**——解决「东西找不到」。因此位置是必填维度，且提供按位置查看。',
    items: ['总估值 + 环比变化 + 未估值件数', '分类 chips（带计数）', '每条：图标、名称、位置、状态、估值、购入年份', '借出时长提示', '已处置条目（置灰、不计入）'],
    acts: ['切换分类筛选', '右上「按位置」切换为按位置分组视图（书房 / 客厅 / 办公室 / 老家…）', '点击条目进入 ZC-02', '右下 ＋ 新增', '长按条目可批量选择（P2）'],
    states: ['估值为未知 → 显示「未估值」，不计入总估值并单独统计', '借出超 30 天 → 淡黄「借出 42 天」，不红色告警', '已处置 → 置灰划线，不计入合计', '无资产 → 空态「先记下你最贵的一件东西」', '估值环比为负 → 用中性灰而非红色（P3 不制造焦虑）'],
    ac: ['新增 3 件后总估值与件数同步', '标记已处置后总估值立即扣除', '按位置视图能看到「老家」下的全部物品'],
    flow: 'F-06 新增资产并记录位置'
  }
},
{
  id: 'ZC-02', name: '资产详情', mod: 'M3 资产', priority: 'P1', platforms: ['m'],
  nav: { title: '资产详情', back: true, right: '编辑' },
  body:
    '<div style="height:132px;border-radius:14px;background:linear-gradient(135deg,#e9e5da,#dcd6c6);' +
      'display:grid;place-items:center;font-size:30px;margin-bottom:14px">📷</div>' +
    '<div class="between"><div><div style="font-size:18px;font-weight:600">富士 X-T5 相机</div>' +
      '<div class="row" style="gap:6px;margin-top:6px"><span class="tag pri">数码</span>' +
      '<span class="tag">在用</span><span class="tag sand">已借出 · 42 天</span></div></div>' +
      '<div style="text-align:right"><div class="money" style="font-size:20px">¥ 9,800</div>' +
      '<div class="tiny muted">当前估值</div></div></div>' +
    '<div class="card" style="margin-top:14px">' +
      '<div class="kv"><span class="k">存放位置</span><span>书房 · 抽屉 2</span></div>' +
      '<div class="kv"><span class="k">购入日期</span><span>2024.06.18</span></div>' +
      '<div class="kv"><span class="k">购入价格</span><span class="money">¥ 11,300</span></div>' +
      '<div class="kv"><span class="k">数量</span><span>1</span></div>' +
      '<div class="kv"><span class="k">借给</span><span>张 三 · 预计 12/20 归还</span></div></div>' +
    '<div class="sec-t"><span>估值变动</span><span class="tiny" style="color:var(--primary)">＋ 记录这次</span></div>' +
    '<div class="card">' +
      '<div class="row" style="gap:10px"><div style="width:8px;height:8px;border-radius:50%;background:var(--primary);margin-top:4px"></div>' +
        '<div style="flex:1"><div class="small">调整为 ¥9,800</div>' +
        '<div class="tiny muted">2026.12.01 · 年终估值</div></div>' +
        '<span class="tiny muted">−600</span></div>' +
      '<div style="border-left:1px dashed var(--line);margin:6px 0 6px 3px;height:14px"></div>' +
      '<div class="row" style="gap:10px"><div style="width:8px;height:8px;border-radius:50%;background:#c8cbc4;margin-top:4px"></div>' +
        '<div style="flex:1"><div class="small">调整为 ¥10,400</div>' +
        '<div class="tiny muted">2025.12.01 · 年度重估</div></div>' +
        '<span class="tiny muted">−900</span></div>' +
      '<div style="border-left:1px dashed var(--line);margin:6px 0 6px 3px;height:14px"></div>' +
      '<div class="row" style="gap:10px"><div style="width:8px;height:8px;border-radius:50%;background:#c8cbc4;margin-top:4px"></div>' +
        '<div style="flex:1"><div class="small">购入登记 ¥11,300</div>' +
        '<div class="tiny muted">2024.06.18 · 初始</div></div></div></div>' +
    '<div class="sec-t"><span>操作</span></div>' +
    '<div class="grid2" style="margin-bottom:8px"><button class="btn">归还入库</button><button class="btn">标记闲置</button></div>' +
    '<div class="tiny" style="color:var(--danger);text-align:center;margin-top:12px">删除这件资产</div>',
  note: {
    goal: '一件东西的全部档案：值多少、从哪来、放哪、借给谁、价值怎么变的。估值变动必须是时间线，不允许静默覆盖。',
    items: ['照片（最多 3 张）', '名称 / 分类 / 状态标签（在用 / 借出 / 闲置 / 已处置）', '当前估值 + 购入价 + 购入日期 + 数量', '存放位置', '借出信息（对象、天数、预计归还）', '估值变动时间线', '操作：归还入库 / 标记闲置 / 删除'],
    acts: ['「＋ 记录这次」→ 输入新估值与日期，生成一条时间线记录', '归还入库 → 状态改为在用，借出信息归档', '标记闲置 → 生成一条待办建议「处理闲置：xxx」（可选）', '「书房 · 抽屉 2」可点击查看该位置全部物品'],
    states: ['无照片 → 顶部显示分类图形的占位块', '估值为未知 → 显示「未估值」并隐藏变动幅度', '已处置 → 全页置灰只读，仅可查看与恢复', '借出超期 → 淡黄标记「已超预计归还 3 天」'],
    ac: ['修改估值后时间线新增一条，总估值同步', '归还后状态回到「在用」', '删除后从 ZC-01 消失（软删除 30 天可恢复）'],
    flow: 'F-06 新增资产并记录位置'
  }
},
{
  id: 'ZC-03', name: '新增资产', mod: 'M3 资产', priority: 'P1', platforms: ['m'],
  nav: { title: '新增资产', back: true, right: '保存' },
  body:
    '<div style="height:104px;border-radius:14px;border:1px dashed var(--line);display:flex;' +
      'flex-direction:column;align-items:center;justify-content:center;gap:4px;background:#fff;margin-bottom:14px">' +
      '<div style="font-size:20px;color:#c2c5be">＋</div>' +
      '<div class="tiny muted">添加照片（最多 3 张，可跳过）</div></div>' +
    '<div class="fld"><label>名称</label><div class="input">富士 X-T5 相机</div></div>' +
    '<div class="fld"><label>分类</label><div class="chips" style="flex-wrap:wrap;overflow:visible">' +
      '<span class="chip on">数码</span><span class="chip">家居</span><span class="chip">藏书</span>' +
      '<span class="chip">服饰</span><span class="chip">工具</span><span class="chip">其他</span></div></div>' +
    '<div class="fld"><label>当前估值</label><div class="input between"><span class="money">¥ 9,800</span>' +
      '<span class="tiny muted">可填「未知」</span></div></div>' +
    '<div class="grid2"><div class="fld"><label>购入价格</label><div class="input ph">¥ 11,300</div></div>' +
      '<div class="fld"><label>购入日期</label><div class="input small">2024.06.18</div></div></div>' +
    '<div class="fld"><label>存放在哪</label>' +
      '<div class="card" style="padding:10px 14px">' +
        '<div class="row" style="gap:8px"><span class="chip on">书房 · 抽屉 2</span>' +
          '<span class="chip">客厅</span><span class="chip">办公室</span><span class="chip">老家</span>' +
          '<span class="chip">＋ 新建位置</span></div></div></div>' +
    '<div class="fld"><label>状态</label><div class="segbar" style="margin:0"><span class="on">在用</span>' +
      '<span>闲置</span><span>借出</span></div></div>' +
    '<div class="fld"><label>备注</label><div class="input ph" style="min-height:56px">例如：含 18-55 套机镜头，保修到 2026.06</div></div>' +
    '<button class="btn pri block" style="margin-top:6px">保存</button>',
  note: {
    goal: '登记一件物品。字段按「是什么 → 值多少 → 在哪」排序，照片与购入信息都可跳过，保证 30 秒内可以记完一件。',
    items: ['照片（0-3 张）', '名称', '分类（可扩展）', '当前估值（支持未知）', '购入价格 / 购入日期（选填）', '存放位置（可选已有或新建）', '状态（在用 / 闲置 / 借出）', '备注'],
    acts: ['选择「＋ 新建位置」→ 输入名称即创建并选中', '估值填「未知」→ 保存后不计入总估值', '状态选「借出」→ 展开借给谁 / 预计归还日期', '保存 → 返回 ZC-01，合计与件数即时更新'],
    states: ['名称为空 → 保存置灰', '照片上传失败 → 保留文字信息并提示可稍后补', '重复名称 → 提示「已有同名资产，是否合并为数量 2？」', '相册权限被拒 → 显示提示与「去设置」，仍可保存'],
    ac: ['不填照片与购入信息也能保存成功', '新建位置后该位置立即可在其他资产中选到', '填「未知」估值时总估值不变但件数 +1'],
    flow: 'F-06 新增资产并记录位置'
  }
}
]);
