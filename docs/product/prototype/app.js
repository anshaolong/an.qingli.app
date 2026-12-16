/* 清砾原型 · 渲染内核 */
window.SCREENS = window.SCREENS || [];
window.reg = function (list) { list.forEach(function (s) { window.SCREENS.push(s); }); };

var MOD_ORDER = ['G 全局', 'M1 金句', 'M2 项目', 'M3 资产', 'M4 财务', 'M5 健康', 'M6 禀赋', 'M7 选择', 'M8 时间', 'M9 计划', 'D5 我的', 'Web 端'];

var ICON = {
  today: '<svg viewBox="0 0 24 24"><path d="M12 3.2 4.5 9v11h15V9L12 3.2Z"/><path d="M9.5 20v-5.4h5V20"/></svg>',
  plan: '<svg viewBox="0 0 24 24"><path d="M7 4.5h10a1.5 1.5 0 0 1 1.5 1.5v14L12 16.4 5.5 20V6A1.5 1.5 0 0 1 7 4.5Z"/><path d="M9 9h6"/></svg>',
  project: '<svg viewBox="0 0 24 24"><path d="M4 19V5"/><path d="M4 19h16"/><rect x="7" y="8" width="4" height="7" rx="1.2"/><rect x="14" y="11" width="4" height="4" rx="1.2"/></svg>',
  home: '<svg viewBox="0 0 24 24"><rect x="3.5" y="4" width="17" height="16" rx="3"/><path d="M3.5 9h17"/><path d="M8 4v5"/></svg>',
  me: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8.5" r="3.4"/><path d="M5.5 20c.6-3.6 3.2-5.6 6.5-5.6s5.9 2 6.5 5.6"/></svg>'
};

function sb() {
  return '<div class="sb"><span>9:41</span><span class="ic"><i class="sig"></i><i class="wifi"></i><i class="bat"></i></span></div>';
}
function tabbar(active) {
  var items = [
    ['today', '今日'], ['plan', '计划'], ['project', '项目'], ['home', '家底'], ['me', '我的']
  ];
  return '<div class="tabs">' + items.map(function (it) {
    return '<div class="tab ' + (it[0] === active ? 'on' : '') + '">' + ICON[it[0]] + '<span>' + it[1] + '</span></div>';
  }).join('') + '</div>';
}
function nav(o) {
  if (!o) return '';
  return '<div class="nav">' +
    (o.back ? '<div class="back">‹</div>' : '') +
    '<div class="t">' + (o.title || '') + '</div>' +
    (o.right ? '<div class="r">' + o.right + '</div>' : '') + '</div>';
}
/* Web 端外壳 */
function wshell(active, content) {
  var navs = [
    ['今日', [['今日', 'today'], ['金句库', 'quote']]],
    ['推进', [['计划', 'plan'], ['项目', 'project']]],
    ['家底', [['资产', 'assets'], ['财务', 'finance']]],
    ['成长', [['健康', 'health'], ['禀赋', 'talent'], ['选择', 'choice'], ['时间', 'time']]],
    ['系统', [['设置', 'settings']]]
  ];
  var side = navs.map(function (g) {
    return '<div class="g">' + g[0] + '</div>' + g[1].map(function (i) {
      return '<a class="' + (i[1] === active ? 'on' : '') + '">' + i[0] + '</a>';
    }).join('');
  }).join('');
  return '<div class="webshell"><div class="ws"><div class="lg"><i></i>清砾</div>' + side + '</div>' +
    '<div class="wm">' + content + '</div></div>';
}

var PLAT = 'm';
var SCOPE = 'p0';
function go(id) { location.hash = '#/' + id; }
function currentScreen() {
  var id = (location.hash || '').replace('#/', '');
  var s = null;
  for (var i = 0; i < SCREENS.length; i++) if (SCREENS[i].id === id) s = SCREENS[i];
  return s;
}
function listFor(plat) {
  return SCREENS.filter(function (s) {
    var okPlat = (s.platforms || ['m']).indexOf(plat) >= 0;
    var okScope = SCOPE === 'all' || (s.priority || 'P0') === 'P0';
    return okPlat && okScope;
  });
}
function buildSidebar() {
  var groups = {};
  listFor(PLAT).forEach(function (s) { (groups[s.mod] = groups[s.mod] || []).push(s); });
  var html = MOD_ORDER.filter(function (m) { return groups[m]; }).map(function (m) {
    return '<div class="sb-group"><div class="gt"><span>' + m + '</span><em>' + groups[m].length + '</em></div>' +
      groups[m].map(function (s) {
        return '<div class="sb-item" data-id="' + s.id + '"><span class="code">' + s.id + '</span><span>' + s.name + '</span></div>';
      }).join('') + '</div>';
  }).join('');
  document.getElementById('sidebar').innerHTML = html;
}
function noteHtml(s) {
  var n = s.note || {};
  function ul(arr) {
    if (!arr || !arr.length) return '<p class="muted">—</p>';
    return '<ul>' + arr.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>';
  }
  var plat = (s.platforms || ['m']).map(function (p) { return p === 'm' ? '移动端' : 'Web 端'; }).join(' / ');
  return '<div class="nh"><span class="cid">' + s.id + '</span><h3>' + s.name + '</h3></div>' +
    '<div class="pills"><span class="tag pri">' + (s.priority || 'P0') + '</span><span class="tag">' + s.mod + '</span>' +
    '<span class="tag sand">' + plat + '</span></div>' +
    '<section><h4>页面目的</h4><p>' + (n.goal || '') + '</p></section>' +
    '<section><h4>信息项</h4>' + ul(n.items) + '</section>' +
    '<section><h4>关键交互</h4>' + ul(n.acts) + '</section>' +
    '<section><h4>状态与边界</h4>' + ul(n.states) + '</section>' +
    '<section><h4>验收要点</h4>' + ul(n.ac) + '</section>' +
    '<section><h4>关联流程</h4><div class="flow">' + (n.flow || '—') + '</div></section>' +
    '<div class="hint">← → 键切换页面</div>';
}
function render() {
  var s = currentScreen();
  if (!s) { location.hash = '#/' + SCREENS[0].id; return; }
  var isWeb = (s.platforms || ['m']).indexOf('w') >= 0;
  var host = document.getElementById('canvas');
  var inner;
  if (isWeb) {
    inner = '<div class="device w"><div class="screen" style="border-radius:0">' + s.body + '</div></div>';
  } else {
    inner = '<div class="device m"><div class="screen">' + (s.bare ? '' : sb()) +
      (s.nav === null ? '' : nav(s.nav)) +
      '<div class="body">' + s.body + '</div>' +
      (s.tab ? tabbar(s.tab) : '') + '</div></div>';
  }
  host.innerHTML = '<div class="canvas-head"><div><h2>' + s.name + '</h2>' +
    '<div class="meta">' + s.id + ' · ' + s.mod + ' · ' + (s.priority || 'P0') +
    ((s.priority || 'P0') === 'P0' ? ' · 首版实现' : ' · 首版不实现（设计储备）') + '</div></div>' +
    '<div class="meta">' + (isWeb ? 'Web 端 1180×730' : '移动端 390×844') + '</div></div>' +
    '<div class="device-wrap">' + inner + '</div>';
  document.getElementById('notes').innerHTML = noteHtml(s);
  Array.prototype.forEach.call(document.querySelectorAll('.sb-item'), function (el) {
    el.classList.toggle('on', el.getAttribute('data-id') === s.id);
  });
  var on = document.querySelector('.sb-item.on');
  if (on) on.scrollIntoView({ block: 'nearest' });
  document.getElementById('canvas').scrollTop = 0;
}
window.__boot = function () {
  buildSidebar();
  document.getElementById('sidebar').addEventListener('click', function (e) {
    var it = e.target.closest('.sb-item');
    if (it) go(it.getAttribute('data-id'));
  });
  document.getElementById('platformSwitch').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    PLAT = b.getAttribute('data-p');
    Array.prototype.forEach.call(this.querySelectorAll('button'), function (x) { x.classList.toggle('on', x === b); });
    buildSidebar();
    var list = listFor(PLAT);
    if (location.hash === '#/' + list[0].id) render();
    else go(list[0].id);
  });
  var scopeWrap = document.getElementById('scopeSwitch');
  if (scopeWrap) scopeWrap.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    SCOPE = b.getAttribute('data-s');
    Array.prototype.forEach.call(this.querySelectorAll('button'), function (x) { x.classList.toggle('on', x === b); });
    buildSidebar();
    var list = listFor(PLAT);
    if (list.indexOf(currentScreen()) < 0) go(list[0].id);
  });
  window.addEventListener('hashchange', render);
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    var list = listFor(PLAT);
    var s = currentScreen(); if (!s) return;
    var i = list.indexOf(s);
    var n = e.key === 'ArrowRight' ? i + 1 : i - 1;
    if (n >= 0 && n < list.length) go(list[n].id);
  });
  if (!location.hash) location.hash = '#/' + SCREENS[0].id;
  else render();
};
