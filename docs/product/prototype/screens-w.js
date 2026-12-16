/* Web 端 5 屏 */
window.reg([
{
  id: 'W-01', name: '今日（Web）', mod: 'Web 端', priority: 'P0', platforms: ['w'],
  body: wshell('today',
    '<div class="between" style="margin-bottom:16px">' +
      '<div><h1>12 月 14 日，周日</h1>' +
      '<div class="tiny muted" style="margin-top:3px">连续使用 12 天 · 连续运动 12 天</div></div>' +
      '<div class="row" style="gap:8px"><span class="btn sm">＋ 记一笔</span><span class="btn sm pri">＋ 加一件事</span></div></div>' +
    '<div style="background:linear-gradient(120deg,#faf6ec,#f1e7d3);border:1px solid #eee2c9;border-radius:12px;' +
      'padding:20px 24px;display:flex;align-items:center;gap:24px;margin-bottom:16px">' +
      '<div style="flex:1"><div style="font-size:19px;line-height:1.7;font-weight:500;color:#2f2c25">' +
        '先把鞋里的沙倒干净，再谈远方。</div>' +
        '<div class="tiny" style="color:#a2906c;margin-top:8px">— 自建 · 鼓励 · 第 2 / 3 条</div></div>' +
      '<div class="row" style="gap:6px;color:#a2906c;font-size:12px">‹ › 换一条</div></div>' +
    '<div style="display:grid;grid-template-columns:1.55fr 1fr 1fr;gap:16px">' +
      '<div class="wcard">' +
        '<div class="between" style="margin-bottom:12px"><b style="font-size:13px">今日三件事</b>' +
          '<span class="tiny muted">完成 1 / 3</span></div>' +
        '<div style="display:flex;align-items:center;gap:10px;padding:12px 0;border-bottom:1px solid var(--line2);opacity:.55">' +
          '<span class="check on">✓</span><div style="flex:1"><div class="small" style="text-decoration:line-through">把上周的复盘写完</div>' +
          '<div class="tiny muted" style="margin-top:2px">09:12 完成 · 40 分钟</div></div></div>' +
        '<div style="display:flex;align-items:center;gap:10px;padding:12px 0;border-bottom:1px solid var(--line2)">' +
          '<span class="check"></span><div style="flex:1"><div class="small" style="font-weight:600">与设计师对齐项目时序图</div>' +
          '<div class="tiny muted" style="margin-top:3px"><span class="tag pri">工作</span> 今天 18:00 前</div></div>' +
          '<span class="btn sm">完成</span></div>' +
        '<div style="display:flex;align-items:center;gap:10px;padding:12px 0">' +
          '<span class="check"></span><div style="flex:1"><div class="small" style="font-weight:600">跑步 25 分钟</div>' +
          '<div class="tiny muted" style="margin-top:3px"><span class="tag sand">健康</span> 来自运动计划</div></div>' +
          '<span class="btn sm">完成</span></div>' +
        '<div class="tiny muted" style="margin-top:8px;padding-top:10px;border-top:1px dashed var(--line2)">' +
          '完成一条后，池中下一条会自动补入第 3 格 · <a style="color:var(--primary)">待办池 18 ›</a></div></div>' +
      '<div class="wcard">' +
        '<div class="between" style="margin-bottom:10px"><b style="font-size:13px">项目 · 进行中</b>' +
          '<span class="tiny" style="color:var(--primary)">时序图 ›</span></div>' +
        '<div style="font-size:26px;font-weight:600;margin-bottom:2px">3<span class="tiny muted" style="font-weight:400"> 个</span></div>' +
        '<div class="tiny muted" style="margin-bottom:14px">2 个里程碑本周到期</div>' +
        '<div class="tiny" style="margin-bottom:6px">清砾 v1 设计</div>' +
        '<div class="bar" style="margin-bottom:12px"><i style="width:62%"></i></div>' +
        '<div class="tiny" style="margin-bottom:6px">读 24 本书</div>' +
        '<div class="bar" style="margin-bottom:12px"><i style="width:79%"></i></div>' +
        '<div class="tiny" style="margin-bottom:6px">家庭旅行</div>' +
        '<div class="bar sand"><i style="width:25%"></i></div></div>' +
      '<div class="wcard">' +
        '<div class="between" style="margin-bottom:10px"><b style="font-size:13px">健康 · 本周</b>' +
          '<span class="tiny" style="color:var(--primary)">记录 ›</span></div>' +
        '<div style="font-size:26px;font-weight:600;margin-bottom:2px">3<span class="tiny muted" style="font-weight:400"> / 5 次</span></div>' +
        '<div class="tiny muted" style="margin-bottom:14px">连续 12 天 · 累计 75 分钟</div>' +
        '<div class="bar" style="margin-bottom:16px"><i style="width:60%"></i></div>' +
        '<div style="display:flex;justify-content:space-between;margin-bottom:14px">' +
        ['一','二','三','四','五','六','日'].map(function (d, i) {
          return '<div style="text-align:center"><div class="tiny muted">' + d + '</div>' +
            '<div style="width:22px;height:22px;border-radius:50%;margin:5px auto 0;font-size:10px;display:grid;place-items:center;' +
            (i < 3 ? 'background:var(--primary);color:#fff' : i === 6 ? 'border:1.4px solid var(--primary);color:var(--primary)' :
              'border:1px solid var(--line);color:#b3b6af') + '">' + (i < 3 ? '✓' : 8 + i) + '</div></div>';
        }).join('') + '</div>' +
        '<div class="btn pri block sm">直接打卡</div></div>' +
    '</div>' +
    '<div class="tiny muted" style="margin-top:14px">Web 端与移动端共享同一份数据；此处完成三件事，手机端同步更新。</div>'),
  note: {
    goal: '大屏不做信息堆叠，而是把移动端「一屏一件事」的克制改成「一屏看全三个维度」：金句、行动、反馈并排。',
    items: ['日期与连续天数', '金句横幅（可换一条）', '今日三件事（同源 JH-02）', '项目进行中概览（含进度条）', '健康本周进度与打卡'],
    acts: ['顶部快捷按钮：记一笔 / 加一件事', '三件事行内「完成」按钮 → 触发补位', '各卡片右上角跳转对应栏目', '金句 ‹ › 切换'],
    states: ['窗口宽度 < 1100 → 三栏折叠为两栏', '三件事为空 → 卡片显示「去池子里挑三件」', '未登录 → 显示登录引导替代内容'],
    ac: ['Web 勾选后移动端 5 秒内同步', '三栏内容与移动端一致（同一数据源）', '窄屏不出现横向滚动条'],
    flow: 'F-03 完成并自动补位 ｜ F-13 多端登录与同步'
  }
},
{
  id: 'W-02', name: '计划（Web）', mod: 'Web 端', priority: 'P0', platforms: ['w'],
  body: wshell('plan',
    '<div class="between" style="margin-bottom:16px"><div><h1>计划</h1>' +
      '<div class="tiny muted" style="margin-top:3px">池中 18 件 · 今日完成 2 · 本周 7</div></div>' +
      '<div class="row" style="gap:8px"><span class="btn sm">筛选</span><span class="btn sm pri">＋ 新建待办</span></div></div>' +
    '<div style="display:grid;grid-template-columns:1.1fr 1fr 0.9fr;gap:16px;align-items:start">' +
      '<div class="wcard" style="padding:14px">' +
        '<div style="border:1px dashed var(--line);border-radius:9px;padding:10px 12px;color:#a8aba4;font-size:12px;margin-bottom:12px">' +
          '＋ 添加一件事，回车即入池…</div>' +
        '<div class="row" style="gap:6px;margin-bottom:10px"><span class="chip on">全部 18</span>' +
          '<span class="chip">今天 4</span><span class="chip">本周 7</span><span class="chip">已归档</span></div>' +
        '<div style="display:flex;align-items:center;gap:9px;padding:10px 0;border-bottom:1px solid var(--line2)">' +
          '<span style="color:#c8cbc4;font-size:11px">≡</span><span class="check"></span>' +
          '<div style="flex:1"><div class="small">与设计师对齐项目时序图</div>' +
          '<div class="tiny muted" style="margin-top:2px"><span class="tag pri">工作</span> 今天 18:00</div></div>' +
          '<span class="dot" style="background:#c05b4d"></span></div>' +
        '<div style="display:flex;align-items:center;gap:9px;padding:10px 0;border-bottom:1px solid var(--line2)">' +
          '<span style="color:#c8cbc4;font-size:11px">≡</span><span class="check"></span>' +
          '<div style="flex:1"><div class="small">跑步 25 分钟</div>' +
          '<div class="tiny muted" style="margin-top:2px"><span class="tag sand">健康</span> 今天</div></div>' +
          '<span class="dot sand"></span></div>' +
        '<div style="display:flex;align-items:center;gap:9px;padding:10px 0;border-bottom:1px solid var(--line2)">' +
          '<span style="color:#c8cbc4;font-size:11px">≡</span><span class="check"></span>' +
          '<div style="flex:1"><div class="small">读完《深度工作》第 3 章</div>' +
          '<div class="tiny muted" style="margin-top:2px"><span class="tag">学习</span> 关联：深度阅读计划</div></div></div>' +
        '<div style="display:flex;align-items:center;gap:9px;padding:10px 0;border-bottom:1px solid var(--line2)">' +
          '<span style="color:#c8cbc4;font-size:11px">≡</span><span class="check"></span>' +
          '<div style="flex:1"><div class="small">把相机挂闲鱼</div>' +
          '<div class="tiny muted" style="margin-top:2px"><span class="tag">生活</span> 来自资产「标记闲置」</div></div></div>' +
        '<div style="display:flex;align-items:center;gap:9px;padding:10px 0;opacity:.55">' +
          '<span style="color:#c8cbc4;font-size:11px">≡</span><span class="check on">✓</span>' +
          '<div style="flex:1"><div class="small" style="text-decoration:line-through">把上周的复盘写完</div></div></div>' +
        '<div class="tiny muted" style="margin-top:8px">拖动左侧 ≡ 调整顺序，顺序决定今日补位优先级</div></div>' +
      '<div class="wcard" style="padding:14px;border-color:var(--primary);box-shadow:0 8px 24px rgba(47,110,95,.08)">' +
        '<div class="between" style="margin-bottom:12px"><b style="font-size:13px">今日聚焦</b>' +
          '<span class="tiny muted">12 月 14 日 · 1 / 3</span></div>' +
        '<div style="border:1px solid var(--line2);background:#f7f6f2;border-radius:9px;padding:11px;opacity:.55;margin-bottom:9px">' +
          '<div style="display:flex;gap:8px;align-items:center"><span class="check on">✓</span>' +
          '<span class="small" style="text-decoration:line-through">把上周的复盘写完</span></div></div>' +
        '<div style="border:1px solid var(--primary);border-radius:9px;padding:11px;margin-bottom:9px">' +
          '<div class="between" style="margin-bottom:6px"><span class="tag pri">正在做 · 01</span></div>' +
          '<div class="small" style="font-weight:600">与设计师对齐项目时序图</div>' +
          '<div class="tiny muted" style="margin-top:4px">工作 · 今天 18:00 前</div>' +
          '<div class="row" style="gap:6px;margin-top:9px"><span class="btn sm" style="flex:1">延到明天</span>' +
          '<span class="btn sm pri" style="flex:1">完成</span></div></div>' +
        '<div style="border:1px solid var(--line2);border-radius:9px;padding:11px;margin-bottom:9px">' +
          '<div class="between" style="margin-bottom:6px"><span class="tag sand">待开始 · 02</span></div>' +
          '<div class="small" style="font-weight:600">跑步 25 分钟</div>' +
          '<div class="tiny muted" style="margin-top:4px">健康 · 来自运动计划</div></div>' +
        '<div style="border:1px dashed var(--line);border-radius:9px;padding:14px;text-align:center" class="tiny muted">' +
          '第 3 格 · 完成一条后自动补入</div>' +
        '<div class="tiny muted" style="margin-top:10px">已完成 1 件 · 撤销（5 秒内有效）</div></div>' +
      '<div class="wcard" style="padding:14px">' +
        '<div class="between" style="margin-bottom:10px"><b style="font-size:13px">待办详情</b>' +
          '<span class="tiny muted">···</span></div>' +
        '<div style="font-size:15px;font-weight:600;line-height:1.5;margin-bottom:4px">与设计师对齐项目时序图</div>' +
        '<div class="tiny muted" style="margin-bottom:12px">创建于 12/12 · 第 3 次推迟</div>' +
        '<div class="kv"><span class="k">状态</span><span><span class="tag pri">进行中</span></span></div>' +
        '<div class="kv"><span class="k">优先级</span><span>中</span></div>' +
        '<div class="kv"><span class="k">截止</span><span>今天 18:00</span></div>' +
        '<div class="kv"><span class="k">关联项目</span><span style="color:var(--primary)">清砾 v1 ›</span></div>' +
        '<div class="kv"><span class="k">备注</span><span class="tiny" style="text-align:right;max-width:150px">确认月份网格取整规则</span></div>' +
        '<div class="btn pri block sm" style="margin-top:12px">标记完成</div>' +
        '<div class="row" style="gap:6px;margin-top:6px"><span class="btn sm" style="flex:1">延到明天</span>' +
        '<span class="btn sm" style="flex:1">归档</span></div></div>' +
    '</div>' +
    '<div class="tiny muted" style="margin-top:14px">三栏对应移动端「池 → 今日 → 详情」，Web 端把三个页面并排，减少来回跳转。</div>'),
  note: {
    goal: 'Web 端的价值是「整理」：一边看清全部待办，一边安排今天，一边改细节。三栏布局替代移动端的三次跳转。',
    items: ['左栏：待办池（快速添加、筛选、拖拽排序）', '中栏：今日聚焦 3 槽位与补位状态', '右栏：选中条目详情（可编辑）'],
    acts: ['点击左栏条目 → 右栏显示详情（不跳页）', '左栏拖拽排序 → 中栏补位顺序同步变化', '中栏「完成」→ 左栏下一条自动补入第 3 格', '中栏槽位可直接拖入左栏条目替换'],
    states: ['未选中条目 → 右栏显示「选择左侧任一待办查看详情」', '左栏为空 → 空态与新增引导', '窗口变窄 → 右栏折叠为抽屉'],
    ac: ['三栏数据实时一致', '拖拽排序结果与移动端一致', '不刷新页面即可完成增删改'],
    flow: 'F-02 添加待办入池 ｜ F-03 完成并自动补位'
  }
},
{
  id: 'W-03', name: '项目时序（Web）', mod: 'Web 端', priority: 'P0', platforms: ['w'],
  body: wshell('project',
    '<div class="between" style="margin-bottom:14px"><div><h1>项目时序</h1>' +
      '<div class="tiny muted" style="margin-top:3px">2026 年 · 6 个项目 · 进行中 3 · 已完成 2</div></div>' +
      '<div class="row" style="gap:8px"><span class="btn sm">‹ 2025</span><span class="btn sm">2026</span>' +
      '<span class="btn sm">2027 ›</span><span class="btn sm pri">＋ 新建项目</span></div></div>' +
    '<div class="row" style="gap:6px;margin-bottom:12px"><span class="chip on">全部</span><span class="chip">工作</span>' +
      '<span class="chip">学习</span><span class="chip">健康</span><span class="chip">家庭</span>' +
      '<span class="chip">财务</span><span class="chip">兴趣</span>' +
      '<span class="tiny muted" style="margin-left:auto">色条按自然月取整 · 红线为今日</span></div>' +
    '<div class="gantt" style="padding:14px 16px 12px">' +
      '<div class="g-months" style="grid-template-columns:180px repeat(12,1fr);font-size:10.5px;margin-bottom:8px">' +
        '<span style="text-align:left">项目</span>' +
        ['1月','2月','3月','4月','5月','6月','7月','8月','9月','10月','11月','12月']
          .map(function (m) { return '<span>' + m + '</span>'; }).join('') + '</div>' +
      (function () {
        var rows = [
          ['清砾 v1 设计', '工作', 16.6, 75, '', '设计与验证'],
          ['年度减脂计划', '健康', 0, 58, 'done', '已完成'],
          ['读 24 本书', '学习', 0, 100, '', '持续中 79%'],
          ['家庭旅行', '家庭', 41.6, 25, 'sand', '2 次'],
          ['换工作准备', '工作', 33.3, 33.3, 'pause', '暂停'],
          ['写作 12 篇', '兴趣', 75, 25, '', 'Q4']
        ];
        return rows.map(function (r) {
          return '<div class="g-row" style="grid-template-columns:180px 1fr;height:40px">' +
            '<div class="row" style="gap:6px"><span class="dot' + (r[4] === 'sand' ? ' sand' : r[4] === 'pause' ? ' gray' : '') + '"></span>' +
            '<span class="nm" style="font-size:12px">' + r[0] + '</span><span class="tag" style="transform:scale(.92)">' + r[1] + '</span></div>' +
            '<div class="g-track" style="height:40px">' +
            '<div class="g-bar ' + r[4] + '" style="left:' + r[2] + '%;width:' + r[3] + '%;top:12px;height:18px">' + r[5] + '</div>' +
            '<div class="g-now" style="left:95%"></div></div></div>';
        }).join('');
      })() + '</div>' +
    '<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-top:16px">' +
      '<div class="wcard"><div class="tiny muted">进行中</div><div style="font-size:22px;font-weight:600;margin-top:3px">3</div></div>' +
      '<div class="wcard"><div class="tiny muted">已完成</div><div style="font-size:22px;font-weight:600;margin-top:3px">2</div></div>' +
      '<div class="wcard"><div class="tiny muted">年度覆盖率</div><div style="font-size:22px;font-weight:600;margin-top:3px">68%</div></div>' +
      '<div class="wcard"><div class="tiny muted">本月到期里程碑</div><div style="font-size:22px;font-weight:600;margin-top:3px">2</div></div></div>' +
    '<div class="wcard" style="margin-top:16px"><b style="font-size:13px">本月临近里程碑</b>' +
      '<div class="row" style="gap:8px;margin-top:10px"><span class="dot sand"></span>' +
      '<span class="small" style="flex:1">清砾 v1 · 首轮评审</span><span class="tiny muted">12/18 · 4 天后</span></div>' +
      '<div class="row" style="gap:8px;margin-top:8px"><span class="dot sand"></span>' +
      '<span class="small" style="flex:1">家庭旅行 · 订机票</span><span class="tiny muted">12/22 · 8 天后</span></div></div>'),
  note: {
    goal: 'Web 端最适合看时序：一屏放下 12 个月 × 6 个项目的全貌，这是移动端做不到的「宏观感」，也是本栏目的价值最大化的地方。',
    items: ['年份切换', '维度筛选', '12 个月网格 + 项目行 + 今日竖线 + 图例', '四项统计（进行中/已完成/覆盖率/本月到期）', '本月临近里程碑'],
    acts: ['点击色条 → 右侧抽屉显示项目详情（Web 用抽屉替代跳页）', '点击月份表头 → 切到月度视图', '悬停色条 → tooltip 显示精确起止日期', '筛选维度 → 实时重绘'],
    states: ['项目数 > 15 → 列表区域独立滚动，月份表头吸顶', '跨年项目 → 两端加箭头指示延续', '无项目 → 空态引导'],
    ac: ['12 个月完整可见不需横向滚动', '色条位置与项目起止月份一致', '筛选后统计数字同步变化'],
    flow: 'F-04 创建项目并拆里程碑 ｜ F-14 月度回看'
  }
},
{
  id: 'W-04', name: '家底（Web）', mod: 'Web 端', priority: 'P1', platforms: ['w'],
  body: wshell('assets',
    '<div class="between" style="margin-bottom:16px"><div><h1>家底</h1>' +
      '<div class="tiny muted" style="margin-top:3px">资产 86 件 · 账户 4 个 · 总资产 ¥128,650</div></div>' +
      '<div class="row" style="gap:8px"><span class="btn sm">导出 CSV</span>' +
      '<span class="btn sm pri">＋ 新增资产</span></div></div>' +
    '<div style="display:grid;grid-template-columns:1.6fr 1fr;gap:16px">' +
      '<div class="wcard" style="padding:0;overflow:hidden">' +
        '<div class="between" style="padding:14px 16px;border-bottom:1px solid var(--line2)">' +
          '<b style="font-size:13px">资产清单</b><div class="row" style="gap:6px">' +
          '<span class="chip on">全部 86</span><span class="chip">数码 12</span><span class="chip">家居 24</span>' +
          '<span class="chip">藏书 38</span></div></div>' +
        '<table style="width:100%;border-collapse:collapse;font-size:12.5px">' +
          '<thead><tr style="color:var(--muted);font-size:11px;text-align:left">' +
          '<th style="padding:10px 16px;font-weight:500">名称</th><th style="padding:10px 8px;font-weight:500">分类</th>' +
          '<th style="padding:10px 8px;font-weight:500">位置</th><th style="padding:10px 8px;font-weight:500">状态</th>' +
          '<th style="padding:10px 16px;font-weight:500;text-align:right">估值</th></tr></thead><tbody>' +
          [['富士 X-T5 相机','数码','书房 · 抽屉 2','借出','¥9,800'],
           ['MacBook Pro 14','数码','随身','在用','¥12,400'],
           ['Sony WH-1000XM5','数码','办公室','借出 42 天','¥1,600'],
           ['藏书（一批 38 本）','藏书','客厅书柜','在用','¥3,200'],
           ['人体工学椅','家居','老家','闲置 8 个月','¥1,200']].map(function (r) {
            return '<tr style="border-top:1px solid var(--line2)">' +
              '<td style="padding:11px 16px">' + r[0] + '</td>' +
              '<td style="padding:11px 8px"><span class="tag">' + r[1] + '</span></td>' +
              '<td style="padding:11px 8px;color:var(--muted)">' + r[2] + '</td>' +
              '<td style="padding:11px 8px;color:' + (r[3].indexOf('借出') === 0 ? 'var(--sand)' : 'var(--ink2)') + '">' + r[3] + '</td>' +
              '<td style="padding:11px 16px;text-align:right" class="money">' + r[4] + '</td></tr>';
          }).join('') + '</tbody></table>' +
        '<div class="tiny muted" style="padding:10px 16px;border-top:1px solid var(--line2)">' +
          '3 件未估值不计入合计 · 已处置资产保留记录</div></div>' +
      '<div>' +
        '<div class="wcard" style="margin-bottom:14px"><div class="between"><div class="tiny muted">总资产（含资金）</div>' +
          '<span class="tiny" style="color:var(--primary)">隐藏金额</span></div>' +
          '<div class="money" style="font-size:24px;margin-top:6px">¥ 128,650</div>' +
          '<div class="tiny" style="color:#8a6a2c;margin-top:3px">较上月 +2.1% · 待还 ¥1,320</div></div>' +
        '<div class="wcard" style="padding:0;overflow:hidden"><div style="padding:13px 16px;border-bottom:1px solid var(--line2)">' +
          '<b style="font-size:13px">资金账户</b></div>' +
          [['招商银行 · 储蓄卡','¥86,400',78],['支付宝','¥24,300',22],['微信零钱','¥9,650',9],['现金','¥8,300',8]]
            .map(function (r) {
              return '<div style="padding:11px 16px;border-bottom:1px solid var(--line2)">' +
                '<div class="between"><span class="small">' + r[0] + '</span><span class="money small">' + r[1] + '</span></div>' +
                '<div class="bar thin" style="margin-top:6px"><i style="width:' + r[2] + '%"></i></div></div>';
            }).join('') +
          '<div style="padding:11px 16px" class="between"><span class="small">中信信用卡 · 待还</span>' +
          '<span class="money small" style="color:var(--danger)">−¥1,320</span></div></div>' +
        '<div class="wcard" style="margin-top:14px"><b style="font-size:13px">本月支出结构</b>' +
          [['餐饮','¥1,180',72],['交通','¥640',39],['居家','¥520',32]].map(function (r) {
            return '<div class="between" style="margin-top:10px"><span class="tiny">' + r[0] + '</span>' +
              '<span class="tiny money">' + r[1] + '</span></div>' +
              '<div class="bar sand thin" style="margin-top:5px"><i style="width:' + r[2] + '%"></i></div>';
          }).join('') + '</div></div></div>'),
  note: {
    goal: 'Web 端把「物品」与「资金」放在同一屏做对照：左边是有什么，右边是多少钱。表格形态适合大规模盘点与导出。',
    items: ['资产表格（名称/分类/位置/状态/估值）', '分类筛选 chips', '总资产卡与账户余额占比', '本月支出结构', '导出 CSV'],
    acts: ['点击表格行 → 右侧详情抽屉（编辑/估值变动/借出）', '点击「导出 CSV」→ 选择范围后下载', '「隐藏金额」→ 全页金额脱敏', '新增资产 → 弹窗表单（同 ZC-03 字段）'],
    states: ['资产 > 200 条 → 表格分页（每页 50）', '未估值 → 表格显示「未估值」并置灰', '无数据 → 空态 + 新增引导'],
    ac: ['表格合计与资产清单总估值一致', '导出 CSV 字段完整且金额不带千分位', '隐藏金额后图表数字同步脱敏'],
    flow: 'F-06 新增资产并记录位置 ｜ F-07 记一笔与余额更新'
  }
},
{
  id: 'W-05', name: '方法库（Web）', mod: 'Web 端', priority: 'P2', platforms: ['w'],
  body: wshell('choice',
    '<div class="between" style="margin-bottom:16px"><div><h1>选择 · 时间</h1>' +
      '<div class="tiny muted" style="margin-top:3px">决策方法 12 篇 · 时间方法 10 篇 · 每季度更新</div></div>' +
      '<div class="row" style="gap:8px"><span class="btn sm">＋ 决策向导</span><span class="btn sm">收藏</span></div></div>' +
    '<div style="display:grid;grid-template-columns:1.5fr 1fr;gap:16px">' +
      '<div>' +
        '<div class="row" style="gap:6px;margin-bottom:12px"><span class="chip on">全部</span><span class="chip">决策方法</span>' +
          '<span class="chip">时间方法</span><span class="chip">职业</span><span class="chip">消费</span>' +
          '<span class="chip">专注</span><span class="chip">优先级</span></div>' +
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">' +
          [['10 / 10 / 10 法则','决策','3 分钟','问自己：10 分钟后、10 个月后、10 年后怎么看这个决定。'],
           ['决策矩阵','决策','8 分钟','把选项与在意因素加权打分，让感觉变成可比较的数字。'],
           ['四象限法则','时间','2 分钟','按重要 / 紧急两轴分类，先做重要不紧急。'],
           ['番茄工作法','时间','3 分钟','25 分钟专注 + 5 分钟休息，用短周期对抗启动困难。'],
           ['事前验尸','决策','10 分钟','假设一年后彻底失败，倒推最可能的失败原因。'],
           ['时间块','时间','4 分钟','把一天切成块，每块只放一类事，减少切换成本。']]
            .map(function (c, i) {
              return '<div class="wcard" style="padding:14px;' + (i === 0 ? 'border-color:var(--primary)' : '') + '">' +
                '<div class="between"><span class="tag ' + (c[1] === '决策' ? 'pri' : 'sand') + '">' + c[1] + '</span>' +
                '<span class="tiny muted">' + c[2] + '</span></div>' +
                '<div style="font-size:14px;font-weight:600;margin-top:9px">' + c[0] + '</div>' +
                '<div class="tiny muted" style="margin-top:6px;line-height:1.7">' + c[3] + '</div>' +
                '<div class="row" style="gap:6px;margin-top:10px"><span class="tiny" style="color:var(--primary)">查看 ›</span>' +
                (c[1] === '时间' ? '<span class="tag">可套用</span>' : '') + '</div></div>';
            }).join('') + '</div></div>' +
      '<div class="wcard" style="position:sticky;top:0">' +
        '<div class="row" style="gap:6px"><span class="tag pri">决策</span><span class="tag">3 分钟读完</span></div>' +
        '<div style="font-size:17px;font-weight:600;margin-top:10px">10 / 10 / 10 法则</div>' +
        '<div class="tiny muted" style="margin-top:6px">来源：行为决策常用工具 · 更新于 2026.11</div>' +
        '<div class="divider"></div>' +
        '<div class="tiny" style="line-height:1.9">当决定让你反复纠结，多数时候是短期情绪盖住了长期影响。这个法则把三个时间尺度并排放在你面前。</div>' +
        '<div class="sec-t" style="margin-top:14px"><span>三步</span></div>' +
        [['1','写下决定，一句话说清'],['2','分别回答 10 分钟 / 10 个月 / 10 年后怎么看'],['3','若三层方向一致，就按它做']]
          .map(function (s) {
            return '<div class="row" style="gap:8px;margin-bottom:8px;align-items:flex-start">' +
              '<div style="width:20px;height:20px;border-radius:50%;background:var(--primary-soft);color:var(--primary);' +
              'font-size:10px;display:grid;place-items:center;flex:0 0 20px">' + s[0] + '</div>' +
              '<div class="tiny" style="line-height:1.7">' + s[1] + '</div></div>';
          }).join('') +
        '<div class="btn pri block sm" style="margin-top:12px">用这个方法做一次决策</div>' +
        '<div class="tiny muted" style="margin-top:10px;line-height:1.7">Web 端阅读体验优先：左侧栅格浏览，右侧固定详情，不打断浏览。</div></div></div>'),
  note: {
    goal: '内容型栏目在 Web 端走「浏览 + 预览」模式：左侧栅格快速扫，右侧固定详情不用跳页。这是与移动端「列表 → 详情」最大的差异。',
    items: ['分类筛选 chips', '方法卡栅格（类型、时长、一句话、是否可套用）', '右侧详情：来源、摘要、三步、行动按钮', '决策向导入口'],
    acts: ['点击卡片 → 右侧替换为该文详情（不跳页）', '「用这个方法做一次决策」→ 弹出结构化模板弹窗', '「＋ 决策向导」→ 三步向导弹窗', '时间方法卡片 → 显示「套用到计划」按钮'],
    states: ['未选中 → 右侧显示默认推荐（最近更新）', '内容下线 → 卡片置灰并标「内容更新中」', '窄屏 → 右侧详情折叠为底部抽屉'],
    ac: ['决策与时间两类内容不混排（标签清晰）', '时间方法卡展示「可套用」', '切换卡片时右侧无整页刷新'],
    flow: 'F-10 决策向导 ｜ F-11 套用时间方法模板'
  }
}
]);
