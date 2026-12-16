/* G 全局 + H 今日 */
window.reg([
{
  id: 'G-01', name: '开屏金句', mod: 'G 全局', priority: 'P0', platforms: ['m'], bare: true, nav: null,
  body:
    '<div style="margin:-4px -16px -20px;height:calc(100% + 24px);display:flex;flex-direction:column;' +
    'background:linear-gradient(170deg,#f7f3ea 0%,#efe9dc 46%,#e6ddca 100%);padding:56px 30px 34px;position:relative">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;font-size:11px;color:#9a907c;letter-spacing:1px">' +
        '<span>12月14日 周日</span><span>清砾</span></div>' +
      '<div style="flex:1;display:flex;flex-direction:column;justify-content:center">' +
        '<div style="font-family:Georgia,serif;font-size:44px;color:#c9a05a;line-height:.6;opacity:.55">“</div>' +
        '<div style="font-size:21px;line-height:1.72;font-weight:500;letter-spacing:.6px;color:#2a2a26;margin-top:10px">' +
          '让人疲惫的不是遥远的路途，<br>而是鞋子里的沙砾。</div>' +
        '<div style="margin-top:16px;font-size:11.5px;color:#9a907c;letter-spacing:1.4px">— 清砾 · 每日一句</div>' +
        '<div style="display:flex;gap:5px;margin-top:30px">' +
          '<i style="width:14px;height:3px;border-radius:9px;background:#8f8570"></i>' +
          '<i style="width:5px;height:3px;border-radius:9px;background:#c9bda4"></i>' +
          '<i style="width:5px;height:3px;border-radius:9px;background:#c9bda4"></i></div>' +
      '</div>' +
      '<div style="display:flex;justify-content:space-between;align-items:flex-end">' +
        '<div><div style="font-size:12px;color:#8a8069">连续第 12 天</div>' +
        '<div style="font-size:10.5px;color:#a99f88;margin-top:3px">轻触继续 · 2.5 秒后自动进入</div></div>' +
        '<div style="width:38px;height:38px;border-radius:50%;border:1px solid #b9ae95;display:grid;place-items:center;' +
        'font-size:14px;color:#8a8069">›</div></div>' +
    '</div>',
  note: {
    goal: '在冷启动的第一秒用一句用户自己挑选的话完成情绪托底，同时建立「每天都会有一句话」的预期。这是「金句」栏目最核心的展示位。',
    items: ['日期与星期', '金句正文（≤140 字，最多 2 行显示）', '出处 / 标签', '轮播指示点（多条启用时）', '连续天数（弱化展示）', '轻触继续 + 自动进入提示'],
    acts: ['冷启动展示，热启动（后台切回）不展示', '点击任意位置立即进入首页', '停留 2.5 秒自动进入', '多条启用时左右滑动切换下一条，指示点同步', '免打扰时段内不推送通知，但开屏照常展示'],
    states: ['无启用金句 → 展示内置金句包（首次安装预置 10 句，不可删除）', '全部金句被停用 → 同上，并在首页给一次性引导', '文本超长 → 最多 2 行，超出省略', '离线 → 读取本地缓存的展示池', '同一句 7 天内不重复（可配置）'],
    ac: ['新建并启用一句 → 下次冷启动在开屏出现', '关闭「开屏金句」开关 → 冷启动直接进首页', '停用全部金句 → 开屏不空屏，回落到内置包'],
    flow: 'F-01 首次启动与开屏金句 ｜ F-12 金句维护与展示策略'
  }
},
{
  id: 'G-02', name: '登录与多端同步', mod: 'G 全局', priority: 'P0', platforms: ['m'], nav: { title: '', back: false },
  body:
    '<div style="padding:20px 4px 0">' +
      '<div style="width:46px;height:46px;border-radius:14px;background:var(--primary);color:#fff;display:grid;' +
      'place-items:center;font-size:19px;margin-bottom:18px">砾</div>' +
      '<div class="h1">开始清理你的沙砾</div>' +
      '<div class="small muted" style="margin-bottom:24px">一个账号，全端同一份数据。手机、小程序、网页随时接着用。</div>' +
      '<div class="fld"><label>手机号</label><div class="input" style="display:flex;gap:8px;align-items:center">' +
        '<span class="muted small">+86</span><span style="color:#b3b6af">请输入手机号</span></div></div>' +
      '<div class="fld"><label>验证码</label><div class="input ph" style="display:flex;justify-content:space-between">' +
        '6 位验证码<span style="color:var(--primary);font-size:12px">获取验证码</span></div></div>' +
      '<button class="btn pri block" style="margin-top:6px">登录 / 注册</button>' +
      '<div class="row" style="margin:18px 0;color:#c2c5be;font-size:11px"><i style="flex:1;height:1px;background:var(--line)"></i>' +
        '其他方式<i style="flex:1;height:1px;background:var(--line)"></i></div>' +
      '<div class="grid3">' +
        '<div class="btn" style="padding:11px 0">微信</div><div class="btn" style="padding:11px 0">Apple</div>' +
        '<div class="btn" style="padding:11px 0">邮箱</div></div>' +
      '<div class="card flat" style="margin-top:22px">' +
        '<div class="row small" style="gap:6px"><span class="dot"></span><b>多端同步</b></div>' +
        '<div class="tiny muted" style="margin-top:5px">登录后在「设置 → 已登录设备」可查看并下线其他设备。最近同步：刚刚（3 台设备）</div></div>' +
      '<div class="tiny muted" style="text-align:center;margin-top:16px">登录即同意《用户协议》与《隐私政策》</div>' +
    '</div>',
  note: {
    goal: '建立「同一账号、同一份数据」的心智，让用户理解四端不是四个 App。同时完成首次安装的最低门槛登录。',
    items: ['手机号 + 验证码', '第三方登录（微信 / Apple / 邮箱）', '多端同步状态说明', '协议勾选提示'],
    acts: ['输入手机号 → 获取验证码 → 登录并自动注册', '第三方登录首次需绑定手机号（可跳过，P1）', '登录成功 → 若为首次则进入开屏与引导，否则直落今日'],
    states: ['验证码错误 → 输入框下方就近提示', '网络异常 → 提示「网络不稳定，可先离线使用」并允许游客态（仅本地）', '同一账号已登录 3 台设备 → 显示设备列表，不强制下线'],
    ac: ['登录后另一端的待办在 5 秒内可见', '同一账号在 Web 端登录不产生第二份数据'],
    flow: 'F-13 多端登录与同步'
  }
},
{
  id: 'G-03', name: '栏目占位页', mod: 'G 全局', priority: 'P0', platforms: ['m'], tab: 'home',
  nav: { title: '', back: true },
  body:
    '<div style="padding:44px 10px 0;text-align:center">' +
      '<div style="width:66px;height:66px;border-radius:20px;background:#f1efe9;display:grid;place-items:center;' +
      'font-size:26px;color:#b9b4a5;margin:0 auto 18px">砾</div>' +
      '<div style="font-size:17px;font-weight:600">资产与财务正在路上</div>' +
      '<div class="tiny muted" style="margin-top:8px;line-height:1.85">首版先把「金句 · 计划 · 项目」做扎实，<br>这两个栏目会在 V1.1 开放。</div>' +
      '<div class="card" style="margin-top:24px;text-align:left">' +
        '<div class="tiny muted" style="margin-bottom:8px">上线后你可以</div>' +
        '<div class="list-row" style="padding:8px 0"><span class="dot"></span>' +
          '<div class="small" style="flex:1">记下每件东西值多少、放在哪</div></div>' +
        '<div class="list-row" style="padding:8px 0"><span class="dot"></span>' +
          '<div class="small" style="flex:1">看清账户余额与每月花在哪</div></div>' +
        '<div class="list-row" style="padding:8px 0;border-bottom:0"><span class="dot"></span>' +
          '<div class="small" style="flex:1">打开就知道「东西和钱」的现状</div></div></div>' +
      '<button class="btn pri block" style="margin-top:22px">回到今日</button>' +
      '<div class="tiny" style="color:var(--primary);margin-top:16px">上线时提醒我</div>' +
      '<div class="tiny muted" style="margin-top:28px;line-height:1.8">当前版本：V1 · 金句 / 计划 / 项目<br>入口已保留，不需要重新找</div>' +
    '</div>',
  note: {
    goal: 'P1/P2 栏目的统一落点。首版不实现这六个栏目，但导航入口必须存在——本页负责把「入口在、功能不在」这件事说清楚，避免用户看到空白页或报错。',
    items: ['栏目名与所属版本（资产/财务 → V1.1）', '一句话说明（为什么还没开放）', '上线后能做什么（3 条）', '回到今日按钮', '上线提醒订阅', '当前版本说明'],
    acts: ['从「家底」Tab 或「我的」中的未上线条目进入', '「回到今日」→ H-01', '「上线时提醒我」→ 本地记录，上线后首次进入给一次提示', '按入口参数显示不同栏目名（资产 / 财务 / 健康 / 禀赋 / 选择 / 时间）'],
    states: ['深链直接访问 /assets、/finance 等 → 同样落到本页', '不得出现空白、404 或「功能开发中」这类技术化文案', '底部 Tab 仍可切换到已上线栏目，不做整页拦截'],
    ac: ['家底 Tab 与「我的」四个成长条目均能到达且文案对应正确', '返回可回到进入前的页面', '同一页按参数切换栏目名不出现错位'],
    flow: 'F-01 延伸态 ｜ 1.5 首版保留但不实现'
  }
},
{
  id: 'H-01', name: '今日首页', mod: 'G 全局', priority: 'P0', platforms: ['m'], tab: 'today',
  nav: { title: '今日', right: '···' },
  body:
    '<div class="card" style="background:linear-gradient(135deg,#faf6ec,#f3ead8);border-color:#eee2c9;padding:16px">' +
      '<div class="between"><div class="qi">“</div>' +
        '<div class="tiny" style="color:#a2906c">每日一句 · 第 2 / 3 条</div></div>' +
      '<div class="quote" style="margin-top:-6px;color:#2f2c25">先把鞋里的沙倒干净，<br>再谈远方。</div>' +
      '<div class="between" style="margin-top:12px">' +
        '<span class="tiny" style="color:#a2906c">— 自建 · 鼓励</span>' +
        '<span class="tiny" style="color:#8a6a2c">换一条 ›</span></div>' +
    '</div>' +
    '<div class="sec-t"><span>今日三件事</span><span>完成 1 / 3</span></div>' +
    '<div class="card" style="padding:6px 14px">' +
      '<div class="list-row" style="opacity:.55">' +
        '<span class="check on">✓</span>' +
        '<div style="flex:1"><div class="small" style="text-decoration:line-through;color:var(--muted)">把上周的复盘写完</div>' +
        '<div class="tiny muted" style="margin-top:2px">工作 · 已用 40 分钟</div></div></div>' +
      '<div class="list-row">' +
        '<span class="check"></span>' +
        '<div style="flex:1"><div class="small" style="font-weight:600">与设计师对齐项目时序图</div>' +
        '<div class="tiny muted" style="margin-top:2px"><span class="tag pri">工作</span> 今天 18:00 前</div></div>' +
        '<span class="tiny" style="color:var(--sand)">›</span></div>' +
      '<div class="list-row">' +
        '<span class="check"></span>' +
        '<div style="flex:1"><div class="small" style="font-weight:600">跑步 25 分钟</div>' +
        '<div class="tiny muted" style="margin-top:2px"><span class="tag sand">健康</span> 来自运动计划</div></div>' +
        '<span class="tiny" style="color:var(--sand)">›</span></div>' +
    '</div>' +
    '<div class="row" style="justify-content:space-between;margin:-2px 2px 4px">' +
      '<span class="tiny muted">完成 1 条会自动补上下一条</span><span class="tiny" style="color:var(--primary)">待办池 18 ›</span></div>' +
    '<div class="sec-t"><span>本周状态</span><span>12 月第 2 周</span></div>' +
    '<div class="grid2">' +
      '<div class="card" style="margin:0">' +
        '<div class="tiny muted">计划 · 本周完成</div>' +
        '<div class="row" style="align-items:baseline;gap:4px;margin:4px 0 8px"><b style="font-size:22px">8</b>' +
        '<span class="tiny muted">件</span><span class="tiny" style="color:var(--primary);margin-left:auto">昨天 2 件</span></div>' +
        '<div class="bar"><i style="width:72%"></i></div>' +
        '<div class="tiny" style="color:var(--primary);margin-top:9px">看待办池 ›</div></div>' +
      '<div class="card" style="margin:0">' +
        '<div class="tiny muted">项目 · 进行中</div>' +
        '<div class="row" style="align-items:baseline;gap:4px;margin:4px 0 8px"><b style="font-size:22px">3</b>' +
        '<span class="tiny muted">个</span><span class="tiny sand" style="margin-left:auto">2 个里程碑临近</span></div>' +
        '<div class="bar sand"><i style="width:42%"></i></div>' +
        '<div class="tiny" style="color:var(--sand);margin-top:9px">看年度时序 ›</div></div>' +
    '</div>' +
    '<div class="row" style="justify-content:space-between;margin:14px 2px 0">' +
      '<span class="tiny" style="color:var(--primary)">＋ 加一件事</span>' +
      '<span class="tiny" style="color:var(--primary)">金句管理 ›</span></div>',
  note: {
    goal: '一天只打开一次的页面。三块内容按「情绪 → 行动 → 反馈」排列：金句给人撑住，三件事给动作，健康与项目给反馈。不做信息平铺，避免首页变成仪表盘噪音。',
    items: ['金句卡（轮播，可换一条）', '今日三件事（固定 3 槽位，与 JH-02 同源）', '完成计数', '计划本周完成数 + 看待办池入口', '项目进行中数量 + 临近里程碑', '快捷入口（加一件事 / 金句）'],
    acts: ['金句左右滑动切换，不改变展示池', '勾选三件事 → 划线 → 下一条上浮补位（与 JH-02 完全一致）', '点击「待办池 18」进入 JH-01', '点击项目卡 → XM-01；点击「本周完成」卡 → JH-01', '右上「···」进入设置（隐私锁、通知）'],
    states: ['三件事不足 3 条 → 空槽位显示「去池子里挑一条」占位', '今日全部完成 → 三件事区变为「今天清空了」+ 明日提示', '无项目 → 项目卡替换为「定一个 3 个月的目标」引导', 'P1/P2 栏目（健康/资产/财务等）首版不出现在首页', '离线 → 顶部细条「离线模式」'],
    ac: ['首页三件事与 JH-02 状态实时一致（同一数据）', '完成 1 条 → 计数从 1/3 变 2/3 且下一条上浮', '首页不出现「全部待办」列表；不出现未上线栏目卡片'],
    flow: 'F-02 添加待办入池 ｜ F-03 完成并自动补位 ｜ F-14 月度回看'
  }
}
]);
