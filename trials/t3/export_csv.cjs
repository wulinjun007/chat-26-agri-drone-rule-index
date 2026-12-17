// 把资料索引导出为 CSV（按 2026-12-17 判断状态），供 frictionless / datasette 试跑
const fs = require('fs'); const C = require('../../lib/agri-core.js'); const A = require('../../data/rules.js');
const s = C.split(A.RULES, '2026-12-17', 60);
fs.writeFileSync(__dirname + '/rules.csv', C.toCSV(s.current.concat(s.expired)) + '\n');
console.log('rows', s.current.length + s.expired.length);
