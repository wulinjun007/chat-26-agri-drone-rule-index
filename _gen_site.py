# -*- coding: utf-8 -*-
import sys, json, os, re
sys.path.insert(0, '/workspace/chat-sites/_shared2526')
from common import *
LIC_NOTE['mavlink/mavlink'] = 'GitHub 未识别（NOASSERTION），读仓库 COPYING 原文'
ROOT = '/workspace/chat-sites/26-agri-drone-rule-index'
REPOS = [
 ('simonw/datasette', 32, 26, 14, 10, '实测通过', '把 CSV / SQLite 发布成可查询的网页和 JSON 接口', 't3：导入索引 10 行，按地区=湖北查到 1 行'),
 ('dgtlmoon/changedetection.io', 31, 22, 18, 9, '实测受限', '监控网页变化并提醒', '服务端应用，未在本机部署；用于盯官方政策页面'),
 ('frictionlessdata/frictionless-py', 30, 24, 16, 9, '实测通过', '用 schema 校验表格数据', 't3：正确表 0 错误；改坏的表抓出 2 处'),
 ('farmOS/farmOS', 26, 22, 14, 7, '源码或文档可见', '农场作业记录系统', '飞防作业记录、地块'),
 ('mavlink/qgroundcontrol', 20, 18, 12, 9, '源码或文档可见', '地面站：航线规划', ''),
 ('qgis/QGIS', 20, 18, 12, 8, '源码或文档可见', 'GIS：地块面积、作业范围', ''),
 ('OpenDroneMap/WebODM', 22, 20, 12, 7, '源码或文档可见', '航拍影像处理网页端', '仓库已迁到 WebODM/WebODM；AGPL'),
 ('OpenDroneMap/ODM', 20, 18, 12, 7, '源码或文档可见', '航拍影像生成正射图', 'AGPL'),
 ('PX4/PX4-Autopilot', 16, 16, 12, 10, '源码或文档可见', '飞控固件', ''),
 ('ArduPilot/MissionPlanner', 18, 16, 12, 7, '源码或文档可见', '地面站（Windows）', ''),
 ('ArduPilot/ardupilot', 16, 16, 12, 8, '源码或文档可见', '飞控固件', ''),
 ('microsoft/farmvibes-ai', 18, 16, 10, 7, '源码或文档可见', '农业遥感数据融合', ''),
 ('mavlink/MAVSDK', 14, 16, 10, 9, '源码或文档可见', '无人机控制 SDK', ''),
 ('mavlink/mavlink', 14, 16, 10, 8, '源码或文档可见', '无人机通信协议', ''),
 ('FarmBot/Farmbot-Web-App', 12, 14, 10, 8, '源码或文档可见', '小型农机器人控制网页', ''),
 ('ArduPilot/MAVProxy', 12, 14, 10, 7, '源码或文档可见', '命令行地面站', ''),
 ('dronekit/dronekit-python', 12, 14, 8, 5, '源码或文档可见', 'Python 无人机控制库', '最近提交 2024-05'),
]
P = dict(bg='#fbfaf5', ink='#161616', ink2='#3d3b36', accent='#c0392b', soft='#ecebe3', soft2='#4d4b45', ok='#2e6b30', warn='#7a5200', font='Noto Sans CJK SC, PingFang SC, sans-serif', stroke=3)
rs = rows(REPOS)
os.makedirs(ROOT + '/media/repos', exist_ok=True)
for x in rs: open(ROOT + '/media/repos/%02d.svg' % x['rank'], 'w').write(repo_svg(x, P))
open(ROOT + '/media/branches.svg', 'w').write(branches_svg('一条规则更新的三条分支', dict(start='监控发现官方页面变了',
  normal=['人工打开原文核对', '更新生效 / 到期日期', 'schema 校验通过', '发布并记核验日期'],
  timeout=['7 天内没人复核（建议值）', '该条标「待复核」', '判定里不再引用', '提醒维护人'],
  back=['校验不通过或原文不符', '退回修改', '重新核对原文', '记录改了什么']), P))
os.makedirs(ROOT + '/samples', exist_ok=True)
json.dump(rs, open(ROOT + '/samples/ranked-repos.json', 'w'), ensure_ascii=False, indent=1)
json.dump({k: RAW[k] for k in [r[0] for r in REPOS]}, open(ROOT + '/samples/raw-info.json', 'w'), ensure_ascii=False, indent=1)
def J(p):
    try: return json.load(open(ROOT + '/trials/' + p))
    except Exception: return None
t3 = J('t3_result.json')
t1 = J('t1_result.json'); t1l = J('t1_live_result.json'); t5 = J('t5_result.json'); t5l = J('t5_live_result.json')
top3 = []
if t3:
    ds = t3['datasette']; fl = t3['frictionless']
    top3.append('1. **simonw/datasette — 实测通过**。命令：pip install datasette sqlite-utils && cd trials/t3 && sh run_t3.sh <venv 的 bin 目录>。把索引导出成 CSV（node export_csv.cjs），用 sqlite-utils 导入 SQLite，再用 datasette --get 不起服务直接查：按「地区=湖北」查到 %d 行；按状态分组：%s。datasette %s。' % (ds['hubei_rows'], '、'.join('%s %d' % (x['状态'], x['n']) for x in ds['status_counts']), ds['version']))
    top3.append('2. **dgtlmoon/changedetection.io — 实测受限**。原因：它是要长期运行的服务端应用，本站不在这台机器上部署服务，也不对政府网站做持续抓取。可复制命令（在你自己的电脑上，来自官方 README）：docker run -d --restart always -p "127.0.0.1:5000:5000" -v datastore-volume:/datastore --name changedetection.io docker.io/dgtlmoon/changedetection.io ，然后打开 http://127.0.0.1:5000 ，把 A 区每条规则的官方链接加进去，检查间隔建议设为每天一次以内（建议值），遵守对方网站的 robots.txt。许可 Apache-2.0。')
    top3.append('3. **frictionlessdata/frictionless-py — 实测通过**。命令同上（pip install frictionless）。按 trials/t3/rules.schema.json 校验：正确的表 %d 行、%d 个错误；故意改坏的表（状态写成「有效」、地区写成「湖北省」）报出 %d 个错误（%s）。frictionless %s。' % (fl['valid_rows'], fl['valid_errors'], fl['bad_errors'], '、'.join(fl['bad_types']), fl['version']))
md = open(ROOT + '/_content.md').read()
rounds = ''
if os.path.exists(ROOT + '/iterations/ROUND_LOG.md'):
    rl = open(ROOT + '/iterations/ROUND_LOG.md').read()
    rounds = '\n'.join('- ' + m.group(1) + '：' + m.group(2) for m in re.finditer(r'## (R\d)｜[^\n]*\n\n- 问题：([^\n]+)', rl))
V = ['| 检查 | 结果 | 记录 |', '|---|---|---|']
if t1: V.append('| t1 核心单元 + 页面端到端（本地 Chromium） | %d/%d | trials/t1_result.json |' % (t1['passed'], t1['total']))
if t1l: V.append('| t1 页面端到端（线上 GitHub Pages） | %d/%d | trials/t1_live_result.json |' % (t1l['passed'], t1l['total']))
V.append('| t3 Top 3 实测 | datasette 实测通过 / changedetection.io 实测受限 / frictionless 实测通过 | trials/t3_result.json、trials/t3/ |')
for nm, t in (('本地', t5), ('线上', t5l)):
    if t: V.append('| t5 页面检查（%s）：axe WCAG 2.1 AA 违规 %s；390px 横向溢出 %s；脚本错误 %s；对外请求 %s | %s | trials/t5_%sresult.json |' % (nm, t['axeViolations'], t['overflow'], t['pageErrors'], t['external'], '通过' if t['pass'] else '未通过', 'live_' if nm == '线上' else ''))
if os.path.exists(ROOT + '/trials/head_check.txt'):
    hc = [l for l in open(ROOT + '/trials/head_check.txt').read().split('\n') if l.strip()]
    V.append('| curl HEAD 全部文件 | %d/%d 返回 200 | trials/head_check.txt |' % (sum(1 for l in hc if l.startswith('200 ')), len(hc)))
md = md.replace('{{REPOS_TABLE}}', table_md(rs)).replace('{{TOP3}}', '\n'.join(top3)).replace('{{ROUNDS}}', rounds or '（进行中）').replace('{{VERIFY}}', '\n'.join(V))
open(ROOT + '/report.md', 'w').write(md)
body = md2html(md.split('\n', 2)[2])
body = re.sub(r'<h2>10 验证 ?</h2>', '<h2 id="verify">10 验证</h2>', body)
body = re.sub(r'<h2>(\d\d) ', lambda m: '<h2 id="s%s">%s ' % (m.group(1), m.group(1)), body)
body = body.replace('<img alt="三分支图" src="media/branches.svg" />', '<figure class="fig"><img alt="三分支图：正常、超时、人工退回" src="media/branches.svg" width="680" height="470" loading="lazy"><figcaption>一条规则更新的三条分支（SVG 示意图）</figcaption></figure>')
figs = ''.join('<figure><img src="media/repos/%02d.svg" alt="%s 评分卡" width="560" height="260" loading="lazy"></figure>' % (x['rank'], esc(x['name'])) for x in rs)
body = body.replace('<h3>Top 3 实测</h3>', '<details class="rcards"><summary>展开 %d 张仓库评分卡（SVG）</summary><div class="rgrid">%s</div></details><h3>Top 3 实测</h3>' % (len(rs), figs))
doc = open(ROOT + '/_shell.html').read().replace('{{TOOL}}', open(ROOT + '/_tool.html').read()).replace('{{BODY}}', body)
open(ROOT + '/index.html', 'w').write(doc)
print('ok', len(doc), [(x['name'], x['score']) for x in rs[:4]])
