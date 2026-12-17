# PROGRESS — 对话 26 农业无人机资料索引（上海时间）

被中断后从第一个未勾选的步骤继续；已勾选的不要重做，已生成的图片不要重生成。

- [x] S0 读 BRIEF / 对话；建目录；登记视觉风格（2026-12-17 16:40）
- [x] S1 复核对话数据 + 公开来源核验
- [x] S2 仓库核验（≤20，flock 带超时）
- [x] S3 Top3 试跑
- [x] S4 生成 2–3 张图（间隔 ≥20s）
- [x] S5 工具代码 + 数据
- [x] S6 内容十项 + 生成 report/index + SVG
- [x] S7 本地测试 t1/t5
- [x] S8 5 轮去 AI 味（ROUND_LOG）
- [x] S9 建仓库 + 推送 main + gh-pages（先确认上次是否已成功）
- [ ] S10 线上测试 + curl HEAD + 回推
  - S1/S2/S4 完成 16:58：来源存 samples/src-*.md；仓库信息 _shared2526/raw-info.json；图片 media/*-ai.jpg（不要重生成）
  - S3/S5 完成 17:2x：t3 frictionless 通过 + datasette 通过（trials/t3_result.json）；工具 lib/agri-core.js data/rules.js app.js _tool.html
  - S6–S8 完成 17:11：report/index 生成；本地 t1 42/42、t5 通过；ROUND_LOG R1–R5；README/LICENSE/.nojekyll
  - S9 18:30 建仓库 + 推送 main + 建 gh-pages 完成（59 个文本文件）
  - S10 18:32 线上 t1/t5 + curl HEAD 完成，report/index 已重新生成，待回推
