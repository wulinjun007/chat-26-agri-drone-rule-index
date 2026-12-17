#!/bin/sh
# t3：frictionless 校验 + datasette 查询（不起服务，用 --get）。用法：sh run_t3.sh <venv 的 bin 目录>
set -e
cd "$(dirname "$0")"
BIN="$1"; [ -z "$BIN" ] && BIN=../../../_venv0304/bin
node export_csv.cjs
$BIN/frictionless validate --json --schema rules.schema.json rules.csv > frictionless_report.json || true
# 故意改坏一份：第 1 行状态写成「有效」、湖北那行地区写成「湖北省」，确认校验能抓出来
sed '2s/,现行,/,有效,/; s/,湖北,/,湖北省,/' rules.csv > rules_bad.csv
$BIN/frictionless validate --json --schema rules.schema.json rules_bad.csv > frictionless_bad.json || true
rm -f rules.db
$BIN/sqlite-utils insert rules.db rules rules.csv --csv
$BIN/datasette rules.db --get '/rules/rules.json?_shape=array&地区=湖北' > ds_hubei.json
$BIN/datasette rules.db --get '/rules.json?sql=select+状态,count(*)+as+n+from+rules+group+by+状态+order+by+n+desc&_shape=array' > ds_status.json
$BIN/datasette --version > ds_version.txt
$BIN/frictionless --version > fl_version.txt 2>&1 || true
