/* 资料索引数据。verify: site=本站核验（抓取官方页面原文）；partial=部分核验；chat=来源：用户 Grok 对话，未独立核验 */
(function (root) {
  var CHAT = '来源：用户 Grok 对话，未独立核验';
  var ALLP = ['植保喷洒', '播种撒肥', '吊运', '监测测绘'];
  var ALLI = ['大田', '经济作物', '水产', '林业'];
  var RULES = [
    { id: 'r01', name: '无人驾驶航空器飞行管理暂行条例', org: '国务院、中央军委（国令第761号）', kind: '行政法规', effective: '2024-01-01', expires: null, region: '全国',
      scope: '境内无人驾驶航空器飞行及有关活动。最大起飞重量不超过 150 kg 的农用机在农林牧渔区域上方的适飞空域内作业（常规农用作业）：免运营合格证，免飞行活动申请，作业人员不需要执照、凭生产者颁发的操作证书。',
      purposes: ALLP, cats: ['常规农用（≤150 kg）', '超出常规农用'], inds: ALLI, url: 'https://www.gov.cn/zhengce/zhengceku/202306/content_6888800.htm', verify: 'site',
      note: '第十条 实名登记；第十二条 责任保险；第十六条 执照与常规农用例外；第三十一条 免申请情形；附则 农用无人驾驶航空器定义（真高≤30 m、平飞≤50 km/h、半径≤2000 m）' },
    { id: 'r02', name: '民用无人驾驶航空器运行安全管理规则', org: '交通运输部（交通运输部令2024年第1号）', kind: '部门规章', effective: '2024-01-01', expires: null, region: '全国',
      scope: '民用无人驾驶航空器的操控员执照、运营合格证与运行要求。常规农用作业免运营合格证（第92.603条），但运行人要指定作业负责人并保存记录（第92.635条）。',
      purposes: ALLP, cats: ['常规农用（≤150 kg）', '超出常规农用'], inds: ALLI, url: 'https://www.gov.cn/zhengce/202401/content_6924198.htm', verify: 'site',
      note: '第92.61条 操控员执照有效期 6 年；第92.63条 期满 30 个工作日前申请重新颁发' },
    { id: 'r03', name: '农用无人驾驶航空器操控员培训管理规定（试行）', org: '农业农村部', kind: '规范性文件', effective: '2025-01-23', expires: null, region: '全国',
      scope: '由农用无人驾驶航空器生产者组织培训考核（理论、基础操作、田间与水面作业三科），合格后由生产者颁发操作证，长期有效。',
      purposes: ['植保喷洒', '播种撒肥'], cats: ['常规农用（≤150 kg）'], inds: ALLI, url: 'https://www.moa.gov.cn/ztzl/zhnyzxd/zcfg/bmzc/202503/t20250314_6471783.htm', verify: 'site',
      note: '第七条 操作证长期有效；第八条 已持证者到其他企业培训可免理论部分；第九条 施行前的有效操作证继续有效' },
    { id: 'r04', name: '2024—2026年农机购置与应用补贴实施意见（农办机〔2024〕3号）', org: '农业农村部办公厅、财政部办公厅', kind: '规范性文件', effective: null, effText: '2024 年（按文号）', expires: '2026-12-31', expText: '2026-12-31（推断：按文件名「2024—2026年」）', region: '全国',
      scope: '农机购置与应用补贴的总框架；植保无人机按药液箱额定容量分档，各省可测算调整档次补贴额。',
      purposes: ['植保喷洒', '播种撒肥'], cats: ['常规农用（≤150 kg）'], inds: ['大田', '经济作物'], url: 'https://www.hbqj.gov.cn/ylhq/zfxxgk/fdzdgknr/ggzypz_36251/snbt_36257/202602/t20260210_5874937.html', verify: 'partial',
      note: '本站只在湖北公示里核对了文件名和文号，原文没有抓取；链接指向引用它的湖北公示' },
    { id: 'r05', name: '湖北：调整农用（植保）无人驾驶航空器等机具补贴额一览表（公示）', org: '湖北省农业农村厅（潜江市政府网站转载）', kind: '地方公示', effective: '2026-01-28', effText: '2026-01-28（公示日期）', expires: '2026-12-31', expText: '2026-12-31（推断：随 2024—2026 实施意见）', region: '湖北',
      scope: '多旋翼植保无人机中央补贴额：10—20L 4000 元；20—30L 6000 元；30—50L 8000 元；50L 及以上 10400 元。公示期 5 个工作日，以正式发布为准。',
      purposes: ['植保喷洒', '播种撒肥'], cats: ['常规农用（≤150 kg）'], inds: ['大田', '经济作物'], url: 'https://www.hbqj.gov.cn/ylhq/zfxxgk/fdzdgknr/ggzypz_36251/snbt_36257/202602/t20260210_5874937.html', verify: 'site',
      note: '页面只写「调整补贴额」，没有列调整前的数，看不出是上调还是下调' },
    { id: 'r06', name: '条例施行前的空域申请规则（对话称「预2024空域申请规则」）', org: '（对话未给出）', kind: '旧规则', effective: null, expires: null, expiredClaim: true, region: '全国',
      scope: '对话说已过期、单独标识；具体是哪份文件、何时废止，对话没有写。', purposes: ALLP, cats: ['常规农用（≤150 kg）', '超出常规农用'], inds: ALLI, url: null, verify: 'chat', note: CHAT },
    { id: 'r07', name: '旧 AOPA 驾驶员合格证体系（对话所述）', org: '（对话未给出）', kind: '旧体系', effective: null, expires: null, expiredClaim: true, region: '全国',
      scope: '对话说已过期、单独标识；未给出停止的依据和日期。', purposes: ALLP, cats: ['超出常规农用'], inds: ALLI, url: null, verify: 'chat', note: CHAT },
    { id: 'r08', name: '四川：2027 年目标（对话所述）', org: '（对话未给出）', kind: '地方规划', effective: null, expires: null, region: '四川',
      scope: '对话只提到「四川2027目标」，没有内容、文号和链接。', purposes: ['植保喷洒'], cats: ['常规农用（≤150 kg）'], inds: ['大田'], url: null, verify: 'chat', note: CHAT },
    { id: 'r09', name: '广东：补贴额一览表（对话所述）', org: '（对话未给出）', kind: '地方补贴', effective: null, expires: null, region: '广东',
      scope: '对话说有广东补贴表，没有给出档次金额和链接。', purposes: ['植保喷洒'], cats: ['常规农用（≤150 kg）'], inds: ['大田', '经济作物'], url: null, verify: 'chat', note: CHAT },
    { id: 'r10', name: '上海：地方配套（对话所述）', org: '（对话未给出）', kind: '地方补贴', effective: null, expires: null, region: '上海',
      scope: '对话说上海有配套政策，没有给出内容和链接。', purposes: ['植保喷洒'], cats: ['常规农用（≤150 kg）'], inds: ['大田'], url: null, verify: 'chat', note: CHAT }
  ];
  var CLAIMS = [
    { claim: '常规农用作业（≤150 kg、农林牧渔区域适飞空域）不需要执照，由生产者培训考核颁发操作证，长期有效；培训规定 2025-01-23 起施行', verdict: '一致', basis: '条例第十六条；培训管理规定第七、九条' },
    { claim: '超出豁免的「商业经营」需要 CAAC 执照', verdict: '不一致', basis: '条例第十六条对常规农用作业人员没有区分经营与否；经营性只影响第十二条责任保险' },
    { claim: '执照有效期 6 年', verdict: '一致', basis: '运行规则第92.61条' },
    { claim: '执照「每 2 年审验」', verdict: '未核验', basis: '本站抓取的运行规则全文中没有「审验」一词' },
    { claim: '基础要求是实名登记 + 责任保险，依据条例（2024-01-01 起施行）', verdict: '部分一致', basis: '实名登记见第十条；责任保险按第十二条只针对经营性飞行和小型及以上非经营性飞行' },
    { claim: '补贴 2024—2026 年按药箱容量分档，各省可调整，湖北 2026 年已下调', verdict: '部分一致', basis: '湖北公示确认按药箱分档、2026-01-28 调整；页面没有调整前的数，「下调」看不出来' },
    { claim: '中央补贴最高约 6000—14400 元', verdict: '未核验', basis: '湖北调整后四档为 4000/6000/8000/10400 元，与这个区间对不上；其他省份未核' },
    { claim: '主流植保机套装约 3.2—6 万元；无人机作业约 8 元/亩；飞防服务 3.5—10 元/亩', verdict: '未核验', basis: CHAT }
  ];
  var CHATNUM = { kitLo: 32000, kitHi: 60000, costPerMu: 8, priceLo: 3.5, priceHi: 10, src: CHAT };
  var D = { RULES: RULES, CLAIMS: CLAIMS, CHATNUM: CHATNUM, CHAT: CHAT, PURPOSES: ALLP, INDS: ALLI };
  if (typeof module === 'object' && module.exports) module.exports = D; else root.AGRI = D;
})(this);
