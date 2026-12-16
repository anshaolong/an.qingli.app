/* M6 禀赋 + M7 选择 + M8 时间 */
(function () {
function radar(vals, labels) {
  var cx = 110, cy = 112, R = 76, n = vals.length, svg = '';
  function pt(i, k) {
    var a = -Math.PI / 2 + i * 2 * Math.PI / n;
    return [cx + Math.cos(a) * R * k, cy + Math.sin(a) * R * k];
  }
  [0.25, 0.5, 0.75, 1].forEach(function (k) {
    var pts = [];
    for (var i = 0; i < n; i++) { var p = pt(i, k); pts.push(p[0].toFixed(1) + ',' + p[1].toFixed(1)); }
    svg += '<polygon points="' + pts.join(' ') + '" fill="' + (k === 1 ? '#fbfaf6' : 'none') +
      '" stroke="#e3e0d8" stroke-width="1"/>';
  });
  for (var i = 0; i < n; i++) {
    var p = pt(i, 1);
    svg += '<line x1="' + cx + '" y1="' + cy + '" x2="' + p[0].toFixed(1) + '" y2="' + p[1].toFixed(1) +
      '" stroke="#eeece4" stroke-width="1"/>';
  }
  var vp = [];
  vals.forEach(function (v, i) { var p = pt(i, v); vp.push(p[0].toFixed(1) + ',' + p[1].toFixed(1)); });
  svg += '<polygon points="' + vp.join(' ') + '" fill="rgba(47,110,95,.18)" stroke="#2f6e5f" stroke-width="1.6"/>';
  vals.forEach(function (v, i) {
    var p = pt(i, v);
    svg += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="2.4" fill="#2f6e5f"/>';
  });
  labels.forEach(function (t, i) {
    var p = pt(i, 1.19);
    var anchor = Math.abs(p[0] - cx) < 6 ? 'middle' : (p[0] > cx ? 'start' : 'end');
    svg += '<text x="' + p[0].toFixed(1) + '" y="' + (p[1] + 3).toFixed(1) + '" font-size="8.6" fill="#8a8d86" text-anchor="' +
      anchor + '">' + t + '</text>';
  });
  return '<svg viewBox="0 0 220 224" style="width:100%;height:auto;display:block">' + svg + '</svg>';
}

window.reg([
{
  id: 'BF-01', name: '测评列表', mod: 'M6 禀赋', priority: 'P2', platforms: ['m'], tab: 'me',
  nav: { title: '禀赋', back: true, right: '历史报告' },
  body:
    '<div class="card flat" style="display:flex;gap:8px;align-items:flex-start">' +
      '<span style="color:var(--sand);font-size:13px">!</span>' +
      '<div class="tiny muted" style="line-height:1.6">测评用于自我了解，帮助你看清倾向，<b style="color:var(--ink2)">不构成心理诊断</b>，也不直接等同于职业结论。</div></div>' +
    '<div class="card">' +
      '<div class="between"><div class="row" style="gap:6px"><b class="small" style="font-size:14px">多元智能</b>' +
        '<span class="tag pri">推荐</span></div><span class="tag sand">进行中</span></div>' +
      '<div class="tiny muted" style="margin-top:5px">8 个维度 · 40 题 · 约 15 分钟</div>' +
      '<div class="bar" style="margin:10px 0 8px"><i style="width:30%"></i></div>' +
      '<div class="between"><span class="tiny muted">已完成 12 / 40</span>' +
        '<span class="tiny" style="color:var(--primary)">继续作答 ›</span></div></div>' +
    '<div class="card">' +
      '<div class="between"><div class="row" style="gap:6px"><b class="small" style="font-size:14px">霍兰德职业兴趣</b></div>' +
        '<span class="tag">已完成</span></div>' +
      '<div class="tiny muted" style="margin-top:5px">RIASEC 6 个类型 · 30 题 · 约 10 分钟</div>' +
      '<div class="between" style="margin-top:10px"><span class="tiny muted">上次 11 月 20 日</span>' +
        '<span class="tiny" style="color:var(--primary)">查看报告 ›</span></div></div>' +
    '<div class="card" style="opacity:.9">' +
      '<div class="between"><div class="row" style="gap:6px"><b class="small" style="font-size:14px">大五人格</b></div>' +
        '<span class="tag">未开始</span></div>' +
      '<div class="tiny muted" style="margin-top:5px">5 个维度 · 20 题 · 约 6 分钟</div>' +
      '<div class="tiny" style="color:var(--primary);margin-top:10px">开始测评 ›</div></div>' +
    '<div class="card" style="opacity:.55">' +
      '<div class="between"><div class="row" style="gap:6px"><b class="small" style="font-size:14px">优势识别</b>' +
        '<span class="tag">即将上线</span></div></div>' +
      '<div class="tiny muted" style="margin-top:5px">需要付费量表授权，上线前确认版权</div></div>' +
    '<div class="sec-t"><span>测评能帮你回答</span></div>' +
    '<div class="card flat">' +
      '<div class="tiny" style="line-height:2">· 我更容易在哪些事情上进入状态<br>' +
        '· 我做决策时更依赖什么<br>· 什么样的工作节奏更适合我</div></div>',
  note: {
    goal: '把「我是谁、我适合什么」变成几份可完成的测评。列表要让用户看到进度与下一步，而不是一堆待办感。',
    items: ['合规说明条（非诊断）', '每份测评：名称、维度数、题量、预计时长、状态（未开始 / 进行中 x/40 / 已完成）', '进度条与续答入口', '历史报告入口', '「测评能帮你回答」三问'],
    acts: ['点击进行中的测评 → 从第 12 题继续', '点击已完成的 → 直接看报告 BF-03', '右上「历史报告」→ 报告列表（P3）'],
    states: ['未开始 → 显示「开始测评」', '进行中 → 显示进度与「继续作答」', '题目版权未确认的测评 → 置灰并标「即将上线」', '全部完成 → 顶部推荐「复测间隔 3 个月」'],
    ac: ['答 12 题退出后列表显示 12/40 且可续答', '已完成项点击直接进报告', '未上线的测评不可点击'],
    flow: 'F-09 完成禀赋测评'
  }
},
{
  id: 'BF-02', name: '答题页', mod: 'M6 禀赋', priority: 'P2', platforms: ['m'],
  nav: { title: '多元智能', back: true, right: '稍后继续' },
  body:
    '<div class="between tiny muted" style="margin:2px 2px 6px"><span>第 12 题 / 40</span><span>约剩 11 分钟</span></div>' +
    '<div class="bar thin" style="margin-bottom:18px"><i style="width:30%"></i></div>' +
    '<div class="tiny" style="color:var(--sand);letter-spacing:1px">这一组 · 语言表达</div>' +
    '<div style="font-size:19px;line-height:1.65;font-weight:500;margin:12px 0 24px">' +
      '我常常能用一两句话，把一个复杂的意思讲清楚。</div>' +
    '<div style="display:flex;flex-direction:column;gap:9px">' +
      ['非常不符合','比较不符合','一般','比较符合','非常符合'].map(function (t, i) {
        var on = i === 3;
        return '<div style="border:1px solid ' + (on ? 'var(--primary)' : 'var(--line)') + ';background:' +
          (on ? 'var(--primary-soft)' : '#fff') + ';border-radius:13px;padding:14px 16px;font-size:14px;' +
          'display:flex;justify-content:space-between;align-items:center;color:' + (on ? 'var(--primary)' : 'var(--ink2)') + '">' +
          t + (on ? '<span style="font-size:13px">✓</span>' : '') + '</div>';
      }).join('') + '</div>' +
    '<div class="row" style="gap:8px;margin-top:20px">' +
      '<button class="btn" style="flex:1">上一题</button>' +
      '<button class="btn pri" style="flex:2">下一题</button></div>' +
    '<div class="tiny muted" style="text-align:center;margin-top:16px;line-height:1.7">' +
      '作答会自动保存，随时可以退出<br>同一维度题目会分散出现，属正常设计</div>',
  note: {
    goal: '单题单屏，降低认知负担。用户任何时候退出都不会丢进度——这是测评类页面最重要的体验保障。',
    items: ['题号与进度条', '剩余时间估算', '当前维度提示（不透露计分方向）', '题干', '5 级李克特选项（纵向大按钮）', '上一题 / 下一题'],
    acts: ['点击选项 → 选中态 + 自动进入下一题（0.25s 后）,也可手动点下一题', '「上一题」→ 回看并修改，已选项保留', '右上「稍后继续」→ 保存并返回 BF-01', '答完第 40 题 → 提交并跳转报告'],
    states: ['未选择 → 「下一题」置灰', '网络中断 → 本地继续作答，顶部提示「答案将在联网后上传」', '全部选同一项 → 允许提交，报告顶部提示结果参考性有限', '已完成 40 题再进入 → 提示「已完成，可查看报告或重新测评」'],
    ac: ['中途退出后重新进入停在第 12 题且选项保留', '选项点击后 0.25 秒自动推进', '未选择时无法进入下一题'],
    flow: 'F-09 完成禀赋测评'
  }
},
{
  id: 'BF-03', name: '分析报告', mod: 'M6 禀赋', priority: 'P2', platforms: ['m'],
  nav: { title: '我的禀赋', back: true, right: '分享' },
  body:
    '<div class="between" style="margin:2px 2px 10px"><div><div style="font-size:17px;font-weight:600">多元智能</div>' +
      '<div class="tiny muted" style="margin-top:3px">2026.12.14 完成 · 40 题</div></div>' +
      '<span class="tag pri">首次报告</span></div>' +
    '<div class="card" style="padding:8px 6px 4px">' +
      radar([0.82, 0.55, 0.71, 0.9, 0.44, 0.63, 0.76, 0.5],
        ['语言', '逻辑', '空间', '人际', '内省', '运动', '音乐', '自然']) +
      '<div class="tiny muted" style="text-align:center;padding:2px 0 8px">8 个维度相对得分（百分制）</div></div>' +
    '<div class="sec-t"><span>你的前三项优势</span></div>' +
    '<div class="row" style="gap:7px;margin-bottom:10px;flex-wrap:wrap">' +
      '<span class="chip on">人际 90</span><span class="chip on">语言 82</span><span class="chip on">音乐 76</span></div>' +
    '<div class="card"><div class="small" style="font-weight:600">人际交往</div>' +
      '<div class="tiny muted" style="margin-top:5px;line-height:1.75">你对他人的情绪与需要比较敏感，在协作、沟通、协调类场景里更容易进入状态。相比独自长时间作业，你可能更适合有互动的推进方式。</div></div>' +
    '<div class="card"><div class="small" style="font-weight:600">语言表达</div>' +
      '<div class="tiny muted" style="margin-top:5px;line-height:1.75">你倾向于用语言整理和理解世界，写作、讲解、复盘对你来说是有效的思考方式。</div></div>' +
    '<div class="sec-t"><span>可以试试这三件事</span><span class="tiny">可加入待办</span></div>' +
    '<div class="card" style="padding:2px 14px">' +
      '<div class="list-row"><span class="check"></span><div style="flex:1"><div class="small">每周写一篇 300 字的工作复盘</div>' +
        '<div class="tiny muted" style="margin-top:3px">来自「语言表达」优势 · 建议标签：成长</div></div></div>' +
      '<div class="list-row"><span class="check"></span><div style="flex:1"><div class="small">主动组织一次跨组对齐会</div>' +
        '<div class="tiny muted" style="margin-top:3px">来自「人际交往」优势 · 建议标签：工作</div></div></div>' +
      '<div class="list-row"><span class="check"></span><div style="flex:1"><div class="small">用音乐作为深度工作的开场仪式</div>' +
        '<div class="tiny muted" style="margin-top:3px">来自「音乐」优势 · 建议标签：习惯</div></div></div></div>' +
    '<div class="row" style="gap:8px;margin-top:6px"><button class="btn" style="flex:1">重新测评</button>' +
      '<button class="btn pri" style="flex:1.4">加入待办</button></div>' +
    '<div class="tiny muted" style="text-align:center;padding:14px 0;line-height:1.7">报告反映的是倾向，不是能力上限<br>也不构成心理诊断或职业结论</div>',
  note: {
    goal: '报告不是给分数，而是给「三个优势 + 三个可执行动作」。测评的价值必须落在行动上，否则用户看完就走。',
    items: ['测评名 / 完成时间 / 题量', '雷达图（8 维，相对得分）', '优势 Top3 标签', '每个优势的解读（2 句话，描述倾向而非评价）', '三条建议行动（可一键加入待办）', '重新测评'],
    acts: ['点击维度 → 展开该维度解读', '勾选建议 → 「加入待办」批量写入 JH-01（带标签与来源说明）', '「重新测评」→ 二次确认后开始新一次作答', '右上「分享」→ 生成长图（默认不含分数，仅优势描述，P2）'],
    states: ['完成度 < 70% → 不出报告，回到答题', '作答高度集中 → 顶部加提示「作答集中，参考性有限」', '重复测评 → 显示「与上次对比」变化箭头（P3）', '离线 → 无法生成报告（需提交计算）'],
    ac: ['建议加入待办后 JH-01 出现 3 条带「禀赋」来源的待办', '雷达图维度顺序固定，多次测评可比', '完成度不足时无法进入本页'],
    flow: 'F-09 完成禀赋测评'
  }
},
{
  id: 'XZ-01', name: '决策方法列表', mod: 'M7 选择', priority: 'P2', platforms: ['m'], tab: 'me',
  nav: { title: '选择', back: true, right: '收藏' },
  body:
    '<div class="card" style="background:linear-gradient(135deg,#eef4f1,#e4efe9);border-color:#d9e7e0">' +
      '<div class="between"><div><b class="small" style="font-size:14px">我该用什么方法？</b>' +
        '<div class="tiny muted" style="margin-top:4px">3 个问题，帮你挑一个能立刻用的方法</div></div>' +
        '<span style="width:30px;height:30px;border-radius:50%;background:var(--primary);color:#fff;display:grid;' +
        'place-items:center;font-size:14px">›</span></div></div>' +
    '<div class="chips"><span class="chip on">全部</span><span class="chip">职业</span><span class="chip">关系</span>' +
      '<span class="chip">消费</span><span class="chip">学习</span><span class="chip">生活</span></div>' +
    '<div class="card">' +
      '<div class="between"><div class="row" style="gap:6px"><b class="small" style="font-size:14px">10 / 10 / 10 法则</b>' +
        '<span class="tag pri">3 分钟</span></div><span style="color:var(--sand)">★</span></div>' +
      '<div class="tiny muted" style="margin-top:6px;line-height:1.7">问自己：10 分钟后、10 个月后、10 年后，我会怎么看这个决定？</div>' +
      '<div class="row" style="gap:6px;margin-top:9px"><span class="tag">职业</span><span class="tag">焦虑时</span></div></div>' +
    '<div class="card">' +
      '<div class="between"><div class="row" style="gap:6px"><b class="small" style="font-size:14px">决策矩阵</b>' +
        '<span class="tag pri">8 分钟</span></div><span class="muted tiny">☆</span></div>' +
      '<div class="tiny muted" style="margin-top:6px;line-height:1.7">把选项和你在意的因素列成表，加权打分，让「感觉」变成可比较的数字。</div>' +
      '<div class="row" style="gap:6px;margin-top:9px"><span class="tag">消费</span><span class="tag">多选项</span></div></div>' +
    '<div class="card">' +
      '<div class="between"><div class="row" style="gap:6px"><b class="small" style="font-size:14px">可逆决策快速试</b>' +
        '<span class="tag pri">5 分钟</span></div><span style="color:var(--sand)">★</span></div>' +
      '<div class="tiny muted" style="margin-top:6px;line-height:1.7">如果做错了还能撤回，就别花三天分析——先做，再用结果调整。</div>' +
      '<div class="row" style="gap:6px;margin-top:9px"><span class="tag">生活</span><span class="tag">拖延</span></div></div>' +
    '<div class="card">' +
      '<div class="between"><div class="row" style="gap:6px"><b class="small" style="font-size:14px">事前验尸</b>' +
        '<span class="tag pri">10 分钟</span></div><span class="muted tiny">☆</span></div>' +
      '<div class="tiny muted" style="margin-top:6px;line-height:1.7">假设一年后这件事彻底失败了，倒推：最可能是哪里出了问题？</div>' +
      '<div class="row" style="gap:6px;margin-top:9px"><span class="tag">职业</span><span class="tag">高风险</span></div></div>' +
    '<div class="tiny muted" style="text-align:center;padding:12px 0">共 12 篇 · 内容每季度更新</div>',
  note: {
    goal: '在「纠结」发生的当下给出可执行的方法。内容库不是用来读的，是用来用的——所以顶部放决策向导，卡片直接给「适用症状」。',
    items: ['决策向导入口卡', '场景 chips（职业/关系/消费/学习/生活）', '方法卡：方法名、阅读时长、一句话、适用标签、收藏态', '收藏入口'],
    acts: ['点击向导卡 → XZ-03 三步向导', '点击方法卡 → XZ-02 详情', '点击星标 → 收藏（不进入详情）', '右上「收藏」→ 只看收藏'],
    states: ['收藏为空 → 空态「收藏几篇，下次纠结时直接用」', '内容下线 → 收藏项显示「内容更新中」', '离线 → 已缓存文章可读，向导不可用'],
    ac: ['切换场景 chips 后列表正确过滤', '收藏后出现在收藏视图', '每个方法卡都有「适用症状」标签'],
    flow: 'F-10 决策向导'
  }
},
{
  id: 'XZ-02', name: '方法详情', mod: 'M7 选择', priority: 'P2', platforms: ['m'],
  nav: { title: '', back: true, right: '收藏' },
  body:
    '<div class="row" style="gap:6px;margin:2px 2px 8px"><span class="tag pri">职业</span>' +
      '<span class="tag">3 分钟读完</span><span class="tag sand">焦虑时</span></div>' +
    '<div style="font-size:21px;font-weight:600;line-height:1.4">10 / 10 / 10 法则</div>' +
    '<div class="tiny muted" style="margin:8px 0 16px">来源：行为决策常用工具 · 更新于 2026.11</div>' +
    '<div class="card flat small" style="line-height:1.8">当一个决定让你反复纠结，多数时候是因为「短期情绪」把「长期影响」盖住了。这个法则做的事情，是把三个时间尺度并排放在你面前。</div>' +
    '<div class="sec-t"><span>什么时候用</span></div>' +
    '<div class="card small" style="line-height:1.8">· 情绪强烈但事情不急（想立刻辞职、想立刻分手）<br>· 你已经纠结超过 3 天<br>· 你能大致想象 10 个月后的自己</div>' +
    '<div class="sec-t"><span>什么时候别用</span></div>' +
    '<div class="card small" style="line-height:1.8;color:#6c706a">· 需要专业判断的事（医疗、法律）<br>· 时间窗口极短、必须立刻行动的场合</div>' +
    '<div class="sec-t"><span>怎么做</span></div>' +
    '<div class="card" style="padding:0;overflow:hidden">' +
      '<div style="display:flex;gap:12px;padding:14px;border-bottom:1px solid var(--line2)">' +
        '<div style="width:24px;height:24px;border-radius:50%;background:var(--primary-soft);color:var(--primary);' +
        'display:grid;place-items:center;font-size:11px;font-weight:600;flex:0 0 24px">1</div>' +
        '<div><div class="small" style="font-weight:600">写下决定</div>' +
        '<div class="tiny muted" style="margin-top:4px;line-height:1.7">一句能说清楚的话，例如「要不要接受这份 offer」。</div></div></div>' +
      '<div style="display:flex;gap:12px;padding:14px;border-bottom:1px solid var(--line2)">' +
        '<div style="width:24px;height:24px;border-radius:50%;background:var(--primary-soft);color:var(--primary);' +
        'display:grid;place-items:center;font-size:11px;font-weight:600;flex:0 0 24px">2</div>' +
        '<div><div class="small" style="font-weight:600">分别回答三个问题</div>' +
        '<div class="tiny muted" style="margin-top:4px;line-height:1.7">10 分钟后我怎么看？10 个月后我怎么看？10 年后我怎么看？</div></div></div>' +
      '<div style="display:flex;gap:12px;padding:14px">' +
        '<div style="width:24px;height:24px;border-radius:50%;background:var(--primary-soft);color:var(--primary);' +
        'display:grid;place-items:center;font-size:11px;font-weight:600;flex:0 0 24px">3</div>' +
        '<div><div class="small" style="font-weight:600">看哪一层的答案最稳定</div>' +
        '<div class="tiny muted" style="margin-top:4px;line-height:1.7">如果三层答案方向一致，就按它做；如果不一致，说明你缺的是信息而不是决心。</div></div></div></div>' +
    '<div class="sec-t"><span>常见误区</span></div>' +
    '<div class="small muted" style="line-height:1.8;padding:0 2px">把它当成「让情绪消失」的工具。它不消除情绪，只是让长期视角也进入决策。</div>' +
    '<div class="row" style="gap:8px;margin-top:18px"><button class="btn" style="flex:1">收藏</button>' +
      '<button class="btn pri" style="flex:1.6">用这个方法做一次决策</button></div>',
  note: {
    goal: '文章结构统一为「什么时候用 / 别用 / 怎么做 / 误区」，让用户 30 秒判断这个方法是否适合当下的自己，而不是从头读故事。',
    items: ['场景标签 / 阅读时长 / 适用症状', '标题与来源、更新时间', '一句话摘要', '适用条件 / 不适用条件', '步骤（编号）', '常见误区', '底部行动按钮'],
    acts: ['「用这个方法做一次决策」→ 进入该方法的结构化填写模板（P2 简版：3 个输入框 + 保存为决策记录）', '「收藏」→ 状态切换', '点击标签 → 回到列表并预置该筛选'],
    states: ['内容下线 → 显示「内容更新中」仅保留标题', '离线且未缓存 → 提示「联网后可读」', '保存决策记录后 → 按钮变为「查看这次决策」（P3）'],
    ac: ['所有方法文章结构一致（4 个固定区块）', '「用这个方法」能进入对应模板而非通用表单', '收藏状态与列表同步'],
    flow: 'F-10 决策向导'
  }
},
{
  id: 'XZ-03', name: '决策向导', mod: 'M7 选择', priority: 'P2', platforms: ['m'],
  nav: { title: '决策向导', back: true },
  body:
    '<div class="row" style="gap:6px;margin:4px 2px 16px">' +
      '<i style="flex:1;height:3px;border-radius:9px;background:var(--primary)"></i>' +
      '<i style="flex:1;height:3px;border-radius:9px;background:var(--primary)"></i>' +
      '<i style="flex:1;height:3px;border-radius:9px;background:#e6e8e2"></i></div>' +
    '<div class="tiny" style="color:var(--sand);letter-spacing:1px">第 2 步 / 共 3 步</div>' +
    '<div style="font-size:19px;font-weight:600;margin:8px 0 6px">你最在意什么？</div>' +
    '<div class="tiny muted" style="margin-bottom:16px">最多选 4 项，并标出其中的关键项。这一步决定给你推荐哪种方法。</div>' +
    '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:18px">' +
      ['收入','成长空间','稳定性','通勤距离','家人意见','时间自由','成就感','风险'].map(function (t, i) {
        var on = i < 4;
        return '<div style="padding:9px 14px;border-radius:11px;font-size:13px;border:1px solid ' +
          (on ? 'var(--primary)' : 'var(--line)') + ';background:' + (on ? 'var(--primary-soft)' : '#fff') +
          ';color:' + (on ? 'var(--primary)' : 'var(--ink2)') + '">' + t +
          (on && i < 2 ? ' <span class="tiny">关键</span>' : '') + '</div>';
      }).join('') + '</div>' +
    '<div class="sec-t"><span>关键项</span><span class="tiny muted">长按标签可设为关键</span></div>' +
    '<div class="card" style="padding:2px 14px">' +
      '<div class="list-row"><div style="flex:1" class="small">收入</div><span class="tag pri">关键</span></div>' +
      '<div class="list-row"><div style="flex:1" class="small">成长空间</div><span class="tag pri">关键</span></div>' +
      '<div class="list-row"><div style="flex:1" class="small">稳定性</div><span class="tag">一般</span></div>' +
      '<div class="list-row"><div style="flex:1" class="small">通勤距离</div><span class="tag">一般</span></div></div>' +
    '<div class="row" style="gap:8px;margin-top:18px"><button class="btn" style="flex:1">上一步</button>' +
      '<button class="btn pri" style="flex:2">推荐方法</button></div>' +
    '<div class="card flat" style="margin-top:16px">' +
      '<div class="row" style="gap:6px"><span class="dot"></span><span class="tiny muted">' +
      '已选 4 项 · 2 个关键项 · 将推荐「决策矩阵」</span></div></div>',
  note: {
    goal: '用最多 3 步、4 次输入，把「我不知道怎么选」推到「先用这个方法」。向导不是为了替用户决策，而是替用户选工具。',
    items: ['3 步进度指示', '第 1 步：描述你的选择（一句话）', '第 2 步：因素多选（≤4）+ 关键项标记', '第 3 步：主推方法卡 + 备选方法卡 + 推荐理由', '底部「开始执行」'],
    acts: ['长按标签 → 设为关键项（最多 2 个）', '「推荐方法」→ 按规则表匹配并展示结果', '「开始执行」→ 进入该方法模板（结构化输入）', '任意步骤可「上一步」返回修改'],
    states: ['未选择任何因素 → 「推荐方法」置灰', '无规则匹配 → 兜底推荐决策矩阵并说明原因', '超过 4 项 → 提示「因素太多反而难比较」并阻止继续添加', '中途退出 → 保存草稿，再次进入可继续'],
    ac: ['选择「因素 ≥ 4 且有关键项」→ 推荐决策矩阵', '选择「可逆 + 时间紧」→ 推荐快速试错', '3 步内一定能得到结果或兜底推荐'],
    flow: 'F-10 决策向导'
  }
},
{
  id: 'SJ-01', name: '时间方法库', mod: 'M8 时间', priority: 'P2', platforms: ['m'], tab: 'me',
  nav: { title: '时间', back: true, right: '搜索' },
  body:
    '<div class="chips"><span class="chip on">全部</span><span class="chip">专注</span><span class="chip">优先级</span>' +
      '<span class="chip">规划</span><span class="chip">精力</span></div>' +
    '<div class="sec-t"><span>我的常用</span><span class="tiny muted">按使用次数排序</span></div>' +
    '<div class="row" style="gap:9px;margin-bottom:6px;overflow-x:auto">' +
      '<div style="flex:0 0 128px;background:#fff;border:1px solid var(--line2);border-radius:14px;padding:12px">' +
        '<div style="font-size:15px">🍅</div><div class="small" style="font-weight:600;margin-top:6px">番茄工作法</div>' +
        '<div class="tiny muted" style="margin-top:3px">用过 24 次</div></div>' +
      '<div style="flex:0 0 128px;background:#fff;border:1px solid var(--line2);border-radius:14px;padding:12px">' +
        '<div style="font-size:15px">🧭</div><div class="small" style="font-weight:600;margin-top:6px">四象限</div>' +
        '<div class="tiny muted" style="margin-top:3px">用过 11 次</div></div>' +
      '<div style="flex:0 0 128px;background:#fff;border:1px solid var(--line2);border-radius:14px;padding:12px">' +
        '<div style="font-size:15px">🧱</div><div class="small" style="font-weight:600;margin-top:6px">时间块</div>' +
        '<div class="tiny muted" style="margin-top:3px">用过 7 次</div></div></div>' +
    '<div class="sec-t"><span>全部方法 10</span></div>' +
    '<div class="card">' +
      '<div class="between"><div class="row" style="gap:6px"><b class="small" style="font-size:14px">四象限法则</b>' +
        '<span class="tag pri">可套用</span></div><span class="tiny muted">2 分钟</span></div>' +
      '<div class="tiny muted" style="margin-top:6px;line-height:1.7">按「重要 / 紧急」两轴把事分四类，先做重要不紧急的那一格。</div>' +
      '<div class="row" style="gap:6px;margin-top:9px"><span class="tag">优先级</span><span class="tag">事情太多</span></div></div>' +
    '<div class="card">' +
      '<div class="between"><div class="row" style="gap:6px"><b class="small" style="font-size:14px">番茄工作法</b>' +
        '<span class="tag pri">可套用</span></div><span class="tiny muted">3 分钟</span></div>' +
      '<div class="tiny muted" style="margin-top:6px;line-height:1.7">25 分钟专注 + 5 分钟休息，用短周期对抗启动困难。</div>' +
      '<div class="row" style="gap:6px;margin-top:9px"><span class="tag">专注</span><span class="tag">拖延</span></div></div>' +
    '<div class="card">' +
      '<div class="between"><div class="row" style="gap:6px"><b class="small" style="font-size:14px">吃青蛙</b></div>' +
        '<span class="tiny muted">2 分钟</span></div>' +
      '<div class="tiny muted" style="margin-top:6px;line-height:1.7">每天先解决最难的那件事，剩下的都是下坡路。</div>' +
      '<div class="row" style="gap:6px;margin-top:9px"><span class="tag">优先级</span><span class="tag">畏难</span></div></div>' +
    '<div class="card">' +
      '<div class="between"><div class="row" style="gap:6px"><b class="small" style="font-size:14px">两分钟法则</b></div>' +
        '<span class="tiny muted">1 分钟</span></div>' +
      '<div class="tiny muted" style="margin-top:6px;line-height:1.7">两分钟内能做完的事，不要放进待办池，立刻做完。</div>' +
      '<div class="row" style="gap:6px;margin-top:9px"><span class="tag">拖延</span><span class="tag">小事堆积</span></div></div>' +
    '<div class="tiny muted" style="text-align:center;padding:12px 0">共 10 种方法 · 内容每季度更新</div>',
  note: {
    goal: '把时间管理方法整理成「症状 → 方法」的可检索结构，并支持一键套用成待办/项目。与「选择」的边界：这里讲怎么做，那里讲选哪个。',
    items: ['分类 chips（专注/优先级/规划/精力）', '我的常用（按使用次数）', '方法卡：名称、是否可套用、阅读时长、一句话、适用症状标签'],
    acts: ['点击方法卡 → SJ-02', '点击「我的常用」卡片 → 直接进入详情并定位到模板区', '右上「搜索」→ 关键词检索（P3）'],
    states: ['收藏/常用为空 → 隐藏该区块', '方法无模板 → 卡片不显示「可套用」标签', '内容为空 → 空态「内容准备中」'],
    ac: ['每个方法都有「适用症状」标签，可按症状找到方法', '有模板的方法显示「可套用」', '常用区按使用次数排序'],
    flow: 'F-11 套用时间方法模板'
  }
},
{
  id: 'SJ-02', name: '时间方法详情', mod: 'M8 时间', priority: 'P2', platforms: ['m'],
  nav: { title: '', back: true, right: '收藏' },
  body:
    '<div class="row" style="gap:6px;margin:2px 2px 8px"><span class="tag pri">优先级</span>' +
      '<span class="tag">2 分钟读完</span><span class="tag sand">事情太多</span></div>' +
    '<div style="font-size:21px;font-weight:600;line-height:1.4">四象限法则</div>' +
    '<div class="tiny muted" style="margin:8px 0 16px">来源：时间管理通用方法 · 更新于 2026.10</div>' +
    '<div class="card flat small" style="line-height:1.8">不是所有事都值得现在做。四象限的作用，是帮你把「忙」拆成四种不同性质的忙。</div>' +
    '<div class="sec-t"><span>四个格子</span></div>' +
    '<div class="grid2">' +
      '<div class="card" style="margin:0;border-color:#cfe0d9"><div class="tiny" style="color:var(--primary);font-weight:600">重要 · 紧急</div>' +
        '<div class="small" style="margin-top:4px">立刻做</div><div class="tiny muted" style="margin-top:2px">今天 18:00 的交付</div></div>' +
      '<div class="card" style="margin:0;border-color:#eae0cc"><div class="tiny" style="color:#8a6a2c;font-weight:600">重要 · 不紧急</div>' +
        '<div class="small" style="margin-top:4px">安排时间做</div><div class="tiny muted" style="margin-top:2px">运动、读书、复盘</div></div>' +
      '<div class="card" style="margin:0"><div class="tiny muted" style="font-weight:600">紧急 · 不重要</div>' +
        '<div class="small" style="margin-top:4px">尽量委托</div><div class="tiny muted" style="margin-top:2px">多数群消息</div></div>' +
      '<div class="card" style="margin:0"><div class="tiny muted" style="font-weight:600">不重要 · 不紧急</div>' +
        '<div class="small" style="margin-top:4px">可以不做</div><div class="tiny muted" style="margin-top:2px">无目的刷手机</div></div></div>' +
    '<div class="sec-t"><span>怎么做</span></div>' +
    '<div class="card small" style="line-height:1.9">1. 把池子里的事，一条条标上「重要 / 紧急」<br>' +
      '2. 先清「重要且紧急」，再固定每天 1 小时给「重要不紧急」<br>' +
      '3. 「紧急不重要」集中批量处理，能委托就委托<br>' +
      '4. 「都不」的，直接删掉</div>' +
    '<div class="sec-t"><span>套用模板</span></div>' +
    '<div class="card">' +
      '<div class="tiny muted">将生成 4 条待办，带对应标签</div>' +
      '<div class="row" style="gap:6px;margin-top:8px;flex-wrap:wrap"><span class="tag red">重要·紧急</span>' +
        '<span class="tag sand">重要·不紧急</span><span class="tag">紧急·不重要</span><span class="tag">都不</span></div>' +
      '<div class="tiny muted" style="margin-top:8px;line-height:1.7">生成后可逐条改名或删除，不会立刻进入今日三件事。</div>' +
      '<div class="row" style="gap:8px;margin-top:12px"><button class="btn" style="flex:1">先看的方法</button>' +
        '<button class="btn pri" style="flex:1.4">套用到我的计划</button></div></div>' +
    '<div class="tiny muted" style="text-align:center;padding:14px 0">已用过 11 次 · 上次 12 月 02 日</div>',
  note: {
    goal: '方法详情要能直接落到计划里。模板套用前必须预览，避免「点一下池子里多出四条垃圾待办」。',
    items: ['分类标签 / 阅读时长 / 适用症状', '标题 / 来源 / 更新日期', '原理（一句话）', '可视化结构（四象限格子）', '步骤', '模板预览（将生成几条、带什么标签）', '套用按钮'],
    acts: ['「套用到我的计划」→ 先弹出预览确认（可改标题、可取消某条）→ 写入 JH-01', '已存在同类条目 → 提示「已存在类似条目，是否跳过」', '「先看的方法」→ 回到方法库并高亮相关方法', '收藏'],
    states: ['无模板 → 隐藏「套用模板」整块', '重复套用 → 提示并允许跳过重复项', '写入后 → 按钮变「已套用 · 查看待办池」'],
    ac: ['套用后 JH-01 新增 4 条带标签的待办', '重复套用出现重复提示', '取消预览时不写入任何数据'],
    flow: 'F-11 套用时间方法模板'
  }
}
]);
})();
