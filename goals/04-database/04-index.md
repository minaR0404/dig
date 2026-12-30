---
title: インデックス
scene: ユーザーが増えたら、部署での絞り込みが遅くなった。原因を見つけて速くする。
check:
  - q: インデックスがあると、なぜ速くなる？
    a: 索引で場所がわかり、全部の行を見なくて済むから。
  - q: 遅い SQL の原因は、どう調べる？
    a: EXPLAIN ANALYZE を付けて、Seq Scan（全部見ている）になっていないかを見る。
  - q: 全部の列に付けないのはなぜ？
    a: 追加や更新のたびに索引も書き直すので、書き込みが遅くなるから。
notes:
  - database/performance/index
  - database/performance/explain
  - database/table/foreign-key
  - database/sql/how-sql-runs
---

## なぜ速くなるか

時間は、20万人分のデータで試したときのもの。

![インデックスがないと全部の行を上から見るが、あると索引で部署5の場所を調べ、その行へ直行する図](/diagrams/index.svg)

## 案件ではこう使う

```sql
-- 1. 調べる → Seq Scan（全部見ている）、約9ms
EXPLAIN ANALYZE SELECT * FROM users WHERE department_id = 5;

-- 2. 索引を付ける
CREATE INDEX users_department_id_idx -- 索引を作る（名前は自分で決める）
ON users (department_id);            -- users 表の、department_id 列に

-- 3. もう一度調べる → 索引が使われて、約0.1ms
EXPLAIN ANALYZE SELECT * FROM users WHERE department_id = 5;
```
