(function () {
  'use strict';
  var C = window.AgriCore, A = window.AGRI, $ = function (s) { return document.querySelector(s); };
  var KEY = 'chat26-state-v1';
  var IDS = ['f-region', 'f-purpose', 'f-cat', 'f-ind', 'f-verify', 'f-date', 'f-soon', 'q-agri', 'q-mtow', 'q-size', 'q-height', 'q-speed', 'q-radius', 'q-area', 'q-air', 'q-com', 'c-price', 'c-tank', 'c-sub', 'c-mu', 'c-up', 'c-cost'];
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function val(id) { var e = document.getElementById(id); return e.type === 'checkbox' ? e.checked : e.value; }
  function save() { var o = {}; IDS.forEach(function (id) { o[id] = val(id); }); try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }
  function load() { var o; try { o = JSON.parse(localStorage.getItem(KEY)); } catch (e) {} if (!o) return;
    IDS.forEach(function (id) { var e = document.getElementById(id); if (!(id in o)) return; if (e.type === 'checkbox') e.checked = !!o[id]; else e.value = o[id]; }); }
  var VER = { site: '本站核验', partial: '部分核验', chat: '对话所述，未核验' };
  var lastRows = [];
  function dt(t) { t = esc(t); var m = t.match(/^(\d{4}-\d{2}-\d{2})(.*)$/); return m ? '<span class="nw">' + m[1] + '</span>' + (m[2] ? '<br><small>' + m[2] + '</small>' : '') : t; }
  function stCls(s) { return s === '现行' ? 'ok' : s === '即将到期' ? 'soon' : s === '未生效' ? 'pend' : s.indexOf('已过期') === 0 ? 'exp' : 'tbd'; }
  function drawIdx() {
    var f = { region: val('f-region'), purpose: val('f-purpose'), cat: val('f-cat'), ind: val('f-ind'), verify: val('f-verify') };
    var date = val('f-date') || '2026-12-17';
    var sp = C.split(C.filter(A.RULES, f), date, val('f-soon'));
    lastRows = sp.current.concat(sp.expired);
    $('#idx tbody').innerHTML = sp.current.map(function (x) { var r = x.rule;
      return '<tr data-id="' + r.id + '"><td><b>' + (r.url ? '<a href="' + esc(r.url) + '" rel="noopener">' + esc(r.name) + '</a>' : esc(r.name)) + '</b><br><small>' + esc(r.org) + ' · ' + esc(r.kind) + '</small></td><td>' + dt(r.effText || r.effective || '—') + '</td><td>' + dt(r.expText || r.expires || (r.verify === 'chat' ? '—' : '未规定期限')) + '</td><td>' + esc(r.region) + '</td><td>' + esc(r.scope) + '<br><small>' + esc(r.note) + '</small></td><td><span class="st ' + stCls(x.status) + '">' + esc(x.status) + '</span></td><td><span class="vf ' + r.verify + '">' + VER[r.verify] + '</span></td></tr>'; }).join('') || '<tr><td colspan="7">没有符合条件的资料</td></tr>';
    $('#old tbody').innerHTML = sp.expired.map(function (x) { var r = x.rule;
      return '<tr data-id="' + r.id + '"><td>' + esc(r.name) + '</td><td><span class="st exp">' + esc(x.status) + '</span></td><td>' + (r.expires && !r.expiredClaim ? '<b>到期日 ' + esc(r.expires) + ' 已过（按所选日期 ' + esc(date) + '）</b><br>' : '') + esc(r.scope) + (r.verify === 'chat' ? '<br><small>' + esc(A.CHAT) + '</small>' : '') + '</td></tr>'; }).join('') || '<tr><td colspan="3">按所选日期没有过期资料</td></tr>';
    var n = { '现行': 0, '即将到期': 0, '待核验': 0, '未生效': 0 };
    sp.current.forEach(function (x) { n[x.status] = (n[x.status] || 0) + 1; });
    $('#idx-count').textContent = '按 ' + date + ' 判断：现行 ' + n['现行'] + ' 条，即将到期 ' + n['即将到期'] + ' 条，未生效 ' + n['未生效'] + ' 条，待核验 ' + n['待核验'] + ' 条，过期 ' + sp.expired.length + ' 条。';
  }
  function drawQual() {
    var q = C.qual({ agri: val('q-agri'), mtow: val('q-mtow'), size: val('q-size'), height: val('q-height'), speed: val('q-speed'), radius: val('q-radius'), area: val('q-area'), airspace: val('q-air'), commercial: val('q-com') });
    $('#q-out').innerHTML = '<p class="verdict ' + (q.regular ? 'yes' : 'no') + '">' + (q.regular ? '属于常规农用作业' : '不属于常规农用作业') + '</p>' +
      (q.fails.length ? '<p>原因：' + q.fails.map(esc).join('；') + '。</p>' : '') +
      '<ol class="need">' + q.need.map(function (n) { return '<li>' + esc(n.t) + ' <small>（' + esc(n.s) + '）</small></li>'; }).join('') + '</ol>' +
      q.notes.map(function (t) { return '<p class="warn">' + esc(t) + '</p>'; }).join('');
  }
  function fmt(x) { return Number(x).toLocaleString('zh-CN'); }
  function drawCost(fromTank) {
    var h = C.hubeiSubsidy(val('c-tank'));
    if (fromTank) document.getElementById('c-sub').value = h;
    $('#c-subhint').textContent = h ? '湖北公示档次：' + fmt(h) + ' 元' : '湖北公示四档从 10L 起，这个容量没有对应档次';
    var p = C.payback({ price: val('c-price'), subsidy: val('c-sub'), mu: val('c-mu'), unitPrice: val('c-up'), costPerMu: val('c-cost') });
    if (!p) { $('#c-out').innerHTML = '<p class="warn">请填正数。</p>'; return; }
    $('#c-out').innerHTML = '<table class="spec mini"><tr><th>补贴后自付</th><td>' + fmt(p.net) + ' 元</td></tr><tr><th>每亩毛利</th><td>' + p.marginPerMu + ' 元</td></tr><tr><th>一年毛利</th><td>' + fmt(p.annual) + ' 元</td></tr><tr><th>回本</th><td>' + (p.years == null ? '每亩毛利不为正，回不了本' : p.years + ' 年（累计约 ' + fmt(p.breakEvenMu) + ' 亩）') + '</td></tr></table><p class="fine">没算电池更换、维修、保险、资金成本，回本时间只会更长。</p>';
  }
  function drawChat() {
    var N = A.CHATNUM, m = C.chatMargins(N.costPerMu, N.priceLo, N.priceHi);
    $('#c-chat').innerHTML = '<h3>复算对话里的数字</h3><p>对话说无人机作业约 ' + N.costPerMu + ' 元/亩（含折旧），飞防服务价 ' + N.priceLo + '—' + N.priceHi + ' 元/亩。两个数放在一起：每亩利润在 <b>' + m.lo + '</b> 到 <b>+' + m.hi + '</b> 元之间，价格低于 ' + N.costPerMu + ' 元的那一段是亏的。两个数可能口径不同（是否含药剂），对话没说明。</p><p class="src">' + esc(N.src) + '</p>';
  }
  function drawClaims() {
    var cls = { '一致': 'ok', '部分一致': 'soon', '不一致': 'exp', '未核验': 'tbd' };
    $('#claims tbody').innerHTML = A.CLAIMS.map(function (c) { return '<tr><td>' + esc(c.claim) + '</td><td><span class="st ' + cls[c.verdict] + '">' + esc(c.verdict) + '</span></td><td>' + esc(c.basis) + '</td></tr>'; }).join('');
  }
  function all(e) { var id = e && e.target && e.target.id; drawIdx(); drawQual(); drawCost(id === 'c-tank'); save(); }
  load();
  ['filters', 'q-form', 'c-form'].forEach(function (id) { var f = document.getElementById(id); f.addEventListener('input', all); f.addEventListener('change', all); });
  $('#b-csv').addEventListener('click', function () {
    var b = new Blob(['\ufeff' + C.toCSV(lastRows)], { type: 'text/csv;charset=utf-8' });
    var a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'agri-drone-rule-index.csv'; document.body.appendChild(a); a.click(); a.remove();
  });
  drawIdx(); drawQual(); drawCost(false); drawChat(); drawClaims();
})();
