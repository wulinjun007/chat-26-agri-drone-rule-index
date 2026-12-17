/* 资料索引、资质路径、回本计算的核心逻辑（零依赖，可在浏览器与 Node 里运行） */
(function (root, f) { var m = f(); if (typeof module === 'object' && module.exports) module.exports = m; else root.AgriCore = m; })(this, function () {
  'use strict';
  function day(s) { var p = String(s).split('-'); return Date.UTC(+p[0], +p[1] - 1, +p[2]); }
  function r2(x) { return Math.round(x * 100) / 100; }
  function statusAt(r, date, soon) {
    soon = soon == null ? 60 : +soon;
    if (r.expiredClaim) return '已过期（对话所述）';
    if (!r.effective && !r.expires) return '待核验';
    var t = day(date);
    if (r.effective && t < day(r.effective)) return '未生效';
    if (r.expires) { var e = day(r.expires); if (t > e) return '已过期'; if ((e - t) / 864e5 <= soon) return '即将到期'; }
    return '现行';
  }
  function isExpired(s) { return s.indexOf('已过期') === 0; }
  function pick(v) { return v && v !== '全部'; }
  function filter(rules, f) {
    f = f || {};
    return rules.filter(function (r) {
      if (pick(f.region) && r.region !== f.region && r.region !== '全国') return false;
      if (pick(f.purpose) && r.purposes.indexOf(f.purpose) < 0) return false;
      if (pick(f.cat) && r.cats.indexOf(f.cat) < 0) return false;
      if (pick(f.ind) && r.inds.indexOf(f.ind) < 0) return false;
      if (pick(f.verify) && r.verify !== f.verify) return false;
      return true;
    });
  }
  function split(rules, date, soon) {
    var cur = [], old = [];
    rules.forEach(function (r) { var s = statusAt(r, date, soon); (isExpired(s) ? old : cur).push({ rule: r, status: s }); });
    return { current: cur, expired: old };
  }
  function qual(x) {
    var fails = [];
    if (!x.agri) fails.push('不是专门用于植保、播种、投饵等农林牧渔作业的机型');
    if (!(+x.mtow > 0 && +x.mtow <= 150)) fails.push('最大起飞重量不在 0—150 kg 内');
    if (!x.area) fails.push('不在农林牧渔区域上方作业');
    if (!x.airspace) fails.push('不在适飞空域内');
    if (+x.height > 30) fails.push('最大飞行真高超过 30 米');
    if (+x.speed > 50) fails.push('最大平飞速度超过 50 km/h');
    if (+x.radius > 2000) fails.push('最大飞行半径超过 2000 米');
    var regular = !fails.length, need = [], notes = [];
    if (regular) {
      need.push({ t: '作业人员不需要操控员执照；由农用无人机生产者培训考核，合格后取得操作证（长期有效）', s: '条例第十六条；培训管理规定第七条' });
      need.push({ t: '不需要运营合格证、通用航空经营许可证和运行合格证', s: '条例；运行规则第92.603条' });
      need.push({ t: '不需要向空中交通管理机构提出飞行活动申请', s: '条例第三十一条' });
      need.push({ t: '运行人指定作业负责人，保存作业记录', s: '运行规则第92.635条' });
    } else {
      need.push({ t: '操控小型、中型、大型机需取得民航局操控员执照；有效期 6 年，期满 30 个工作日前申请重新颁发', s: '条例第十六条；运行规则第92.61、92.63条' });
      need.push({ t: '除微型机等情形外，一般需经运营安全评估取得运营合格证', s: '运行规则第92.603条' });
      need.push({ t: '一般需在拟飞行前 1 日 12 时前提出飞行活动申请（第三十一条列有例外）', s: '条例第二十六、三十一条' });
    }
    need.push({ t: '所有者实名登记', s: '条例第十条' });
    var ins = !!x.commercial || ['小型', '中型', '大型'].indexOf(x.size) >= 0;
    need.push({ t: ins ? '应当依法投保责任保险' : '按你的选择（非经营性、微型或轻型）不强制投保责任保险', s: '条例第十二条' });
    var m = +x.mtow, minSize = m > 150 ? '大型' : m > 25 ? '中型' : m > 7 ? '小型' : null, ORD = ['微型', '轻型', '小型', '中型', '大型'];
    if (minSize && ORD.indexOf(x.size) < ORD.indexOf(minSize)) notes.push('机型分类和重量对不上：按条例附则，最大起飞重量 ' + m + ' kg 至少是「' + minSize + '」，你选的是「' + x.size + '」。保险等结论按你选的分类算，请核对产品标注。');
    if (regular && x.commercial) notes.push('对话说「商业经营」要 CAAC 执照；条例第十六条对常规农用作业人员没有区分经营与否，按条文不需要执照，但经营性飞行要投保。');
    if (!regular) notes.push('对话说执照「每 2 年审验」，本站抓取的运行规则全文里没有这个说法，未核验。');
    return { regular: regular, fails: fails, need: need, notes: notes, insurance: ins };
  }
  function hubeiSubsidy(L) { L = +L; if (!(L >= 10)) return 0; if (L < 20) return 4000; if (L < 30) return 6000; if (L < 50) return 8000; return 10400; }
  function payback(x) {
    var price = +x.price, sub = +x.subsidy || 0, mu = +x.mu, up = +x.unitPrice, c = +x.costPerMu;
    if (!(price > 0) || !(mu > 0) || !(up >= 0) || !(c >= 0) || sub < 0) return null;
    var net = Math.max(price - sub, 0), m = r2(up - c), annual = Math.round(mu * m);
    return { net: net, marginPerMu: m, annual: annual, years: annual > 0 ? Math.round(net / annual * 10) / 10 : null, breakEvenMu: m > 0 ? Math.ceil(net / m) : null };
  }
  function chatMargins(cost, lo, hi) { return { lo: r2(lo - cost), hi: r2(hi - cost) }; }
  function toCSV(rows) {
    var head = ['名称', '发布机关', '类型', '生效', '到期', '地区', '使用目的', '设备类别', '应用行业', '状态', '核验', '官方链接'];
    var q = function (v) { v = String(v == null ? '' : v); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
    return [head.join(',')].concat(rows.map(function (x) { var r = x.rule;
      return [r.name, r.org, r.kind, r.effText || r.effective || '', r.expText || r.expires || '', r.region, r.purposes.join('/'), r.cats.join('/'), r.inds.join('/'), x.status, r.verify, r.url || ''].map(q).join(','); })).join('\n');
  }
  return { statusAt: statusAt, filter: filter, split: split, qual: qual, hubeiSubsidy: hubeiSubsidy, payback: payback, chatMargins: chatMargins, toCSV: toCSV };
});
