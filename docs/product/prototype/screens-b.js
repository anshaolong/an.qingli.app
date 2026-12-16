/* M1 金句 + M9 计划 + D5 我的 */
window.reg([
{
  id: 'JQ-01', name: '金句库', mod: 'M1 金句', priority: 'P0', platforms: ['m'], tab: 'me',
  nav: { title: '金句', back: true, right: '展示策略' },
  body:
    '<div class="card flat" style="display:flex;gap:14px;align-items:center">' +
      '<div><div class="tiny muted">已启用</div><div class="money" style="font-size:20px">6 <span class="tiny muted">句</span></div></div>' +
      '<div style="width:1px;height:28px;background:var(--line)"></div>' +
      '<div><div class="tiny muted">全部</div><div class="money" style="font-size:20px">24 <span class="tiny muted">句</span></div></div>' +
      '<div class="tiny muted" style="margin-left:auto;text-align:right">开屏：开启<br>首页：3 条轮播</div></div>' +
    '<div class="segbar"><span class="on">全部 24</span><span>已启用 6</span><span>收藏 3</span></div>' +
    '<div class="card">' +
      '<div class="qi" style="font-size:20px">“</div>' +
      '<div class="quote" style="font-size:15px;margin-top:-8px">让人疲惫的不是遥远的路途，而是鞋子里的沙砾。</div>' +
      '<div class="between" style="margin-top:10px">' +
        '<div class="row"><span class="tag sand">自省</span><span class="tag">内置</span></div>' +
        '<div class="row"><span class="tiny muted">已启用</span><span class="sw on"></span></div></div></div>' +
    '<div class="card">' +
      '<div class="qi" style="font-size:20px">“</div>' +
      '<div class="quote" style="font-size:15px;margin-top:-8px">先把鞋里的沙倒干净，再谈远方。</div>' +
      '<div class="between" style="margin-top:10px">' +
        '<div class="row"><span class="tag sand">鼓励</span><span class="tag">自建</span></div>' +
        '<div class="row"><span class="tiny muted">已启用</span><span class="sw on"></span></div></div></div>' +
    '<div class="card" style="opacity:.72">' +
      '<div class="qi" style="font-size:20px">“</div>' +
      '<div class="quote" style="font-size:15px;margin-top:-8px">慢一点没关系，别停。</div>' +
      '<div class="between" style="margin-top:10px">' +
        '<div class="row"><span class="tag">鼓励</span><span class="tag">自建</span><span class="tag pri">收藏</span></div>' +
        '<div class="row"><span class="tiny muted">未启用</span><span class="sw"></span></div></div></div>' +
    '<div class="tiny muted" style="text-align:center;padding:8px">启用中的句子构成展示池，会出现在开屏与首页</div>' +
    '<div class="fab">＋</div>',
  note: {
    goal: '让用户管理自己的「句子库」：挑选、启停、归类。它是开屏与首页内容供给的唯一来源。',
    items: ['已启用 / 全部数量', '开屏与首页的当前策略摘要', '分段筛选：全部 / 已启用 / 收藏', '每句：正文、标签、来源（内置/自建）、启用开关'],
    acts: ['切换分段筛选列表', '点击开关立即启停（无需确认，可撤销）', '点击卡片进入 JQ-02 编辑', '右上「展示策略」进入 JQ-03', '右下 ＋ 新建'],
    states: ['全部未启用 → 顶部提示「至少启用 1 句，开屏才有内容」+ 一键启用推荐', '金句为空 → 空态「写一句只对你说的话」', '超过 50 句 → 增加搜索框'],
    ac: ['开关状态变更后，开屏展示池立即生效', '筛选「已启用」只显示开关为开的条目', '内置金句不可删除，仅可停用'],
    flow: 'F-12 金句维护与展示策略'
  }
},
{
  id: 'JQ-02', name: '新建 / 编辑金句', mod: 'M1 金句', priority: 'P0', platforms: ['m'],
  nav: { title: '新建金句', back: true, right: '保存' },
  body:
    '<div class="fld"><label>金句内容</label>' +
      '<div class="input" style="min-height:92px;line-height:1.7">先把鞋里的沙倒干净，再谈远方。</div>' +
      '<div class="tiny muted" style="text-align:right;margin-top:5px">13 / 140</div></div>' +
    '<div class="fld"><label>出处（选填）</label><div class="input ph">例如：自写 / 某本书 / 某个人</div></div>' +
    '<div class="fld"><label>标签</label><div class="chips" style="flex-wrap:wrap;overflow:visible">' +
      '<span class="chip on">鼓励</span><span class="chip">自省</span><span class="chip">坚持</span>' +
      '<span class="chip">平静</span><span class="chip">＋ 新建</span></div></div>' +
    '<div class="fld"><label>展示位置</label>' +
      '<div class="card" style="padding:4px 14px">' +
        '<div class="list-row"><div style="flex:1"><div class="small">开屏金句</div>' +
          '<div class="tiny muted">冷启动时全屏展示</div></div><span class="sw on"></span></div>' +
        '<div class="list-row"><div style="flex:1"><div class="small">首页金句卡</div>' +
          '<div class="tiny muted">今日页顶部，可滑动切换</div></div><span class="sw on"></span></div>' +
        '<div class="list-row"><div style="flex:1"><div class="small">桌面小组件</div>' +
          '<div class="tiny muted">App 端支持，需系统授权</div></div><span class="sw"></span></div>' +
      '</div></div>' +
    '<div class="sec-t"><span>预览（首页样式）</span></div>' +
    '<div class="card" style="background:linear-gradient(135deg,#faf6ec,#f3ead8);border-color:#eee2c9">' +
      '<div class="qi" style="font-size:20px">“</div>' +
      '<div class="quote" style="font-size:15px;margin-top:-8px;color:#2f2c25">先把鞋里的沙倒干净，再谈远方。</div>' +
      '<div class="tiny" style="color:#a2906c;margin-top:9px">— 自写 · 鼓励</div></div>' +
    '<button class="btn pri block" style="margin-top:6px">保存并启用</button>',
  note: {
    goal: '一句话入口，三步完成：写内容、打标签、选展示位置。实时预览降低「写出来不好看」的顾虑。',
    items: ['正文（≤140 字，实时字数）', '出处（选填）', '标签（多选，可新建）', '展示位置（开屏/首页/桌面组件）', '首页样式实时预览'],
    acts: ['输入时实时预览与字数统计', '选择标签 → 生成展示池筛选维度', '保存 → 返回 JQ-01 并置顶新条目', '从 JQ-01 点击条目进入时为编辑态，导航标题变为「编辑金句」'],
    states: ['正文为空 → 保存置灰', '超过 140 字 → 输入截断并提示', '未选任何展示位置 → 保存时提示「至少选择一处展示」', '编辑内置金句 → 允许改文字但保留「内置」标签（P2 可限制）'],
    ac: ['保存后立即出现在 JQ-01 且状态为已启用', '预览样式与首页实际展示一致', '字数超限无法保存'],
    flow: 'F-12 金句维护与展示策略'
  }
},
{
  id: 'JQ-03', name: '展示策略', mod: 'M1 金句', priority: 'P0', platforms: ['m'],
  nav: { title: '展示策略', back: true, right: '保存' },
  body:
    '<div class="card" style="padding:4px 14px">' +
      '<div class="list-row"><div style="flex:1"><div class="small" style="font-weight:600">开屏展示</div>' +
        '<div class="tiny muted">冷启动时全屏显示一句</div></div><span class="sw on"></span></div>' +
      '<div class="list-row"><div style="flex:1"><div class="small">首页金句卡</div>' +
        '<div class="tiny muted">今日页顶部</div></div><span class="sw on"></span></div>' +
      '<div class="list-row"><div style="flex:1"><div class="small">提醒通知附带金句</div>' +
        '<div class="tiny muted">待办与打卡提醒时带一句</div></div><span class="sw"></span></div>' +
    '</div>' +
    '<div class="sec-t"><span>开屏展示方式</span></div>' +
    '<div class="segbar"><span class="on">多条轮播</span><span>单条固定</span><span>每次随机</span></div>' +
    '<div class="card">' +
      '<div class="between"><span class="small">轮播间隔</span><span class="small money" style="color:var(--primary)">4 秒</span></div>' +
      '<div style="height:22px;display:flex;align-items:center;margin-top:6px">' +
        '<div style="flex:1;height:4px;border-radius:9px;background:#eceee9;position:relative">' +
          '<i style="position:absolute;left:0;top:0;height:4px;width:50%;background:var(--primary);border-radius:9px;display:block"></i>' +
          '<i style="position:absolute;left:50%;top:-5px;width:14px;height:14px;background:#fff;border:2px solid var(--primary);' +
          'border-radius:50%;transform:translateX(-50%);display:block"></i></div></div>' +
      '<div class="between tiny muted" style="margin-top:4px"><span>2 秒</span><span>10 秒</span></div></div>' +
    '<div class="sec-t"><span>首页展示条数</span></div>' +
    '<div class="segbar"><span>1 条</span><span>2 条</span><span class="on">3 条</span></div>' +
    '<div class="sec-t"><span>节奏</span></div>' +
    '<div class="card" style="padding:4px 14px">' +
      '<div class="list-row"><div style="flex:1"><div class="small">同一句 7 天内不重复</div>' +
        '<div class="tiny muted">避免「每天都一样」</div></div><span class="sw on"></span></div>' +
      '<div class="list-row"><div style="flex:1"><div class="small">免打扰时段</div>' +
        '<div class="tiny muted">该时段不推送通知（开屏不受影响）</div></div>' +
        '<span class="small" style="color:var(--primary)">23:00 - 07:00</span></div>' +
    '</div>' +
    '<div class="card flat"><div class="row" style="gap:6px"><span class="dot"></span>' +
      '<span class="small">当前生效：开屏轮播 6 句 · 首页 3 条 · 4 秒一换</span></div></div>',
  note: {
    goal: '把「金句怎么出现」变成用户可调的四个旋钮：在哪出现、怎么出现、出现几条、多久换一次。默认值已足够好用，高级项不干扰普通用户。',
    items: ['开屏 / 首页 / 通知 三个展示位开关', '开屏展示方式（轮播 / 固定 / 随机）', '轮播间隔滑杆（2-10 秒）', '首页展示条数（1-3）', '去重周期开关', '免打扰时段'],
    acts: ['修改任一项即时预览文案（底部「当前生效」摘要）', '关闭开屏后仍保留首页展示，不强制全关', '滑动间隔条实时显示数值'],
    states: ['三个展示位全部关闭 → 保存时提示「金句将不会出现」并二次确认', '启用句子少于首页展示条数 → 自动按实际数量展示', '免打扰时段跨越 0 点 → 支持 23:00-07:00 这种区间'],
    ac: ['改为「单条固定」后开屏每次都同一句', '首页选 1 条后首页只显示一条', '关闭开屏开关后冷启动无开屏'],
    flow: 'F-12 金句维护与展示策略'
  }
},
{
  id: 'JH-01', name: '待办池', mod: 'M9 计划', priority: 'P0', platforms: ['m'], tab: 'plan',
  nav: { title: '待办池', right: '筛选' },
  body:
    '<div class="between" style="margin:2px 2px 10px">' +
      '<span class="small muted">池中 <b style="color:var(--ink)">18</b> 件 · 今日完成 2</span>' +
      '<span class="tiny" style="color:var(--primary)">今日聚焦 ›</span></div>' +
    '<div class="card" style="display:flex;align-items:center;gap:10px;padding:11px 14px;border-style:dashed">' +
      '<span style="color:#b3b6af;font-size:18px;line-height:1">＋</span>' +
      '<span class="small" style="color:#a8aba4">添加一件事，回车即入池…</span></div>' +
    '<div class="segbar"><span class="on">全部 18</span><span>今天 4</span><span>本周 7</span><span>已归档</span></div>' +
    '<div class="card" style="padding:2px 14px">' +
      '<div class="list-row"><span style="color:#c8cbc4;font-size:12px">≡</span><span class="check"></span>' +
        '<div style="flex:1"><div class="small">与设计师对齐项目时序图</div>' +
        '<div class="tiny muted" style="margin-top:3px"><span class="tag pri">工作</span> <span class="tag red">今天 18:00</span></div></div>' +
        '<span class="dot" style="background:#c05b4d"></span></div>' +
      '<div class="list-row"><span style="color:#c8cbc4;font-size:12px">≡</span><span class="check"></span>' +
        '<div style="flex:1"><div class="small">跑步 25 分钟</div>' +
        '<div class="tiny muted" style="margin-top:3px"><span class="tag sand">健康</span> 今天</div></div>' +
        '<span class="dot sand"></span></div>' +
      '<div class="list-row"><span style="color:#c8cbc4;font-size:12px">≡</span><span class="check"></span>' +
        '<div style="flex:1"><div class="small">读完《深度工作》第 3 章</div>' +
        '<div class="tiny muted" style="margin-top:3px"><span class="tag">学习</span> 关联：深度阅读计划</div></div>' +
        '<span class="dot gray"></span></div>' +
      '<div class="list-row"><span style="color:#c8cbc4;font-size:12px">≡</span><span class="check"></span>' +
        '<div style="flex:1"><div class="small">把相机挂闲鱼（闲置 8 个月）</div>' +
        '<div class="tiny muted" style="margin-top:3px"><span class="tag">生活</span> 来自资产「标记闲置」</div></div>' +
        '<span class="dot gray"></span></div>' +
      '<div class="list-row" style="opacity:.6"><span style="color:#c8cbc4;font-size:12px">≡</span><span class="check on">✓</span>' +
        '<div style="flex:1"><div class="small" style="text-decoration:line-through">把上周的复盘写完</div>' +
        '<div class="tiny muted" style="margin-top:3px">今天 09:12 完成</div></div></div>' +
    '</div>' +
    '<div class="tiny muted" style="text-align:center;padding:10px 0">长按拖动可调整顺序 · 顺序决定补位优先级</div>' +
    '<div class="fab">＋</div>',
  note: {
    goal: '承接一切「想到但先不做」的事。收集必须足够快（首行常驻输入框），整理可以慢。池子不等于今日，池子允许很长。',
    items: ['池中数量 / 今日完成数', '常驻快速添加输入框', '筛选分段（全部 / 今天 / 本周 / 已归档）', '每条：拖拽手柄、勾选、标题、标签、截止日、优先级圆点'],
    acts: ['在输入框回车 → 条目进入池尾（按手动排序）→ 若今日有空槽自动补入并 Toast 提示', '勾选 → 完成（5 秒内可撤销）', '长按拖动调整顺序，顺序即补位优先级', '右滑条目 → 归档；左滑 → 删除（二次确认）', '点击条目进入 JH-04', '以「展开态」从今日聚焦打开时为全屏抽屉，仅提供查看与整理，关闭后统一重算补位'],
    states: ['池为空 → 空态「池子空了，去写下一件想做的事」', '逾期条目 → 淡红时间标签，不弹窗不告警', '逾期 > 7 天 → 条目下方出现「要不要放弃它？」建议归档', '离线新增 → 条目右下角显示「待同步」小点'],
    ac: ['回车添加后 0.3 秒内出现在列表', '拖动后顺序与 JH-02 补位结果一致', '归档条目在「已归档」分段可见且不参与补位'],
    flow: 'F-02 添加待办入池 ｜ F-03 完成并自动补位'
  }
},
{
  id: 'JH-02', name: '今日聚焦（补位）', mod: 'M9 计划', priority: 'P0', platforms: ['m'], tab: 'plan',
  nav: { title: '今日', right: '待办池 ›' },
  body:
      '<div class="between" style="margin:2px 2px 12px">' +
      '<span class="small muted">12 月 14 日 · 已完成 <b style="color:var(--ink)">1</b> / 3</span>' +
      '<span class="tiny" style="color:var(--primary)">切换列表视图</span></div>' +
    '<div class="card" style="padding:14px;opacity:.5;background:#f7f6f2">' +
      '<div class="row"><span class="check on">✓</span>' +
        '<div style="flex:1"><div class="small" style="text-decoration:line-through">把上周的复盘写完</div>' +
        '<div class="tiny muted" style="margin-top:3px">09:12 完成 · 用时 40 分钟</div></div>' +
        '<span class="tiny muted">01</span></div></div>' +
    '<div class="card" style="padding:14px;border-color:var(--primary);box-shadow:0 6px 18px rgba(47,110,95,.1)">' +
      '<div class="between" style="margin-bottom:8px">' +
        '<span class="tag pri">正在做</span><span class="tiny muted">02</span></div>' +
      '<div class="row"><span class="check"></span>' +
        '<div style="flex:1"><div class="small" style="font-weight:600;font-size:14.5px">与设计师对齐项目时序图</div>' +
        '<div class="tiny muted" style="margin-top:4px"><span class="tag pri">工作</span> 今天 18:00 前 · 关联项目「清砾 v1」</div></div></div>' +
      '<div class="row" style="margin-top:12px;gap:8px"><button class="btn sm" style="flex:1">延到明天</button>' +
        '<button class="btn sm pri" style="flex:1">完成</button></div></div>' +
    '<div class="card" style="padding:14px">' +
      '<div class="between" style="margin-bottom:8px"><span class="tag sand">待开始</span><span class="tiny muted">03</span></div>' +
      '<div class="row"><span class="check"></span>' +
        '<div style="flex:1"><div class="small" style="font-weight:600">跑步 25 分钟</div>' +
        '<div class="tiny muted" style="margin-top:4px"><span class="tag sand">健康</span> 来自运动计划「每周三练」</div></div></div></div>' +
    '<div class="tiny muted" style="text-align:center;padding:6px 0">完成 1 条，池中下一条会自动补进第 3 格</div>' +
    '<div class="toast"><span>已完成 1 件「复盘」 · 已补入新任务</span><b>撤销</b></div>',
  note: {
    goal: '把「待办池」收敛成「今天只做三件」。核心体验是**完成一条，下一条自动浮上来**，用连续的推进感替代清单焦虑。这是本产品的规则心脏，开发必须严格实现。',
    items: ['今日完成计数', '3 个固定槽位（01 / 02 / 03，顺序即优先级）', '每槽：状态标签（正在做 / 待开始）、勾选、标题、标签、截止、关联项目', '完成 / 延到明天 快捷操作', '撤销 Toast', '展开入口（查看全部待办，查看态）', '池子入口'],
    acts: ['勾选 S1 → 划线 + 淡出 → S2 上移为 S1、S3 上移为 S2 → 池中第 1 条补入 S3（0.3s 上浮动画）', '点击「完成」等同勾选，点击「延到明天」移到次日且槽位补位', '5 秒内点「撤销」→ 按原槽位恢复，补入项退回池中原位置', '点击「查看全部 N 件」→ 展开待办池抽屉（查看 / 整理态，不改变三槽），关闭后统一重算一次补位', '点击「待办池 ›」跳到 JH-01'],
    states: ['池中不足 3 条 → 余下槽位显示「＋ 从池子里挑一条」占位', '池为空 → 占位卡文案「池子空了，去添加一件事」，点击直达输入框', '三条全部完成 → 庆祝态「今天清空了」+「从池子里挑明天的」', '当天未完成 → 次日 0 点全部回退到待办池（保留排序值），次日重新取 3 条，不做原样顺延', '展开态内勾选完成 → 不立即补位，关闭抽屉后统一重算', '多端并发完成同一条 → 先到为准，另一端提示「已在其他设备完成」'],
    ac: ['池中 5 条时今日显示前 3 条', '完成第 1 条后第 4 条出现在第 3 格', '撤销后顺序与状态完全还原', '池清空时第 3 格出现占位卡而非空卡', '次日 0 点后未完成项回到池中且主页重新取数', '展开抽屉的浏览与排序不改变当前三槽'],
    flow: 'F-03 完成并自动补位 ｜ F-15 跨天重置 ｜ F-16 临时展开 ｜ F-02 添加待办入池'
  }
},
{
  id: 'JH-03', name: '新建待办', mod: 'M9 计划', priority: 'P0', platforms: ['m'],
  nav: { title: '新建待办', back: true, right: '保存' },
  body:
    '<div class="fld"><label>要做什么</label><div class="input">与设计师对齐项目时序图</div>' +
      '<div class="tiny muted" style="text-align:right;margin-top:5px">11 / 60</div></div>' +
    '<div class="fld"><label>优先级</label><div class="segbar" style="margin:0"><span>低</span><span class="on">中</span><span>高</span></div></div>' +
    '<div class="fld"><label>截止日</label><div class="input between"><span>今天 · 12 月 14 日</span>' +
      '<span class="tiny muted">18:00</span></div></div>' +
    '<div class="fld"><label>标签</label><div class="chips" style="flex-wrap:wrap;overflow:visible">' +
      '<span class="chip on">工作</span><span class="chip">学习</span><span class="chip">生活</span>' +
      '<span class="chip">健康</span><span class="chip">＋</span></div></div>' +
    '<div class="fld"><label>关联项目</label><div class="input between"><span class="small">清砾 v1 · 进行中</span>' +
      '<span class="tiny" style="color:var(--primary)">更换</span></div></div>' +
    '<div class="fld"><label>备注</label><div class="input ph" style="min-height:64px">补充上下文，避免明天忘记为什么做这件事</div></div>' +
    '<div class="card" style="padding:4px 14px">' +
      '<div class="list-row"><div style="flex:1"><div class="small">直接放入今日</div>' +
        '<div class="tiny muted">若今日槽位已满则排到池首</div></div><span class="sw on"></span></div></div>' +
    '<button class="btn pri block" style="margin-top:8px">保存</button>',
  note: {
    goal: '给需要补充上下文的任务一个完整入口。日常速记走 JH-01 的常驻输入框，不走这一屏。',
    items: ['标题（≤60 字）', '优先级（低/中/高）', '截止日与时间', '标签', '关联项目', '备注（≤500 字）', '直接放入今日开关'],
    acts: ['保存 → 返回来源页；若来源是 JH-01 则插入池首并高亮', '「直接放入今日」开启且槽位已满 → 提示「今日已满，将排在池首」', '关联项目选择后，JH-04 与 XM-03 双向可见'],
    states: ['标题为空 → 保存置灰 + 抖动提示', '截止日早于今天 → 允许（补录），标「逾期」', '无项目 → 关联项目项隐藏，不显示空选择器'],
    ac: ['保存后条目出现在池中且字段完整', '优先级为高时 JH-01 列表圆点为红', '关联项目后该项目详情「关联待办」出现此条'],
    flow: 'F-02 添加待办入池 ｜ F-05 项目待办联动'
  }
},
{
  id: 'JH-04', name: '待办详情', mod: 'M9 计划', priority: 'P0', platforms: ['m'],
  nav: { title: '待办详情', back: true, right: '···' },
  body:
    '<div class="row" style="align-items:flex-start;gap:12px;margin:8px 0 16px">' +
      '<span class="check" style="margin-top:4px"></span>' +
      '<div style="flex:1"><div style="font-size:18px;font-weight:600;line-height:1.45">与设计师对齐项目时序图</div>' +
      '<div class="tiny muted" style="margin-top:6px">创建于 12 月 12 日 · 第 3 次推迟</div></div></div>' +
    '<div class="card">' +
      '<div class="kv"><span class="k">状态</span><span><span class="tag pri">进行中</span></span></div>' +
      '<div class="kv"><span class="k">优先级</span><span>中</span></div>' +
      '<div class="kv"><span class="k">截止</span><span>今天 18:00</span></div>' +
      '<div class="kv"><span class="k">标签</span><span><span class="tag pri">工作</span></span></div>' +
      '<div class="kv"><span class="k">关联项目</span><span style="color:var(--primary)">清砾 v1 ›</span></div>' +
    '</div>' +
    '<div class="sec-t"><span>备注</span><span class="tiny">编辑</span></div>' +
    '<div class="card flat small muted" style="line-height:1.7">需要确认：年度视图的月份网格是否按自然月取整；跨年项目的截断规则；里程碑是否需要显示具体日期。</div>' +
    '<div class="sec-t"><span>操作</span></div>' +
    '<button class="btn pri block" style="margin-bottom:8px">标记完成</button>' +
    '<div class="grid2"><button class="btn">延到明天</button><button class="btn">归档</button></div>' +
    '<div class="tiny" style="color:var(--danger);text-align:center;margin-top:18px">删除这条待办</div>',
  note: {
    goal: '单条任务的完整视图：改字段、看上下文、做处置。也承担「项目 ↔ 待办」双向跳转的落点。',
    items: ['标题（可原地编辑）', '创建时间、推迟次数', '状态 / 优先级 / 截止 / 标签 / 关联项目', '备注', '操作区（完成 / 延到明天 / 归档 / 删除）'],
    acts: ['点击标题进入编辑态，失焦自动保存', '「关联项目 ›」跳转 XM-03', '完成 → 返回上一页并触发补位', '删除 → 二次确认，若在今日槽位则自动补位'],
    states: ['已完成状态 → 操作区变为「撤销完成」', '关联项目已归档 → 显示「项目已归档」不可跳转', '推迟 ≥ 3 次 → 顶部出现「要不要拆小一点？」建议'],
    ac: ['修改优先级后 JH-01 列表同步', '完成详情页任务后今日槽位自动补位', '删除后待办池计数减少 1'],
    flow: 'F-03 完成并自动补位 ｜ F-05 项目待办联动'
  }
},
{
  id: 'S-01', name: '我的', mod: 'D5 我的', priority: 'P0', platforms: ['m'], tab: 'me',
  nav: { title: '我的' },
  body:
    '<div class="row" style="gap:14px;padding:6px 2px 16px">' +
      '<div class="avatar">砾</div>' +
      '<div style="flex:1"><div style="font-size:16px;font-weight:600">林 清</div>' +
        '<div class="tiny muted" style="margin-top:3px">连续使用 12 天 · 已完成 46 件事</div></div>' +
      '<span class="tiny" style="color:var(--primary)">设置</span></div>' +
    '<div class="grid3" style="margin-bottom:18px">' +
      '<div class="card" style="margin:0;padding:11px;text-align:center"><div class="money" style="font-size:18px">18</div>' +
        '<div class="tiny muted">池中待办</div></div>' +
      '<div class="card" style="margin:0;padding:11px;text-align:center"><div class="money" style="font-size:18px">3</div>' +
        '<div class="tiny muted">进行中项目</div></div>' +
      '<div class="card" style="margin:0;padding:11px;text-align:center"><div class="money" style="font-size:18px">3</div>' +
        '<div class="tiny muted">本周完成</div></div></div>' +
    '<div class="sec-t"><span>成长</span><span class="tiny">认知 · 方法 · 身心</span></div>' +
    '<div class="card" style="padding:2px 14px">' +
      '<div class="list-row"><span class="ico g">禀</span><div style="flex:1"><div class="small">禀赋</div>' +
        '<div class="tiny muted">3 个测评 · <span class="tag">即将上线</span></div></div><span class="tiny muted">›</span></div>' +
      '<div class="list-row"><span class="ico s">择</span><div style="flex:1"><div class="small">选择</div>' +
        '<div class="tiny muted">12 篇方法 · <span class="tag">即将上线</span></div></div><span class="tiny muted">›</span></div>' +
      '<div class="list-row"><span class="ico g">时</span><div style="flex:1"><div class="small">时间</div>' +
        '<div class="tiny muted">10 种方法 · <span class="tag">即将上线</span></div></div><span class="tiny muted">›</span></div>' +
      '<div class="list-row"><span class="ico s">健</span><div style="flex:1"><div class="small">健康</div>' +
        '<div class="tiny muted">每周三练 · <span class="tag">即将上线</span></div></div><span class="tiny muted">›</span></div></div>' +
    '<div class="sec-t"><span>家底</span><span class="tiny">记录 · 会随时间变化</span></div>' +
    '<div class="card" style="padding:2px 14px">' +
      '<div class="list-row"><span class="ico g">资</span><div style="flex:1"><div class="small">资产</div>' +
        '<div class="tiny muted">86 件 · <span class="tag">即将上线</span></div></div><span class="tiny muted">›</span></div>' +
      '<div class="list-row"><span class="ico s">财</span><div style="flex:1"><div class="small">财务</div>' +
        '<div class="tiny muted">4 个账户 · <span class="tag">即将上线</span></div></div><span class="tiny muted">›</span></div></div>' +
    '<div class="sec-t"><span>内容与系统</span></div>' +
    '<div class="card" style="padding:2px 14px">' +
      '<div class="list-row"><span class="ico">句</span><div style="flex:1"><div class="small">金句库</div>' +
        '<div class="tiny muted">24 句 · 已启用 6</div></div><span class="tiny muted">›</span></div>' +
      '<div class="list-row"><span class="ico">锁</span><div style="flex:1"><div class="small">隐私与应用锁</div>' +
        '<div class="tiny muted">金额隐藏、启动密码</div></div><span class="tiny muted">›</span></div>' +
      '<div class="list-row"><span class="ico">同</span><div style="flex:1"><div class="small">已登录设备</div>' +
        '<div class="tiny muted">3 台 · 最近同步 刚刚</div></div><span class="tiny muted">›</span></div>' +
      '<div class="list-row"><span class="ico">出</span><div style="flex:1"><div class="small">导出我的数据</div>' +
        '<div class="tiny muted">CSV / JSON，随时带走</div></div><span class="tiny muted">›</span></div></div>' +
    '<div class="tiny muted" style="text-align:center;padding:14px 0">清砾 v0.1 · 清除沙砾，走得更远</div>',
  note: {
    goal: '「我的」是唯一的内容扩展口：新栏目一律追加到对应分组列表里，不新增底部 Tab。同时承载低频但重要的系统能力（隐私、同步、导出、注销）。',
    items: ['用户信息与使用天数', '三个关键数字（池中待办 / 进行中项目 / 本周完成，仅统计 P0 数据）', '四个分组：成长 / 家底 / 内容与系统 / 设置', '每组条目的副标题摘要（如「24 句 · 已启用 6」）'],
    acts: ['点击任一条目进入对应栏目首页', '「设置」进入完整设置页（本轮未展开，见页面清单说明）', '分组标题右侧显示该组定位说明，降低新用户理解成本'],
    states: ['未登录 → 显示「登录以同步数据」占位', '某栏目未启用（如 P2 未上线）→ 条目置灰并标「即将上线」', '新栏目加入 → 直接在对应分组追加一行'],
    ac: ['9 个栏目均可两步内到达：已上线的直达，未上线的进 G-03', '新增栏目不需要改动底部导航', '未上线条目统一带「即将上线」，且可点击（进 G-03）'],
    flow: 'F-13 多端登录与同步 ｜ E-01~E-10 扩展栏目挂载点'
  }
}
]);
