/* M4 财务 + M5 健康 */
window.reg([
{
  id: 'CW-01', name: '财务总览', mod: 'M4 财务', priority: 'P1', platforms: ['m'], tab: 'home',
  nav: { title: '财务', right: '流水 ›' },
  body:
    '<div class="card" style="background:linear-gradient(135deg,#f7f4ec,#efe9db);border-color:#eae0cc">' +
      '<div class="between"><div class="tiny" style="color:#a2906c">总资产 · 4 个账户</div>' +
        '<span class="tiny" style="color:#a2906c">👁 隐藏</span></div>' +
      '<div class="money" style="font-size:28px;margin:5px 0 3px">¥ 128,650</div>' +
      '<div class="tiny" style="color:#8a6a2c">本月结余 +¥2,760 · 待还 ¥1,320</div></div>' +
    '<div class="grid2" style="margin-bottom:14px">' +
      '<div class="card" style="margin:0"><div class="tiny muted">本月支出</div>' +
        '<div class="money" style="font-size:19px;margin-top:3px">¥ 3,240</div>' +
        '<div class="tiny muted" style="margin-top:2px">较上月 −8%</div></div>' +
      '<div class="card" style="margin:0"><div class="tiny muted">本月收入</div>' +
        '<div class="money" style="font-size:19px;margin-top:3px;color:var(--primary)">¥ 6,000</div>' +
        '<div class="tiny muted" style="margin-top:2px">工资 · 1 笔</div></div></div>' +
    '<div class="sec-t"><span>账户</span><span class="tiny" style="color:var(--primary)">＋ 添加</span></div>' +
    '<div class="card" style="padding:2px 14px">' +
      '<div class="list-row"><span class="ico g">储</span>' +
        '<div style="flex:1"><div class="small">招商银行 · 储蓄卡</div>' +
        '<div class="bar thin" style="margin-top:6px;width:70%"><i style="width:78%"></i></div></div>' +
        '<div class="money small">¥ 86,400</div></div>' +
      '<div class="list-row"><span class="ico">余</span>' +
        '<div style="flex:1"><div class="small">支付宝</div>' +
        '<div class="bar thin" style="margin-top:6px;width:70%"><i style="width:22%"></i></div></div>' +
        '<div class="money small">¥ 24,300</div></div>' +
      '<div class="list-row"><span class="ico s">微</span>' +
        '<div style="flex:1"><div class="small">微信零钱</div>' +
        '<div class="bar thin" style="margin-top:6px;width:70%"><i style="width:9%"></i></div></div>' +
        '<div class="money small">¥ 9,650</div></div>' +
      '<div class="list-row"><span class="ico">现</span>' +
        '<div style="flex:1"><div class="small">现金</div>' +
        '<div class="bar thin" style="margin-top:6px;width:70%"><i style="width:8%"></i></div></div>' +
        '<div class="money small">¥ 8,300</div></div>' +
      '<div class="list-row"><span class="ico" style="background:#fbeeeb;color:var(--danger)">卡</span>' +
        '<div style="flex:1"><div class="small">中信信用卡</div>' +
        '<div class="tiny muted" style="margin-top:3px">账单日 5 日 · 待还</div></div>' +
        '<div class="money small" style="color:var(--danger)">−¥1,320</div></div></div>' +
    '<div class="sec-t"><span>本月支出 Top 3</span><span class="tiny">查看全部</span></div>' +
    '<div class="card">' +
      '<div class="between small"><span>餐饮</span><span class="money">¥ 1,180</span></div>' +
      '<div class="bar sand" style="margin:6px 0 10px"><i style="width:72%"></i></div>' +
      '<div class="between small"><span>交通</span><span class="money">¥ 640</span></div>' +
      '<div class="bar sand" style="margin:6px 0 10px"><i style="width:39%"></i></div>' +
      '<div class="between small"><span>居家</span><span class="money">¥ 520</span></div>' +
      '<div class="bar sand" style="margin:6px 0 0"><i style="width:32%"></i></div></div>' +
    '<div class="fab">＋</div>',
  note: {
    goal: '钱在哪、这个月进出多少、花在哪。信息层级按「总览 → 账户 → 结构」排列，记账入口常驻右下。',
    items: ['总资产 + 账户数 + 待还金额', '本月支出 / 收入（含环比）', '账户列表（图标、名称、类型、余额、占比细条）', '本月支出分类 Top3 与占比', '记账 FAB'],
    acts: ['点击 👁 → 全局隐藏所有金额（含图表数字），再点恢复', '点击账户 → CW-04', '点击「流水 ›」→ CW-02', '点击分类条 → CW-02 且预置该分类筛选', '右下 ＋ → CW-03'],
    states: ['无账户 → 空态「先添加你最常用的一个账户」', '某账户余额为负（非信用卡）→ 显示「透支」淡色标签', '本月无流水 → 支出卡显示 ¥0 与「本月还没有记录」', '隐私模式 → 所有金额显示为 ••••'],
    ac: ['隐藏金额后 CW-02 与 CW-04 同步隐藏', '新增一笔支出后本月支出与账户余额同时变化', '信用卡负数不计入总资产而单列待还'],
    flow: 'F-07 记一笔与余额更新 ｜ F-14 月度回看'
  }
},
{
  id: 'CW-02', name: '流水记录', mod: 'M4 财务', priority: 'P1', platforms: ['m'],
  nav: { title: '流水', back: true, right: '筛选' },
  body:
    '<div class="between" style="margin:2px 2px 12px">' +
      '<div class="row" style="gap:14px"><span class="small muted">‹</span>' +
        '<span class="small" style="font-weight:600">2026 年 12 月</span><span class="small muted">›</span></div>' +
      '<span class="tiny muted">支出 ¥3,240 · 收入 ¥6,000</span></div>' +
    '<div class="segbar"><span class="on">全部</span><span>支出</span><span>收入</span><span>转账</span></div>' +
    '<div class="tiny muted" style="padding:2px 2px 8px">12 月 14 日 · 周日 · 支出 ¥168</div>' +
    '<div class="card" style="padding:2px 14px">' +
      '<div class="list-row"><span class="ico s">🍜</span><div style="flex:1"><div class="small">午餐 · 面馆</div>' +
        '<div class="tiny muted" style="margin-top:3px">微信零钱 · 餐饮</div></div>' +
        '<div class="money small">−¥ 38</div></div>' +
      '<div class="list-row"><span class="ico s">🚕</span><div style="flex:1"><div class="small">打车回家</div>' +
        '<div class="tiny muted" style="margin-top:3px">支付宝 · 交通</div></div>' +
        '<div class="money small">−¥ 42</div></div>' +
      '<div class="list-row"><span class="ico s">☕</span><div style="flex:1"><div class="small">咖啡 · 两杯</div>' +
        '<div class="tiny muted" style="margin-top:3px">支付宝 · 餐饮</div></div>' +
        '<div class="money small">−¥ 66</div></div>' +
      '<div class="list-row"><span class="ico s">🛒</span><div style="flex:1"><div class="small">超市 · 日用品</div>' +
        '<div class="tiny muted" style="margin-top:3px">招商银行 · 居家</div></div>' +
        '<div class="money small">−¥ 22</div></div></div>' +
    '<div class="tiny muted" style="padding:10px 2px 8px">12 月 13 日 · 周六 · 支出 ¥520</div>' +
    '<div class="card" style="padding:2px 14px">' +
      '<div class="list-row"><span class="ico g">🎁</span><div style="flex:1"><div class="small">给妈妈买围巾</div>' +
        '<div class="tiny muted" style="margin-top:3px">招商银行 · 人情</div></div>' +
        '<div class="money small">−¥ 320</div></div>' +
      '<div class="list-row"><span class="ico s">📚</span><div style="flex:1"><div class="small">两本书</div>' +
        '<div class="tiny muted" style="margin-top:3px">支付宝 · 学习</div></div>' +
        '<div class="money small">−¥ 128</div></div>' +
      '<div class="list-row"><span class="ico s">🏃</span><div style="flex:1"><div class="small">跑鞋</div>' +
        '<div class="tiny muted" style="margin-top:3px">微信零钱 · 运动</div></div>' +
        '<div class="money small">−¥ 72</div></div></div>' +
    '<div class="tiny muted" style="padding:10px 2px 8px">12 月 10 日 · 收入</div>' +
    '<div class="card" style="padding:2px 14px">' +
      '<div class="list-row"><span class="ico g">💰</span><div style="flex:1"><div class="small">工资</div>' +
        '<div class="tiny muted" style="margin-top:3px">招商银行 · 收入</div></div>' +
        '<div class="money small" style="color:var(--primary)">+¥ 6,000</div></div></div>' +
    '<div class="card flat" style="text-align:center;padding:10px"><span class="tiny muted">上拉加载更早记录 · 已显示 12 月</span></div>' +
    '<div class="fab">＋</div>',
  note: {
    goal: '流水是财务的事实层。按日分组 + 当日合计，让用户扫一眼就知道「今天花了多少」。筛选与月份切换保证可回溯。',
    items: ['月份切换', '本月支出 / 收入合计', '类型分段（全部 / 支出 / 收入 / 转账）', '日期分组头 + 当日合计', '每笔：分类图标、备注、账户、分类、金额（收正支负）'],
    acts: ['切换月份加载对应流水', '点击任一笔 → 编辑流水（P1 简版：仅查看）', '右上「筛选」→ 账户 / 分类 / 金额区间', '右下 ＋ → CW-03'],
    states: ['无流水 → 空态「今天开始，记第一笔」', '跨月边界 → 分组头日期正确，不串月', '转账条目 → 显示为「转出 / 转入」两条关联记录，且不计入收支合计', '离线新增 → 条目前显示「待同步」点'],
    ac: ['新增一笔后当日合计与本月合计同步', '筛选「餐饮」后只显示餐饮条目', '转账不计入支出合计'],
    flow: 'F-07 记一笔与余额更新'
  }
},
{
  id: 'CW-03', name: '记一笔', mod: 'M4 财务', priority: 'P1', platforms: ['m'],
  nav: { title: '记一笔', back: true },
  body:
    '<div class="segbar" style="margin-top:2px"><span class="on">支出</span><span>收入</span><span>转账</span></div>' +
    '<div style="text-align:center;padding:14px 0 6px">' +
      '<div class="tiny muted">金额</div>' +
      '<div style="font-size:38px;font-weight:600;letter-spacing:.5px;margin-top:2px">¥ 38<span ' +
      'style="display:inline-block;width:2px;height:30px;background:var(--primary);vertical-align:-4px;margin-left:3px"></span></div></div>' +
    '<div class="sec-t"><span>分类</span><span class="tiny">编辑</span></div>' +
    '<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:9px;margin-bottom:16px">' +
      ['餐饮','交通','居家','购物','娱乐','医疗','学习','人情'].map(function (c, i) {
        return '<div style="text-align:center;padding:10px 0;border-radius:12px;background:' +
          (i === 0 ? 'var(--primary-soft)' : '#fff') + ';border:1px solid ' + (i === 0 ? 'var(--primary)' : 'var(--line2)') + '">' +
          '<div style="font-size:16px">' + ['🍜','🚕','🏠','🛍','🎬','💊','📚','🎁'][i] + '</div>' +
          '<div class="tiny" style="margin-top:3px;color:' + (i === 0 ? 'var(--primary)' : 'var(--ink2)') + '">' + c + '</div></div>';
      }).join('') + '</div>' +
    '<div class="card" style="padding:2px 14px">' +
      '<div class="list-row"><span class="tiny muted" style="width:40px">账户</span>' +
        '<div style="flex:1" class="small">微信零钱 · ¥9,650</div><span class="tiny muted">›</span></div>' +
      '<div class="list-row"><span class="tiny muted" style="width:40px">日期</span>' +
        '<div style="flex:1" class="small">今天 · 12 月 14 日</div><span class="tiny muted">›</span></div>' +
      '<div class="list-row"><span class="tiny muted" style="width:40px">备注</span>' +
        '<div style="flex:1" class="small" style="color:#b3b6af">午餐 · 面馆</div></div></div>' +
    '<div class="row" style="gap:8px;margin-top:14px">' +
      '<button class="btn" style="flex:1">再记一笔</button>' +
      '<button class="btn pri" style="flex:2">保存</button></div>' +
    '<div class="tiny muted" style="text-align:center;margin-top:12px">保存后余额即时更新，转账不计入收支</div>',
  note: {
    goal: '3 秒记完一笔。类型 → 金额 → 分类 → 账户四步，其余字段默认值已足够，不强迫用户填备注。',
    items: ['类型（支出 / 收入 / 转账）', '大号金额显示与输入位', '分类宫格（常用 8 个，可编辑）', '账户选择（显示当前余额）', '日期（默认今天）', '备注（选填）'],
    acts: ['切换类型 → 分类宫格内容随之变化（收入显示「工资/副业/红包」等）', '转账类型 → 出现「转出账户 / 转入账户」两个选择', '「再记一笔」→ 保存并清空金额，保持当前分类', '保存 → 返回来源页，顶部 Toast 显示「已记录 ¥38 · 余额 ¥9,612」'],
    states: ['金额为 0 或空 → 保存置灰', '转账两端相同 → 拦截并提示', '账户余额不足（支出）→ 允许记录但提示「余额将为负」', '跨月补记 → 日期可选过去 1 年内，统计归入对应月份'],
    ac: ['保存后 CW-01 余额与 CW-02 流水同步更新', '转账不影响本月收支合计', '连续记 2 笔无需返回列表'],
    flow: 'F-07 记一笔与余额更新'
  }
},
{
  id: 'CW-04', name: '账户详情', mod: 'M4 财务', priority: 'P1', platforms: ['m'],
  nav: { title: '账户详情', back: true, right: '编辑' },
  body:
    '<div class="card" style="text-align:center;padding:20px">' +
      '<div class="tiny muted">招商银行 · 储蓄卡 · 尾号 8821</div>' +
      '<div class="money" style="font-size:30px;margin:6px 0 2px">¥ 86,400</div>' +
      '<div class="tiny muted">初始余额 ¥80,000 · 已记录 142 笔</div></div>' +
    '<div class="grid2" style="margin-bottom:14px">' +
      '<div class="card" style="margin:0"><div class="tiny muted">本月流入</div>' +
        '<div class="money" style="font-size:17px;color:var(--primary);margin-top:2px">+¥ 6,000</div></div>' +
      '<div class="card" style="margin:0"><div class="tiny muted">本月流出</div>' +
        '<div class="money" style="font-size:17px;margin-top:2px">−¥ 1,820</div></div></div>' +
    '<div class="sec-t"><span>最近流水</span><span class="tiny" style="color:var(--primary)">全部 ›</span></div>' +
    '<div class="card" style="padding:2px 14px">' +
      '<div class="list-row"><span class="ico s">🛒</span><div style="flex:1"><div class="small">超市 · 日用品</div>' +
        '<div class="tiny muted" style="margin-top:3px">12/14 · 居家</div></div><div class="money small">−¥ 22</div></div>' +
      '<div class="list-row"><span class="ico g">🎁</span><div style="flex:1"><div class="small">给妈妈买围巾</div>' +
        '<div class="tiny muted" style="margin-top:3px">12/13 · 人情</div></div><div class="money small">−¥ 320</div></div>' +
      '<div class="list-row"><span class="ico g">💰</span><div style="flex:1"><div class="small">工资</div>' +
        '<div class="tiny muted" style="margin-top:3px">12/10 · 收入</div></div>' +
        '<div class="money small" style="color:var(--primary)">+¥ 6,000</div></div>' +
      '<div class="list-row"><span class="ico s">🏠</span><div style="flex:1"><div class="small">房租</div>' +
        '<div class="tiny muted" style="margin-top:3px">12/05 · 居家</div></div><div class="money small">−¥ 1,500</div></div></div>' +
    '<div class="sec-t"><span>操作</span></div>' +
    '<div class="grid2"><button class="btn">转账到其他账户</button><button class="btn">归档账户</button></div>' +
    '<div class="tiny muted" style="text-align:center;margin-top:14px;line-height:1.7">' +
      '归档后不再出现在总览与记账选项中<br>历史流水与统计保留</div>',
  note: {
    goal: '单个账户的完整账本视图，同时是「转账」的起点。归档而非删除，保证历史统计不出现断层。',
    items: ['账户名 / 类型 / 尾号', '当前余额、初始余额、记录笔数', '本月流入 / 流出', '最近流水', '操作：转账 / 归档'],
    acts: ['点击流水条目 → 编辑该笔（P1 只读）', '「转账到其他账户」→ 预填转出账户，进入 CW-03', '归档 → 二次确认，账户从总览消失'],
    states: ['仍有余额时归档 → 提示「账户仍有余额 ¥x，确认归档？」', '有未同步流水 → 显示「2 笔待同步」', '信用卡账户 → 余额显示为「待还」，本月流入为「还款」'],
    ac: ['归档后 CW-01 总资产扣除该账户且不再列出', '本月流入/流出与流水列表一致', '转账预填正确'],
    flow: 'F-07 记一笔与余额更新'
  }
},
{
  id: 'JK-01', name: '健康周计划', mod: 'M5 健康', priority: 'P1', platforms: ['m'], tab: 'me',
  nav: { title: '健康', back: true, right: '记录' },
  body:
    '<div class="card" style="background:linear-gradient(135deg,#eef4f1,#e3eee8);border-color:#d9e7e0">' +
      '<div class="between"><div class="tiny" style="color:#7a9a8d">本周目标 5 次</div>' +
        '<span class="tiny" style="color:var(--primary)">连续 12 天</span></div>' +
      '<div class="row" style="align-items:baseline;gap:5px;margin:5px 0 8px">' +
        '<b style="font-size:28px">3</b><span class="small muted">/ 5 次 · 已完成 75 分钟</span></div>' +
      '<div class="bar"><i style="width:60%"></i></div></div>' +
    '<div style="display:flex;justify-content:space-between;margin:14px 2px 4px">' +
      ['一','二','三','四','五','六','日'].map(function (d, i) {
        var today = i === 6, done = i < 3;
        return '<div style="text-align:center;flex:1">' +
          '<div class="tiny ' + (today ? '' : 'muted') + '" style="' + (today ? 'font-weight:600;color:var(--primary)' : '') + '">' + d + '</div>' +
          '<div style="width:26px;height:26px;border-radius:50%;margin:5px auto 0;display:grid;place-items:center;font-size:11px;' +
          (done ? 'background:var(--primary);color:#fff' : today ? 'border:1.5px solid var(--primary);color:var(--primary)' : 'background:#fff;border:1px solid var(--line);color:#b3b6af') + '">' +
          (done ? '✓' : (8 + i)) + '</div></div>';
      }).join('') + '</div>' +
    '<div class="sec-t"><span>今天</span><span class="tiny muted">12 月 14 日 · 周日</span></div>' +
    '<div class="card">' +
      '<div class="between"><div><b class="small" style="font-size:14px">每周三练 · 力量 + 有氧</b>' +
        '<div class="tiny muted" style="margin-top:4px">4 个动作 · 预计 25 分钟</div></div>' +
        '<span class="tag sand">今天</span></div>' +
      '<div class="divider"></div>' +
      '<div class="row small" style="justify-content:space-between;margin-bottom:6px"><span>深蹲</span>' +
        '<span class="tiny muted">4 组 × 12 次</span></div>' +
      '<div class="row small" style="justify-content:space-between;margin-bottom:6px"><span>俯卧撑</span>' +
        '<span class="tiny muted">3 组 × 10 次</span></div>' +
      '<div class="row small" style="justify-content:space-between;margin-bottom:6px"><span>平板支撑</span>' +
        '<span class="tiny muted">3 组 × 40 秒</span></div>' +
      '<div class="row small" style="justify-content:space-between"><span>慢跑</span>' +
        '<span class="tiny muted">10 分钟</span></div>' +
      '<div class="row" style="gap:8px;margin-top:14px">' +
        '<button class="btn" style="flex:1">开始训练</button>' +
        '<button class="btn pri" style="flex:1.4">直接打卡</button></div></div>' +
    '<div class="sec-t"><span>我的计划</span><span class="tiny" style="color:var(--primary)">＋ 新建</span></div>' +
    '<div class="card" style="padding:2px 14px">' +
      '<div class="list-row"><span class="ico g">力</span><div style="flex:1"><div class="small">每周三练 · 力量 + 有氧</div>' +
        '<div class="tiny muted" style="margin-top:3px">每周 3 次 · 25 分钟 · 20:00 提醒</div></div>' +
        '<span class="sw on"></span></div>' +
      '<div class="list-row"><span class="ico s">拉</span><div style="flex:1"><div class="small">睡前拉伸</div>' +
        '<div class="tiny muted" style="margin-top:3px">每周 7 次 · 10 分钟 · 不提醒</div></div>' +
        '<span class="sw on"></span></div></div>' +
    '<div class="tiny muted" style="text-align:center;padding:12px 0">仅记录运动，不提供医疗或饮食建议</div>',
  note: {
    goal: '把「想运动」变成「今天有一个 25 分钟的具体动作」。周视图提供达标感，今日卡提供可立即执行的动作清单。',
    items: ['本周目标进度（次数 + 累计时长 + 连续天数）', '7 天日期条（已完成打勾、今天高亮）', '今日训练卡（计划名、动作与组次、预计时长）', '「开始训练 / 直接打卡」双入口', '我的计划列表（可开关启用）'],
    acts: ['「直接打卡」→ 记录完成（时长按预计计），周进度 +1', '「开始训练」→ 进入计时训练页（P1 简化版可用计时器）', '点击日期条过去的日子 → 补打卡（限 3 天内）', '计划开关关闭 → 当天不再出现在今日卡'],
    states: ['未设置计划 → 今日卡替换为引导「每周 2 次，每次 15 分钟，先开始」', '今天已完成 → 今日卡变为「今天已完成 ✓ 用时 28 分钟」+「再练一次」', '一周未达标 → 显示「重新开始」而非「已失败」', '计划已删除 → 历史记录显示「已删除的计划」'],
    ac: ['打卡后周进度 +1、日期条打勾、连续天数 +1', '补打卡只能选近 3 天', '关闭计划后今日卡不出现'],
    flow: 'F-08 设置运动计划并打卡'
  }
},
{
  id: 'JK-02', name: '打卡记录', mod: 'M5 健康', priority: 'P1', platforms: ['m'],
  nav: { title: '运动记录', back: true, right: '＋ 记录' },
  body:
    '<div class="grid3" style="margin-bottom:14px">' +
      '<div class="card" style="margin:0;padding:10px;text-align:center"><div class="money" style="font-size:17px">12</div>' +
        '<div class="tiny muted">本月次数</div></div>' +
      '<div class="card" style="margin:0;padding:10px;text-align:center"><div class="money" style="font-size:17px">320</div>' +
        '<div class="tiny muted">累计分钟</div></div>' +
      '<div class="card" style="margin:0;padding:10px;text-align:center"><div class="money" style="font-size:17px">12</div>' +
        '<div class="tiny muted">连续天数</div></div></div>' +
    '<div class="sec-t"><span>近 4 周</span><span class="tiny muted">颜色越深，时长越长</span></div>' +
    '<div class="card"><div style="display:grid;grid-template-columns:repeat(7,1fr);gap:6px">' +
      (function () {
        var html = '';
        var lv = [0,2,1,3,0,2,1, 3,2,0,1,3,2,0, 1,3,2,0,2,1,3, 0,1,2,3,0,2,1];
        for (var i = 0; i < 28; i++) {
          var c = lv[i], bg = ['#f1efe9','#cfe2da','#9cc4b6','#2f6e5f'][c];
          html += '<div style="aspect-ratio:1;border-radius:5px;background:' + bg + '"></div>';
        }
        return html;
      })() + '</div>' +
      '<div class="row tiny muted" style="gap:4px;margin-top:9px;justify-content:flex-end">少' +
        '<i style="width:9px;height:9px;border-radius:2px;background:#f1efe9;display:inline-block"></i>' +
        '<i style="width:9px;height:9px;border-radius:2px;background:#cfe2da;display:inline-block"></i>' +
        '<i style="width:9px;height:9px;border-radius:2px;background:#9cc4b6;display:inline-block"></i>' +
        '<i style="width:9px;height:9px;border-radius:2px;background:#2f6e5f;display:inline-block"></i>多</div></div>' +
    '<div class="sec-t"><span>记录</span></div>' +
    '<div class="card" style="padding:2px 14px">' +
      '<div class="list-row"><span class="ico g">✓</span><div style="flex:1"><div class="small">每周三练 · 力量 + 有氧</div>' +
        '<div class="tiny muted" style="margin-top:3px">12/13 · 28 分钟 · 有点累但完成</div></div>' +
        '<span class="tag pri">达标</span></div>' +
      '<div class="list-row"><span class="ico g">✓</span><div style="flex:1"><div class="small">睡前拉伸</div>' +
        '<div class="tiny muted" style="margin-top:3px">12/13 · 10 分钟 · 放松</div></div></div>' +
      '<div class="list-row"><span class="ico s">✓</span><div style="flex:1"><div class="small">每周三练 · 力量 + 有氧</div>' +
        '<div class="tiny muted" style="margin-top:3px">12/11 · 25 分钟</div></div><span class="tag pri">达标</span></div>' +
      '<div class="list-row"><span class="ico">✓</span><div style="flex:1"><div class="small">补打卡 · 睡前拉伸</div>' +
        '<div class="tiny muted" style="margin-top:3px">12/09 · 10 分钟 · 补录</div></div><span class="tag">补录</span></div></div>' +
    '<div class="card flat" style="margin-top:12px"><div class="row" style="gap:6px"><span class="dot"></span>' +
      '<span class="tiny muted">连续记录会被保留，即使中途断掉也不会清零历史</span></div></div>',
  note: {
    goal: '用「热力 + 数字」给出正向反馈，让坚持被看见。刻意不显示「失败/断签」的负向表达。',
    items: ['本月次数 / 累计分钟 / 连续天数', '近 4 周热力格（按当日时长分 4 档）', '记录列表（计划名、日期、时长、感受标签、是否补录）'],
    acts: ['点击某一天热力格 → 查看当日记录', '右上「＋ 记录」→ 手动补一条（限 3 天内）', '点击记录条目 → 编辑时长与感受'],
    states: ['无任何记录 → 空态「第一次打卡后，这里会长出颜色」', '连续天数为 0 → 显示「今天开始」而非「已中断」', '补录记录 → 标「补录」标签，与正常打卡区分'],
    ac: ['打卡后热力格当天变色', '连续天数在断签后重置但不显示负向文案', '补录不早于 3 天前'],
    flow: 'F-08 设置运动计划并打卡'
  }
},
{
  id: 'JK-03', name: '新建运动计划', mod: 'M5 健康', priority: 'P1', platforms: ['m'],
  nav: { title: '新建计划', back: true, right: '保存' },
  body:
    '<div class="fld"><label>计划名称</label><div class="input">每周三练 · 力量 + 有氧</div></div>' +
    '<div class="grid2"><div class="fld"><label>每周次数</label><div class="input between"><span>3</span>' +
      '<span class="tiny muted">次</span></div></div>' +
      '<div class="fld"><label>单次时长</label><div class="input between"><span>25</span>' +
      '<span class="tiny muted">分钟</span></div></div></div>' +
    '<div class="fld"><label>动作</label>' +
      '<div class="card" style="padding:2px 14px">' +
        '<div class="list-row"><span style="color:#c8cbc4;font-size:12px">≡</span>' +
          '<div style="flex:1"><div class="small">深蹲</div><div class="tiny muted">4 组 × 12 次</div></div>' +
          '<span class="tiny muted">×</span></div>' +
        '<div class="list-row"><span style="color:#c8cbc4;font-size:12px">≡</span>' +
          '<div style="flex:1"><div class="small">俯卧撑</div><div class="tiny muted">3 组 × 10 次</div></div>' +
          '<span class="tiny muted">×</span></div>' +
        '<div class="list-row"><span style="color:#c8cbc4;font-size:12px">≡</span>' +
          '<div style="flex:1"><div class="small">慢跑</div><div class="tiny muted">10 分钟</div></div>' +
          '<span class="tiny muted">×</span></div>' +
        '<div class="list-row"><span style="color:var(--primary);font-size:16px">＋</span>' +
          '<div style="flex:1" class="small" style="color:var(--primary)">从动作库添加</div></div></div></div>' +
    '<div class="fld"><label>提醒</label>' +
      '<div class="card" style="padding:2px 14px">' +
        '<div class="list-row"><div style="flex:1"><div class="small">训练提醒</div>' +
          '<div class="tiny muted">当天 20:00 提醒</div></div><span class="sw on"></span></div></div></div>' +
    '<div class="card flat"><div class="row" style="gap:6px"><span class="dot sand"></span>' +
      '<span class="tiny muted">建议从最小计划开始：每周 2 次，每次 15 分钟</span></div></div>' +
    '<button class="btn pri block" style="margin-top:12px">保存计划</button>',
  note: {
    goal: '设定一个可持续的最小计划。默认值刻意保守（每周 2-3 次、15-25 分钟），避免用户定一个完成不了的目标。',
    items: ['计划名', '每周次数（1-7）', '单次时长', '动作列表（可增删排序、从动作库添加）', '提醒开关与时间'],
    acts: ['点击「从动作库添加」→ 搜索并选择常见动作（深蹲/俯卧撑/平板支撑/慢跑…）', '拖动动作调整顺序', '保存 → JK-01 今日卡与计划列表同步'],
    states: ['无动作 → 允许保存，打卡时只记录时长', '每周 7 次 → 提示「每天都练，注意休息」但不拦截', '计划数 ≥ 5 → 提醒「计划过多容易放弃」', '提醒时间与免打扰时段冲突 → 提示调整为最近可用时间'],
    ac: ['保存后今日卡显示新计划', '动作顺序在训练页一致', '提醒关闭后不产生通知'],
    flow: 'F-08 设置运动计划与打卡'
  }
}
]);
